import { useState, type FormEvent, type ReactNode } from "react";
import Modal from "./Modal";
import { roles, statuses, type Role, type Status, type User } from "../../types/user";

export type UserFormData = Pick<User, "name" | "email" | "role" | "status">;

type UserModalProps = {
  user: User | null; // null = adding a new user
  onSave: (data: UserFormData) => void;
  onClose: () => void;
};

const inputClass =
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100";

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-gray-800">{label}</span>
      {children}
      {error && <span className="mt-1.5 block text-xs font-medium text-red-600">{error}</span>}
    </label>
  );
}

function UserModal({ user, onSave, onClose }: UserModalProps) {
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [role, setRole] = useState<Role>(user?.role ?? "Viewer");
  const [status, setStatus] = useState<Status>(user?.status ?? "Pending");
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (name.trim().length < 2) next.name = "Enter the user's full name.";
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = "Enter a valid email address.";
    setErrors(next);
    if (Object.keys(next).length) return;
    onSave({ name: name.trim(), email: email.trim(), role, status });
  };

  return (
    <Modal title={user ? "Edit user" : "Add new user"} onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Field label="Full name" error={errors.name}>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="John Doe" className={inputClass} />
        </Field>

        <Field label="Email" error={errors.email}>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="john@example.com" className={inputClass} />
        </Field>

        <div className="grid grid-cols-2 gap-4">
          <Field label="Role">
            <select value={role} onChange={(e) => setRole(e.target.value as Role)} className={inputClass}>
              {roles.map((r) => <option key={r}>{r}</option>)}
            </select>
          </Field>
          <Field label="Status">
            <select value={status} onChange={(e) => setStatus(e.target.value as Status)} className={inputClass}>
              {statuses.map((s) => <option key={s}>{s}</option>)}
            </select>
          </Field>
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <button type="button" onClick={onClose} className="rounded-xl border cursor-pointer border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-200">
            Cancel
          </button>
          <button type="submit" className="rounded-xl bg-blue-600 cursor-pointer px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700">
            {user ? "Save changes" : "Add user"}
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default UserModal;