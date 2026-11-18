import { Fragment } from "react";

// Tiny renderer for legal text: "## heading", "- item" lists, [text](url) links, blank-line paragraphs.
// ponytail: deliberately minimal; swap in react-markdown if pages ever need tables or bold.
const inline = (s: string) =>
  s.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!m) return <Fragment key={i}>{part}</Fragment>;
    const safe = /^(https?:|mailto:)/.test(m[2]) ? m[2] : "#";
    return <a key={i} href={safe} rel="nofollow noopener" target={safe.startsWith("http") ? "_blank" : undefined}>{m[1]}</a>;
  });

export function Markdown({ text }: { text: string }) {
  return (
    <>
      {text.trim().split(/\n\s*\n/).map((block, i) => {
        const b = block.trim();
        if (b.startsWith("## ")) return <h2 key={i}>{inline(b.slice(3))}</h2>;
        if (b.startsWith("- ")) return <ul key={i}>{b.split(/\n/).map((l, j) => <li key={j}>{inline(l.replace(/^-\s*/, ""))}</li>)}</ul>;
        return <p key={i}>{inline(b.replace(/\s*\n\s*/g, " "))}</p>;
      })}
    </>
  );
}
