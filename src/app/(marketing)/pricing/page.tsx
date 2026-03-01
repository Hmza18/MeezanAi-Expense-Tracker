import Link from "next/link";
import { getLocaleFromCookie } from "@/app/actions/locale";
import { Button } from "@/components/ui/button";
import { t, type Locale } from "@/lib/i18n/translations";
import { cn } from "@/lib/utils";

const freeFeatureKeys = ["freeFeature1", "freeFeature2", "freeFeature3", "freeFeature4", "freeFeature5"] as const;
const proFeatureKeys = ["proFeature1", "proFeature2", "proFeature3", "proFeature4", "proFeature5"] as const;

export default async function PricingPage() {
  const locale = await getLocaleFromCookie();
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-center text-2xl font-semibold text-foreground sm:text-3xl">
        {t(locale, "pricingTitle")}
      </h1>
      <p className="mt-2 text-center text-muted-foreground">
        {t(locale, "pricingSubtitle")}
      </p>
      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        <article
          className={cn(
            "rounded-xl border border-border/60 bg-card p-6 shadow-sm",
            "transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
          )}
        >
          <h2 className="text-lg font-semibold text-foreground">{t(locale, "planFree")}</h2>
          <p className="mt-1 text-2xl font-medium text-foreground">{t(locale, "priceFreeBHD")}</p>
          <p className="mt-2 text-sm text-muted-foreground">{t(locale, "priceNow")}</p>
          <ul className="mt-6 space-y-2">
            {freeFeatureKeys.map((key) => (
              <li key={key} className="flex items-center gap-2 text-sm text-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden />
                {t(locale, key)}
              </li>
            ))}
          </ul>
          <Button asChild className="mt-6 w-full">
            <Link href="/login">{t(locale, "startTracking")}</Link>
          </Button>
        </article>
        <article
          className={cn(
            "rounded-xl border border-border/60 bg-card/80 p-6 shadow-sm opacity-90",
            "transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
          )}
        >
          <h2 className="text-lg font-semibold text-foreground">{t(locale, "planPro")}</h2>
          <p className="mt-1 text-2xl font-medium text-muted-foreground">{t(locale, "comingSoon")}</p>
          <p className="mt-2 text-sm text-muted-foreground">—</p>
          <ul className="mt-6 space-y-2">
            {proFeatureKeys.map((key) => (
              <li key={key} className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/60" aria-hidden />
                {t(locale, key)}
              </li>
            ))}
          </ul>
          <Button variant="outline" className="mt-6 w-full" disabled>
            {t(locale, "comingSoon")}
          </Button>
        </article>
      </div>
    </div>
  );
}
