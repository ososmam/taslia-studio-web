"use client";
import Link from "next/link";
import { Arrow } from "@/components/Chrome";
import { useGame } from "@/components/useGame";
import type { Game } from "@/lib/games";
import { dict, pick, type Lang } from "@/lib/i18n";

const Play = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3.5v17a1 1 0 0 0 1.5.86l14-8.5a1 1 0 0 0 0-1.72l-14-8.5A1 1 0 0 0 5 3.5Z" fill="currentColor" /></svg>
);
const Apple = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9s-2-.9-3.4-.9c-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8s2 .8 3.4.8 2.2-1.3 3.1-2.5c1-1.4 1.4-2.8 1.4-2.9-.1 0-2.7-1-2.7-4.1ZM13.9 5c.7-.9 1.2-2 1-3.2-1 0-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.1 1.2.1 2.3-.6 3.1-1.5Z" fill="currentColor" /></svg>
);

export function GameView({ lang, initial }: { lang: Lang; initial: Game | null }) {
  const t = dict[lang];
  const g = useGame(initial);
  const back = <Link className="back" href={`/${lang}/games/`}><Arrow flip={lang === "en"} /> {t.back}</Link>;

  if (g === undefined) return <main className="wrap game" aria-busy="true"><p>{t.loading}</p></main>;
  if (g === null) return <main className="wrap doc">{back}<h1>{t.notFound}</h1></main>;

  const base = `/${lang}/games/${g.slug}`;
  return (
    <main className="wrap">
      {back}
      <div className="game">
        <div className="slot" style={{ ["--c" as string]: g.color }}><img src={g.art} alt="" /></div>
        <div>
          <h1>{pick(g.title, lang)}</h1>
          <p className="tagline">{pick(g.tagline, lang)}</p>
          <p className="desc">{pick(g.description, lang)}</p>
          <div className="stores">
            {g.playStoreUrl && <a className="btn" href={g.playStoreUrl} target="_blank" rel="noopener"><Play /> {t.getOn} Google Play</a>}
            {g.appStoreUrl && <a className="btn" href={g.appStoreUrl} target="_blank" rel="noopener"><Apple /> {t.getOn} App Store</a>}
            {!g.playStoreUrl && !g.appStoreUrl && <p className="tagline">{t.offStore}</p>}
          </div>
          <div className="legal-links">
            <Link href={`${base}/privacy/`}>{t.privacy}</Link>
            <Link href={`${base}/terms/`}>{t.terms}</Link>
          </div>
        </div>
      </div>
    </main>
  );
}
