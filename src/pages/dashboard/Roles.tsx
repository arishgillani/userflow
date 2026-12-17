import { useEffect, useMemo, useState } from "react";
import { AlertCircle, Check, Eye, Loader2, Minus, PencilLine, ShieldCheck } from "lucide-react";
import { useAuth } from "../../context/authContext";
import { supabase } from "../../lib/supabase";
import { permissions, roleInfo } from "../../data/roles";
import { roles, type Role } from "../../types/user";

const roleIcons = { Admin: ShieldCheck, Editor: PencilLine, Viewer: Eye };

function Roles() {
  const { profile } = useAuth();

  const [rows, setRows] = useState<{ role: Role }[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  // Load everyone's role so we can count how many people have each one
  useEffect(() => {
    let cancelled = false;
    supabase
      .from("profiles")
      .select("role")
      .then(({ data, error: err }) => {
        if (cancelled) return;
        if (err) setError(err.message);
        else {
          setError("");
          setRows(data as { role: Role }[]);
        }
        setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  const retry = () => {
    setLoading(true);
    setReloadKey((k) => k + 1);
  };

  const counts = useMemo(() => {
    const result: Record<Role, number> = { Admin: 0, Editor: 0, Viewer: 0 };
    rows.forEach((r) => {
      result[r.role] += 1;
    });
    return result;
  }, [rows]);

  return (
    <div className="mx-auto max-w-7xl">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Roles</h1>
      <p className="mt-1 text-sm text-gray-600">What each role is allowed to do. You can change a person's role from the Users page.</p>

      {loading ? (
        <div className="mt-6 flex items-center justify-center gap-2 rounded-2xl border border-gray-200 px-6 py-20 text-gray-500">
          <Loader2 size={20} className="animate-spin text-blue-600" /> Loading roles...
        </div>
      ) : error ? (
        <div className="mt-6 flex flex-col items-center gap-3 rounded-2xl border border-gray-200 px-6 py-16 text-center">
          <AlertCircle size={32} className="text-red-500" />
          <p className="font-semibold text-gray-700">Couldn't load roles</p>
          <p className="text-sm text-gray-500">{error}</p>
          <button onClick={retry} className="cursor-pointer rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50">
            Try again
          </button>
        </div>
      ) : (
        <>
          {/* Role cards */}
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {roles.map((role) => {
              const Icon = roleIcons[role];
              const info = roleInfo[role];
              const count = counts[role];
              const share = rows.length > 0 ? Math.round((count / rows.length) * 100) : 0;
              return (
                <div key={role} className="rounded-2xl border border-gray-200 bg-white p-5">
                  <div className="flex items-center justify-between">
                    <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${info.box}`}>
                      <Icon size={22} />
                    </span>
                    <span className="text-sm font-semibold text-gray-600">
                      {count} {count === 1 ? "user" : "users"}
                    </span>
                  </div>
                  <div className="mt-4 flex items-center gap-2">
                    <h2 className="text-lg font-bold">{role}</h2>
                    {profile?.role === role && (
                      <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700">Your role</span>
                    )}
                  </div>
                  <p className="mt-1 text-sm leading-6 text-gray-600">{info.description}</p>

                  <div className="mt-5">
                    <div className="flex justify-between text-xs font-medium text-gray-500">
                      <span>Share of all users</span>
                      <span>{share}%</span>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-gray-100">
                      <div className={`h-full rounded-full transition-all ${info.bar}`} style={{ width: `${share}%` }} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Permissions table (read-only) */}
          <div className="mt-4 overflow-hidden rounded-2xl border border-gray-200 bg-white">
            <div className="border-b border-gray-100 px-5 py-4">
              <h2 className="text-base font-bold">Permissions</h2>
              <p className="mt-1 text-sm text-gray-600">
                These rules are enforced by the database itself, so they apply even outside this interface.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
                  <tr>
                    <th className="px-5 py-3 font-semibold">Permission</th>
                    {roles.map((r) => (
                      <th key={r} className="px-5 py-3 text-center font-semibold">{r}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {permissions.map((p) => (
                    <tr key={p.label} className="hover:bg-gray-50">
                      <td className="px-5 py-3.5">
                        <p className="font-semibold">{p.label}</p>
                        <p className="text-xs text-gray-500">{p.description}</p>
                      </td>
                      {roles.map((r) => (
                        <td key={r} className="px-5 py-3.5">
                          <div className="flex justify-center">
                            {p.roles.includes(r) ? (
                              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-green-50 text-green-600" aria-label="Allowed">
                                <Check size={16} />
                              </span>
                            ) : (
                              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-100 text-gray-400" aria-label="Not allowed">
                                <Minus size={16} />
                              </span>
                            )}
                          </div>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Roles;