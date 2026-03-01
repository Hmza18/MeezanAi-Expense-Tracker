"use client";

import { usePathname } from "next/navigation";
import { setLocaleCookie } from "@/app/actions/locale";
import type { Locale } from "@/lib/constants/labels";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const LOCALE_LABELS: Record<Locale, string> = {
  en: "EN",
  ar: "ع",
};

export function LanguageSwitcher({ currentLocale }: { currentLocale: Locale }) {
  const pathname = usePathname();
  const nextLocale: Locale = currentLocale === "en" ? "ar" : "en";

  async function handleSwitch() {
    await setLocaleCookie(nextLocale, pathname || "/");
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={handleSwitch}
      className={cn(
        "min-w-[3.25rem] font-medium tracking-wide",
        "transition-all duration-300 ease-out",
        "hover:bg-muted/70 hover:border-primary/40 hover:shadow-sm",
        "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        nextLocale === "ar" ? "font-arabic text-lg" : "font-sans text-sm uppercase"
      )}
      aria-label={currentLocale === "en" ? "Switch to Arabic" : "Switch to English"}
    >
      {LOCALE_LABELS[nextLocale]}
    </Button>
  );
}
