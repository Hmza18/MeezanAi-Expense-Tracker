import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { getLocaleFromCookie } from "@/app/actions/locale";
import { StartFlowClient } from "@/components/start/StartFlowClient";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/locale/LanguageSwitcher";
import { getLabel } from "@/lib/constants/labels";
import type { User } from "@supabase/supabase-js";

export default async function StartPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const locale = await getLocaleFromCookie();
  let categories: { id: string; slug: string; name_en: string; name_ar: string | null; type: string }[] = [];
  if (user) {
    const { data } = await supabase
      .from("categories")
      .select("id, slug, name_en, name_ar, type")
      .order("sort_order");
    categories = data ?? [];
  }

  return (
    <main className="page-gradient min-h-screen flex flex-col p-4 md:p-8">
      <div className="absolute top-4 start-4 end-4 flex items-center justify-between animate-in fade-in duration-300">
        <Button asChild variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
          <Link href="/">{getLabel("backToLanding", locale)}</Link>
        </Button>
        <LanguageSwitcher currentLocale={locale} />
      </div>
      <div className="flex-1 flex flex-col items-center justify-center mx-auto w-full max-w-2xl animate-entrance">
        <StartFlowClient locale={locale} user={user} categories={categories} />
      </div>
    </main>
  );
}
