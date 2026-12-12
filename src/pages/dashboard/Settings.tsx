import { useState, type ComponentType, type FormEvent, type ReactNode } from "react";
import { useNavigate } from "react-router";
import { Bell, CheckCircle2, Eye, EyeOff, Lock, LogOut, Trash2, User } from "lucide-react";
import Field, { inputClass } from "../../components/dashboard/Field";
import Modal from "../../components/dashboard/Modal";
import Switch from "../../components/dashboard/Switch";
import { RoleBadge } from "../../components/dashboard/StatusBadge";
import { useAuth } from "../../context/authContext";
import { displayName, initials } from "../../lib/userDisplay";

const notificationOptions = [
  { key: "signups", label: "New user sign-ups", description: "Get an email when someone creates an account" },
  { key: "weekly", label: "Weekly summary", description: "A digest of user growth and activity" },
  { key: "security", label: "Security alerts", description: "Suspicious logins and permission changes" },
  { key: "product", label: "Product updates", description: "News about new UserFlow features" },
];

const primaryButton = "rounded-xl cursor-pointer bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700";

type CardProps = { icon: ComponentType<{ size?: number }>; title: string; description: string; children: ReactNode };

function Card({ icon: Icon, title, description, children }: CardProps) {
  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-6">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
          <Icon size={20} />
        </span>
        <div>
          <h2 className="text-base font-bold">{title}</h2>
          <p className="text-sm text-gray-600">{description}</p>
        </div>
      </div>
      <div className="mt-6">{children}</div>
    </section>
  );
}

function SavedMessage({ text }: { text: string | null }) {
  if (!text) return null;
  return (
    <span className="flex items-center gap-1.5 text-sm font-medium text-green-700">
      <CheckCircle2 size={16} /> {text}
    </span>
  );
}

// Shows a message for a few seconds, then hides it
function useFlash() {
  const [message, setMessage] = useState<string | null>(null);
  const flash = (text: string) => {
    setMessage(text);
    setTimeout(() => setMessage(null), 3000);
  };
  return [message, flash] as const;
}

type PasswordFieldProps = { label: string; value: string; onChange: (v: string) => void; error?: string; autoComplete: string };

function PasswordField({ label, value, onChange, error, autoComplete }: PasswordFieldProps) {
  const [show, setShow] = useState(false);
  return (
    <Field label={label} error={error}>
      <div className="relative">
        <input
          type={show ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete={autoComplete}
          className={`${inputClass} pr-12`}
        />
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          aria-label={show ? "Hide password" : "Show password"}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full cursor-pointer p-1.5 text-gray-400 hover:text-blue-600"
        >
          {show ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </Field>
  );
}

function Settings() {
  const navigate = useNavigate();

  const { user, profile, signOut } = useAuth();
  const role = profile?.role ?? "Viewer";

  // Profile
  const [name, setName] = useState(displayName(user));
  const [email, setEmail] = useState(user?.email ?? "");
  const [profileErrors, setProfileErrors] = useState<{ name?: string; email?: string }>({});
  const [profileSaved, flashProfile] = useFlash();

  const saveProfile = (e: FormEvent) => {
    e.preventDefault();
    const next: typeof profileErrors = {};
    if (name.trim().length < 2) next.name = "Enter your full name.";
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = "Enter a valid email address.";
    setProfileErrors(next);
    if (Object.keys(next).length === 0) flashProfile("Profile updated");
  };

  // Password
  const [pw, setPw] = useState({ current: "", next: "", confirm: "" });
  const [pwErrors, setPwErrors] = useState<{ current?: string; next?: string; confirm?: string }>({});
  const [pwSaved, flashPw] = useFlash();

  const savePassword = (e: FormEvent) => {
    e.preventDefault();
    const next: typeof pwErrors = {};
    if (!pw.current) next.current = "Enter your current password.";
    if (pw.next.length < 8) next.next = "Password must be at least 8 characters.";
    if (pw.confirm !== pw.next) next.confirm = "Passwords do not match.";
    setPwErrors(next);
    if (Object.keys(next).length === 0) {
      setPw({ current: "", next: "", confirm: "" });
      flashPw("Password changed");
    }
  };

  // Notifications (saved instantly when toggled)
  const [notify, setNotify] = useState<Record<string, boolean>>({ signups: true, weekly: true, security: true, product: false });

  // Danger zone
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [loggedOut, flashLogout] = useFlash();

  return (
    <div className="max-w-3xl lg:ml-40">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Settings</h1>
      <p className="mt-1 text-sm text-gray-600">Manage your account and preferences.</p>

      <div className="mt-6 space-y-4">
        {/* Profile */}
        <Card icon={User} title="Profile" description="Your personal information.">
          <div className="mb-6 flex items-center gap-4">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-xl font-bold text-white">
              {initials(name)}
            </span>
            <div>
              <p className="font-semibold">{name || "Your name"}</p>
              <div className="mt-1"><RoleBadge role={role}/></div>
            </div>
          </div>

          <form onSubmit={saveProfile} noValidate className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name" error={profileErrors.name}>
                <input value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
              </Field>
              <Field label="Email" error={profileErrors.email}>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
              </Field>
            </div>
            <Field label="Role">
              <input value={role} disabled className={inputClass} />
            </Field>
            <div className="flex items-center gap-4">
              <button type="submit" className={primaryButton}>Save changes</button>
              <SavedMessage text={profileSaved} />
            </div>
          </form>
        </Card>

        {/* Password */}
        <Card icon={Lock} title="Password" description="Use a strong password you don't use anywhere else.">
          <form onSubmit={savePassword} noValidate className="space-y-4">
            <PasswordField label="Current password" value={pw.current} onChange={(v) => setPw({ ...pw, current: v })} error={pwErrors.current} autoComplete="current-password" />
            <div className="grid gap-4 sm:grid-cols-2">
              <PasswordField label="New password" value={pw.next} onChange={(v) => setPw({ ...pw, next: v })} error={pwErrors.next} autoComplete="new-password" />
              <PasswordField label="Confirm new password" value={pw.confirm} onChange={(v) => setPw({ ...pw, confirm: v })} error={pwErrors.confirm} autoComplete="new-password" />
            </div>
            <div className="flex items-center gap-4">
              <button type="submit" className={primaryButton}>Update password</button>
              <SavedMessage text={pwSaved} />
            </div>
          </form>
        </Card>

        {/* Notifications */}
        <Card icon={Bell} title="Notifications" description="Choose what you want to hear about. Changes save automatically.">
          <ul className="divide-y divide-gray-100">
            {notificationOptions.map((o) => (
              <li key={o.key} className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0">
                <div>
                  <p className="text-sm font-semibold">{o.label}</p>
                  <p className="text-xs text-gray-500">{o.description}</p>
                </div>
                <Switch checked={notify[o.key]} label={o.label} onChange={() => setNotify((n) => ({ ...n, [o.key]: !n[o.key] }))} />
              </li>
            ))}
          </ul>
        </Card>

        {/* Danger zone */}
        <section className="rounded-2xl border border-red-200 bg-white p-6">
          <h2 className="text-base font-bold text-red-600">Danger zone</h2>
          <div className="mt-4 divide-y divide-gray-100">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
              <div>
                <p className="text-sm font-semibold">Log out of all devices</p>
                <p className="text-xs text-gray-500">End every active session except this one.</p>
              </div>
              <div className="flex items-center gap-3">
                <SavedMessage text={loggedOut} />
                <button onClick={() => flashLogout("Other sessions ended")} className="flex items-center gap-2 cursor-pointer rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-200">
                  <LogOut size={16} /> Log out everywhere
                </button>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4">
              <div>
                <p className="text-sm font-semibold">Delete account</p>
                <p className="text-xs text-gray-500">Permanently remove your account and all of its data.</p>
              </div>
              <button onClick={() => setConfirmDelete(true)} className="flex items-center gap-2 cursor-pointer rounded-xl border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-100">
                <Trash2 size={16} /> Delete account
              </button>
            </div>
          </div>
        </section>
      </div>

      {confirmDelete && (
        <Modal title="Delete account" onClose={() => setConfirmDelete(false)}>
          <p className="text-sm text-gray-600">Are you sure? Your account and all of its data will be permanently removed. This can't be undone.</p>
          <div className="mt-6 flex justify-end gap-3">
            <button onClick={() => setConfirmDelete(false)} className="rounded-xl border cursor-pointer border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-200">
              Cancel
            </button>
            <button
              onClick={async () => {
                await signOut();
                navigate("/signup");
              }}
              className="rounded-xl cursor-pointer bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700">
              Delete my account
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}

export default Settings;