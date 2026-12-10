import { useMemo, useState, type ComponentType } from "react";
import { Ban, ClipboardList, LogIn, Pencil, Search, Settings, ShieldCheck, Trash2, UserPlus } from "lucide-react";
import { activityLogs } from "../../data/mock";
import { logActions, type LogAction } from "../../types/user";

const PAGE_SIZE = 10;

const meta: Record<LogAction, { icon: ComponentType<{ size?: number }>; box: string; verb: string }> = {
  "Signed in": { icon: LogIn, box: "bg-gray-100 text-gray-600", verb: "signed in" },
  "Created user": { icon: UserPlus, box: "bg-green-50 text-green-600", verb: "created the user" },
  "Updated user": { icon: Pencil, box: "bg-blue-50 text-blue-600", verb: "updated" },
  "Deleted user": { icon: Trash2, box: "bg-red-50 text-red-600", verb: "deleted the user" },
  "Changed role": { icon: ShieldCheck, box: "bg-purple-50 text-purple-600", verb: "changed the role of" },
  "Suspended user": { icon: Ban, box: "bg-amber-50 text-amber-600", verb: "suspended" },
  "Updated settings": { icon: Settings, box: "bg-gray-100 text-gray-600", verb: "updated" },
};

const dayKey = (iso: string) => new Date(iso).toDateString();

function dayLabel(iso: string) {
  const d = new Date(iso);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);
  if (d.toDateString() === today.toDateString()) return "Today";
  if (d.toDateString() === yesterday.toDateString()) return "Yesterday";
  return d.toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" });
}

const formatTime = (iso: string) =>
  new Date(iso).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });

const filterClass =
  "rounded-xl cursor-pointer border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100";

function ActivityLogs() {
  const [search, setSearch] = useState("");
  const [action, setAction] = useState("All");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return activityLogs.filter(
      (l) =>
        (action === "All" || l.action === action) &&
        (!q || l.actor.toLowerCase().includes(q) || (l.target ?? "").toLowerCase().includes(q))
    );
  }, [search, action]);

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
            <p className="font-semibold text-gray-700">No activity found</p>
            <p className="text-sm">Try a different search or clear the filter.</p>
          </div>
        )}

        {/* Load more */}
        {filtered.length > visible && (
          <div className="border-t border-gray-100 p-4 text-center">
            <button
              onClick={() => setVisible((v) => v + PAGE_SIZE)}
              className="rounded-xl cursor-pointer border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
            >
              Load more ({filtered.length - visible} remaining)
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default ActivityLogs;