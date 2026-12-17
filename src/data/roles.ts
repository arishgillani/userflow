import type { Role } from "../types/user";

const everyone: Role[] = ["Admin", "Editor", "Viewer"];

export const roleInfo: Record<Role, { description: string; box: string; bar: string }> = {
  Admin: {
    description: "Full control. Can change roles, suspend accounts and delete users.",
    box: "bg-purple-50 text-purple-600",
    bar: "bg-purple-600",
  },
  Editor: {
    description: "Can view users and the dashboard, and suspend or reactivate non-admin accounts.",
    box: "bg-blue-50 text-blue-600",
    bar: "bg-blue-600",
  },
  Viewer: {
    description: "Read-only access. Can view users and the dashboard.",
    box: "bg-gray-100 text-gray-600",
    bar: "bg-gray-500",
  },
};

export const permissions: { label: string; description: string; roles: Role[] }[] = [
  { label: "View users", description: "See the users list with everyone's role and status", roles: everyone },
  { label: "View the dashboard", description: "See user totals and growth charts", roles: everyone },
  { label: "View activity logs", description: "See who did what and when", roles: ["Admin", "Editor"] },
  { label: "Edit own profile", description: "Update your own name", roles: everyone },
  { label: "Change roles", description: "Promote or demote other users", roles: ["Admin"] },
  { label: "Suspend or reactivate users", description: "Block an account from signing in, or allow it again (Editors cannot do this for Admins)", roles: ["Admin", "Editor"] },
  { label: "Delete users", description: "Permanently remove an account and its login", roles: ["Admin"] },
];