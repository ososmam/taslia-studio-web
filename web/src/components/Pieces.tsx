"use client";
import { useEffect, useRef } from "react";
import { Shape, type ShapeKind } from "./Shapes";

export type Piece = { kind: ShapeKind; color: string; x: string; y: string; s: string; r?: number; light?: boolean };

/** Pieces drop in on load and drift away from the pointer. */
export function Pieces({ pieces }: { pieces: Piece[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = ref.current?.parentElement;
    if (!host || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = [...ref.current!.querySelectorAll<HTMLElement>(".piece")];
    const onMove = (e: PointerEvent) => {
      for (const el of els) {
        const b = el.getBoundingClientRect();
        const dx = b.left + b.width / 2 - e.clientX;
        const dy = b.top + b.height / 2 - e.clientY;
        const d = Math.hypot(dx, dy) || 1;
        const push = Math.max(0, 1 - d / 320) * 40;
        el.style.setProperty("--nx", String((dx / d) * push));
        el.style.setProperty("--ny", String((dy / d) * push));
      }
    };
    host.addEventListener("pointermove", onMove);
    return () => host.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div className="pieces" ref={ref} aria-hidden="true">
      {pieces.map((p, i) => (
        <div
          key={i}
          className={`piece${p.light ? " light" : ""}`}
          style={{ insetInlineStart: p.x, top: p.y, rotate: `${p.r ?? 0}deg`, ["--s" as string]: p.s, ["--d" as string]: `${0.15 + i * 0.12}s` }}
        >
          <Shape kind={p.kind} color={p.color} />
        </div>
      ))}
    </div>
  );
}
