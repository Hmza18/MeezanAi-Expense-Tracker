import { getLocaleFromCookie } from "@/app/actions/locale";
import { t } from "@/lib/i18n/translations";
import Link from "next/link";

const INSTAGRAM_URL = "https://instagram.com/hamzamahari";

export default async function AboutPage() {
  const locale = await getLocaleFromCookie();
  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-2xl font-semibold text-foreground sm:text-3xl">
        {t(locale, "aboutTitle")}
      </h1>

      <p className="mt-6 text-muted-foreground leading-relaxed" lang={locale}>
        {t(locale, "aboutIntro")}
      </p>
      <p className="mt-4 text-muted-foreground leading-relaxed" lang={locale}>
        {t(locale, "aboutSpending")}
      </p>
      <p className="mt-4 text-muted-foreground leading-relaxed" lang={locale}>
        {t(locale, "aboutFather")}
      </p>
      <p className="mt-4 text-muted-foreground leading-relaxed" lang={locale}>
        {t(locale, "aboutMeezanRepresents")}
      </p>
      <p className="mt-4 text-muted-foreground leading-relaxed" lang={locale}>
        {t(locale, "aboutJourney")}
      </p>

      <section className="mt-12 border-t border-border pt-8" aria-label="Contact">
        <p className="text-sm font-medium text-foreground" lang={locale}>
          {t(locale, "aboutContactLabel")}
        </p>
        <p className="mt-2">
          <Link
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground underline decoration-muted-foreground/40 underline-offset-2 transition hover:text-foreground hover:decoration-foreground/50"
            lang={locale}
          >
            {t(locale, "aboutInstagram")}
          </Link>
        </p>
      </section>
    </div>
  );
}
