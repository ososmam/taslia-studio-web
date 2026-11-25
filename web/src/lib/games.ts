import { collection, doc, getDoc, getDocs, query, where } from "firebase/firestore";
import { db } from "./firebase";
import type { L10n } from "./i18n";
import { privacy, terms } from "@/data/colorhex-legal";

export type Game = {
  slug: string;
  title: L10n;
  tagline: L10n;
  description: L10n;
  art: string; // 3:4-ish cover art URL
  color: string; // slot label color
  playStoreUrl?: string;
  appStoreUrl?: string;
  privacy: L10n; // markdown
  terms: L10n; // markdown
  published: boolean;
  order: number;
};

// Built-in content: shown when Firestore isn't configured or is empty, and importable from /admin.
export const seedGames: Game[] = [
  {
    slug: "colorhex",
    title: { en: "Color HEX", ar: "Color HEX" },
    tagline: { en: "Merge hexes. Chase giant tiles.", ar: "ادمج القطع واصنع أرقامًا عملاقة." },
    description: {
      en: "Merge hexes, chase giant tiles up to 8M and beat 80 levels across 4 chapters. New: Jungle Ruins, where vines tangle your tiles. Daily gifts, a free lucky spin, skins, and play in English or Arabic.",
      ar: "ادمج القطع السداسية واصنع قطعًا عملاقة حتى 8M، وتجاوز 80 مرحلة في 4 فصول. جديد: أطلال الغابة، حيث تشبك الكروم قطعك. هدايا يومية وعجلة حظ مجانية وأشكال جديدة، والعب بالعربية أو الإنجليزية.",
    },
    art: "/colorhex-cover.png",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.Taslia.ColorHex",
    color: "#FFD23F",
    privacy: { en: privacy, ar: "" },
    terms: { en: terms, ar: "" },
    published: true,
    order: 0,
  },
];

const sorted = (g: Game[]) => [...g].sort((a, b) => a.order - b.order);

export async function getGames(): Promise<Game[]> {
  if (!db) return seedGames;
  try {
    const snap = await getDocs(query(collection(db, "games"), where("published", "==", true)));
    const games = snap.docs.map((d) => ({ ...(d.data() as Game), slug: d.id }));
    return games.length ? sorted(games) : seedGames;
  } catch {
    return seedGames;
  }
}

export async function getGame(slug: string): Promise<Game | null> {
  const seed = seedGames.find((g) => g.slug === slug) ?? null;
  if (!db) return seed;
  try {
    const d = await getDoc(doc(db, "games", slug));
    return d.exists() ? { ...(d.data() as Game), slug: d.id } : seed;
  } catch {
    return seed;
  }
}
