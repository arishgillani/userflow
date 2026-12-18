import { useState, type ComponentType, type FormEvent, type ReactNode } from "react";
import { useNavigate } from "react-router";
import { AlertCircle, Bell, CheckCircle2, Eye, EyeOff, Loader2, Lock, LogOut, Trash2, User } from "lucide-react";
import Field, { inputClass } from "../../components/dashboard/Field";
import Modal from "../../components/dashboard/Modal";
import Switch from "../../components/dashboard/Switch";
import { RoleBadge } from "../../components/dashboard/StatusBadge";
import { useAuth } from "../../context/authContext";
import { supabase } from "../../lib/supabase";
import { displayName, initials } from "../../lib/userDisplay";

const notificationOptions = [
  { key: "signups", label: "New user sign-ups", description: "Get an email when someone creates an account" },
  { key: "weekly", label: "Weekly summary", description: "A digest of user growth and activity" },
  { key: "security", label: "Security alerts", description: "Suspicious logins and permission changes" },
  { key: "product", label: "Product updates", description: "News about new UserFlow features" },
];

const defaultNotifications: Record<string, boolean> = { signups: true, weekly: true, security: true, product: false };

const primaryButton =
  "flex cursor-pointer items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60";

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

function ErrorMessage({ text }: { text: string }) {
  if (!text) return null;
  return (
    <p role="alert" className="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
      <AlertCircle size={16} className="shrink-0" /> {text}
    </p>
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
          className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-full p-1.5 text-gray-400 hover:text-blue-600"
        >
          {show ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </Field>
  );
}

function Settings() {
  const navigate = useNavigate();
  const { user, profile } = useAuth();
  const role = profile?.role ?? "Viewer";

  // ----- Profile -----
  const [name, setName] = useState(displayName(user));
  const [nameError, setNameError] = useState("");
  const [profileError, setProfileError] = useState("");
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileSaved, flashProfile] = useFlash();

  const saveProfile = async (e: FormEvent) => {
    e.preventDefault();
    setProfileError("");
    const trimmed = name.trim();
    if (trimmed.length < 2) {
      setNameError("Enter your full name.");
      return;
    }
    setNameError("");
    if (!user) return;

    setProfileSaving(true);
    const { data, error } = await supabase.from("profiles").update({ full_name: trimmed }).eq("id", user.id).select();
    if (error || !data || data.length === 0) {
      setProfileError(error?.message ?? "Couldn't save your profile.");
      setProfileSaving(false);
      return;
    }
    // Keep the name stored with the login in step, so the top bar updates too
    await supabase.auth.updateUser({ data: { full_name: trimmed } });
    setProfileSaving(false);
    flashProfile("Profile updated");
  };

  // ----- Password -----
  const [pw, setPw] = useState({ current: "", next: "", confirm: "" });
  const [pwErrors, setPwErrors] = useState<{ current?: string; next?: string; confirm?: string }>({});
  const [pwSaving, setPwSaving] = useState(false);
  const [pwSaved, flashPw] = useFlash();

  const savePassword = async (e: FormEvent) => {
    e.preventDefault();
    const next: typeof pwErrors = {};
    if (!pw.current) next.current = "Enter your current password.";
    if (pw.next.length < 8) next.next = "Password must be at least 8 characters.";
    if (pw.confirm !== pw.next) next.confirm = "Passwords do not match.";
    setPwErrors(next);
    if (Object.keys(next).length || !user?.email) return;

    setPwSaving(true);
    // Check the current password by signing in with it
    const { error: verifyError } = await supabase.auth.signInWithPassword({ email: user.email, password: pw.current });
    if (verifyError) {
      setPwErrors({ current: "Current password is incorrect." });
      setPwSaving(false);
      return;
    }
    const { error } = await supabase.auth.updateUser({ password: pw.next });
    setPwSaving(false);
    if (error) {
      setPwErrors({ next: error.message });
      return;
    }
    setPw({ current: "", next: "", confirm: "" });
    flashPw("Password changed");
  };

  // ----- Notifications (saved to the database as soon as you flip a switch) -----
  const [overrides, setOverrides] = useState<Record<string, boolean>>({});
  const [notifyError, setNotifyError] = useState("");
  const notify = { ...defaultNotifications, ...(profile?.notifications ?? {}), ...overrides };

  const toggleNotify = async (key: string) => {
    if (!user) return;
    const value = !notify[key];
    setNotifyError("");
    setOverrides((o) => ({ ...o, [key]: value }));

    const { data, error } = await supabase
      .from("profiles")
      .update({ notifications: { ...notify, [key]: value } })
      .eq("id", user.id)
      .select();
    if (error || !data || data.length === 0) {
      setOverrides((o) => ({ ...o, [key]: !value })); // put the switch back
      setNotifyError(error?.message ?? "Couldn't save your preference.");
    }
  };

  // ----- Danger zone -----
  const [signingOut, setSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState("");
  const [loggedOut, flashLogout] = useFlash();

  const logOutEverywhere = async () => {
    setSigningOut(true);
    setSignOutError("");
    const { error } = await supabase.auth.signOut({ scope: "others" });
    setSigningOut(false);
    if (error) setSignOutError(error.message);
    else flashLogout("Other sessions ended");
  };

  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleteText, setDeleteText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  const closeDelete = () => {
    if (deleting) return;
    setConfirmDelete(false);
    setDeleteText("");
    setDeleteError("");
  };

  const deleteAccount = async () => {
    setDeleting(true);
    setDeleteError("");
    const { error } = await supabase.rpc("delete_own_account");
    if (error) {
      setDeleteError(error.message);
      setDeleting(false);
      return;
    }
    await supabase.auth.signOut({ scope: "local" });
    navigate("/signup");
  };

  return (
    <div className="mx-auto max-w-3xl">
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
              <div className="mt-1"><RoleBadge role={role} /></div>
            </div>
          </div>

          <form onSubmit={saveProfile} noValidate className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name" error={nameError}>
                <input value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
              </Field>
              <Field label="Email">
                <input value={user?.email ?? ""} disabled className={inputClass} />
              </Field>
            </div>
            <Field label="Role">
              <input value={role} disabled className={inputClass} />
            </Field>
            <p className="text-xs text-gray-500">Your email is your login, so it can't be changed here. Only an admin can change your role.</p>
            <ErrorMessage text={profileError} />
            <div className="flex items-center gap-4">
              <button type="submit" disabled={profileSaving} className={primaryButton}>
                {profileSaving && <Loader2 size={16} className="animate-spin" />}
                {profileSaving ? "Saving..." : "Save changes"}
              </button>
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
              <button type="submit" disabled={pwSaving} className={primaryButton}>
                {pwSaving && <Loader2 size={16} className="animate-spin" />}
                {pwSaving ? "Updating..." : "Update password"}
              </button>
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
                <Switch checked={notify[o.key]} label={o.label} onChange={() => toggleNotify(o.key)} />
              </li>
            ))}
          </ul>
          {notifyError && <div className="mt-4"><ErrorMessage text={notifyError} /></div>}
        </Card>

        {/* Danger zone */}
        <section className="rounded-2xl border border-red-200 bg-white p-6">
          <h2 className="text-base font-bold text-red-600">Danger zone</h2>
          <div className="mt-4 divide-y divide-gray-100">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
              <div>
                <p className="text-sm font-semibold">Log out of all other devices</p>
                <p className="text-xs text-gray-500">End every active session except this one.</p>
                {signOutError && <p className="mt-1 text-xs font-medium text-red-600">{signOutError}</p>}
              </div>
              <div className="flex items-center gap-3">
                <SavedMessage text={loggedOut} />
                <button
                  onClick={logOutEverywhere}
                  disabled={signingOut}
                  className="flex cursor-pointer items-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {signingOut ? <Loader2 size={16} className="animate-spin" /> : <LogOut size={16} />} Log out everywhere
                </button>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4">
              <div>
                <p className="text-sm font-semibold">Delete account</p>
                <p className="text-xs text-gray-500">Permanently remove your account and all of its data.</p>
              </div>
              <button onClick={() => setConfirmDelete(true)} className="flex cursor-pointer items-center gap-2 rounded-xl border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-100">
                <Trash2 size={16} /> Delete account
              </button>
            </div>
          </div>
        </section>
      </div>

      {confirmDelete && (
        <Modal title="Delete account" onClose={closeDelete}>
          <p className="text-sm text-gray-600">
            This permanently deletes your account and you won't be able to sign in again. This can't be undone.
          </p>
          <div className="mt-4">
            <Field label='Type DELETE to confirm'>
              <input value={deleteText} onChange={(e) => setDeleteText(e.target.value)} placeholder="DELETE" className={inputClass} />
            </Field>
          </div>
          {deleteError && <div className="mt-4"><ErrorMessage text={deleteError} /></div>}
          <div className="mt-6 flex justify-end gap-3">
            <button onClick={closeDelete} disabled={deleting} className="cursor-pointer rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-200 disabled:opacity-60">
              Cancel
            </button>
            <button
              onClick={deleteAccount}
              disabled={deleting || deleteText !== "DELETE"}
              className="flex cursor-pointer items-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {deleting && <Loader2 size={16} className="animate-spin" />}
              {deleting ? "Deleting..." : "Delete my account"}
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}

export default Settings;