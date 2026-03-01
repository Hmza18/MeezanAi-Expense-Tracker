"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { getLabel, type Locale } from "@/lib/constants/labels";

export function SignOutButton({ locale }: { locale: Locale }) {
  const router = useRouter();

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <Button variant="ghost" size="sm" onClick={handleSignOut} className="transition-colors duration-200">
      {getLabel("signOut", locale)}
    </Button>
  );
}
