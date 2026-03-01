"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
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
import { TransactionEditModal } from "./TransactionEditModal";
import { Pencil, Trash2 } from "lucide-react";

interface TransactionTableProps {
  locale: Locale;
  initialTransactions: TransactionRow[];
  categories: { id: string; slug: string; name_en: string; name_ar: string | null; type?: string }[];
}

function formatBHD(n: number): string {
  return Number(n).toFixed(3) + " BHD";
}

function formatDate(s: string, locale: Locale): string {
  return new Date(s + "Z").toLocaleDateString(locale === "ar" ? "ar-BH" : "en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function categoryDisplayName(
  c: { name_en: string; name_ar: string | null },
  locale: Locale
): string {
  return locale === "ar" && c.name_ar ? c.name_ar : c.name_en;
}

function fetchTransactions(params: URLSearchParams): Promise<TransactionRow[]> {
  return fetch(`/api/transactions?${params}`).then((res) => res.json()).then((data) => (Array.isArray(data) ? data : []));
}

export function TransactionTable({
  locale,
  initialTransactions,
  categories,
}: TransactionTableProps) {
  const router = useRouter();
  const [transactions, setTransactions] = useState<TransactionRow[]>(initialTransactions);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [loading, setLoading] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<TransactionRow | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const deleteDialogRef = useRef<HTMLDialogElement>(null);

  const params = () => {
    const p = new URLSearchParams();
    if (from) p.set("from", from);
    if (to) p.set("to", to);
    if (typeFilter === "income" || typeFilter === "expense") p.set("type", typeFilter);
    if (categoryFilter !== "all") p.set("category_slug", categoryFilter);
    return p;
  };

  useEffect(() => {
    if (params().toString() === "") {
      setTransactions(initialTransactions);
      return;
    }
    setLoading(true);
    fetchTransactions(params()).then(setTransactions).finally(() => setLoading(false));
  }, [from, to, typeFilter, categoryFilter, initialTransactions]);

  useEffect(() => {
    if (deleteConfirmId) deleteDialogRef.current?.showModal();
    else deleteDialogRef.current?.close();
  }, [deleteConfirmId]);

  async function refetch() {
    setLoading(true);
    const data = await fetchTransactions(params());
    setTransactions(data);
    setLoading(false);
    router.refresh();
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/transactions/${id}`, { method: "DELETE" });
    if (!res.ok) return;
    setDeleteConfirmId(null);
    await refetch();
  }

  const categoryMap = new Map(
    categories.map((c) => [c.slug, categoryDisplayName(c, locale)])
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-4 rounded-xl border border-border/60 bg-card/80 p-4 shadow-sm transition-shadow duration-300">
        <div className="space-y-1">
          <Label className="text-xs">{getLabel("from", locale)}</Label>
          <Input
            type="date"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
          />
        </div>
        <div className="space-y-1">
          <Label className="text-xs">{getLabel("to", locale)}</Label>
          <Input
            type="date"
            value={to}
            onChange={(e) => setTo(e.target.value)}
          />
        </div>
        <div className="space-y-1">
          <Label className="text-xs">{getLabel("type", locale)}</Label>
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{getLabel("all", locale)}</SelectItem>
              <SelectItem value="income">{getLabel("income", locale)}</SelectItem>
              <SelectItem value="expense">{getLabel("expense", locale)}</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1">
          <Label className="text-xs">{getLabel("category", locale)}</Label>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-[160px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{getLabel("all", locale)}</SelectItem>
              {categories.map((c) => (
                <SelectItem key={c.id} value={c.slug}>
                  {categoryDisplayName(c, locale)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border/60 bg-card/80 shadow-sm">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="px-4 py-3 text-left font-medium">{getLabel("date", locale)}</th>
              <th className="px-4 py-3 text-left font-medium">{getLabel("type", locale)}</th>
              <th className="px-4 py-3 text-right font-medium">{getLabel("amount", locale)}</th>
              <th className="px-4 py-3 text-left font-medium">{getLabel("category", locale)}</th>
              <th className="px-4 py-3 text-left font-medium">{getLabel("merchant", locale)}</th>
              <th className="px-4 py-3 text-left font-medium">{getLabel("note", locale)}</th>
              <th className="px-4 py-3 text-right font-medium" aria-label="Actions">
                {locale === "ar" ? "إجراءات" : "Actions"}
              </th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-muted-foreground">
                  {getLabel("loading", locale)}
                </td>
              </tr>
            ) : transactions.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-muted-foreground">
                  {getLabel("noTransactions", locale)}
                </td>
              </tr>
            ) : (
              transactions.map((t) => (
                <tr
                  key={t.id}
                  className="border-b border-border/50 transition-colors duration-200 hover:bg-muted/30"
                >
                  <td className="px-4 py-2">{formatDate(t.date_iso, locale)}</td>
                  <td className="px-4 py-2">
                    <span
                      className={
                        t.type === "income"
                          ? "text-emerald-dark"
                          : "text-red-600"
                      }
                    >
                      {t.type === "income" ? getLabel("income", locale) : getLabel("expense", locale)}
                    </span>
                  </td>
                  <td className="px-4 py-2 text-right font-medium">
                    {formatBHD(Number(t.amount_bhd))}
                  </td>
                  <td className="px-4 py-2">
                    {categoryMap.get(t.category_slug ?? "") ?? t.category_slug ?? "—"}
                  </td>
                  <td className="px-4 py-2 text-muted-foreground">
                    {t.merchant ?? "—"}
                  </td>
                  <td className="max-w-[200px] truncate px-4 py-2 text-muted-foreground">
                    {t.note ?? "—"}
                  </td>
                  <td className="px-4 py-2 text-right">
                    <div className="flex justify-end gap-1">
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground"
                        onClick={() => setEditingTransaction(t)}
                        aria-label={locale === "ar" ? "تعديل" : "Edit"}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0 text-muted-foreground hover:text-[#dc2626]"
                        onClick={() => setDeleteConfirmId(t.id)}
                        aria-label={locale === "ar" ? "حذف" : "Delete"}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {editingTransaction && (
        <TransactionEditModal
          locale={locale}
          transaction={editingTransaction}
          categories={categories as { id: string; slug: string; name_en: string; name_ar: string | null; type: string }[]}
          onClose={() => setEditingTransaction(null)}
          onSaved={() => refetch()}
        />
      )}

      <dialog
        ref={deleteDialogRef}
        className="rounded-2xl border border-border/60 bg-card shadow-lg backdrop:bg-black/40 p-6 max-w-sm"
        onCancel={() => setDeleteConfirmId(null)}
      >
        <p className="text-foreground mb-4">
          {locale === "ar" ? "هل أنت متأكد من الحذف؟" : "Are you sure you want to delete this transaction?"}
        </p>
        <div className="flex gap-2 justify-end">
          <Button type="button" variant="outline" onClick={() => setDeleteConfirmId(null)}>
            {locale === "ar" ? "إلغاء" : "Cancel"}
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={() => deleteConfirmId && handleDelete(deleteConfirmId)}
          >
            {locale === "ar" ? "حذف" : "Delete"}
          </Button>
        </div>
      </dialog>
    </div>
  );
}
