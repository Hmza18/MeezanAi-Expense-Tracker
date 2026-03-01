import { NextRequest, NextResponse } from "next/server";
import { appendFileSync } from "fs";
import { tmpdir } from "os";
import { join } from "path";
import { createClient } from "@/lib/supabase/server";
import { createTransactionSchema } from "@/lib/validations/transaction";

const DEBUG_LOG = (loc: string, msg: string, data: Record<string, unknown>, hid?: string) => {
  const payload = { sessionId: "3813fc", location: loc, message: msg, data, hypothesisId: hid ?? "H4", timestamp: Date.now() };
  try {
    appendFileSync(join(tmpdir(), "meezan-debug-3813fc.log"), JSON.stringify(payload) + "\n");
  } catch (_) {}
  fetch("http://127.0.0.1:7883/ingest/78051ffd-8478-4404-bb2a-4e982aea30c6", {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Debug-Session-Id": "3813fc" },
    body: JSON.stringify(payload),
  }).catch(() => {});
};

export async function GET(request: NextRequest) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("[api/transactions][GET] Unauthorized request");
    }
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const from = searchParams.get("from");
  const to = searchParams.get("to");
  const type = searchParams.get("type");
  const category_slug = searchParams.get("category_slug");
  const category_id = searchParams.get("category_id");

  if (process.env.NODE_ENV !== "production") {
    console.log("[api/transactions][GET] incoming", {
      userId: user.id,
      from,
      to,
      type,
      category_slug,
      hasCategoryId: Boolean(category_id),
    });
  }

  let query = supabase
    .from("transactions")
    .select("*")
    .eq("user_id", user.id)
    .order("date_iso", { ascending: false })
    .order("created_at", { ascending: false });

  if (from) query = query.gte("date_iso", from);
  if (to) query = query.lte("date_iso", to);
  if (type === "income" || type === "expense") query = query.eq("type", type);
  if (category_slug) query = query.eq("category_slug", category_slug);
  if (category_id) query = query.eq("category_id", category_id);

  const { data, error } = await query;

  if (error) {
    if (process.env.NODE_ENV !== "production") {
      console.error("[api/transactions][GET] error", { userId: user.id, error });
    }
    return NextResponse.json(
      { error: "Failed to fetch transactions" },
      { status: 500 }
    );
  }

  if (process.env.NODE_ENV !== "production") {
    console.log("[api/transactions][GET] success", {
      userId: user.id,
      rowCount: data?.length ?? 0,
    });
  }

  return NextResponse.json(data ?? []);
}

export async function POST(request: NextRequest) {
  // #region agent log
  DEBUG_LOG("transactions/route.ts:POST:entry", "transactions POST", {}, "H4");
  // #endregion
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  // #region agent log
  DEBUG_LOG("transactions/route.ts:POST:auth", "auth check", { hasUser: Boolean(user) }, "H4");
  // #endregion
  if (!user) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("[api/transactions][POST] Unauthorized request");
    }
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    if (process.env.NODE_ENV !== "production") {
      console.error("[api/transactions][POST] Invalid JSON body");
    }
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = createTransactionSchema.safeParse(body);
  // #region agent log
  DEBUG_LOG("transactions/route.ts:POST:validation", "validation", {
    success: parsed.success,
    issues: parsed.success ? null : parsed.error?.flatten?.() ?? null,
  }, "H4");
  // #endregion
  if (!parsed.success) {
    if (process.env.NODE_ENV !== "production") {
      console.error("[api/transactions][POST] Validation failed", {
        userId: user.id,
        issues: parsed.error.flatten(),
      });
    }
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const {
    type,
    amount_bhd,
    date_iso,
    category_id,
    category_slug,
    merchant,
    note,
    original_amount_text,
  } = parsed.data;

  let resolvedCategoryId = category_id ?? null;
  let resolvedSlug = category_slug ?? null;
  if (!resolvedCategoryId && resolvedSlug) {
    const { data: cat } = await supabase
      .from("categories")
      .select("id")
      .eq("slug", resolvedSlug)
      .single();
    if (cat) resolvedCategoryId = cat.id;
  } else if (resolvedCategoryId && !resolvedSlug) {
    const { data: cat } = await supabase
      .from("categories")
      .select("slug")
      .eq("id", resolvedCategoryId)
      .single();
    if (cat) resolvedSlug = cat.slug;
  }

  const row = {
    user_id: user.id,
    type,
    amount_bhd: Number(amount_bhd),
    date_iso,
    original_amount_text: original_amount_text ?? null,
    category_id: resolvedCategoryId,
    category_slug: resolvedSlug,
    merchant: merchant ?? null,
    note: note ?? null,
  };

  if (process.env.NODE_ENV !== "production") {
    console.log("[api/transactions][POST] inserting", {
      userId: user.id,
      type: row.type,
      amount_bhd: row.amount_bhd,
      date_iso: row.date_iso,
      category_id: row.category_id,
      category_slug: row.category_slug,
    });
  }

  const { data: inserted, error } = await supabase
    .from("transactions")
    .insert(row)
    .select()
    .single();

  if (error) {
    // #region agent log
    DEBUG_LOG("transactions/route.ts:POST:insertError", "DB insert failed", {
      errCode: error.code,
      errMsg: error.message,
    }, "H4");
    // #endregion
    if (process.env.NODE_ENV !== "production") {
      console.error("[api/transactions][POST] insert error", {
        userId: user.id,
        error,
      });
    }
    if (error.code === "PGRST205") {
      return NextResponse.json(
        {
          error:
            "Database table not found. Run the migration in Supabase Dashboard → SQL Editor: supabase/migrations/001_initial.sql",
        },
        { status: 503 }
      );
    }
    return NextResponse.json(
      { error: "Failed to save transaction" },
      { status: 500 }
    );
  }

  // #region agent log
  DEBUG_LOG("transactions/route.ts:POST:success", "insert success", { id: inserted?.id }, "H4");
  // #endregion
  if (process.env.NODE_ENV !== "production") {
    console.log("[api/transactions][POST] success", {
      userId: user.id,
      id: inserted?.id,
    });
  }

  return NextResponse.json(inserted, { status: 201 });
}
