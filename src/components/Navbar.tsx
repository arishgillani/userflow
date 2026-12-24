import { useState } from "react";
import { Link } from "react-router";
import { Menu, X } from "lucide-react";
import userflowLogo from "../assets/userflow-logo.webp";

const links = [
  { label: "Home", to: "/" },
  { label: "Features", to: "/#features" },
  { label: "How it works", to: "/#how-it-works" },
];

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full px-4 pt-4 sm:px-6">
      <nav className="mx-auto max-w-6xl rounded-3xl border border-white/70 bg-white/60 px-4 py-2.5 shadow-lg shadow-blue-900/5 backdrop-blur-xl sm:px-6">
        <div className="flex items-center justify-between gap-4">
          {/* Logo (cropped to remove the empty space in the PNG) */}
          <Link to="/" className="h-10 shrink-0 overflow-hidden">
            <img src={userflowLogo} alt="UserFlow" className="h-10 w-auto mt-1" />
          </Link>

          {/* Desktop links */}
          <div className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                className="rounded-full px-4 py-2 text-md font-medium text-gray-800 transition-colors hover:bg-white/80 hover:text-blue-600"
              >
                {l.label}
              </Link>
            ))}
          </div>

          {/* Auth buttons */}
          <div className="flex items-center gap-2">
            <Link
              to="/login"
              className="hidden rounded-full px-4 py-2 text-sm font-semibold text-gray-800 transition-colors hover:text-blue-600 sm:block"
            >
              Sign In
            </Link>
            <Link
              to="/signup"
              className="rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-600/25 transition-all hover:-translate-y-0.5 hover:bg-blue-700"
            >
              Get Started
            </Link>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-label="Toggle menu"
              aria-expanded={open}
              className="rounded-full p-2 text-gray-800 hover:bg-white/80 md:hidden"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="mt-3 flex flex-col gap-1 border-t border-white/70 pt-3 md:hidden">
            {links.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-white/80 hover:text-blue-600"
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/login"
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-white/80 hover:text-blue-600"
            >
              Sign In
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Navbar;