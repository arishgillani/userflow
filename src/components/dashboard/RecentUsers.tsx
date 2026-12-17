import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { StatusBadge } from "./StatusBadge";
import type { Status } from "../../types/user";

export type RecentUser = { id: string; name: string; email: string; status: Status };

const initials = (name: string) =>
  name.split(" ").filter(Boolean).map((p) => p[0]).join("").slice(0, 2).toUpperCase() || "?";

function RecentUsers({ users }: { users: RecentUser[] }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold">Recent Users</h2>
        <Link to="/dashboard/users" className="flex items-center gap-1 text-sm font-semibold text-blue-600 hover:underline">
          View all <ArrowRight size={14} />
        </Link>
      </div>

      {users.length === 0 ? (
        <p className="py-8 text-center text-sm text-gray-500">No users yet.</p>
      ) : (
        <ul className="mt-4 divide-y divide-gray-100">
          {users.map((u) => (
            <li key={u.id} className="flex items-center gap-3 py-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-700">
                {initials(u.name)}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{u.name}</p>
                <p className="truncate text-xs text-gray-500">{u.email}</p>
              </div>
              <StatusBadge status={u.status} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default RecentUsers;