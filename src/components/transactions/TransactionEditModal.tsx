"use client";

import { useState, useEffect, useRef } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { getLabel, type Locale } from "@/lib/constants/labels";
import type { TransactionRow } from "@/types/transaction";

interface TransactionEditModalProps {
  locale: Locale;
  transaction: TransactionRow;
  categories: { id: string; slug: string; name_en: string; name_ar: string | null; type: string }[];
  onClose: () => void;
  onSaved: () => void;
}

function categoryName(
  c: { name_en: string; name_ar: string | null },
  locale: Locale
): string {
  return locale === "ar" && c.name_ar ? c.name_ar : c.name_en;
}

export function TransactionEditModal({
  locale,
  transaction,
  categories,
  onClose,
  onSaved,
}: TransactionEditModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [type, setType] = useState<"income" | "expense">(transaction.type);
  const [amountBhd, setAmountBhd] = useState(String(transaction.amount_bhd));
  const [categorySlug, setCategorySlug] = useState(transaction.category_slug ?? "");
  const [dateIso, setDateIso] = useState(transaction.date_iso);
  const [merchant, setMerchant] = useState(transaction.merchant ?? "");
  const [note, setNote] = useState(transaction.note ?? "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    const handleClose = () => onCloseRef.current();
    dialog?.addEventListener("close", handleClose);
    return () => {
      dialog?.removeEventListener("close", handleClose);
      dialog?.close();
    };
  }, []);

  const filteredCategories = categories.filter((c) => c.type === type);
  const amountNum = Number(amountBhd);
  const amountValid = !Number.isNaN(amountNum) && amountNum >= 0;
  const dateValid = /^\d{4}-\d{2}-\d{2}$/.test(dateIso);
  const isValid = type && amountValid && categorySlug && dateValid;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValid || saving) return;
    setError(null);
    setSaving(true);
    try {
      const res = await fetch(`/api/transactions/${transaction.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          amount_bhd: amountNum,
          date_iso: dateIso,
          category_slug: categorySlug,
          merchant: merchant.trim() || null,
          note: note.trim() || null,
        }),
      });
      if (!res.ok) {
        const data = await res.json();
        setError(data.error ?? getLabel("failedSave", locale));
        return;
      }
      onSaved();
      onClose();
    } catch {
      setError(getLabel("networkError", locale));
    } finally {
      setSaving(false);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      onCancel={onClose}
      className="rounded-2xl border border-border/60 bg-card shadow-lg backdrop:bg-black/40 p-0 w-full max-w-md"
    >
      <form onSubmit={handleSubmit} className="p-6 space-y-4">
        <h2 className="text-lg font-semibold text-foreground">
          {locale === "ar" ? "تعديل المعاملة" : "Edit transaction"}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>{getLabel("type", locale)}</Label>
            <Select
              value={type}
              onValueChange={(v) => {
                setType(v as "income" | "expense");
                if (!filteredCategories.some((c) => c.slug === categorySlug)) {
                  setCategorySlug(filteredCategories[0]?.slug ?? "other_expense");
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
          <Select value={categorySlug} onValueChange={setCategorySlug}>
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
        {error && (
          <p className="text-sm text-[#dc2626]" role="alert">
            {error}
          </p>
        )}
        <div className="flex gap-2 justify-end pt-2">
          <Button type="button" variant="outline" onClick={onClose} disabled={saving}>
            {locale === "ar" ? "إلغاء" : "Cancel"}
          </Button>
          <Button type="submit" disabled={!isValid || saving}>
            {saving ? "..." : getLabel("save", locale)}
          </Button>
        </div>
      </form>
    </dialog>
  );
}
