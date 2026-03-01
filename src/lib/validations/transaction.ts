import { z } from "zod";
import { isValidCategorySlug } from "@/lib/constants/categories";

const CONFIDENCE_THRESHOLD = 0.5;

export const parsedTransactionSchema = z.object({
  type: z.enum(["income", "expense"]),
  amount_bhd: z.number().min(0).max(999_999.999),
  original_amount_text: z.string(),
  category: z.string().refine(isValidCategorySlug, "Invalid category slug"),
  merchant: z.string().nullable().optional(),
  note: z.string().nullable().optional(),
  date_iso: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Must be YYYY-MM-DD"),
  confidence: z.number().min(0).max(1),
});

export type ParsedTransactionSchema = z.infer<typeof parsedTransactionSchema>;

export const createTransactionSchema = z.object({
  type: z.enum(["income", "expense"]),
  amount_bhd: z.number().min(0).max(999_999.999),
  original_amount_text: z.string().optional(),
  category_id: z.string().uuid().optional(),
  category_slug: z.string().optional(),
  merchant: z.string().optional(),
  note: z.string().optional(),
  date_iso: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
}).refine(
  (data) => data.category_id != null || (data.category_slug != null && data.category_slug.length > 0),
  { message: "Provide category_id or category_slug", path: ["category_slug"] }
);

export type CreateTransactionSchema = z.infer<typeof createTransactionSchema>;

export const updateTransactionSchema = z.object({
  type: z.enum(["income", "expense"]).optional(),
  amount_bhd: z.number().min(0).max(999_999.999).optional(),
  original_amount_text: z.string().optional(),
  category_id: z.string().uuid().optional().nullable(),
  category_slug: z.string().optional(),
  merchant: z.string().optional().nullable(),
  note: z.string().optional().nullable(),
  date_iso: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
});

export type UpdateTransactionSchema = z.infer<typeof updateTransactionSchema>;

export function getConfidenceThreshold(): number {
  return CONFIDENCE_THRESHOLD;
}
