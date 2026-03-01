import type { Metadata } from "next";
import { Inter, Noto_Naskh_Arabic } from "next/font/google";
import { getLocaleFromCookie } from "@/app/actions/locale";
import { LocaleProvider } from "@/components/locale/LocaleProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const notoNaskh = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  variable: "--font-noto-naskh",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Meezan | ميزان",
  description: "AI expense accountant tracker for Bahrain (BHD)",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocaleFromCookie();
  const isRtl = locale === "ar";
  return (
    <html
      lang={locale}
      dir={isRtl ? "rtl" : "ltr"}
      className={`${inter.variable} ${notoNaskh.variable}`}
    >
      <body
        className={`min-h-screen bg-background text-foreground antialiased transition-[font-family] duration-200 ${
          isRtl ? "font-arabic" : "font-sans"
        }`}
      >
        <LocaleProvider locale={locale}>{children}</LocaleProvider>
      </body>
    </html>
  );
}
