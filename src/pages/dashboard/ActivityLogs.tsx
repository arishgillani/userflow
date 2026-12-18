import { useEffect, useMemo, useState, type ComponentType } from "react";
import {
  AlertCircle, Ban, ClipboardList, LogIn, Loader2, Lock, Pencil, RefreshCw, Search, ShieldCheck, Trash2, UserCheck, UserPlus,
} from "lucide-react";
import { useAuth } from "../../context/authContext";
import { supabase } from "../../lib/supabase";
import { logActions, type ActivityLog, type LogAction } from "../../types/user";

const PAGE_SIZE = 10;

const meta: Record<LogAction, { icon: ComponentType<{ size?: number }>; box: string; verb: string }> = {
  "Signed up": { icon: UserPlus, box: "bg-green-50 text-green-600", verb: "signed up" },
  "Signed in": { icon: LogIn, box: "bg-gray-100 text-gray-600", verb: "signed in" },
  "Changed role": { icon: ShieldCheck, box: "bg-purple-50 text-purple-600", verb: "changed the role of" },
  "Suspended user": { icon: Ban, box: "bg-amber-50 text-amber-600", verb: "suspended" },
  "Reactivated user": { icon: UserCheck, box: "bg-green-50 text-green-600", verb: "reactivated" },
  "Changed status": { icon: RefreshCw, box: "bg-blue-50 text-blue-600", verb: "changed the status of" },
  "Deleted user": { icon: Trash2, box: "bg-red-50 text-red-600", verb: "deleted the user" },
  "Updated profile": { icon: Pencil, box: "bg-blue-50 text-blue-600", verb: "updated" },
};

type LogRow = {
  id: string;
  actor_name: string;
  action: LogAction;
  target_name: string | null;
  detail: string | null;
  created_at: string;
};

const toLog = (r: LogRow): ActivityLog => ({
  id: r.id,
  actor: r.actor_name,
  action: r.action,
  target: r.target_name,
  detail: r.detail ?? undefined,
  at: r.created_at,
});

const dayKey = (iso: string) => new Date(iso).toDateString();

function dayLabel(iso: string) {
  const d = new Date(iso);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);
  if (d.toDateString() === today.toDateString()) return "Today";
  if (d.toDateString() === yesterday.toDateString()) return "Yesterday";
  return d.toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric", year: "numeric" });
}

const formatTime = (iso: string) =>
  new Date(iso).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });

const filterClass =
  "rounded-xl cursor-pointer border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100";

function ActivityLogs() {
  const { profile } = useAuth();
  const noAccess = profile?.role === "Viewer";

  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  const [search, setSearch] = useState("");
  const [action, setAction] = useState("All");
  const [visible, setVisible] = useState(PAGE_SIZE);

  // Load the 500 most recent entries
  useEffect(() => {
    let cancelled = false;
    supabase
      .from("activity_logs")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(500)
      .then(({ data, error: err }) => {
        if (cancelled) return;
        if (err) setError(err.message);
        else {
          setError("");
          setLogs((data as LogRow[]).map(toLog));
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

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return logs.filter(
      (l) =>
        (action === "All" || l.action === action) &&
        (!q || l.actor.toLowerCase().includes(q) || (l.target ?? "").toLowerCase().includes(q))
    );
  }, [logs, search, action]);

  const shown = filtered.slice(0, visible);

  // Group the visible entries by day, keeping newest first
  const groups = shown.reduce<{ key: string; label: string; items: typeof shown }[]>((acc, log) => {
    const key = dayKey(log.at);
    const last = acc[acc.length - 1];
    if (last && last.key === key) last.items.push(log);
    else acc.push({ key, label: dayLabel(log.at), items: [log] });
    return acc;
  }, []);

  return (
    <div className="mx-auto max-w-7xl">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Activity Logs</h1>
      <p className="mt-1 text-sm text-gray-600">A record of who did what across your platform.</p>

      {noAccess ? (
        <div className="mt-6 flex flex-col items-center gap-2 rounded-2xl border border-gray-200 px-6 py-16 text-center text-gray-500">
          <Lock size={32} className="text-gray-400" />
          <p className="font-semibold text-gray-700">You don't have access to this page</p>
          <p className="text-sm">Only Admins and Editors can view the activity log.</p>
        </div>
      ) : (
        <>
          {/* Search + filter */}
          <div className="mt-6 flex flex-wrap gap-3">
            <div className="relative min-w-60 flex-1">
              <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="search"
                value={search}
                onChange={(e) => { setSearch(e.target.value); setVisible(PAGE_SIZE); }}
                placeholder="Search by person or target"
                className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-11 pr-4 text-sm outline-none placeholder:text-gray-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>
            <select
              value={action}
              onChange={(e) => { setAction(e.target.value); setVisible(PAGE_SIZE); }}
              className={filterClass}
              aria-label="Filter by action"
            >
              <option value="All">All actions</option>
              {logActions.map((a) => <option key={a}>{a}</option>)}
            </select>
          </div>

          {/* Timeline */}
          <div className="mt-4 overflow-hidden rounded-2xl border border-gray-200 bg-white">
            {loading ? (
              <div className="flex items-center justify-center gap-2 px-6 py-14 text-gray-500">
                <Loader2 size={20} className="animate-spin text-blue-600" /> Loading activity...
              </div>
            ) : error ? (
              <div className="flex flex-col items-center gap-3 px-6 py-14 text-center">
                <AlertCircle size={32} className="text-red-500" />
                <p className="font-semibold text-gray-700">Couldn't load activity</p>
                <p className="text-sm text-gray-500">{error}</p>
                <button onClick={retry} className="cursor-pointer rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50">
                  Try again
                </button>
              </div>
            ) : (
              <>
                {groups.map((g) => (
                  <section key={g.key}>
                    <h2 className="border-b border-gray-100 bg-gray-50 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-gray-500">
                      {g.label}
                    </h2>
                    <ul className="divide-y divide-gray-100">
                      {g.items.map((l) => {
                        const { icon: Icon, box, verb } = meta[l.action];
                        return (
                          <li key={l.id} className="flex items-start gap-4 px-5 py-4 transition-colors hover:bg-gray-50">
                            <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${box}`}>
                              <Icon size={18} />
                            </span>
                            <div className="min-w-0 flex-1">
                              <p className="text-sm text-gray-700">
                                <span className="font-semibold text-gray-900">{l.actor}</span> {verb}
                                {l.target && <> <span className="font-semibold text-gray-900">{l.target}</span></>}
                              </p>
                              {l.detail && <p className="mt-0.5 text-xs text-gray-500">{l.detail}</p>}
                            </div>
                            <time dateTime={l.at} className="shrink-0 text-xs font-medium text-gray-500">
                              {formatTime(l.at)}
                            </time>
                          </li>
                        );
                      })}
                    </ul>
                  </section>
                ))}

                {/* Empty state */}
                {filtered.length === 0 && (
                  <div className="flex flex-col items-center gap-2 px-6 py-14 text-center text-gray-500">
                    <ClipboardList size={32} className="text-gray-400" />
                    <p className="font-semibold text-gray-700">{logs.length === 0 ? "No activity yet" : "No activity found"}</p>
                    <p className="text-sm">
                      {logs.length === 0 ? "Events will appear here as people use the app." : "Try a different search or clear the filter."}
                    </p>
                  </div>
                )}

                {/* Load more */}
                {filtered.length > visible && (
                  <div className="border-t border-gray-100 p-4 text-center">
                    <button
                      onClick={() => setVisible((v) => v + PAGE_SIZE)}
                      className="cursor-pointer rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                    >
                      Load more ({filtered.length - visible} remaining)
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default ActivityLogs;