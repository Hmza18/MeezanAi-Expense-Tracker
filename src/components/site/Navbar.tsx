import Link from "next/link";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/locale/LanguageSwitcher";
import { t, type Locale } from "@/lib/i18n/translations";
import { cn } from "@/lib/utils";
import type { User } from "@supabase/supabase-js";

const navLinks = [
  { href: "/features", labelKey: "navFeatures" as const },
  { href: "/pricing", labelKey: "navPricing" as const },
  { href: "/about", labelKey: "navAbout" as const },
  { href: "/contact", labelKey: "navContact" as const },
];

export function Navbar({ user, locale }: { user: User | null; locale: Locale }) {
  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b border-border/60 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80",
        "animate-in fade-in duration-300"
      )}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          className="font-semibold text-foreground transition-opacity hover:opacity-90"
          aria-label="Meezan home"
        >
          {t(locale, "appName")}
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2" aria-label="Main">
          {navLinks.map(({ href, labelKey }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground",
                "transition-colors hover:bg-muted/60 hover:text-foreground"
              )}
            >
              {t(locale, labelKey)}
            </Link>
          ))}
          <LanguageSwitcher currentLocale={locale} />
          <Button asChild size="sm" className="ms-2">
            <Link href={user ? "/dashboard" : "/login"}>{t(locale, "navStart")}</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
