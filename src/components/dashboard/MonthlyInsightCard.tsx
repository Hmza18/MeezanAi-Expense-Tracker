import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { getLabel, type Locale } from "@/lib/constants/labels";
import { CATEGORY_LABEL_AR, CATEGORY_LABEL_EN } from "@/lib/constants/categories";
import type { MonthlyInsightResult } from "@/lib/summary";

interface MonthlyInsightCardProps {
  locale: Locale;
  insight: MonthlyInsightResult | null;
  transactionCount?: number;
}

function categoryDisplayName(slug: string, locale: Locale): string {
  const map = locale === "ar" ? CATEGORY_LABEL_AR : CATEGORY_LABEL_EN;
  return map[slug] ?? slug;
}

export function MonthlyInsightCard({ locale, insight, transactionCount = 0 }: MonthlyInsightCardProps) {
  const lines: string[] = [];
  if (insight?.topCategorySlug != null && insight?.topCategoryPct != null) {
    const label = getLabel("youSpentMostOn", locale)
      .replace("{category}", categoryDisplayName(insight.topCategorySlug, locale))
      .replace("{pct}", String(insight.topCategoryPct));
    lines.push(label);
  }
  if (insight?.savingsRatePct != null) {
    lines.push(getLabel("savingsRateThisMonth", locale).replace("{pct}", String(insight.savingsRatePct)));
  }
  lines.push(getLabel("transactionCountThisMonth", locale).replace("{count}", String(transactionCount)));
  if (insight?.vsLastMonthPct != null) {
    const key = insight.vsLastMonthPct >= 0 ? "spendingIncreased" : "spendingDecreased";
    const pct = Math.abs(insight.vsLastMonthPct);
    lines.push(getLabel(key, locale).replace("{pct}", String(pct)));
  }

  if (lines.length === 0) return null;

  return (
    <Card className="card-gradient border-border/60 bg-card/95 shadow-sm">
      <CardHeader className="pb-2">
        <p className="text-sm font-medium text-muted-foreground">
          {getLabel("monthlyInsight", locale)}
        </p>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2 text-sm text-foreground">
          {lines.map((line, i) => (
            <li key={i} className="leading-relaxed">
              {line}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
