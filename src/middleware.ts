import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

const protectedPaths = ["/dashboard", "/add", "/transactions"];
const authPaths = ["/login"];

export async function middleware(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("[middleware] Supabase env vars missing, skipping auth check for path:", request.nextUrl.pathname);
    }
    return NextResponse.next({ request });
  }

  let response = NextResponse.next({ request });
  const supabase = createServerClient(url, key, {
    cookies: {
      get(name: string) {
        return request.cookies.get(name)?.value;
      },
      set(name: string, value: string, options: Record<string, unknown>) {
        response = NextResponse.next({ request });
        response.cookies.set({ name, value, ...options });
        if (process.env.NODE_ENV !== "production") {
          console.log("[middleware] set auth cookie", {
            name,
            hasValue: Boolean(value),
            path: request.nextUrl.pathname,
          });
        }
      },
      remove(name: string, options: Record<string, unknown>) {
        response = NextResponse.next({ request });
        response.cookies.set({ name, value: "", ...options });
        if (process.env.NODE_ENV !== "production") {
          console.log("[middleware] removed auth cookie", {
            name,
            path: request.nextUrl.pathname,
          });
        }
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();
  const pathname = request.nextUrl.pathname;
  const isProtected = protectedPaths.some((p) => pathname.startsWith(p));
  const isAuthPage = authPaths.some((p) => pathname.startsWith(p));

  if (process.env.NODE_ENV !== "production") {
    console.log("[middleware] request", {
      pathname,
      isProtected,
      isAuthPage,
      isAuthenticated: Boolean(user),
    });
  }

  if (isProtected && !user) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  if (isAuthPage && user) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|api).*)"],
};
