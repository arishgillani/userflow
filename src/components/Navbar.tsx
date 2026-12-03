
import { Link } from "react-router";
import userflowLogo from "../assets/userflow-logo.png";

function Navbar() {
  return (
    <header className="w-full px-5 pt-6">
      <nav className="max-w-7xl mx-auto flex items-center justify-between gap-4 rounded-full border border-white/70 bg-white/65 px-5 py-3 shadow-sm backdrop-blur-xl">

        {/* Logo */}
        <Link to="/" className="shrink-0">
          <img
            src={userflowLogo}
            alt="UserFlow"
            className="h-10 w-auto object-contain"
          />
        </Link>

        {/* Navigation links */}
        <div className="hidden md:flex items-center gap-7 rounded-full bg-white/50 px-7 py-3 text-sm font-medium text-gray-700">
          <Link
            to="/"
            className="hover:text-blue-600 transition-colors"
          >
            Home
          </Link>

          <a
            href="#features"
            className="hover:text-blue-600 transition-colors"
          >
            Features
          </a>
        </div>

        {/* Authentication buttons */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/login"
            className="hidden sm:block text-sm font-medium text-gray-800 hover:text-blue-600 transition-colors"
          >
            Sign In
          </Link>

          <Link
            to="/signup"
            className="rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition-all hover:bg-blue-700"
          >
            Get Started
          </Link>
        </div>

      </nav>
    </header>
  );
}

export default Navbar;
