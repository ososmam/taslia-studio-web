import type { Metadata } from "next";
import { Baloo_2, Baloo_Bhaijaan_2, Rubik } from "next/font/google";
import { dict, isLang, langs, type Lang } from "@/lib/i18n";
import { notFound } from "next/navigation";
import "../globals.css";

const display = Baloo_2({ subsets: ["latin"], weight: ["600", "800"], variable: "--font-display" });
const displayAr = Baloo_Bhaijaan_2({ subsets: ["arabic", "latin"], weight: ["600", "800"], variable: "--font-display-ar" });
const body = Rubik({ subsets: ["latin", "arabic"], weight: ["400", "500", "700"], variable: "--font-body" });

export const generateStaticParams = () => langs.map((lang) => ({ lang }));

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const t = dict[isLang(lang) ? lang : "en"];
  return {
    metadataBase: new URL("https://www.tasliastudio.tech"),
    title: { default: "Taslia Studio", template: "%s · Taslia Studio" },
    description: t.heroSub,
    icons: { icon: "/favicon.ico", apple: "/logo.png" },
    openGraph: { siteName: "Taslia Studio", images: "/logo.png" },
    alternates: { languages: { en: "/en/", ar: "/ar/" } },
  };
}

export default async function LangLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html lang={lang} dir={dict[lang as Lang].dir} className={`${display.variable} ${displayAr.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
