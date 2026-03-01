import { createClient } from "@/lib/supabase/server";
import { getLocaleFromCookie } from "@/app/actions/locale";
import { SiteLayout } from "@/components/site/SiteLayout";

export default async function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let user = null;
  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    const supabase = await createClient();
    const { data: { user: u } } = await supabase.auth.getUser();
    user = u;
  }
  const locale = await getLocaleFromCookie();
  return <SiteLayout user={user} locale={locale}>{children}</SiteLayout>;
}
