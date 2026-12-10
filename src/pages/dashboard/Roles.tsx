import { useState } from "react";
import { Eye, Lock, PencilLine, RotateCcw, ShieldCheck } from "lucide-react";
import { defaultPermissions, permissions, roleInfo, users } from "../../data/mock";
import { roles, type Role } from "../../types/user";
import Switch from "../../components/dashboard/Switch";

const roleIcons = { Admin: ShieldCheck, Editor: PencilLine, Viewer: Eye };

function Roles() {
  const [granted, setGranted] = useState<Record<Role, string[]>>(defaultPermissions);

  const toggle = (role: Role, key: string) =>
    setGranted((g) => ({
      ...g,
      [role]: g[role].includes(key) ? g[role].filter((k) => k !== key) : [...g[role], key],
    }));

  const userCount = (role: Role) => users.filter((u) => u.role === role).length;

  return (
    <div className="mx-auto max-w-7xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Roles</h1>
          <p className="mt-1 text-sm text-gray-600">Control what each role is allowed to do.</p>
        </div>
        <button
          onClick={() => setGranted(defaultPermissions)}
          className="flex items-center gap-2 cursor-pointer rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
        >
          <RotateCcw size={16} /> Reset to defaults
        </button>
      </div>

      {/* Role cards */}
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {roles.map((role) => {
          const Icon = roleIcons[role];
          const info = roleInfo[role];
          const count = granted[role].length;
          return (
            <div key={role} className="rounded-2xl border border-gray-200 bg-white p-5">
              <div className="flex items-center justify-between">
                <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${info.box}`}>
                  <Icon size={22} />
                </span>
                <span className="text-sm font-semibold text-gray-600">
                  {userCount(role)} {userCount(role) === 1 ? "user" : "users"}
                </span>
              </div>
              <h2 className="mt-4 text-xl font-bold">{role}</h2>
              <p className="mt-1 text-[16px] leading-6  text-gray-600">{info.description}</p>

              <div className="mt-5">
                <div className="flex justify-between text-xs font-medium text-gray-500">
                  <span>Permissions</span>
                  <span>{count} of {permissions.length}</span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-gray-100">
                  <div className={`h-full rounded-full transition-all ${info.bar}`} style={{ width: `${(count / permissions.length) * 100}%` }} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Permissions matrix */}
      <div className="mt-4 overflow-hidden rounded-2xl border border-gray-200 bg-white">
        <div className="border-b border-gray-100 px-5 py-4">
          <h2 className="text-base font-bold">Permissions</h2>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-gray-600">
            <Lock size={14} /> Admin always has full access and can't be changed.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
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
                <tr key={p.key} className="hover:bg-gray-50">
                  <td className="px-5 py-3.5">
                    <p className="font-semibold">{p.label}</p>
                    <p className="text-xs text-gray-500">{p.description}</p>
                  </td>
                  {roles.map((r) => (
                    <td key={r} className="px-5 py-3.5">
                      <div className="flex justify-center">
                        <Switch
                          checked={granted[r].includes(p.key)}
                          disabled={r === "Admin"}
                          label={`${r}: ${p.label}`}
                          onChange={() => toggle(r, p.key)}
                        />
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Roles;