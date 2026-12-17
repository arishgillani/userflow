import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import { AlertCircle, CheckCircle2, Loader2, UserCheck, UserPlus, Users } from "lucide-react";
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

  const growth = stats.months.map((m) => ({ label: m.label, value: m.total }));
  const totalNote = stats.totalChange !== null ? `${stats.totalChange}% growth this month` : `${stats.newThisMonth} new this month`;
  const newTrend = stats.newThisMonth > stats.prevMonthNew ? "up" : stats.newThisMonth < stats.prevMonthNew ? "down" : "flat";

  return (
    <div className="mx-auto max-w-7xl">
      <p className="text-sm text-gray-500">Hi, {firstName}</p>
      <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">{greeting()}! 👋</h1>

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
              label="Total Users"
              value={stats.total.toLocaleString()}
              note={totalNote}
              trend={stats.newThisMonth > 0 ? "up" : "flat"}
              color="blue"
              data={stats.months.map((m) => m.total)}
            />
            <StatCard
              icon={UserCheck}
              label="Active Users"
              value={stats.active.toLocaleString()}
              note={`${stats.activeShare}% of all users`}
              color="green"
              data={stats.months.map((m) => m.active)}
            />
            <StatCard
              icon={UserPlus}
              label="New This Month"
              value={stats.newThisMonth.toLocaleString()}
              note={`${stats.prevMonthNew} last month`}
              trend={newTrend}
              color="purple"
              data={stats.months.map((m) => m.added)}
            />
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-3">
            <div className="rounded-2xl border border-gray-200 bg-white p-5 lg:col-span-2">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold">User Growth</h2>
                <span className="rounded-full border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600">Last 6 months</span>
              </div>
              <div className="mt-4">
                <GrowthChart data={growth} />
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