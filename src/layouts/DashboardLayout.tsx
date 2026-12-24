import { useEffect, useState } from "react";
import { Outlet } from "react-router";
import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";

const THEME_KEY = "userflow-theme";

function readSavedTheme() {
  try {
    return localStorage.getItem(THEME_KEY) === "dark";
  } catch {
    return false; // storage can be blocked, so fall back to light
  }
}

function DashboardLayout() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(readSavedTheme);

  // Dark scrollbars and form controls for the whole page, only while the dashboard is open
  useEffect(() => {
    document.documentElement.style.colorScheme = dark ? "dark" : "";
    return () => {
      document.documentElement.style.colorScheme = "";
    };
  }, [dark]);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    try {
      localStorage.setItem(THEME_KEY, next ? "dark" : "light");
    } catch {
      /* storage unavailable: the choice just won't be remembered */
    }
  };

  return (
    <div className={`${dark ? "dark " : ""}min-h-screen bg-[color:var(--page)] text-gray-900`}>
      <Sidebar open={open} onClose={() => setOpen(false)} />
      <div className="lg:pl-64">
        <Topbar onMenu={() => setOpen(true)} dark={dark} onToggleTheme={toggleTheme} />
        <main className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;