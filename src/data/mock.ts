import type { ActivityLog, LogAction, Role, User } from "../types/user";

export type { Status, Role } from "../types/user.ts";

export const growth = [
  { label: "Jan", value: 820 },
  { label: "Feb", value: 1150 },
  { label: "Mar", value: 1480 },
  { label: "Apr", value: 1790 },
  { label: "May", value: 2310 },
  { label: "Jun", value: 2847 },
];

export const users: User[] = [
  { id: "1", name: "Ayesha Shah", email: "ayesha@example.com", role: "Admin", status: "Active", joined: "2026-06-02" },
  { id: "2", name: "Michael Khan", email: "michael@example.com", role: "Editor", status: "Active", joined: "2026-05-28" },
  { id: "3", name: "Sarah Patel", email: "sarah@example.com", role: "Viewer", status: "Pending", joined: "2026-05-21" },
  { id: "4", name: "John Doe", email: "john@example.com", role: "Viewer", status: "Suspended", joined: "2026-05-14" },
  { id: "5", name: "Emma Wilson", email: "emma@example.com", role: "Editor", status: "Active", joined: "2026-05-09" },
  { id: "6", name: "Liam Brown", email: "liam@example.com", role: "Viewer", status: "Active", joined: "2026-04-30" },
  { id: "7", name: "Sophia Martinez", email: "sophia@example.com", role: "Admin", status: "Active", joined: "2026-04-22" },
  { id: "8", name: "Noah Davis", email: "noah@example.com", role: "Editor", status: "Pending", joined: "2026-04-17" },
  { id: "9", name: "Olivia Garcia", email: "olivia@example.com", role: "Viewer", status: "Active", joined: "2026-04-05" },
  { id: "10", name: "Ethan Clark", email: "ethan@example.com", role: "Viewer", status: "Suspended", joined: "2026-03-29" },
  { id: "11", name: "Zara Ahmed", email: "zara@example.com", role: "Editor", status: "Active", joined: "2026-03-18" },
  { id: "12", name: "Daniel Lee", email: "daniel@example.com", role: "Viewer", status: "Active", joined: "2026-03-07" },
  { id: "13", name: "Hannah Scott", email: "hannah@example.com", role: "Editor", status: "Pending", joined: "2026-02-25" },
  { id: "14", name: "Omar Farooq", email: "omar@example.com", role: "Viewer", status: "Active", joined: "2026-02-11" },
  { id: "15", name: "Grace Kim", email: "grace@example.com", role: "Admin", status: "Active", joined: "2026-01-30" },
  { id: "16", name: "Lucas Moore", email: "lucas@example.com", role: "Viewer", status: "Suspended", joined: "2026-01-12" },
];

// First five users, shown on the dashboard overview
export const recentUsers = users.slice(0, 5);

export const roleInfo: Record<Role, { description: string; box: string; bar: string }> = {
  Admin: { description: "Full access to every feature, including roles and settings.", box: "bg-purple-50 text-purple-500", bar: "bg-purple-600" },
  Editor: { description: "Can add and update users, and view activity across the platform.", box: "bg-blue-50 text-blue-600", bar: "bg-blue-600" },
  Viewer: { description: "Read-only access. Can look at users but not change anything.", box: "bg-gray-100 text-gray-600", bar: "bg-gray-500" },
};

export const permissions = [
  { key: "view_users", label: "View users", description: "See the users list and profiles" },
  { key: "create_users", label: "Add users", description: "Create new user accounts" },
  { key: "edit_users", label: "Edit users", description: "Update user details, roles and status" },
  { key: "delete_users", label: "Delete users", description: "Permanently remove user accounts" },
  { key: "view_logs", label: "View activity logs", description: "See who did what and when" },
  { key: "manage_roles", label: "Manage roles", description: "Change what each role can do" },
  { key: "manage_settings", label: "Manage settings", description: "Change platform-wide settings" },
];

export const defaultPermissions: Record<Role, string[]> = {
  Admin: permissions.map((p) => p.key),
  Editor: ["view_users", "create_users", "edit_users", "view_logs"],
  Viewer: ["view_users"],
};

// Timestamps are relative to "now" so the Today / Yesterday groups always make sense
const ago = (minutes: number) => new Date(Date.now() - minutes * 60_000).toISOString();

const log = (id: string, actor: string, action: LogAction, target: string | null, minutes: number, detail?: string): ActivityLog => ({
  id, actor, action, target, detail, at: ago(minutes),
});

export const activityLogs: ActivityLog[] = [
  log("1", "Ayesha Shah", "Changed role", "Michael Khan", 12, "Viewer to Editor"),
  log("2", "Sophia Martinez", "Created user", "Hannah Scott", 45),
  log("3", "Grace Kim", "Signed in", null, 70),
  log("4", "Ayesha Shah", "Suspended user", "Ethan Clark", 130, "Policy violation"),
  log("5", "Michael Khan", "Updated user", "Sarah Patel", 190, "Email address changed"),
  log("6", "Sophia Martinez", "Signed in", null, 260),
  log("7", "Grace Kim", "Updated settings", "Notification preferences", 410),
  log("8", "Ayesha Shah", "Deleted user", "Test Account", 1500),
  log("9", "Michael Khan", "Created user", "Noah Davis", 1580),
  log("10", "Emma Wilson", "Updated user", "Liam Brown", 1700, "Status set to Active"),
  log("11", "Sophia Martinez", "Changed role", "Zara Ahmed", 1820, "Viewer to Editor"),
  log("12", "Ayesha Shah", "Signed in", null, 1900),
  log("13", "Grace Kim", "Suspended user", "Lucas Moore", 2900, "Repeated failed logins"),
  log("14", "Emma Wilson", "Created user", "Omar Farooq", 3100),
  log("15", "Ayesha Shah", "Updated settings", "Password policy", 3300),
  log("16", "Michael Khan", "Signed in", null, 3500),
  log("17", "Sophia Martinez", "Updated user", "Olivia Garcia", 4400, "Name corrected"),
  log("18", "Grace Kim", "Deleted user", "Duplicate Account", 4600),
  log("19", "Ayesha Shah", "Changed role", "Emma Wilson", 5800, "Viewer to Editor"),
  log("20", "Emma Wilson", "Signed in", null, 6100),
  log("21", "Michael Khan", "Created user", "Daniel Lee", 7300),
  log("22", "Sophia Martinez", "Updated settings", "Session timeout", 8400),
  log("23", "Grace Kim", "Updated user", "John Doe", 9000, "Status set to Suspended"),
  log("24", "Ayesha Shah", "Signed in", null, 9400),
];

export const currentUser = { name: "Arish Gillani", email: "admin@userflow.com", role: "Admin" as Role };