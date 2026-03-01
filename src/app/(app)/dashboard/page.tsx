import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { getLocaleFromCookie } from "@/app/actions/locale";
import { SummaryCards } from "@/components/dashboard/SummaryCards";
import { DisciplineScoreCard } from "@/components/dashboard/DisciplineScoreCard";
import { MonthlyInsightCard } from "@/components/dashboard/MonthlyInsightCard";
import { getSummary, getDisciplineScore, getMonthlyInsight, getTransactionCount } from "@/lib/summary";
import { getLabel } from "@/lib/constants/labels";
import { Button } from "@/components/ui/button";
import { DebugPanel } from "@/components/app/DebugPanel";
import { AddTransactionClient } from "@/components/add/AddTransactionClient";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const locale = await getLocaleFromCookie();
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const from = `${y}-${m}-01`;
  const to = `${y}-${m}-${String(now.getDate()).padStart(2, "0")}`;

  const [summary, insight, transactionCount, categoriesResult] = await Promise.all([
    getSummary(from, to),
    getMonthlyInsight(from, to),
    getTransactionCount(from, to),
    supabase
      .from("categories")
      .select("id, slug, name_en, name_ar, type")
      .order("sort_order"),
  ]);
  const totalIncome = summary?.total_income ?? 0;
  const totalExpense = summary?.total_expense ?? 0;
  const balance = summary?.balance ?? 0;
  const disciplineScore = getDisciplineScore(summary ?? null);
  const categories = categoriesResult.data ?? [];

  return (
    <>
      <section className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-lg font-medium text-foreground">
            {getLabel("dashboard", locale)}
          </h2>
          <Button asChild variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
            <Link href="/">{getLabel("backToLanding", locale)}</Link>
          </Button>
        </div>
        <SummaryCards
          locale={locale}
          totalIncome={totalIncome}
          totalExpense={totalExpense}
          balance={balance}
        />
        <DisciplineScoreCard locale={locale} score={disciplineScore} />
        <MonthlyInsightCard locale={locale} insight={insight ?? null} transactionCount={transactionCount} />
        <div className="pt-4">
          <AddTransactionClient locale={locale} categories={categories} />
        </div>
      </section>
      <DebugPanel userId={user.id} locale={locale} />
    </>
  );
}
