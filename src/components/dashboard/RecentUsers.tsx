import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { recentUsers, type Status } from "../../data/mock";

const badge: Record<Status, string> = {
  Active: "bg-green-200 text-green-700",
  Pending: "bg-purple-200 text-purple-500",
  Suspended: "bg-red-200 text-red-500",
};

const initials = (name: string) =>
  name.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase();

function RecentUsers() {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold">Recent Users</h2>
        <Link to="/dashboard/users" className="flex items-center gap-1 text-sm font-semibold text-blue-600 hover:underline">
          View all <ArrowRight size={14} />
        </Link>
      </div>

      <ul className="mt-4 divide-y divide-gray-100">
        {recentUsers.map((u) => (
          <li key={u.email} className="flex items-center gap-3 py-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-300 text-sm font-bold text-blue-700">
              {initials(u.name)}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{u.name}</p>
              <p className="truncate text-xs text-gray-500">{u.email}</p>
            </div>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${badge[u.status]}`}>{u.status}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default RecentUsers;