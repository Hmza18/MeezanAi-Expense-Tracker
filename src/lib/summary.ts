import { createClient } from "@/lib/supabase/server";

export type SummaryResult = {
  total_income: number;
  total_expense: number;
  balance: number;
};

export async function getSummary(from: string, to: string): Promise<SummaryResult | null> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: rows, error } = await supabase
    .from("transactions")
    .select("type, amount_bhd")
    .eq("user_id", user.id)
    .gte("date_iso", from)
    .lte("date_iso", to);

  if (error) return null;

  let total_income = 0;
  let total_expense = 0;
  for (const r of rows ?? []) {
    const amount = Number(r.amount_bhd);
    if (r.type === "income") total_income += amount;
    else total_expense += amount;
  }

  return {
    total_income: Math.round(total_income * 1000) / 1000,
    total_expense: Math.round(total_expense * 1000) / 1000,
    balance: Math.round((total_income - total_expense) * 1000) / 1000,
  };
}

export async function getTransactionCount(from: string, to: string): Promise<number> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return 0;

  const { count, error } = await supabase
    .from("transactions")
    .select("*", { count: "exact", head: true })
    .eq("user_id", user.id)
    .gte("date_iso", from)
    .lte("date_iso", to);

  if (error) return 0;
  return count ?? 0;
}

/**
 * Discipline Score 0–100 from current month summary.
 * Formula: savings rate = (income - expense) / income; score = savings rate × 100, capped 0–100.
 * If income is 0, score is 0.
 */
export function getDisciplineScore(summary: SummaryResult | null): number {
  if (!summary || summary.total_income <= 0) return 0;
  const savingsRate = (summary.total_income - summary.total_expense) / summary.total_income;
  const base = savingsRate * 100;
  return Math.round(Math.min(100, Math.max(0, base)));
}

export type MonthlyInsightResult = {
  topCategorySlug: string | null;
  topCategoryPct: number | null;
  savingsRatePct: number | null;
  vsLastMonthPct: number | null;
};

/**
 * Analyzes current month and previous month transactions for text-based insights.
 * Uses existing transaction data only; no schema or API changes.
 */
export async function getMonthlyInsight(
  currentFrom: string,
  currentTo: string
): Promise<MonthlyInsightResult | null> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: currentRows, error: currentError } = await supabase
    .from("transactions")
    .select("type, amount_bhd, category_slug")
    .eq("user_id", user.id)
    .gte("date_iso", currentFrom)
    .lte("date_iso", currentTo);

  if (currentError) return null;

  let currentIncome = 0;
  let currentExpense = 0;
  const categoryTotals: Record<string, number> = {};
  for (const r of currentRows ?? []) {
    const amount = Number(r.amount_bhd);
    if (r.type === "income") {
      currentIncome += amount;
    } else {
      currentExpense += amount;
      const slug = (r.category_slug ?? "other_expense") as string;
      categoryTotals[slug] = (categoryTotals[slug] ?? 0) + amount;
    }
  }

  const topSlug =
    Object.keys(categoryTotals).length > 0
      ? Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0]
      : null;
  const topCategorySlug = topSlug ? topSlug[0] : null;
  const topCategoryPct =
    topSlug && currentExpense > 0 ? Math.round((topSlug[1] / currentExpense) * 100) : null;
  const savingsRatePct =
    currentIncome > 0
      ? Math.round(((currentIncome - currentExpense) / currentIncome) * 100)
      : null;

  const [y, m] = currentFrom.split("-").map(Number);
  const prevMonth = m === 1 ? 12 : m - 1;
  const prevYear = m === 1 ? y - 1 : y;
  const lastFrom = `${prevYear}-${String(prevMonth).padStart(2, "0")}-01`;
  const lastTo = `${prevYear}-${String(prevMonth).padStart(2, "0")}-${new Date(prevYear, prevMonth, 0).getDate()}`;

  const { data: lastRows, error: lastError } = await supabase
    .from("transactions")
    .select("type, amount_bhd")
    .eq("user_id", user.id)
    .gte("date_iso", lastFrom)
    .lte("date_iso", lastTo);

  let vsLastMonthPct: number | null = null;
  if (!lastError && lastRows && lastRows.length > 0) {
    let lastExpense = 0;
    for (const r of lastRows) {
      if (r.type !== "income") lastExpense += Number(r.amount_bhd);
    }
    if (lastExpense > 0) {
      vsLastMonthPct = Math.round(((currentExpense - lastExpense) / lastExpense) * 100);
    }
  }

  return {
    topCategorySlug,
    topCategoryPct,
    savingsRatePct,
    vsLastMonthPct,
  };
}
