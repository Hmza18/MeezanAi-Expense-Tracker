"use server";

import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import type { Locale } from "@/lib/constants/labels";
import { LOCALE_COOKIE_NAME, parseLocale } from "@/lib/locale";

export async function setLocaleCookie(nextLocale: Locale, redirectPath: string = "/") {
  const cookieStore = await cookies();
  cookieStore.set(LOCALE_COOKIE_NAME, nextLocale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });
  redirect(redirectPath || "/");
}

export async function getLocaleFromCookie(): Promise<Locale> {
  const cookieStore = await cookies();
  const value = cookieStore.get(LOCALE_COOKIE_NAME)?.value;
  return parseLocale(value);
}
