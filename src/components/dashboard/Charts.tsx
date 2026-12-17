import { useState } from "react";

type Point = { label: string; value: number };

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

export function Sparkline({ data, className = "text-blue-600" }: { data: number[]; className?: string }) {
  const w = 120, h = 48, pad = 4;
  const min = Math.min(...data), max = Math.max(...data);
  const pts: [number, number][] = data.map((v, i) => [
    (i / (data.length - 1)) * w,
    h - pad - ((v - min) / (max - min || 1)) * (h - pad * 2),
  ]);
  const line = smooth(pts);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={`h-12 w-28 ${className}`} aria-hidden>
      <path d={`${line} L${w},${h} L0,${h} Z`} fill="currentColor" fillOpacity={0.1} />
      <path d={line} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
    </svg>
  );
}

export function GrowthChart({ data }: { data: Point[] }) {
  const [active, setActive] = useState(data.length - 1);
  const W = 600, H = 280, L = 48, R = 20, T = 40, B = 36;

  const intervals = 4;
  const step = niceStep(Math.max(...data.map((d) => d.value)), intervals);
  const max = step * intervals;
  const ticks = Array.from({ length: intervals + 1 }, (_, i) => i * step);

  const x = (i: number) => L + (i / (data.length - 1)) * (W - L - R);
  const y = (v: number) => H - B - (v / max) * (H - T - B);
  const pts = data.map((d, i) => [x(i), y(d.value)] as [number, number]);
  const line = smooth(pts);
  const colW = (W - L - R) / (data.length - 1);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="User growth chart">
      {ticks.map((t) => (
        <g key={t}>
          <line x1={L} x2={W - R} y1={y(t)} y2={y(t)} stroke="#e5e7eb" />
          <text x={L - 10} y={y(t) + 4} textAnchor="end" fontSize="12" fill="#6b7280">
            {formatTick(t)}
          </text>
        </g>
      ))}

      <path d={`${line} L${x(data.length - 1)},${y(0)} L${x(0)},${y(0)} Z`} fill="#2563eb" fillOpacity={0.08} />
      <path d={line} fill="none" stroke="#2563eb" strokeWidth={3} strokeLinecap="round" />

      {data.map((d, i) => (
        <text key={d.label} x={x(i)} y={H - 10} textAnchor="middle" fontSize="12" fill="#6b7280">
          {d.label}
        </text>
      ))}

      {/* Active point + tooltip */}
      <line x1={x(active)} x2={x(active)} y1={y(data[active].value)} y2={y(0)} stroke="#2563eb" strokeDasharray="4 4" />
      <circle cx={x(active)} cy={y(data[active].value)} r={6} fill="#2563eb" stroke="#fff" strokeWidth={3} />
      <rect x={x(active) - 32} y={y(data[active].value) - 38} width={64} height={26} rx={8} fill="#2563eb" />
      <text x={x(active)} y={y(data[active].value) - 21} textAnchor="middle" fontSize="12" fontWeight="600" fill="#fff">
        {data[active].value.toLocaleString()}
      </text>

      {/* Invisible hover areas */}
      {data.map((d, i) => (
        <rect
          key={d.label}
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