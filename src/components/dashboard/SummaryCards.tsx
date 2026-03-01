import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { getLabel, type Locale } from "@/lib/constants/labels";

interface SummaryCardsProps {
  locale: Locale;
  totalIncome: number;
  totalExpense: number;
  balance: number;
}

function formatBHD(value: number): string {
  return value.toFixed(3) + " BHD";
}

export function SummaryCards({
  locale,
  totalIncome,
  totalExpense,
  balance,
}: SummaryCardsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card className="card-gradient border-emerald/20 bg-card/95 shadow-sm transition-all duration-300 hover:shadow-md hover:scale-[1.01]">
        <CardHeader className="pb-2">
          <p className="text-sm font-medium text-muted-foreground">
            {getLabel("totalIncome", locale)}
          </p>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-semibold text-emerald-dark">
            {formatBHD(totalIncome)}
          </p>
        </CardContent>
      </Card>
      <Card className="card-gradient border-red-600/20 bg-card/95 shadow-sm transition-all duration-300 hover:shadow-md hover:scale-[1.01]">
        <CardHeader className="pb-2">
          <p className="text-sm font-medium text-muted-foreground">
            {getLabel("totalExpense", locale)}
          </p>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-semibold text-red-600">
            {formatBHD(totalExpense)}
          </p>
        </CardContent>
      </Card>
      <Card className="card-gradient border-gold/30 bg-card/95 shadow-sm transition-all duration-300 hover:shadow-md hover:scale-[1.01]">
        <CardHeader className="pb-2">
          <p className="text-sm font-medium text-muted-foreground">
            {getLabel("balance", locale)}
          </p>
        </CardHeader>
        <CardContent>
          <p
            className={`text-2xl font-semibold ${
              balance >= 0 ? "text-gold-muted" : "text-red-600"
            }`}
          >
            {formatBHD(balance)}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
