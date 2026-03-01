import { AppNav } from "./AppNav";
import type { Locale } from "@/lib/constants/labels";

export function AppLayout({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  return (
    <main className="page-gradient min-h-screen p-4 md:p-8">
      <div className="mx-auto max-w-4xl space-y-6 animate-entrance">
        <AppNav locale={locale} />
        {children}
      </div>
    </main>
  );
}
