import type { User } from "../types/user.ts";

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