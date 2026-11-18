import type { Metadata } from "next";
import { Header, Footer } from "@/components/Chrome";
import { getGame } from "@/lib/games";
import { dict, pick, type Lang } from "@/lib/i18n";
import { LegalView } from "../LegalView";
import { gameParams } from "../params";

type P = { params: Promise<{ lang: Lang; slug: string }> };
export const generateStaticParams = gameParams;

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang, slug } = await params;
  const g = slug === "_" ? null : await getGame(slug);
  return { title: g ? `${dict[lang].terms} · ${pick(g.title, lang)}` : dict[lang].terms };
}

export default async function Page({ params }: P) {
  const { lang, slug } = await params;
  return (
    <div className="on-paper">
      <Header lang={lang} path={slug === "_" ? "games/" : `games/${slug}/terms/`} />
      <LegalView lang={lang} kind="terms" initial={slug === "_" ? null : await getGame(slug)} />
      <Footer lang={lang} />
    </div>
  );
}
