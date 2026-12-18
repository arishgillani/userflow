import { useState, type FormEvent } from "react";
import { AlertCircle, Loader2 } from "lucide-react";
import Field, { inputClass } from "./Field";
import Modal from "./Modal";
import { roles, statuses, type Role, type Status, type User } from "../../types/user";

export type UserChanges = Pick<User, "role" | "status">;

type UserModalProps = {
  user: User;
  isSelf: boolean; // true when an admin is editing their own row
  canChangeRole: boolean; // only admins can change roles
  onSave: (changes: UserChanges) => Promise<string | null>; // returns an error message, or null on success
  onClose: () => void;
};

function UserModal({ user, isSelf, canChangeRole, onSave, onClose }: UserModalProps) {
  const [role, setRole] = useState<Role>(user.role);
  const [status, setStatus] = useState<Status>(user.status);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    const message = await onSave({ role, status });
    setSaving(false);
    if (message) setError(message);
  };

  return (
    <Modal title="Edit user" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Field label="Full name">
          <input value={user.name} disabled className={inputClass} />
        </Field>
        <Field label="Email">
          <input value={user.email} disabled className={inputClass} />
        </Field>

        <div className="grid grid-cols-2 gap-4">
          <Field label="Role">
            <select value={role} onChange={(e) => setRole(e.target.value as Role)} disabled={isSelf || !canChangeRole} className={inputClass}>
              {roles.map((r) => <option key={r}>{r}</option>)}
            </select>
          </Field>
          <Field label="Status">
            <select value={status} onChange={(e) => setStatus(e.target.value as Status)} disabled={isSelf} className={inputClass}>
              {statuses.map((s) => <option key={s}>{s}</option>)}
            </select>
          </Field>
        </div>

        {isSelf && <p className="text-xs text-gray-500">You can't change your own role or status.</p>}

        {!isSelf && !canChangeRole && <p className="text-xs text-gray-500">Only admins can change roles. You can change the status.</p>}

        {error && (
          <p role="alert" className="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
            <AlertCircle size={16} className="shrink-0" /> {error}
          </p>
        )}

        <div className="flex justify-end gap-3 pt-2">
          <button type="button" onClick={onClose} className="cursor-pointer rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-200">
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving || isSelf}
            className="flex cursor-pointer items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving && <Loader2 size={16} className="animate-spin" />}
            {saving ? "Saving..." : "Save changes"}
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default UserModal;