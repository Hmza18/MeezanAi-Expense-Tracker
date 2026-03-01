"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { QuickAddButtons } from "@/components/add/QuickAddButtons";
import { ParsedPreview } from "@/components/add/ParsedPreview";
import { getLabel, type Locale } from "@/lib/constants/labels";
import { t } from "@/lib/i18n/translations";
import type { ParsedTransaction } from "@/types/transaction";
import type { User } from "@supabase/supabase-js";

interface StartFlowClientProps {
  locale: Locale;
  user: User | null;
  categories: { id: string; slug: string; name_en: string; name_ar: string | null; type: string }[];
}

export function StartFlowClient({ locale, user, categories }: StartFlowClientProps) {
  const router = useRouter();
  const [value, setValue] = useState("");
  const [parsed, setParsed] = useState<ParsedTransaction | null>(null);
  const [parseError, setParseError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [aiUnavailable, setAiUnavailable] = useState(false);

  const DEBUG_LOG = (loc: string, msg: string, data: Record<string, unknown>, hid?: string) => {
    fetch("http://127.0.0.1:7883/ingest/78051ffd-8478-4404-bb2a-4e982aea30c6", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Debug-Session-Id": "3813fc" },
      body: JSON.stringify({
        sessionId: "3813fc",
        location: loc,
        message: msg,
        data,
        hypothesisId: hid ?? "H5",
        timestamp: Date.now(),
      }),
    }).catch(() => {});
  };

  async function handleRecord() {
    // #region agent log
    DEBUG_LOG("StartFlowClient.tsx:handleRecord", "handleRecord called", {
      hasUser: Boolean(user),
      valueLen: value.length,
      valueTrimmed: value.trim().slice(0, 50),
    }, "H5");
    // #endregion
    if (!user) {
      router.push("/login?redirect=/start");
      return;
    }
    let text = value.trim();
    if (!text || loading) return;
    if (/^\d+(\.\d+)?$/.test(text)) {
      text = `Spent ${text} BHD`;
    }
    setParseError(null);
    setParsed(null);
    setAiUnavailable(false);
    setLoading(true);
    try {
      const res = await fetch("/api/parse-transaction", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ raw_text: text }),
      });
      const data = await res.json();
      // #region agent log
      DEBUG_LOG("StartFlowClient.tsx:parseResponse", "parse API response", {
        resOk: res.ok,
        resStatus: res.status,
        hasError: Boolean(data?.error),
        hasParsed: Boolean(data?.type),
      }, "H1");
      // #endregion
      if (!res.ok) {
        if (data?.code === "AI_CONFIG_MISSING") {
          setAiUnavailable(true);

          const today = new Date().toISOString().slice(0, 10);
          const fallbackCategory =
            categories.find((c) => c.type === "expense")?.slug ?? "other_expense";

          setParsed({
            type: "expense",
            amount_bhd: 0,
            original_amount_text: text,
            category: fallbackCategory,
            merchant: null,
            note: null,
            date_iso: today,
            confidence: 1,
          });
          setParseError(
            data.error ??
              "AI parsing is not configured. You can still adjust the details manually before saving."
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
    } catch (e) {
      // #region agent log
      DEBUG_LOG("StartFlowClient.tsx:parseCatch", "parse fetch threw", {
        err: e instanceof Error ? e.message : String(e),
      }, "H5");
      // #endregion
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
    // #region agent log
    DEBUG_LOG("StartFlowClient.tsx:handleSave", "handleSave called", {
      type: payload.type,
      amount_bhd: payload.amount_bhd,
      category_slug: payload.category_slug,
    }, "H4");
    // #endregion
    if (!user) return;
    setSaving(true);
    setParseError(null);
    try {
      const res = await fetch("/api/transactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      // #region agent log
      DEBUG_LOG("StartFlowClient.tsx:saveResponse", "save API response", {
        resOk: res.ok,
        resStatus: res.status,
      }, "H4");
      // #endregion
      if (!res.ok) {
        const err = await res.json();
        setParseError(err.error ?? getLabel("failedSave", locale));
        return;
      }
      setParsed(null);
      setSaved(true);
      setValue("");
      router.refresh();
    } catch {
      setParseError(getLabel("networkError", locale));
    } finally {
      setSaving(false);
    }
  }

  function handleAddAnother() {
    setSaved(false);
    setParseError(null);
  }

  return (
    <div className="w-full space-y-8">
      <header className="text-center space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {t(locale, "startPageTitle")}
        </h1>
        <p className="text-lg text-muted-foreground">
          {t(locale, "startPageSubtitle")}
        </p>
      </header>

      {saved ? (
        <div className="card-gradient rounded-2xl border border-border/50 bg-card/60 p-6 shadow-sm backdrop-blur-sm space-y-4 animate-in fade-in duration-300">
          <p className="text-foreground font-medium">{t(locale, "transactionRecorded")}</p>
          <div className="flex flex-wrap gap-3">
            <Button asChild className="transition-all duration-200">
              <Link href="/dashboard">{t(locale, "goToDashboard")}</Link>
            </Button>
            <Button variant="outline" onClick={handleAddAnother} className="transition-all duration-200">
              {t(locale, "addAnother")}
            </Button>
          </div>
        </div>
      ) : (
        <>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleRecord();
            }}
            className="space-y-3"
          >
            <QuickAddButtons
              locale={locale}
              onSelect={setValue}
              disabled={loading || saving}
            />
            <div className="flex flex-col sm:flex-row gap-3">
              <textarea
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder={t(locale, "startPlaceholder")}
                disabled={loading || saving}
                rows={2}
                className="flex min-h-[88px] w-full rounded-xl border border-border bg-card px-4 py-3 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-y transition-colors duration-200"
                aria-label={t(locale, "startPlaceholder")}
              />
              <Button
                type="submit"
                disabled={loading || saving || !value.trim()}
                size="lg"
                className="self-end sm:self-stretch min-h-[88px] transition-all duration-200"
              >
                {loading ? getLabel("loading", locale) : saving ? "..." : t(locale, "recordTransaction")}
              </Button>
            </div>
            {!user && (
              <p className="text-sm text-muted-foreground">
                {t(locale, "signInToRecord")}
              </p>
            )}
          </form>

          {aiUnavailable && (
            <div className="rounded-xl border border-border bg-muted/60 px-4 py-3 text-sm text-muted-foreground">
              AI parsing is currently unavailable. You can review the details below and save the transaction manually.
            </div>
          )}

          {parseError && (
            <p className="text-sm text-[#dc2626]" role="alert">
              {parseError}
            </p>
          )}

          {parsed && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
              <ParsedPreview
                locale={locale}
                data={parsed}
                categories={categories}
                onSave={handleSave}
                saving={saving}
              />
            </div>
          )}
        </>
      )}
    </div>
  );
}
