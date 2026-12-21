import type { Profile } from "../types/user";

type Row = Pick<Profile, "status" | "created_at">;

const MONTHS = 12;

export type MonthStats = {
  label: string; // "Jan", "Feb", ...
  total: number; // accounts that existed by the end of that month
  active: number; // of those, how many are Active today
  added: number; // accounts created during that month
};

export type DashboardStats = {
  total: number;
  active: number;
  pending: number;
  newThisMonth: number;
  prevMonthNew: number;
  totalChange: number | null; // % growth this month (null when there is no earlier base)
  activeShare: number; // % of all users that are Active
  months: MonthStats[]; // last 12 months, oldest first
};

export function buildStats(profiles: Row[], now = new Date()): DashboardStats {
  const months: MonthStats[] = Array.from({ length: MONTHS }, (_, i) => {
    const offset = MONTHS - 1 - i;
    const start = new Date(now.getFullYear(), now.getMonth() - offset, 1);
    const end = new Date(now.getFullYear(), now.getMonth() - offset + 1, 1);
    const upToEnd = profiles.filter((p) => new Date(p.created_at) < end);
    return {
      label: start.toLocaleDateString("en-US", { month: "short" }),
      total: upToEnd.length,
      active: upToEnd.filter((p) => p.status === "Active").length,
      added: upToEnd.filter((p) => new Date(p.created_at) >= start).length,
    };
  });

  const total = profiles.length;
  const active = profiles.filter((p) => p.status === "Active").length;
  const pending = profiles.filter((p) => p.status === "Pending").length;
  const newThisMonth = months[MONTHS - 1].added;
  const prevMonthNew = months[MONTHS - 2].added;
  const base = total - newThisMonth;

  return {
    total,
    active,
    pending,
    newThisMonth,
    prevMonthNew,
    totalChange: base > 0 ? Math.round((newThisMonth / base) * 100) : null,
    activeShare: total > 0 ? Math.round((active / total) * 100) : 0,
    months,
  };
}