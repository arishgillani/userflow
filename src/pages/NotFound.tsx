import { Link } from "react-router";
import { useAuth } from "../context/authContext";

function NotFound() {
  const { session } = useAuth();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-3 bg-white px-6 text-center text-gray-900">
      <p className="text-6xl font-extrabold text-blue-600">404</p>
      <h1 className="text-2xl font-bold">Page not found</h1>
      <p className="max-w-sm text-sm text-gray-600">The page you're looking for doesn't exist or has been moved.</p>
      <Link
        to={session ? "/dashboard" : "/"}
        className="mt-3 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
      >
        {session ? "Back to dashboard" : "Back to home"}
      </Link>
    </main>
  );
}

export default NotFound;