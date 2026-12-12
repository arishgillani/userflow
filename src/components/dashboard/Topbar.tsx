import { Bell, Menu, Search } from "lucide-react";
import { useAuth } from "../../context/authContext";
import { displayName, initials } from "../../lib/userDisplay";

function Topbar({ onMenu }: { onMenu: () => void }) {
  const { user } = useAuth();
  const name = displayName(user);

  return (
    <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-gray-200 bg-white px-4 py-3 sm:px-6 lg:px-8">
      <button onClick={onMenu} aria-label="Open menu" className="rounded-full p-2 text-gray-700 hover:bg-gray-100 lg:hidden">
        <Menu size={22} />
      </button>

      <div className="relative max-w-md flex-1">
        <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="search"
          placeholder="Search users, roles..."
          className="w-full rounded-full border border-gray-200 bg-gray-50 py-2.5 pl-11 pr-4 text-sm outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
        />
      </div>

      <div className="ml-auto flex items-center gap-3">
        <button aria-label="Notifications" className="relative rounded-full border border-gray-200 p-2.5 text-gray-600 transition hover:bg-gray-50">
          <Bell size={18} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
        </button>

        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">{initials(name)}</span>
          <div className="hidden leading-tight sm:block">
            <p className="text-sm font-semibold">{name}</p>
            <p className="text-xs text-gray-500">{user?.email}</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Topbar;