import { Link, NavLink, useNavigate } from "react-router";
import { ClipboardList, LayoutDashboard, LogOut, Settings, ShieldCheck, Users, X } from "lucide-react";
import userflowLogo from "../../assets/userflow-logo.webp";
import { useAuth } from "../../context/authContext";

const items = [
  { label: "Dashboard", to: "/dashboard", icon: LayoutDashboard, end: true },
  { label: "Users", to: "/dashboard/users", icon: Users },
  { label: "Roles", to: "/dashboard/roles", icon: ShieldCheck },
  { label: "Activity Logs", to: "/dashboard/activity", icon: ClipboardList },
  { label: "Settings", to: "/dashboard/settings", icon: Settings },
];

type SidebarProps = { open: boolean; onClose: () => void };

function Sidebar({ open, onClose }: SidebarProps) {
  const { signOut, profile } = useAuth();
  const visibleItems = items.filter((i) => i.to !== "/dashboard/activity" || profile?.role !== "Viewer");
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut();
    navigate("/login");
  };
  return (
    <>
      {/* Dark overlay behind the sidebar on mobile */}
      {open && <div onClick={onClose} className="fixed inset-0 z-40 bg-black/30 lg:hidden" aria-hidden />}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-gray-200 bg-white p-4 transition-transform duration-200 lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"
          }`}
      >
        <div className="flex items-center justify-between px-2 pt-2">
          <Link to="/dashboard" className="relative h-10 overflow-hidden">
            <img
              src={userflowLogo}
              alt="UserFlow"
              className="h-11 w-auto"
            />

            <img
              src={userflowLogo}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 hidden h-11 w-auto brightness-0 invert dark:block"
              style={{ clipPath: "inset(0 33.9% 0 36%)" }}
            />
          </Link>
          <button onClick={onClose} aria-label="Close menu" className="rounded-full p-2 text-gray-500 hover:bg-gray-100 lg:hidden">
            <X size={20} />
          </button>
        </div>

        <nav className="mt-8 flex flex-1 flex-col gap-1">
          {visibleItems.map(({ label, to, icon: Icon, end }) => (
            <NavLink
              key={label}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${isActive ? "bg-blue-200 text-blue-600" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`
              }
            >
              <Icon size={20} />
              {label}
            </NavLink>
          ))}
        </nav>

        <button
          onClick={handleLogout}
          className="flex items-center gap-3 cursor-pointer rounded-xl px-4 py-3 text-sm font-semibold text-gray-600 transition-colors hover:bg-red-50 hover:text-red-600"
        >
          <LogOut size={20} />
          Log out
        </button>
      </aside>
    </>
  );
}

export default Sidebar;