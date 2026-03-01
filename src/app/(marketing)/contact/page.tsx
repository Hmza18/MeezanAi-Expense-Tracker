"use client";

import { Button } from "@/components/ui/button";
import { useT } from "@/components/locale/LocaleProvider";
import { cn } from "@/lib/utils";

const mailto = "mailto:support@meezan.app";

export default function ContactPage() {
  const t = useT();
  return (
    <div className="mx-auto max-w-xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-2xl font-semibold text-foreground sm:text-3xl">
        {t("contactTitle")}
      </h1>
      <p className="mt-2 text-muted-foreground">
        {t("contactSubtitle")}
      </p>
      <form
        className="mt-8 space-y-4"
        onSubmit={(e) => e.preventDefault()}
        aria-label={t("contactFormAria")}
      >
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-foreground">
            {t("contactName")}
          </label>
          <input
            id="contact-name"
            type="text"
            className={cn(
              "mt-1 w-full rounded-xl border border-border bg-card px-4 py-2.5 text-sm text-foreground",
              "placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            )}
            placeholder={t("contactNamePlaceholder")}
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-foreground">
            {t("contactEmail")}
          </label>
          <input
            id="contact-email"
            type="email"
            className={cn(
              "mt-1 w-full rounded-xl border border-border bg-card px-4 py-2.5 text-sm text-foreground",
              "placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            )}
            placeholder={t("contactEmailPlaceholder")}
          />
        </div>
        <div>
          <label htmlFor="contact-message" className="block text-sm font-medium text-foreground">
            {t("contactMessage")}
          </label>
          <textarea
            id="contact-message"
            rows={4}
            className={cn(
              "mt-1 w-full rounded-xl border border-border bg-card px-4 py-2.5 text-sm text-foreground",
              "placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            )}
            placeholder={t("contactMessagePlaceholder")}
          />
        </div>
        <p className="text-sm text-muted-foreground">
          {t("contactFormNote")}
        </p>
        <Button asChild>
          <a href={mailto}>{t("emailUs")}</a>
        </Button>
      </form>
    </div>
  );
}
