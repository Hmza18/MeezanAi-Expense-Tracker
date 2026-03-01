export type TransactionType = "income" | "expense";

export interface ParsedTransaction {
  type: TransactionType;
  amount_bhd: number;
  original_amount_text: string;
  category: string;
  merchant?: string | null;
  note?: string | null;
  date_iso: string;
  confidence: number;
}

export interface TransactionRow {
  id: string;
  user_id: string;
  type: TransactionType;
  amount_bhd: number;
  original_amount_text: string | null;
  category_id: string | null;
  category_slug: string | null;
  merchant: string | null;
  note: string | null;
  date_iso: string;
  created_at: string;
  updated_at: string;
}

export interface CategoryRow {
  id: string;
  slug: string;
  name_en: string;
  name_ar: string | null;
  type: TransactionType;
  sort_order: number;
}
