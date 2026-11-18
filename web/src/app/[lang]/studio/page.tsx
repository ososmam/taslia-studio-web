import type { Metadata } from "next";
import { Header, Footer } from "@/components/Chrome";
import { Pieces, type Piece } from "@/components/Pieces";
import { dict, SUPPORT_EMAIL, type Lang } from "@/lib/i18n";

export const metadata: Metadata = { title: "Studio" };

const pieces: Piece[] = [
  { kind: "circle", color: "#1FB5E8", x: "14%", y: "18%", s: "30%" },
  { kind: "tri", color: "#FFD23F", x: "48%", y: "10%", s: "38%", r: -10 },
  { kind: "hex", color: "#F0287A", x: "26%", y: "52%", s: "32%", r: 6 },
  { kind: "cross", color: "#3BC45A", x: "64%", y: "58%", s: "22%", r: 18 },
];

export default async function Studio({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  const t = dict[lang];
  return (
    <div className="on-paper">
      <Header lang={lang} path="studio/" />
      <main className="wrap section studio" style={{ paddingTop: 48 }}>
        <div>
          <h1 style={{ fontSize: "clamp(3rem, 7vw, 5.5rem)" }}>{t.studioTitle}</h1>
          <p>{t.studioBody}</p>
          <a className="btn" href={`mailto:${SUPPORT_EMAIL}`}>{t.contact}</a>
        </div>
        <div className="tray"><Pieces pieces={pieces} /></div>
      </main>
      <Footer lang={lang} />
    </div>
  );
}
