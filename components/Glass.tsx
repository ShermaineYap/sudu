/**
 * A glass that fills with spoons from the bottom.
 * `solid` spoons are drawn filled; `outline` spoons are drawn as dashed outlines above them.
 */
const CAPACITY = 12;
const W = 132;
const H = 300;
const TOP = 18;
const BOTTOM = H - 14;
const ROW = (BOTTOM - TOP) / CAPACITY;

function Spoon({ y, kind }: { y: number; kind: "solid" | "outline" }) {
  const cls = kind === "solid" ? "spoon-solid" : "spoon-outline";
  // A teaspoon lying flat: bowl on the left, handle to the right.
  return (
    <g transform={`translate(30 ${y})`} className={cls}>
      <ellipse cx="13" cy={ROW / 2} rx="12" ry={ROW * 0.36} />
      <path d={`M24 ${ROW / 2 - 2.2} L70 ${ROW / 2 - 1.2} Q74 ${ROW / 2} 70 ${ROW / 2 + 1.2} L24 ${ROW / 2 + 2.2} Z`} />
    </g>
  );
}

export function Glass({
  solid,
  outline = 0,
  limit,
  label,
  caption,
  tone = "tea",
}: {
  solid: number;
  outline?: number;
  limit?: number;
  label: string;
  caption: string;
  tone?: "tea" | "guess";
}) {
  const s = Math.min(Math.ceil(solid), CAPACITY);
  const o = Math.min(Math.ceil(outline), CAPACITY - s);
  const fillTop = BOTTOM - (s + o) * ROW;
  const limitY = limit !== undefined ? BOTTOM - limit * ROW : undefined;
  return (
    <figure className={`glass glass-${tone}`}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${label}: ${caption}`}>
        {/* glass body, slightly tapered like a mamak tumbler */}
        <path className="glass-body" d={`M8 ${TOP - 10} L${W - 8} ${TOP - 10} L${W - 18} ${H - 4} L18 ${H - 4} Z`} />
        {s + o > 0 && (
          <path
            className="glass-liquid"
            d={`M${8 + ((fillTop - TOP + 10) / (H - TOP + 6)) * 10} ${fillTop} L${W - 8 - ((fillTop - TOP + 10) / (H - TOP + 6)) * 10} ${fillTop} L${W - 18} ${H - 4} L18 ${H - 4} Z`}
          />
        )}
        {Array.from({ length: s }, (_, i) => (
          <Spoon key={`s${i}`} y={BOTTOM - (i + 1) * ROW} kind="solid" />
        ))}
        {Array.from({ length: o }, (_, i) => (
          <Spoon key={`o${i}`} y={BOTTOM - (s + i + 1) * ROW} kind="outline" />
        ))}
        {limitY !== undefined && (
          <g className="limit">
            <line x1="2" x2={W - 2} y1={limitY} y2={limitY} />
          </g>
        )}
      </svg>
      <figcaption>
        <span className="glass-label">{label}</span>
        <span className="glass-caption">{caption}</span>
      </figcaption>
    </figure>
  );
}
