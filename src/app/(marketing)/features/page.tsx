import { getLocaleFromCookie } from "@/app/actions/locale";
import { t, type Locale, type TranslationKey } from "@/lib/i18n/translations";
import { cn } from "@/lib/utils";

const sections: { id: string; titleKey: TranslationKey; descKey: TranslationKey; mockKey: TranslationKey }[] = [
  { id: "capture", titleKey: "featureCapture", descKey: "featureCaptureLongDesc", mockKey: "featureCaptureMock" },
  { id: "clarity", titleKey: "featureClarity", descKey: "featureClarityLongDesc", mockKey: "featureClarityMock" },
  { id: "discipline", titleKey: "featureDiscipline", descKey: "featureDisciplineLongDesc", mockKey: "featureDisciplineMock" },
  { id: "privacy", titleKey: "featurePrivacyTitle", descKey: "featurePrivacyDesc", mockKey: "featurePrivacyMock" },
];

export default async function FeaturesPage() {
  const locale = await getLocaleFromCookie();
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-2xl font-semibold text-foreground sm:text-3xl">
        {t(locale, "featuresPageTitle")}
      </h1>
      <p className="mt-2 text-muted-foreground">
        {t(locale, "featuresPageSubtitle")}
      </p>
      <div className="mt-12 space-y-12">
        {sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className={cn(
              "rounded-xl border border-border/60 bg-card p-6 shadow-sm",
              "animate-in slide-in-from-bottom-2 duration-500"
            )}
          >
            <h2 className="text-lg font-semibold text-foreground">
              {t(locale, section.titleKey)}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              {t(locale, section.descKey)}
            </p>
            <div className="mt-4 rounded-lg border border-border/50 bg-muted/30 px-4 py-3 font-mono text-xs text-muted-foreground">
              {t(locale, section.mockKey)}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
