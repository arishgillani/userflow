import type { User } from "@supabase/supabase-js";

export function displayName(user: User | null): string {
  const fullName = user?.user_metadata?.full_name as string | undefined;
  return fullName?.trim() || user?.email?.split("@")[0] || "User";
}

export function initials(name: string): string {
  return name.split(" ").filter(Boolean).map((p) => p[0]).join("").slice(0, 2).toUpperCase() || "?";
}