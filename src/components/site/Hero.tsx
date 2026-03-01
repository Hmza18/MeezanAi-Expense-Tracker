import Link from "next/link";
import { Button } from "@/components/ui/button";
import { t, type Locale } from "@/lib/i18n/translations";
import { cn } from "@/lib/utils";
import type { User } from "@supabase/supabase-js";

export function Hero({ user, locale }: { user: User | null; locale: Locale }) {
  return (
    <section
      className={cn(
        "relative mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 sm:py-24",
        "animate-in fade-in duration-500"
      )}
    >
      <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:text-5xl">
        {t(locale, "heroTitle")}
      </h1>
      <p className="mt-4 text-lg text-muted-foreground sm:text-xl">
        {t(locale, "heroSubtitle")}
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button asChild size="lg">
          <Link href="/start">{t(locale, "startTracking")}</Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href="/features">{t(locale, "exploreFeatures")}</Link>
        </Button>
      </div>
    </section>
  );
}
