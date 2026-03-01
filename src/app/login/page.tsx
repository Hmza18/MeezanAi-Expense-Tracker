import Link from "next/link";
import { getLocaleFromCookie } from "@/app/actions/locale";
import { LoginForm } from "@/components/auth/LoginForm";
import { LanguageSwitcher } from "@/components/locale/LanguageSwitcher";
import { Button } from "@/components/ui/button";
import { getLabel } from "@/lib/constants/labels";

type Props = { searchParams: Promise<{ redirect?: string; error?: string }> };

export default async function LoginPage({ searchParams }: Props) {
  const locale = await getLocaleFromCookie();
  const { redirect, error } = await searchParams;
  const redirectTo = redirect && redirect.startsWith("/") ? redirect : "/dashboard";
  const initialError =
    error === "oauth" ? getLabel("googleSignInFailed", locale) : null;

  return (
    <main className="page-gradient min-h-screen flex flex-col items-center justify-center p-4">
      <div className="absolute top-4 start-4 end-4 flex items-center justify-between animate-in fade-in duration-300">
        <Button asChild variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
          <Link href="/">{getLabel("backToLanding", locale)}</Link>
        </Button>
        <LanguageSwitcher currentLocale={locale} />
      </div>
      <div className="animate-entrance">
        <LoginForm locale={locale} redirectTo={redirectTo} initialError={initialError} />
      </div>
    </main>
  );
}
