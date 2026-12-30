import type { Metadata } from "next";
import { DM_Sans, Vazirmatn } from "next/font/google";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { ThemeScript } from "@/components/theme/ThemeScript";
import { siteConfig } from "@/lib/env";
import "./globals.css";

const vazirmatn = Vazirmatn({
  variable: "--font-vazirmatn",
  subsets: ["arabic"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const brandFont = DM_Sans({
  variable: "--font-brand",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const titleDefault = `${siteConfig.name} | مربی رانندگی در محل شما`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: titleDefault,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    "رزرو مربی حرفه‌ای رانندگی در تهران؛ تمرین یک‌به‌یک در محل شما — پارک، بزرگراه، ترافیک و اعتمادبه‌نفس.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: titleDefault,
    description:
      "مربی حرفه‌ای رانندگی به درب منزل شما — جلسات ۶۰ دقیقه‌ای شخصی‌سازی‌شده در تهران.",
    images: [
      {
        url: "/images/hero/hero-main-campaign.jpg",
        width: 1200,
        height: 630,
        alt: "DriveYaar — مربی حرفه‌ای رانندگی",
      },
    ],
  },
  robots: { index: true, follow: true },
  twitter: { card: "summary_large_image", title: titleDefault },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className="dark" suppressHydrationWarning>
      <body className={`${vazirmatn.variable} ${brandFont.variable} font-persian antialiased`}>
        <ThemeScript />
        <ThemeProvider>
          <SiteHeader />
          <main className="min-h-[50vh]">{children}</main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}