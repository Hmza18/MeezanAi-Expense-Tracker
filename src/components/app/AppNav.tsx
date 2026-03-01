import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SignOutButton } from "@/components/auth/SignOutButton";
import { LanguageSwitcher } from "@/components/locale/LanguageSwitcher";
import { getLabel, type Locale } from "@/lib/constants/labels";
import { cn } from "@/lib/utils";

const appLinks = [
  { href: "/dashboard", labelKey: "dashboard" as const },
  { href: "/add", labelKey: "addTransaction" as const },
  { href: "/transactions", labelKey: "transactions" as const },
] as const;

export function AppNav({ locale }: { locale: Locale }) {
  return (
    <header
      className={cn(
        "flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border/50 bg-card/60 px-4 py-3 shadow-sm backdrop-blur-sm",
        "transition-shadow duration-300 hover:shadow-md"
      )}
    >
      <Link
        href="/dashboard"
        className="text-xl font-semibold text-foreground transition-opacity hover:opacity-90"
      >
        {getLabel("appName", locale)}
      </Link>
      <nav className="flex flex-wrap items-center gap-2" aria-label="App">
        <LanguageSwitcher currentLocale={locale} />
        {appLinks.map(({ href, labelKey }) => (
          <Button
            key={href}
            asChild
            variant={href === "/add" ? "default" : "outline"}
            size="sm"
          >
            <Link href={href}>{getLabel(labelKey, locale)}</Link>
          </Button>
        ))}
        <SignOutButton locale={locale} />
      </nav>
    </header>
  );
}
