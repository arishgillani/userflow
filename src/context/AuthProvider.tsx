import { useCallback, useEffect, useState, type ReactNode } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";
import type { Profile } from "../types/user";
import { AuthContext } from "./authContext";

function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [fetchedProfile, setFetchedProfile] = useState<Profile | null>(null);
  const [suspended, setSuspended] = useState(false);

  useEffect(() => {
    // Check for an existing login when the app loads
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });

    // Keep in sync when the user logs in or out
    const { data } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
      if (newSession) setSuspended(false); // a fresh login clears the old notice
    });
    return () => data.subscription.unsubscribe();
  }, []);

  // Load this person's profile (role, status) from the database
  const userId = session?.user.id;
  useEffect(() => {
    if (!userId) return;
    let cancelled = false;
    supabase
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .single()
      .then(({ data }) => {
        if (cancelled) return;
        const loaded = data as Profile | null;
        setFetchedProfile(loaded);
        // A suspended person is signed straight back out
        if (loaded?.status === "Suspended") {
          setSuspended(true);
          supabase.auth.signOut();
        }
      });
    return () => {
      cancelled = true;
    };
  }, [userId]);

  // Ignore a profile that belongs to someone who has since logged out
  const profile = fetchedProfile && fetchedProfile.id === userId ? fetchedProfile : null;

  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
  }, []);

  return (
    <AuthContext.Provider value={{ session, user: session?.user ?? null, profile, loading, suspended, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;