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
  "Signed in",
  "Created user",
  "Updated user",
  "Deleted user",
  "Changed role",
  "Suspended user",
  "Updated settings",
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

// A row from the "profiles" table in Supabase
export type Profile = {
  id: string;
  full_name: string | null;
  email: string | null;
  role: Role;
  status: Status;
  created_at: string;
};