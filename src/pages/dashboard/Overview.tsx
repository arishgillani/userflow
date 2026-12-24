import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import { AlertCircle, BarChart3, CheckCircle2, ChevronDown, Loader2, UserPlus, Users } from "lucide-react";
import StatCard from "../../components/dashboard/StatCard";
import RecentUsers from "../../components/dashboard/RecentUsers";
import { GrowthChart } from "../../components/dashboard/Charts";
import { useAuth } from "../../context/authContext";
import { supabase } from "../../lib/supabase";
import { buildStats } from "../../lib/dashboardStats";
import { displayName } from "../../lib/userDisplay";
import type { Profile } from "../../types/user";

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

function Overview() {
  const { user } = useAuth();
  const firstName = displayName(user).split(" ")[0];

  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [range, setRange] = useState(6); // months shown in the growth chart

  useEffect(() => {
    let cancelled = false;
    supabase
      .from("profiles")
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data, error: err }) => {
        if (cancelled) return;
        if (err) setError(err.message);
        else {
          setError("");
          setProfiles(data as Profile[]);
        }
        setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  const retry = () => {
    setLoading(true);
    setReloadKey((k) => k + 1);
  };

  const stats = useMemo(() => buildStats(profiles), [profiles]);
  const recent = profiles.slice(0, 5).map((p) => ({
    id: p.id,
    name: p.full_name || p.email || "Unknown",
    email: p.email ?? "",
    status: p.status,
  }));

  const lastSix = stats.months.slice(-6); // the small trend lines on the cards
  const chartData = stats.months.slice(-range).map((m) => ({ label: m.label, value: m.total }));
  const totalNote = stats.totalChange !== null ? `${stats.totalChange}% growth this month` : `${stats.newThisMonth} new this month`;
  const newTrend = stats.newThisMonth > stats.prevMonthNew ? "up" : stats.newThisMonth < stats.prevMonthNew ? "down" : "flat";

  return (
    <div className="mx-auto max-w-7xl">
      <p className="text-sm text-gray-500">Hi, {firstName}</p>
      <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">{greeting()}!</h1>

      {!loading && !error && (
        <p className="mt-2 flex items-center gap-2 text-sm text-gray-600">
          {stats.pending > 0 ? (
            <>
              <AlertCircle size={16} className="text-red-500" />
              <span>
                {stats.pending} {stats.pending === 1 ? "user is" : "users are"} pending approval.{" "}
                <Link to="/dashboard/users" className="font-semibold text-blue-600 hover:underline">Review</Link>
              </span>
            </>
          ) : (
            <>
              <CheckCircle2 size={16} className="text-green-600" />
              You're all caught up. No users are waiting for approval.
            </>
          )}
        </p>
      )}

      {loading ? (
        <div className="mt-6 flex items-center justify-center gap-2 rounded-2xl border border-gray-200 px-6 py-20 text-gray-500">
          <Loader2 size={20} className="animate-spin text-blue-600" /> Loading dashboard...
        </div>
      ) : error ? (
        <div className="mt-6 flex flex-col items-center gap-3 rounded-2xl border border-gray-200 px-6 py-16 text-center">
          <AlertCircle size={32} className="text-red-500" />
          <p className="font-semibold text-gray-700">Couldn't load the dashboard</p>
          <p className="text-sm text-gray-500">{error}</p>
          <button onClick={retry} className="cursor-pointer rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50">
            Try again
          </button>
        </div>
      ) : (
        <>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <StatCard
              icon={Users}
              iconProps={{ fill: "currentColor" }}
              label="Total Users"
              value={stats.total.toLocaleString()}
              note={totalNote}
              trend={stats.newThisMonth > 0 ? "up" : "flat"}
              color="blue"
              data={lastSix.map((m) => m.total)}
            />
            <StatCard
              icon={CheckCircle2}
              iconProps={{ fill: "currentColor", stroke: "rgba(255, 255, 255, 0.8)" }}
              label="Active Users"
              value={stats.active.toLocaleString()}
              note={`${stats.activeShare}% of all users`}
              color="green"
              data={lastSix.map((m) => m.active)}
            />
            <StatCard
              icon={UserPlus}
              label="New This Month"
              value={stats.newThisMonth.toLocaleString()}
              note={`${stats.prevMonthNew} last month`}
              trend={newTrend}
              color="purple"
              data={lastSix.map((m) => m.added)}
            />
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-3">
            <div className="rounded-2xl border border-gray-200/80 bg-white p-5 shadow-sm lg:col-span-2">
              <div className="flex items-center justify-between gap-3">
                <h2 className="flex items-center gap-2 text-base font-bold">
                  <BarChart3 size={20} className="text-[#0b3ff9]" /> User Growth
                </h2>
                <div className="relative">
                  <select
                    value={range}
                    onChange={(e) => setRange(Number(e.target.value))}
                    aria-label="Chart time range"
                    className="cursor-pointer appearance-none rounded-full border border-gray-200 bg-white py-1.5 pl-4 pr-9 text-sm font-medium text-slate-700 outline-none transition hover:bg-gray-50 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  >
                    <option value={3}>Last 3 months</option>
                    <option value={6}>Last 6 months</option>
                    <option value={12}>Last 12 months</option>
                  </select>
                  <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500" />
                </div>
              </div>
              <div className="mt-2">
                <GrowthChart key={range} data={chartData} />
              </div>
            </div>

            <RecentUsers users={recent} />
          </div>
        </>
      )}
    </div>
  );
}

export default Overview;