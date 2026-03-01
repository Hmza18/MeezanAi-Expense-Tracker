import Link from "next/link";
import { t, type Locale } from "@/lib/i18n/translations";
import { cn } from "@/lib/utils";

const footerLinks = [
  { href: "/privacy", labelKey: "navPrivacy" as const },
  { href: "/terms", labelKey: "navTerms" as const },
];

export function Footer({ locale }: { locale: Locale }) {
  const year = new Date().getFullYear();
  return (
    <footer
      className={cn(
        "border-t border-border/60 bg-background/80",
        "animate-in fade-in duration-500"
      )}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6">
        <p className="text-sm text-muted-foreground">
          © {year} {t(locale, "appName")}. {t(locale, "footerRights")}
        </p>
        <nav className="flex gap-6" aria-label="Footer">
          {footerLinks.map(({ href, labelKey }) => (
            <Link
              key={href}
              href={href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {t(locale, labelKey)}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
