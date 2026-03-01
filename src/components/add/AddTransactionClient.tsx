"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChatInput } from "./ChatInput";
import { QuickAddButtons } from "./QuickAddButtons";
import { ParsedPreview } from "./ParsedPreview";
import { getLabel, type Locale } from "@/lib/constants/labels";
import type { ParsedTransaction } from "@/types/transaction";

interface AddTransactionClientProps {
  locale: Locale;
  categories: { id: string; slug: string; name_en: string; name_ar: string | null; type: string }[];
}

export function AddTransactionClient({ locale, categories }: AddTransactionClientProps) {
  const router = useRouter();
  const [inputValue, setInputValue] = useState("");
  const [parsed, setParsed] = useState<ParsedTransaction | null>(null);
  const [parseError, setParseError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<"success" | "error" | null>(null);
  const [aiUnavailable, setAiUnavailable] = useState(false);

  async function handleParse(rawText: string) {
    setParseError(null);
    setParsed(null);
    setAiUnavailable(false);
    setLoading(true);
    try {
      const res = await fetch("/api/parse-transaction", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ raw_text: rawText }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data?.code === "AI_CONFIG_MISSING") {
          setAiUnavailable(true);

          const today = new Date().toISOString().slice(0, 10);
          const fallbackCategory =
            categories.find((c) => c.type === "expense")?.slug ?? "other_expense";

          setParsed({
            type: "expense",
            amount_bhd: 0,
            original_amount_text: rawText,
            category: fallbackCategory,
            merchant: null,
            note: null,
            date_iso: today,
            confidence: 1,
          });
          setParseError(
            data.error ??
              "AI parsing is not configured. You can still fill in the details manually below."
          );
        } else {
          const msg = data.error ?? getLabel("failedParse", locale);
          const debug = data.debug ? ` (${data.debug})` : "";
          setParseError(msg + debug);
        }
        return;
      }
      setAiUnavailable(false);
      setParsed(data);
    } catch {
      setParseError(getLabel("networkError", locale));
    } finally {
      setLoading(false);
    }
  }

  async function handleSave(payload: {
    type: "income" | "expense";
    amount_bhd: number;
    date_iso: string;
    category_slug: string;
    merchant?: string;
    note?: string;
    original_amount_text?: string;
  }) {
    setSaveMessage(null);
    setSaving(true);
    try {
      const res = await fetch("/api/transactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const err = await res.json();
        setSaveMessage("error");
        setParseError(err.error ?? getLabel("failedSave", locale));
        return;
      }
      setSaveMessage("success");
      setParsed(null);
      setParseError(null);
      router.refresh();
      router.push("/transactions");
    } catch {
      setSaveMessage("error");
      setParseError(getLabel("networkError", locale));
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <QuickAddButtons
          locale={locale}
          onSelect={setInputValue}
          disabled={loading}
        />
        <ChatInput
          locale={locale}
          value={inputValue}
          onChange={setInputValue}
          onParse={handleParse}
          loading={loading}
        />
      </div>
      {aiUnavailable && (
        <div className="rounded-md border border-border bg-muted/60 px-3 py-2 text-xs text-muted-foreground">
          AI parsing is currently unavailable. You can review and adjust the transaction details below, then save manually.
        </div>
      )}
      {parseError && (
        <p className="text-sm text-red-600" role="alert">
          {parseError}
        </p>
      )}
      {saveMessage === "success" && (
        <p className="text-sm text-emerald-dark">{getLabel("savedRedirecting", locale)}</p>
      )}
      {parsed && (
        <ParsedPreview
          locale={locale}
          data={parsed}
          categories={categories}
          onSave={handleSave}
          saving={saving}
        />
      )}
    </div>
  );
}
