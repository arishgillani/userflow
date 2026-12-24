import { useState } from "react";

type Point = { label: string; value: number };

// Colours come from CSS variables (see index.css), so they switch with the theme
const style = {
  line: { stroke: "var(--chart-line)" },
  pill: { fill: "var(--chart-pill)" },
  area: { fill: "var(--chart-fill)" },
  grid: { stroke: "var(--chart-grid)" },
  label: { fill: "var(--chart-label)" },
  dot: { fill: "var(--chart-line)", stroke: "var(--chart-ring)" },
};

// Turns a list of [x, y] points into a smooth SVG curve.
function smooth(pts: [number, number][]) {
  return pts.reduce((d, [x, y], i) => {
    if (i === 0) return `M${x},${y}`;
    const [px, py] = pts[i - 1];
    const cx = (px + x) / 2;
    return `${d} C${cx},${py} ${cx},${y} ${x},${y}`;
  }, "");
}

// Picks a tidy step (1, 2, 5, 10, 20, 50...) so the chart axis fits any amount of data
function niceStep(maxValue: number, intervals: number) {
  const raw = Math.max(maxValue, 1) / intervals;
  const magnitude = 10 ** Math.floor(Math.log10(raw));
  const normalized = raw / magnitude;
  const factor = normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 5 ? 5 : 10;
  return factor * magnitude;
}

const formatTick = (v: number) => (v >= 1000 ? `${v / 1000}k` : String(v));

type SparklineProps = { data: number[]; className?: string; fill?: string };

export function Sparkline({ data, className = "text-blue-600", fill = "var(--chart-fill)" }: SparklineProps) {
  const w = 160, h = 56, pad = 6;
  const min = Math.min(...data), max = Math.max(...data);
  const pts: [number, number][] = data.map((v, i) => [
    (i / (data.length - 1)) * w,
    h - pad - ((v - min) / (max - min || 1)) * (h - pad * 2),
  ]);
  const line = smooth(pts);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className={`h-14 w-36 shrink-0 sm:w-40 ${className}`} aria-hidden>
      <path d={`${line} L${w},${h} L0,${h} Z`} style={{ fill }} />
      <path
        d={line}
        fill="none"
        stroke="currentColor"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export function GrowthChart({ data }: { data: Point[] }) {
  const [active, setActive] = useState(data.length - 1);
  const W = 640, H = 300, L = 46, R = 16, T = 46, B = 36;

  const intervals = 3;
  const step = niceStep(Math.max(...data.map((d) => d.value)), intervals);
  const max = step * intervals;
  const ticks = Array.from({ length: intervals + 1 }, (_, i) => i * step);

  const x = (i: number) => L + (i / (data.length - 1)) * (W - L - R);
  const y = (v: number) => H - B - (v / max) * (H - T - B);
  const pts = data.map((d, i) => [x(i), y(d.value)] as [number, number]);
  const line = smooth(pts);
  const colW = (W - L - R) / (data.length - 1);

  // Keep the tooltip inside the chart, even on the last point
  const tipW = 64;
  const tipX = Math.min(Math.max(x(active) - tipW / 2, 4), W - tipW - 4);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="User growth chart">
      {ticks.map((t) => (
        <g key={t}>
          <line x1={L} x2={W} y1={y(t)} y2={y(t)} style={style.grid} />
          <text x={L - 12} y={y(t) + 5} textAnchor="end" fontSize="14" style={style.label}>
            {formatTick(t)}
          </text>
        </g>
      ))}

      <path d={`${line} L${x(data.length - 1)},${y(0)} L${x(0)},${y(0)} Z`} style={style.area} />
      <path d={line} fill="none" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" style={style.line} />

      {data.map((d, i) => (
        <text key={`${d.label}-${i}`} x={x(i)} y={H - 10} textAnchor="middle" fontSize="14" style={style.label}>
          {d.label}
        </text>
      ))}

      {/* Active point + tooltip */}
      <line x1={x(active)} x2={x(active)} y1={y(data[active].value)} y2={y(0)} strokeWidth={1.5} strokeDasharray="4 4" style={style.line} />
      <circle cx={x(active)} cy={y(data[active].value)} r={7} strokeWidth={3} style={style.dot} />
      <rect x={tipX} y={y(data[active].value) - 42} width={tipW} height={28} rx={9} style={style.pill} />
      <text x={tipX + tipW / 2} y={y(data[active].value) - 23} textAnchor="middle" fontSize="14" fontWeight="700" fill="#fff">
        {data[active].value.toLocaleString()}
      </text>

      {/* Invisible hover areas */}
      {data.map((d, i) => (
        <rect
          key={`${d.label}-${i}-hit`}
          x={x(i) - colW / 2}
          y={0}
          width={colW}
          height={H}
          fill="transparent"
          onMouseEnter={() => setActive(i)}
        />
      ))}
    </svg>
  );
}