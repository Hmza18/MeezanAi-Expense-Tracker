"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getLabel, type Locale } from "@/lib/constants/labels";
import type { ParsedTransaction } from "@/types/transaction";

interface ParsedPreviewProps {
  locale: Locale;
  data: ParsedTransaction;
  categories: { id: string; slug: string; name_en: string; name_ar: string | null; type: string }[];
  onSave: (payload: {
    type: "income" | "expense";
    amount_bhd: number;
    date_iso: string;
    category_slug: string;
    merchant?: string;
    note?: string;
    original_amount_text?: string;
  }) => Promise<void>;
  saving: boolean;
}

function categoryName(c: { name_en: string; name_ar: string | null }, locale: Locale): string {
  return locale === "ar" && c.name_ar ? c.name_ar : c.name_en;
}

export function ParsedPreview({
  locale,
  data,
  categories,
  onSave,
  saving,
}: ParsedPreviewProps) {
  const [type, setType] = useState<"income" | "expense">(data.type);
  const [amountBhd, setAmountBhd] = useState(String(data.amount_bhd));
  const [categorySlug, setCategorySlug] = useState(data.category);
  const [dateIso, setDateIso] = useState(data.date_iso);
  const [merchant, setMerchant] = useState(data.merchant ?? "");
  const [note, setNote] = useState(data.note ?? "");
  const [categorySearch, setCategorySearch] = useState("");

  const filteredByType = categories.filter((c) => c.type === type);
  const filteredCategories = categorySearch.trim()
    ? filteredByType.filter((c) =>
        categoryName(c, locale).toLowerCase().includes(categorySearch.trim().toLowerCase())
      )
    : filteredByType;
  const amountNum = Number(amountBhd);
  const amountValid = !Number.isNaN(amountNum) && amountNum >= 0;
  const dateValid = /^\d{4}-\d{2}-\d{2}$/.test(dateIso);
  const isValid =
    type &&
    amountValid &&
    categorySlug &&
    dateValid;
  const validationErrors: string[] = [];
  if (amountBhd !== "" && !amountValid) validationErrors.push("Amount must be ≥ 0");
  if (dateIso && !dateValid) validationErrors.push("Date must be YYYY-MM-DD");

  async function handleSave() {
    if (!isValid || saving) return;
    await onSave({
      type,
      amount_bhd: Number(amountBhd),
      date_iso: dateIso,
      category_slug: categorySlug,
      merchant: merchant.trim() || undefined,
      note: note.trim() || undefined,
      original_amount_text: data.original_amount_text,
    });
  }

  return (
    <Card className="card-gradient border-gold/20 bg-card/95 shadow-sm transition-shadow duration-300 hover:shadow-md">
      <CardHeader className="pb-2">
        <p className="text-sm font-medium text-muted-foreground">
          {getLabel("previewConfirm", locale)}
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>{getLabel("type", locale)}</Label>
            <Select
              value={type}
              onValueChange={(v) => {
                setType(v as "income" | "expense");
                if (!filteredCategories.some((c) => c.slug === categorySlug)) {
                  setCategorySlug(
                    filteredCategories[0]?.slug ?? "other_expense"
                  );
                }
              }}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="expense">{getLabel("expense", locale)}</SelectItem>
                <SelectItem value="income">{getLabel("income", locale)}</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>{getLabel("amount", locale)}</Label>
            <Input
              type="number"
              step="0.001"
              min="0"
              value={amountBhd}
              onChange={(e) => setAmountBhd(e.target.value)}
              disabled={saving}
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label>{getLabel("category", locale)}</Label>
          <Input
            placeholder={locale === "ar" ? "بحث…" : "Search…"}
            value={categorySearch}
            onChange={(e) => setCategorySearch(e.target.value)}
            disabled={saving}
            className="mb-1"
          />
          <Select
            value={filteredCategories.some((c) => c.slug === categorySlug) ? categorySlug : filteredCategories[0]?.slug ?? categorySlug}
            onValueChange={setCategorySlug}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {filteredCategories.map((c) => (
                <SelectItem key={c.id} value={c.slug}>
                  {categoryName(c, locale)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>{getLabel("date", locale)}</Label>
          <Input
            type="date"
            value={dateIso}
            onChange={(e) => setDateIso(e.target.value)}
            disabled={saving}
          />
        </div>
        <div className="space-y-2">
          <Label>{getLabel("merchantOptional", locale)}</Label>
          <Input
            value={merchant}
            onChange={(e) => setMerchant(e.target.value)}
            placeholder={getLabel("merchantName", locale)}
            disabled={saving}
          />
        </div>
        <div className="space-y-2">
          <Label>{getLabel("note", locale)}</Label>
          <Input
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={getLabel("notePlaceholder", locale)}
            disabled={saving}
          />
        </div>
        {validationErrors.length > 0 && (
          <p className="text-xs text-[#dc2626]" role="alert">
            {validationErrors.join(" · ")}
          </p>
        )}
        <Button
          onClick={handleSave}
          disabled={!isValid || saving}
          className="w-full transition-all duration-200 hover:scale-[1.02]"
        >
          {saving ? "..." : getLabel("save", locale)}
        </Button>
      </CardContent>
    </Card>
  );
}
