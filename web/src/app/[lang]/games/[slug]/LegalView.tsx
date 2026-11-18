"use client";
import Link from "next/link";
import { Arrow } from "@/components/Chrome";
import { Markdown } from "@/components/Markdown";
import { useGame } from "@/components/useGame";
import type { Game } from "@/lib/games";
import { dict, pick, SUPPORT_EMAIL, type Lang } from "@/lib/i18n";

export function LegalView({ lang, initial, kind }: { lang: Lang; initial: Game | null; kind: "privacy" | "terms" }) {
  const t = dict[lang];
  const g = useGame(initial);
  if (g === undefined) return <main className="wrap doc" aria-busy="true"><p>{t.loading}</p></main>;
  if (g === null) return <main className="wrap doc"><h1>{t.notFound}</h1></main>;

  const localized = g[kind][lang];
  return (
    <main className="wrap doc">
      <Link className="back" href={`/${lang}/games/${g.slug}/`}><Arrow flip={lang === "en"} /> {pick(g.title, lang)}</Link>
      <h1>{t[kind]}</h1>
      {!localized && lang === "ar" && <p className="note">هذه الصفحة متاحة حاليًا باللغة الإنجليزية فقط.</p>}
      <div lang={localized ? lang : "en"} dir={localized ? undefined : "ltr"}>
        <Markdown text={pick(g[kind], lang)} />
      </div>
      <p style={{ marginTop: 32 }}><a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a></p>
    </main>
  );
}
