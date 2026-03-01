"use client";

import { t, type Locale } from "@/lib/i18n/translations";
import { cn } from "@/lib/utils";

const featureKeys = [
  { titleKey: "featureCapture" as const, descKey: "featureCaptureDesc" as const },
  { titleKey: "featureClarity" as const, descKey: "featureClarityDesc" as const },
  { titleKey: "featureDiscipline" as const, descKey: "featureDisciplineDesc" as const },
];

export function FeatureGrid({ locale }: { locale: Locale }) {
  return (
    <section
      className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16"
      aria-labelledby="features-heading"
    >
      <h2 id="features-heading" className="sr-only">
        {t(locale, "featuresHeading")}
      </h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {featureKeys.map(({ titleKey, descKey }, i) => (
          <article
            key={titleKey}
            className={cn(
              "rounded-xl border border-border/60 bg-card p-6 shadow-sm",
              "transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md",
              "animate-in slide-in-from-bottom-2 duration-500"
            )}
            style={{ animationDelay: `${i * 80}ms`, animationFillMode: "both" }}
          >
            <h3 className="text-lg font-semibold text-foreground">
              {t(locale, titleKey)}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              {t(locale, descKey)}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
