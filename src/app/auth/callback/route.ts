import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");
  const requestId = Math.random().toString(36).slice(2, 10);

  let response = NextResponse.redirect(new URL("/dashboard", requestUrl.origin));

  if (!code) {
    if (process.env.NODE_ENV !== "production") {
      console.error("[auth/callback] Missing `code` search param", {
        requestId,
        url: requestUrl.toString(),
      });
    }
    response = NextResponse.redirect(new URL("/login?error=oauth", requestUrl.origin));
    return response;
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    if (process.env.NODE_ENV !== "production") {
      console.error("[auth/callback] Missing Supabase env vars", { requestId });
    }
    return NextResponse.redirect(new URL("/login?error=oauth", requestUrl.origin));
  }

  const cookieStore = await cookies();

  const supabase = createServerClient(url, key, {
    cookies: {
      get(name: string) {
        return cookieStore.get(name)?.value;
      },
      set(name: string, value: string, options: Record<string, unknown>) {
        response.cookies.set({ name, value, ...options });
      },
      remove(name: string, options: Record<string, unknown>) {
        response.cookies.set({ name, value: "", ...options });
      },
    },
  });

  const { error } = await supabase.auth.exchangeCodeForSession(code);

  if (error) {
    if (process.env.NODE_ENV !== "production") {
      console.error("[auth/callback] exchangeCodeForSession error", {
        requestId,
        error,
      });
    }
    response = NextResponse.redirect(new URL("/login?error=oauth", requestUrl.origin));
  } else if (process.env.NODE_ENV !== "production") {
    console.log("[auth/callback] Successfully exchanged code for session", {
      requestId,
    });
  }

  return response;
}

