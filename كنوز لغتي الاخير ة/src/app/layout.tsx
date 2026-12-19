import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { KanzProvider } from "@/components/KanzContext";
import Header from "@/components/Header";
import { PLATFORM_NAME, TAGLINE } from "@/lib/content";

export const metadata: Metadata = {
  title: {
    default: `${PLATFORM_NAME} — منصة إنتاج معرفي للطفولة المبكرة`,
    template: `%s | ${PLATFORM_NAME}`,
  },
  description: `${PLATFORM_NAME}: ${TAGLINE}. منصة سعودية لتعليم اللغة العربية في الطفولة المبكرة، بمبادرات وأنشطة مسموعة ونسخ مستقلة لكل مدرسة ومعلمة وطالبة.`,
  keywords: ["كنوز لغتي", "اللغة العربية", "الطفولة المبكرة", "منصة تعليمية", "المملكة العربية السعودية"],
  icons: { icon: "/favicon.svg" },
  openGraph: {
    type: "website",
    locale: "ar_SA",
    siteName: PLATFORM_NAME,
  },
};

const FONTS = [
  "https://fonts.googleapis.com/css2?family=Baloo+Bhaijaan+2:wght@400;500;600;700;800&family=Tajawal:wght@300;400;500;700;800&family=Aref+Ruqaa:wght@400;700&display=swap",
];

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        {FONTS.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="paper min-h-screen text-ink antialiased">
        <KanzProvider>
          <Header />
          {children}
        </KanzProvider>
      </body>
    </html>
  );
}
