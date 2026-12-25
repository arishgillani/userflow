import type { ComponentType } from "react";
import { TrendingDown, TrendingUp } from "lucide-react";
import { Sparkline } from "./Charts";

const colors = {
  blue: { text: "text-[#0b3ff9]", fill: "var(--spark-blue)" },
  green: { text: "text-[#22c55e]", fill: "var(--spark-green)" },
  purple: { text: "text-[#6d3df5]", fill: "var(--spark-purple)" },
};

type IconProps = {
  size?: number;
  className?: string;
  fill?: string;
  stroke?: string;
};

type StatCardProps = {
  icon: ComponentType<IconProps>;
  iconProps?: Pick<IconProps, "fill" | "stroke">;
  label: string;
  value: string;
  note: string;
  trend?: "up" | "down" | "flat";
  data: number[];
  color: keyof typeof colors;
};

function StatCard({
  icon: Icon,
  iconProps,
  label,
  value,
  note,
  trend = "flat",
  data,
  color,
}: StatCardProps) {
  const noteColor =
    trend === "up"
      ? "text-green-600"
      : trend === "down"
      ? "text-red-600"
      : "text-slate-500";

  return (
    <div className="min-w-0 rounded-2xl border border-gray-200/80 bg-slate-50 p-5 shadow-sm">
      {/* Card header */}
      <div className="flex items-center gap-2.5">
        <Icon size={22} className={colors[color].text} {...iconProps} />

        <p className="text-sm font-medium text-slate-700">
          {label}
        </p>
      </div>

      {/* Statistics and responsive chart */}
      <div className="mt-3 flex flex-wrap items-end justify-between gap-2">
        <div className="min-w-0 grow basis-36 space-y-0.5 pb-1">
          <p className="text-4xl font-bold tracking-tight text-slate-900">
            {value}
          </p>

          <p className={`flex items-center gap-1 text-sm font-semibold ${noteColor}`}>
            {trend === "up" && (
              <TrendingUp size={14} className="shrink-0" />
            )}

            {trend === "down" && (
              <TrendingDown size={14} className="shrink-0" />
            )}

            {note}
          </p>
        </div>

        {/* Responsive sparkline */}
        <Sparkline
          data={data}
          className={`min-w-0 grow basis-28 max-w-36 sm:max-w-40 ${colors[color].text}`}
          fill={colors[color].fill}
        />
      </div>
    </div>
  );
}

export default StatCard;