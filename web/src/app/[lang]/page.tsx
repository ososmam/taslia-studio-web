import Link from "next/link";
import { Header, Footer, Arrow } from "@/components/Chrome";
import { Pieces, type Piece } from "@/components/Pieces";
import { GameSlots } from "@/components/GameSlots";
import { getGames } from "@/lib/games";
import { dict, type Lang } from "@/lib/i18n";

// Pieces come to rest on the floor of the slot row's open end; triangle overlaps hex (multiply).
const landingPieces: Piece[] = [
  { kind: "hex", color: "#F0287A", x: "4%", y: "50%", s: "30%", r: -6 },
  { kind: "tri", color: "#FFD23F", x: "22%", y: "36%", s: "34%", r: 8 },
  { kind: "circle", color: "#1FB5E8", x: "56%", y: "62%", s: "22%" },
  { kind: "square", color: "#3BC45A", x: "74%", y: "58%", s: "23%", r: 14 },
  { kind: "cross", color: "#FFFFFF", x: "47%", y: "80%", s: "10%", r: 20, light: true },
];

const trayPieces: Piece[] = [
  { kind: "hex", color: "#F0287A", x: "10%", y: "14%", s: "34%", r: -8 },
  { kind: "circle", color: "#1FB5E8", x: "46%", y: "8%", s: "28%" },
  { kind: "tri", color: "#FFD23F", x: "56%", y: "44%", s: "36%", r: 10 },
  { kind: "square", color: "#3BC45A", x: "16%", y: "54%", s: "28%", r: 16 },
];

export default async function Home({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  const t = dict[lang];
  const games = await getGames();
  return (
    <>
      <div className="field">
        <Header lang={lang} />
        <main className="wrap hero">
          <h1>{t.heroTitle.map((s) => <span key={s}>{s}</span>)}</h1>
          <p>{t.heroSub}</p>
          <Link className="btn" href={`/${lang}/games/`}>{t.heroCta} <Arrow flip={lang === "ar"} /></Link>
          <GameSlots lang={lang} initial={games} landing={<Pieces pieces={landingPieces} />} />
        </main>
      </div>
      <section className="section ink-band">
        <div className="wrap studio">
          <div>
            <h2>{t.studioTitle}</h2>
            <p>{t.studioBody}</p>
            <Link className="btn ghost" href={`/${lang}/studio/`}>{t.nav.studio} <Arrow flip={lang === "ar"} /></Link>
          </div>
          <div className="tray"><Pieces pieces={trayPieces} /></div>
        </div>
      </section>
      <Footer lang={lang} />
    </>
  );
}
