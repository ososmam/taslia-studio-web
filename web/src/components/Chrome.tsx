import Link from "next/link";
import { dict, SUPPORT_EMAIL, type Lang } from "@/lib/i18n";

export function Header({ lang, path = "" }: { lang: Lang; path?: string }) {
  const t = dict[lang];
  const other = lang === "en" ? "ar" : "en";
  return (
    <header className="wrap top">
      <Link className="brand" href={`/${lang}/`}>
        <img src="/logo.png" alt="" width={52} height={52} />
        <span>Taslia Studio</span>
      </Link>
      <nav aria-label="Main">
        <Link href={`/${lang}/games/`}>{t.nav.games}</Link>
        <Link href={`/${lang}/studio/`}>{t.nav.studio}</Link>
        <Link href={`/${other}/${path}`} hrefLang={other} lang={other}>{t.other}</Link>
      </nav>
    </header>
  );
}

export function Footer({ lang }: { lang: Lang }) {
  const t = dict[lang];
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="row">
          <Link className="brand" href={`/${lang}/`}>
            <img src="/logo.png" alt="" width={52} height={52} />
            <span>Taslia Studio</span>
          </Link>
          <nav aria-label="Footer">
            <Link href={`/${lang}/games/`}>{t.nav.games}</Link>
            <Link href={`/${lang}/studio/`}>{t.nav.studio}</Link>
            <a href={`mailto:${SUPPORT_EMAIL}`}>{t.support}</a>
          </nav>
        </div>
        <small>© {new Date().getFullYear()} {t.rights}</small>
      </div>
    </footer>
  );
}

export const Arrow = ({ flip }: { flip?: boolean }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" style={{ transform: flip ? "scaleX(-1)" : undefined }}>
    <path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
