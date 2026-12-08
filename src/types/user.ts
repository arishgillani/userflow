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