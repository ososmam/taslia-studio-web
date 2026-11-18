// Taslia's toy pieces, drawn from the logo's header art.
export type ShapeKind = "tri" | "circle" | "hex" | "square" | "cross";

export function Shape({ kind, color }: { kind: ShapeKind; color: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      {kind === "tri" && <path d="M50 6 L96 88 Q98 94 92 94 L8 94 Q2 94 4 88 Z" fill={color} />}
      {kind === "circle" && <circle cx="50" cy="50" r="46" fill={color} />}
      {kind === "hex" && <path d="M50 4 L90 27 L90 73 L50 96 L10 73 L10 27 Z" fill={color} strokeLinejoin="round" stroke={color} strokeWidth="6" />}
      {kind === "square" && <rect x="8" y="8" width="84" height="84" rx="16" fill={color} />}
      {kind === "cross" && <path d="M36 4h28v32h32v28H64v32H36V64H4V36h32z" fill={color} />}
    </svg>
  );
}
