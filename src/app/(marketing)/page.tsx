import { createClient } from "@/lib/supabase/server";
import { getLocaleFromCookie } from "@/app/actions/locale";
import { Hero } from "@/components/site/Hero";
import { FeatureGrid } from "@/components/site/FeatureGrid";
import { HowItWorks } from "@/components/site/HowItWorks";
import { TrustPrivacy } from "@/components/site/TrustPrivacy";
import { CtaSection } from "@/components/site/CtaSection";

export default async function LandingPage() {
  let user = null;
  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    const supabase = await createClient();
    const { data: { user: u } } = await supabase.auth.getUser();
    user = u;
  }
  const locale = await getLocaleFromCookie();

  return (
    <div className="bg-pattern-subtle min-h-screen">
      <Hero user={user} locale={locale} />
      <FeatureGrid locale={locale} />
      <HowItWorks locale={locale} />
      <TrustPrivacy locale={locale} />
      <CtaSection user={user} locale={locale} />
    </div>
  );
}
