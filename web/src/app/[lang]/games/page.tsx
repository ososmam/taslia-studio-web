import type { Metadata } from "next";
import { Header, Footer } from "@/components/Chrome";
import { GameSlots } from "@/components/GameSlots";
import { getGames } from "@/lib/games";
import { dict, type Lang } from "@/lib/i18n";

export const metadata: Metadata = { title: "Games" };

export default async function Games({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  const t = dict[lang];
  return (
    <div className="on-paper">
      <Header lang={lang} path="games/" />
      <main className="wrap section" style={{ paddingTop: 48 }}>
        <h1 style={{ fontSize: "clamp(3rem, 8vw, 6rem)" }}>{t.gamesTitle}</h1>
        <p className="lede">{t.gamesSub}</p>
        <GameSlots lang={lang} initial={await getGames()} fill={4} />
      </main>
      <Footer lang={lang} />
    </div>
  );
}
