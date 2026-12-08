import type { ComponentType } from "react";
import { TrendingUp } from "lucide-react";
import { Sparkline } from "./Charts";

const colors = {
  blue: { box: "bg-blue-50 text-blue-600", line: "text-blue-600" },
  green: { box: "bg-green-50 text-green-600", line: "text-green-600" },
  purple: { box: "bg-purple-50 text-purple-600", line: "text-purple-600" },
};

type StatCardProps = {
  icon: ComponentType<{ size?: number }>;
  label: string;
  value: string;
  change: string;
  data: number[];
  color: keyof typeof colors;
};

function StatCard({ icon: Icon, label, value, change, data, color }: StatCardProps) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-slate-200 p-5">
      <div className="flex items-center gap-3">
        <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${colors[color].box}`}>
          <Icon size={20} />
        </span>
        <p className="text-sm font-medium text-gray-600">{label}</p>
      </div>
      <div className="mt-4 flex items-end justify-between">
        <div>
          <p className="text-3xl font-bold tracking-tight">{value}</p>
          <p className="mt-1 flex items-center gap-1 text-sm font-semibold text-green-600">
            <TrendingUp size={14} /> {change}
          </p>
        </div>
        <Sparkline data={data} className={colors[color].line} />
      </div>
    </div>
  );
}

export default StatCard;