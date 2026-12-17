import { Loader2 } from "lucide-react";
import { Navigate, Outlet } from "react-router";
import { useAuth } from "../context/authContext";

function FullPageSpinner() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white text-blue-600">
      <Loader2 size={32} className="animate-spin" aria-label="Loading" />
    </div>
  );
}

// Only logged-in users can see these pages
export function ProtectedRoute() {
  const { session, profile, loading, suspended } = useAuth();

  // Wait while we check the login, or while a suspended user is being signed out
  if (loading || profile?.status === "Suspended") return <FullPageSpinner />;
  if (!session) return <Navigate to={suspended ? "/login?suspended=1" : "/login"} replace />;
  return <Outlet />;
}

// Login and signup: logged-in users get sent straight to the dashboard
export function PublicOnlyRoute() {
  const { session, loading } = useAuth();
  if (loading) return <FullPageSpinner />;
  return session ? <Navigate to="/dashboard" replace /> : <Outlet />;
}