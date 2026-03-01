import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import type { User } from "@supabase/supabase-js";
import type { Locale } from "@/lib/i18n/translations";

export function SiteLayout({
  user,
  locale,
  children,
}: {
  user: User | null;
  locale: Locale;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar user={user} locale={locale} />
      <main className="flex-1">{children}</main>
      <Footer locale={locale} />
    </div>
  );
}
