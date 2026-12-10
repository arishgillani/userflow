import type { Role, Status } from "../../types/user";

const statusStyles: Record<Status, string> = {
  Active: "bg-green-200 text-green-700",
  Pending: "bg-yellow-100 text-yellow-700",
  Suspended: "bg-red-200 text-red-500",
};

const roleStyles: Record<Role, string> = {
  Admin: "bg-purple-200 text-purple-500",
  Editor: "bg-blue-100 text-blue-700",
  Viewer: "bg-gray-200 text-gray-700",
};  

export function StatusBadge({ status }: { status: Status }) {
  return <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[status]}`}>{status}</span>;
}

export function RoleBadge({ role }: { role: Role }) {
  return <span className={`rounded-full px-3 py-1 text-xs font-semibold ${roleStyles[role]}`}>{role}</span>;
}