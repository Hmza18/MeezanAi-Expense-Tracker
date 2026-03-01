export const CATEGORY_SLUGS = [
  "food",
  "transport",
  "shopping",
  "bills",
  "health",
  "other_expense",
  "salary",
  "freelance",
  "other_income",
] as const;

export type CategorySlug = (typeof CATEGORY_SLUGS)[number];

export const CATEGORY_SLUG_SET = new Set<string>(CATEGORY_SLUGS);

export function isValidCategorySlug(slug: string): slug is CategorySlug {
  return CATEGORY_SLUG_SET.has(slug);
}

/** Display names for category slugs. Used in insights when categories table is not in context. */
export const CATEGORY_LABEL_EN: Record<string, string> = {
  food: "Food",
  transport: "Transport",
  shopping: "Shopping",
  bills: "Bills",
  health: "Health",
  other_expense: "Other",
  salary: "Salary",
  freelance: "Freelance",
  other_income: "Other income",
};

export const CATEGORY_LABEL_AR: Record<string, string> = {
  food: "الطعام",
  transport: "المواصلات",
  shopping: "التسوق",
  bills: "الفواتير",
  health: "الصحة",
  other_expense: "أخرى",
  salary: "الراتب",
  freelance: "عمل حر",
  other_income: "دخل آخر",
};
