import { t, type Locale } from "@/lib/i18n/translations";
import { cn } from "@/lib/utils";

const stepKeys = [
  { titleKey: "step1Title" as const, descKey: "step1Desc" as const },
  { titleKey: "step2Title" as const, descKey: "step2Desc" as const },
  { titleKey: "step3Title" as const, descKey: "step3Desc" as const },
];

export function HowItWorks({ locale }: { locale: Locale }) {
  return (
    <section
      className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16"
      aria-labelledby="how-it-works-heading"
    >
      <h2
        id="how-it-works-heading"
        className="text-center text-xl font-semibold text-foreground sm:text-2xl"
      >
        {t(locale, "howItWorks")}
      </h2>
      <div className="mt-10 space-y-8">
        {stepKeys.map((item, i) => (
          <div
            key={item.titleKey}
            className={cn(
              "flex gap-4 rounded-xl border border-border/50 bg-card/60 p-5 shadow-sm",
              "animate-in slide-in-from-bottom-2 duration-500"
            )}
            style={{ animationDelay: `${i * 100}ms`, animationFillMode: "both" }}
          >
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-muted/50 text-sm font-medium text-foreground"
              aria-hidden
            >
              {i + 1}
            </span>
            <div>
              <h3 className="font-semibold text-foreground">{t(locale, item.titleKey)}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {t(locale, item.descKey)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
