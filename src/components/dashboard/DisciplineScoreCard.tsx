import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { getLabel, type LabelKey, type Locale } from "@/lib/constants/labels";

interface DisciplineScoreCardProps {
  locale: Locale;
  score: number;
}

function getSubtextKey(score: number): LabelKey {
  if (score >= 80) return "excellentDiscipline";
  if (score >= 60) return "goodControl";
  if (score >= 40) return "needsImprovement";
  return "spendingTooAggressive";
}

export function DisciplineScoreCard({ locale, score }: DisciplineScoreCardProps) {
  const subtextKey = getSubtextKey(score);
  const isPositive = score >= 60;
  const isNegative = score < 40;

  return (
    <Card
      className={
        isPositive
          ? "card-gradient border-emerald/20 bg-card/95 shadow-sm transition-all duration-300 hover:shadow-md hover:scale-[1.01]"
          : isNegative
            ? "card-gradient border-red-600/20 bg-card/95 shadow-sm transition-all duration-300 hover:shadow-md hover:scale-[1.01]"
            : "card-gradient border-gold/30 bg-card/95 shadow-sm transition-all duration-300 hover:shadow-md hover:scale-[1.01]"
      }
    >
      <CardHeader className="pb-2">
        <p className="text-sm font-medium text-muted-foreground">
          {getLabel("disciplineScore", locale)}
        </p>
      </CardHeader>
      <CardContent className="space-y-1">
        <p
          className={`text-3xl font-bold tabular-nums ${
            isPositive ? "text-emerald-dark" : isNegative ? "text-red-600" : "text-gold-muted"
          }`}
        >
          {score}
        </p>
        <p className="text-sm text-muted-foreground">{getLabel(subtextKey, locale)}</p>
      </CardContent>
    </Card>
  );
}
