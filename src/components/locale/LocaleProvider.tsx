"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n/translations";
import { t as tFn, type TranslationKey } from "@/lib/i18n/translations";

const LocaleContext = createContext<Locale | null>(null);

export function LocaleProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  return (
    <LocaleContext.Provider value={locale}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale(): Locale {
  const locale = useContext(LocaleContext);
  if (locale == null) return "en";
  return locale;
}

export function useT(): (key: TranslationKey, vars?: Record<string, string>) => string {
  const locale = useLocale();
  return (key: TranslationKey, vars?: Record<string, string>) => tFn(locale, key, vars);
}
