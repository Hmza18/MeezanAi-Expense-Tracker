"use client";

import { Button } from "@/components/ui/button";
import { QUICK_ADD_TEMPLATES } from "@/lib/constants/quickAddTemplates";
import type { Locale } from "@/lib/constants/labels";

interface QuickAddButtonsProps {
  locale: Locale;
  onSelect: (phrase: string) => void;
  disabled?: boolean;
}

export function QuickAddButtons({ locale, onSelect, disabled }: QuickAddButtonsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {QUICK_ADD_TEMPLATES.map((t) => (
        <Button
          key={t.id}
          type="button"
          variant="outline"
          size="sm"
          disabled={disabled}
          onClick={() => onSelect(t.phrase)}
          className="text-xs h-8 border-border/60 bg-card/80 hover:bg-muted/50 transition-colors duration-200"
        >
          {locale === "ar" ? t.labelAr : t.labelEn}
        </Button>
      ))}
    </div>
  );
}
