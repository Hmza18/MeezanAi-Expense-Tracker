import type { Locale } from "@/lib/constants/labels";

export const LOCALE_COOKIE_NAME = "meezan_locale";

export function parseLocale(value: string | undefined): Locale {
  if (value === "ar" || value === "en") return value;
  return "en";
}
