"use client";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { getGames, type Game } from "@/lib/games";
import { dict, pick, type Lang } from "@/lib/i18n";
import { Shape } from "./Shapes";

const COLS = 4;

/**
 * Game slots: pre-rendered from build-time data, then refreshed live from Firestore.
 * `landing` fills the row's open end (where the toy pieces come to rest).
 */
export function GameSlots({ lang, initial, fill = 1, landing }: { lang: Lang; initial: Game[]; fill?: number; landing?: ReactNode }) {
  const [games, setGames] = useState(initial);
  useEffect(() => { getGames().then(setGames); }, []);
  const empties = Math.max(0, Math.min(fill, COLS - games.length));
  const open = COLS - games.length - empties;
  return (
    <div className="slots">
      {games.map((g) => (
        <Link key={g.slug} className="slot" href={`/${lang}/games/${g.slug}/`} style={{ ["--c" as string]: g.color }}>
          <img src={g.art} alt="" loading="lazy" />
          <span className="tag">
            {pick(g.title, lang)}
            <small>{pick(g.tagline, lang)}</small>
          </span>
        </Link>
      ))}
      {Array.from({ length: empties }, (_, i) => (
        <div key={i} className="slot empty" aria-hidden={i > 0}>
          <div>
            <span className={i === 0 ? "socket filled" : "socket"}>
              <Shape kind={(["hex", "tri", "circle"] as const)[i % 3]} color={i === 0 && landing ? "#F0287A" : "currentColor"} />
            </span>
            {dict[lang].nextSlot}
          </div>
        </div>
      ))}
      {landing && open > 0 && <div className="landing" style={{ gridColumn: `span ${open}` }}>{landing}</div>}
    </div>
  );
}
