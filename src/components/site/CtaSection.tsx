import Link from "next/link";
import { Button } from "@/components/ui/button";
import { t, type Locale } from "@/lib/i18n/translations";
import { cn } from "@/lib/utils";
import type { User } from "@supabase/supabase-js";

export function CtaSection({ user, locale }: { user: User | null; locale: Locale }) {
  return (
    <section
      className={cn(
        "mx-auto max-w-2xl px-4 py-16 text-center sm:px-6 sm:py-20",
        "animate-in fade-in duration-500"
      )}
      aria-labelledby="cta-heading"
    >
      <h2 id="cta-heading" className="text-xl font-semibold text-foreground sm:text-2xl">
        {t(locale, "ctaHeading")}
      </h2>
      <p className="mt-2 text-muted-foreground">
        {t(locale, "ctaSubtitle")}
      </p>
      <Button asChild size="lg" className="mt-6">
        <Link href="/start">{t(locale, "startTracking")}</Link>
      </Button>
    </section>
  );
}
