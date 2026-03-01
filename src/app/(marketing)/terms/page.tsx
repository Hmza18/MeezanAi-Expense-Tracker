import { getLocaleFromCookie } from "@/app/actions/locale";
import { t, type Locale } from "@/lib/i18n/translations";

export default async function TermsPage() {
  const locale = await getLocaleFromCookie();
  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-2xl font-semibold text-foreground sm:text-3xl">
        {t(locale, "termsTitle")}
      </h1>
      <p className="mt-4 text-muted-foreground leading-relaxed">
        {t(locale, "termsIntro")}
      </p>
      <p className="mt-4 text-muted-foreground leading-relaxed">
        {t(locale, "termsPrivacy")}
      </p>
    </div>
  );
}
