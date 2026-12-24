import { Menu, Moon, Sun } from "lucide-react";
import { useAuth } from "../../context/authContext";
import { displayName, initials } from "../../lib/userDisplay";

type TopbarProps = {
  onMenu: () => void;
  dark: boolean;
  onToggleTheme: () => void;
};

function Topbar({ onMenu, dark, onToggleTheme }: TopbarProps) {
  const { user } = useAuth();
  const name = displayName(user);

  return (
    <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-gray-200 bg-white px-4 py-3 sm:px-6 lg:px-8">
      {/* Menu button (phones and tablets only) */}
      <button onClick={onMenu} aria-label="Open menu" className="cursor-pointer rounded-full p-2 text-gray-700 hover:bg-gray-100 lg:hidden">
        <Menu size={22} />
      </button>

      <div className="ml-auto flex items-center gap-3">
        {/* Dark mode toggle */}
        <button
          onClick={onToggleTheme}
          aria-label="Dark mode"
          aria-pressed={dark}
          title={dark ? "Switch to light mode" : "Switch to dark mode"}
          className="cursor-pointer rounded-full border border-gray-200 p-2.5 text-gray-600 transition hover:bg-gray-50"
        >
          {dark ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Signed-in person */}
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">{initials(name)}</span>
        <div className="hidden leading-tight sm:block">
          <p className="text-sm font-semibold">{name}</p>
          <p className="text-xs text-gray-500">{user?.email}</p>
        </div>
      </div>
    </header>
  );
}

export default Topbar;