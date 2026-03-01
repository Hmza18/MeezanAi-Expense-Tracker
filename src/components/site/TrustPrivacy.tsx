import { t, type Locale } from "@/lib/i18n/translations";
import { cn } from "@/lib/utils";

const trustKeys = ["trustPrivate", "trustRLS", "trustNoSell"] as const;

export function TrustPrivacy({ locale }: { locale: Locale }) {
  return (
    <section
      className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16"
      aria-labelledby="trust-heading"
    >
      <h2
        id="trust-heading"
        className="text-center text-xl font-semibold text-foreground sm:text-2xl"
      >
        {t(locale, "trustHeading")}
      </h2>
      <ul className="mt-8 space-y-3">
        {trustKeys.map((key, i) => (
          <li
            key={key}
            className={cn(
              "flex items-center gap-3 rounded-xl border border-border/50 bg-card/60 px-4 py-3",
              "animate-in slide-in-from-bottom-2 duration-500"
            )}
            style={{ animationDelay: `${i * 80}ms`, animationFillMode: "both" }}
          >
            <span
              className="h-2 w-2 shrink-0 rounded-full bg-primary"
              aria-hidden
            />
            <span className="text-sm text-foreground">{t(locale, key)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
