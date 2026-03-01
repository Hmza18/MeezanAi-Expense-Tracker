import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { getLocaleFromCookie } from "@/app/actions/locale";
import { TransactionTable } from "@/components/transactions/TransactionTable";
import { Button } from "@/components/ui/button";
import { SignOutButton } from "@/components/auth/SignOutButton";
import { LanguageSwitcher } from "@/components/locale/LanguageSwitcher";
import { getLabel } from "@/lib/constants/labels";

export default async function TransactionsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const locale = await getLocaleFromCookie();
  const { data: transactions } = await supabase
    .from("transactions")
    .select("*")
    .eq("user_id", user.id)
    .order("date_iso", { ascending: false })
    .order("created_at", { ascending: false })
    .limit(100);

  const { data: categories } = await supabase
    .from("categories")
    .select("id, slug, name_en, name_ar, type");

  return (
    <main className="page-gradient min-h-screen p-4 md:p-8">
      <div className="mx-auto max-w-5xl space-y-6 animate-entrance">
        <header className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border/50 bg-card/60 px-4 py-3 shadow-sm backdrop-blur-sm">
          <h1 className="text-xl font-semibold text-foreground">
            {getLabel("transactions", locale)}
          </h1>
          <nav className="flex items-center gap-2">
            <LanguageSwitcher currentLocale={locale} />
            <Button asChild variant="outline" size="sm">
              <Link href="/dashboard">{getLabel("dashboard", locale)}</Link>
            </Button>
            <Button asChild size="sm">
              <Link href="/add">{getLabel("addTransaction", locale)}</Link>
            </Button>
            <SignOutButton locale={locale} />
          </nav>
        </header>
        <TransactionTable
          locale={locale}
          initialTransactions={(transactions ?? []) as import("@/types/transaction").TransactionRow[]}
          categories={categories ?? []}
        />
      </div>
    </main>
  );
}
