import { NextRequest, NextResponse } from "next/server";
import { appendFileSync } from "fs";
import { tmpdir } from "os";
import { join } from "path";
import OpenAI, {
  APIError,
  AuthenticationError,
  RateLimitError,
  APIConnectionError,
} from "openai";
import { parsedTransactionSchema, getConfidenceThreshold } from "@/lib/validations/transaction";

const systemPrompt = `You are a transaction parser for Bahrain expenses. Output ONLY valid JSON, no markdown or explanation. Timezone for 'today' is Asia/Bahrain.

Return a single JSON object with exactly these fields:
- type: "income" or "expense"
- amount_bhd: number, always in BHD (e.g. 700 fils = 0.7, 1000 fils = 1.0)
- original_amount_text: exact amount phrase from the user input
- category: one of food, transport, shopping, bills, health, other_expense, salary, freelance, other_income
- merchant: string or null
- note: short description or null
- date_iso: YYYY-MM-DD (if not in text, use today in Asia/Bahrain)
- confidence: number between 0 and 1

Rules:
- If user says "fils" or "fil", convert to BHD (700 fils = 0.700, 1000 fils = 1.0).
- Accept inputs like "0.6", "0.600", "0.7 BHD", "700 fils" and always normalize to a BHD decimal with up to 3 decimal places.
- If the amount is given in fils, divide by 1000 to get BHD.
- Output only the JSON object, no code block or extra text.`;

const LOG_PATHS = [join(process.cwd(), "debug-3813fc.log"), join(tmpdir(), "meezan-debug-3813fc.log")];
const DEBUG_LOG = (loc: string, msg: string, data: Record<string, unknown>, hid?: string) => {
  const payload = { sessionId: "3813fc", location: loc, message: msg, data, hypothesisId: hid ?? "H1", timestamp: Date.now() };
  const line = JSON.stringify(payload) + "\n";
  for (const p of LOG_PATHS) {
    try {
      appendFileSync(p, line);
      break;
    } catch (e) {
      console.error("[DEBUG] log write failed", p, e);
    }
  }
  fetch("http://127.0.0.1:7883/ingest/78051ffd-8478-4404-bb2a-4e982aea30c6", {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Debug-Session-Id": "3813fc" },
    body: JSON.stringify(payload),
  }).catch(() => {});
};

export async function POST(request: NextRequest) {
  const requestId = Math.random().toString(36).slice(2, 10);
  // #region agent log
  DEBUG_LOG("parse-transaction/route.ts:entry", "POST parse-transaction", { requestId }, "H1");
  // #endregion

  try {
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid request body. Expected JSON with raw_text." },
        { status: 400 }
      );
    }
    const b = body as Record<string, unknown>;
    const raw_text =
      typeof b?.raw_text === "string" ? b.raw_text.trim() : null;
    // #region agent log
    DEBUG_LOG("parse-transaction/route.ts:raw_text", "raw_text check", {
      hasRawText: Boolean(raw_text),
      rawTextLen: raw_text?.length ?? 0,
      requestId,
    }, "H1");
    // #endregion
    if (!raw_text) {
      if (process.env.NODE_ENV !== "production") {
        console.error("[api/parse-transaction] Missing raw_text", { requestId, bodyType: typeof body });
      }
      return NextResponse.json(
        { error: "raw_text is required and must be a non-empty string" },
        { status: 400 }
      );
    }

    if (process.env.NODE_ENV !== "production") {
      console.log("[api/parse-transaction] incoming", { requestId, rawLength: raw_text.length });
    }

    const apiKey = process.env.OPENAI_API_KEY;
    const groqKey = process.env.GROQ_API_KEY;
    const baseURL = process.env.OPENAI_BASE_URL;

    if (!apiKey && !groqKey) {
      if (process.env.NODE_ENV !== "production") {
        console.error("[api/parse-transaction] AI parsing not configured: missing OPENAI_API_KEY and GROQ_API_KEY", {
          requestId,
          hasOpenAIKey: Boolean(apiKey),
          hasGroqKey: Boolean(groqKey),
        });
      }
      return NextResponse.json(
        {
          code: "AI_CONFIG_MISSING",
          error: "AI parsing is not configured. You can still enter the transaction details manually.",
        },
        { status: 503 }
      );
    }

    const client = new OpenAI({
      apiKey: groqKey || apiKey,
      baseURL: baseURL || (groqKey ? "https://api.groq.com/openai/v1" : undefined),
    });
    const model = process.env.OPENAI_MODEL || (groqKey ? "llama-3.1-8b-instant" : "gpt-4o-mini");

    if (process.env.NODE_ENV !== "production") {
      console.log("[api/parse-transaction] calling model", { requestId, model, usingGroq: Boolean(groqKey) });
    }

    let completion;
    // #region agent log
    DEBUG_LOG("parse-transaction/route.ts:beforeAI", "calling AI", { requestId, model, rawTextLen: raw_text.length }, "H2");
    // #endregion
    try {
      completion = await client.chat.completions.create({
        model,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: `Parse this transaction and return JSON only: ${raw_text}` },
        ],
        temperature: 0.2,
        max_tokens: 256,
      });
    } catch (apiErr: unknown) {
      // #region agent log
      DEBUG_LOG("parse-transaction/route.ts:aiError", "AI call failed", {
        requestId,
        errType: apiErr instanceof Error ? apiErr.constructor.name : typeof apiErr,
        errMsg: apiErr instanceof Error ? apiErr.message : String(apiErr),
      }, "H2");
      // #endregion
      if (apiErr instanceof AuthenticationError) {
        return NextResponse.json(
          { error: "Invalid API key. Please check your OPENAI_API_KEY or GROQ_API_KEY." },
          { status: 503 }
        );
      }
      if (apiErr instanceof RateLimitError) {
        return NextResponse.json(
          { error: "AI service rate limit exceeded. Please try again in a moment." },
          { status: 429 }
        );
      }
      if (apiErr instanceof APIConnectionError) {
        return NextResponse.json(
          { error: "Could not reach AI service. Check your connection and try again." },
          { status: 503 }
        );
      }
      if (apiErr instanceof APIError) {
        const msg = (apiErr as Error).message;
        return NextResponse.json(
          { error: msg ? `AI service error: ${msg}` : "AI service returned an error. Please try again." },
          { status: 502 }
        );
      }
      throw apiErr;
    }

    const content = completion.choices[0]?.message?.content?.trim() ?? "";
    if (process.env.NODE_ENV !== "production") {
      console.log("[api/parse-transaction] model response", {
        requestId,
        length: content.length,
      });
    }

    let parsed: unknown;
    try {
      const cleaned = content.replace(/^```json\s*/i, "").replace(/\s*```$/i, "").trim();
      parsed = JSON.parse(cleaned);
    } catch {
      if (process.env.NODE_ENV !== "production") {
        console.error("[api/parse-transaction] invalid JSON from model", {
          requestId,
          preview: content.slice(0, 200),
        });
      }
      return NextResponse.json(
        { error: "AI returned invalid JSON", raw: content },
        { status: 422 }
      );
    }

    const result = parsedTransactionSchema.safeParse(parsed);
    // #region agent log
    DEBUG_LOG("parse-transaction/route.ts:validation", "schema validation", {
      requestId,
      success: result.success,
      issues: result.success ? null : result.error?.flatten?.() ?? null,
      confidence: result.success ? result.data.confidence : null,
    }, "H3");
    // #endregion
    if (!result.success) {
      if (process.env.NODE_ENV !== "production") {
        console.error("[api/parse-transaction] validation failed", {
          requestId,
          issues: result.error.flatten(),
        });
      }
      return NextResponse.json(
        { error: "Validation failed", details: result.error.flatten() },
        { status: 422 }
      );
    }

    if (result.data.confidence < getConfidenceThreshold()) {
      if (process.env.NODE_ENV !== "production") {
        console.warn("[api/parse-transaction] low confidence", {
          requestId,
          confidence: result.data.confidence,
        });
      }
      return NextResponse.json(
        { error: "Low confidence; please rephrase.", confidence: result.data.confidence },
        { status: 422 }
      );
    }

    // #region agent log
    DEBUG_LOG("parse-transaction/route.ts:success", "parse success", {
      requestId,
      type: result.data.type,
      amount_bhd: result.data.amount_bhd,
      category: result.data.category,
    }, "H3");
    // #endregion
    if (process.env.NODE_ENV !== "production") {
      console.log("[api/parse-transaction] success", {
        requestId,
        type: result.data.type,
        amount_bhd: result.data.amount_bhd,
        category: result.data.category,
      });
    }

    return NextResponse.json(result.data);
  } catch (err) {
    const errMsg = err instanceof Error ? err.message : String(err);
    // #region agent log
    DEBUG_LOG("parse-transaction/route.ts:unexpected", "unexpected error", { requestId, errMsg }, "H2");
    // #endregion
    console.error("[api/parse-transaction] unexpected error", { requestId, err: errMsg });
    return NextResponse.json(
      {
        error: "Failed to parse transaction",
        ...(process.env.NODE_ENV !== "production" && { debug: errMsg }),
      },
      { status: 500 }
    );
  }
}
