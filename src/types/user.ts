export const roles = ["Admin", "Editor", "Viewer"] as const;
export const statuses = ["Active", "Pending", "Suspended"] as const;

export type Role = (typeof roles)[number];
export type Status = (typeof statuses)[number];

export type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: Status;
  joined: string; 
};

export const logActions = [
  "Signed up",
  "Signed in",
  "Changed role",
  "Suspended user",
  "Reactivated user",
  "Changed status",
  "Deleted user",
  "Updated profile",
] as const;

export type LogAction = (typeof logActions)[number];

export type ActivityLog = {
  id: string;
  actor: string;
  action: LogAction;
  target: string | null; 
  detail?: string;
  at: string; 
};

export type Profile = {
  id: string;
  full_name: string | null;
  email: string | null;
  role: Role;
  status: Status;
  notifications: Record<string, boolean>;
  created_at: string;
};