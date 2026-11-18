import type { Metadata } from "next";
import { Header, Footer } from "@/components/Chrome";
import { getGame } from "@/lib/games";
import { pick, type Lang } from "@/lib/i18n";
import { GameView } from "./GameView";
import { gameParams } from "./params";

type P = { params: Promise<{ lang: Lang; slug: string }> };
export const generateStaticParams = gameParams;

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang, slug } = await params;
  const g = slug === "_" ? null : await getGame(slug);
  return g ? { title: pick(g.title, lang), description: pick(g.description, lang), openGraph: { images: g.art } } : {};
}

export default async function GamePage({ params }: P) {
  const { lang, slug } = await params;
  const game = slug === "_" ? null : await getGame(slug);
  return (
    <div className="field">
      <Header lang={lang} path={`games/${slug === "_" ? "" : slug + "/"}`} />
      <GameView lang={lang} initial={game} />
      <Footer lang={lang} />
    </div>
  );
}
