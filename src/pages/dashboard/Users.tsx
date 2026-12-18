import { useEffect, useMemo, useState } from "react";
import { AlertCircle, ChevronLeft, ChevronRight, Loader2, Pencil, Search, Trash2, UserX } from "lucide-react";
import Modal from "../../components/dashboard/Modal";
import UserModal, { type UserChanges } from "../../components/dashboard/UserModal";
import { RoleBadge, StatusBadge } from "../../components/dashboard/StatusBadge";
import { useAuth } from "../../context/authContext";
import { supabase } from "../../lib/supabase";
import { roles, statuses, type Profile, type User } from "../../types/user";

const PAGE_SIZE = 8;

const toUser = (p: Profile): User => ({
  id: p.id,
  name: p.full_name || p.email || "Unknown",
  email: p.email ?? "",
  role: p.role,
  status: p.status,
  joined: p.created_at,
});

const initials = (name: string) =>
  name.split(" ").filter(Boolean).map((p) => p[0]).join("").slice(0, 2).toUpperCase() || "?";

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

const filterClass =
  "rounded-xl border border-gray-200 cursor-pointer bg-white px-4 py-2.5 text-sm font-medium text-gray-700 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100";

function Users() {
  const { user: me, profile } = useAuth();
  const isAdmin = profile?.role === "Admin";
  const isEditor = profile?.role === "Editor";
  const canManage = isAdmin || isEditor;
  const canEdit = (u: User) => isAdmin || (isEditor && u.role !== "Admin" && u.id !== me?.id);

  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [page, setPage] = useState(1);

  const [editing, setEditing] = useState<User | null>(null);
  const [toDelete, setToDelete] = useState<User | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  // Load every profile from Supabase
  useEffect(() => {
    let cancelled = false;
    supabase
      .from("profiles")
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (cancelled) return;
        if (error) {
          setLoadError(error.message);
        } else {
          setLoadError("");
          setUsers((data as Profile[]).map(toUser));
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

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return users.filter(
      (u) =>
        (!q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)) &&
        (roleFilter === "All" || u.role === roleFilter) &&
        (statusFilter === "All" || u.status === statusFilter)
    );
  }, [users, search, roleFilter, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const pageItems = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  // Save a role / status change
  const handleSave = async (changes: UserChanges): Promise<string | null> => {
    if (!editing) return null;

    // Only send the fields that actually changed
    const payload: Partial<UserChanges> = {};
    if (changes.role !== editing.role) payload.role = changes.role;
    if (changes.status !== editing.status) payload.status = changes.status;
    if (Object.keys(payload).length === 0) {
      setEditing(null);
      return null;
    }

    const { data, error } = await supabase.from("profiles").update(payload).eq("id", editing.id).select();
    if (error) return error.message;

    if (!data || data.length === 0) return "You don't have permission to change this user.";
    setUsers((list) => list.map((u) => (u.id === editing.id ? { ...u, ...payload } : u)));
    setEditing(null);
    return null;
  };

  const askDelete = (u: User) => {
    setDeleteError("");
    setToDelete(u);
  };

  const confirmDelete = async () => {
    if (!toDelete) return;
    setDeleting(true);
    const { error } = await supabase.rpc("admin_delete_user", { target: toDelete.id });
    setDeleting(false);
    if (error) {
      setDeleteError(error.message);
      return;
    }
    setUsers((list) => list.filter((u) => u.id !== toDelete.id));
    setToDelete(null);
  };

  // Reset to page 1 whenever a filter changes
  const onFilter = (setter: (v: string) => void) => (e: { target: { value: string } }) => {
    setter(e.target.value);
    setPage(1);
  };

  return (
    <div className="mx-auto max-w-7xl">
      <div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Users</h1>
        <p className="mt-1 text-sm text-gray-600">
          {loading ? "Loading..." : `${users.length} users in total.`} New users appear here when they sign up.
          {isEditor && !loading && " You can suspend or reactivate non-admin users."}
          {!canManage && !loading && " You have read-only access."}
        </p>
      </div>

      {/* Search + filters */}
      <div className="mt-6 flex flex-wrap gap-3">
        <div className="relative min-w-60 flex-1">
          <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="search"
            value={search}
            onChange={onFilter(setSearch)}
            placeholder="Search by name or email"
            className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-11 pr-4 text-sm outline-none placeholder:text-gray-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          />
        </div>
        <select value={roleFilter} onChange={onFilter(setRoleFilter)} className={filterClass} aria-label="Filter by role">
          <option value="All">All roles</option>
          {roles.map((r) => <option key={r}>{r}</option>)}
        </select>
        <select value={statusFilter} onChange={onFilter(setStatusFilter)} className={filterClass} aria-label="Filter by status">
          <option value="All">All statuses</option>
          {statuses.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>

      {/* Table */}
      <div className="mt-4 overflow-hidden rounded-2xl border border-gray-200 bg-white">
        {loading ? (
          <div className="flex items-center justify-center gap-2 px-6 py-14 text-gray-500">
            <Loader2 size={20} className="animate-spin text-blue-600" /> Loading users...
          </div>
        ) : loadError ? (
          <div className="flex flex-col items-center gap-3 px-6 py-14 text-center">
            <AlertCircle size={32} className="text-red-500" />
            <p className="font-semibold text-gray-700">Couldn't load users</p>
            <p className="text-sm text-gray-500">{loadError}</p>
            <button onClick={retry} className="cursor-pointer rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50">
              Try again
            </button>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
                  <tr>
                    <th className="px-5 py-3 font-semibold">User</th>
                    <th className="px-5 py-3 font-semibold">Role</th>
                    <th className="px-5 py-3 font-semibold">Status</th>
                    <th className="px-5 py-3 font-semibold">Joined</th>
                    {canManage && <th className="px-5 py-3 text-right font-semibold">Actions</th>}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {pageItems.map((u) => {
                    const isSelf = u.id === me?.id;
                    return (
                      <tr key={u.id} className="transition-colors hover:bg-gray-50">
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-700">
                              {initials(u.name)}
                            </span>
                            <div>
                              <p className="font-semibold">
                                {u.name} {isSelf && <span className="ml-1 text-xs font-medium text-gray-500">(you)</span>}
                              </p>
                              <p className="text-xs text-gray-500">{u.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-3.5"><RoleBadge role={u.role} /></td>
                        <td className="px-5 py-3.5"><StatusBadge status={u.status} /></td>
                        <td className="px-5 py-3.5 text-gray-600">{formatDate(u.joined)}</td>
                        {canManage && (
                          <td className="px-5 py-3.5">
                            <div className="flex justify-end gap-1">
                              {canEdit(u) && (
                                <button onClick={() => setEditing(u)} aria-label={`Edit ${u.name}`} className="cursor-pointer rounded-lg p-2 text-gray-500 transition hover:bg-blue-50 hover:text-blue-600">
                                  <Pencil size={16} />
                                </button>
                              )}
                              {isAdmin && (
                                <button
                                  onClick={() => askDelete(u)}
                                  disabled={isSelf}
                                  title={isSelf ? "You can't delete your own account here" : undefined}
                                  aria-label={`Delete ${u.name}`}
                                  className="cursor-pointer rounded-lg p-2 text-gray-500 transition hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-gray-500"
                                >
                                  <Trash2 size={16} />
                                </button>
                              )}
                            </div>
                          </td>
                        )}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Empty state */}
            {filtered.length === 0 && (
              <div className="flex flex-col items-center gap-2 px-6 py-14 text-center text-gray-500">
                <UserX size={32} className="text-gray-400" />
                <p className="font-semibold text-gray-700">No users found</p>
                <p className="text-sm">Try a different search or clear the filters.</p>
              </div>
            )}

            {/* Pagination */}
            {filtered.length > 0 && (
              <div className="flex items-center justify-between border-t border-gray-100 px-5 py-3 text-sm text-gray-600">
                <p>
                  Showing {(current - 1) * PAGE_SIZE + 1}-{Math.min(current * PAGE_SIZE, filtered.length)} of {filtered.length}
                </p>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setPage(current - 1)}
                    disabled={current === 1}
                    aria-label="Previous page"
                    className="cursor-pointer rounded-lg p-2 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <span className="px-2 font-medium">{current} / {totalPages}</span>
                  <button
                    onClick={() => setPage(current + 1)}
                    disabled={current === totalPages}
                    aria-label="Next page"
                    className="cursor-pointer rounded-lg p-2 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Edit modal */}
      {editing && (
        <UserModal user={editing} isSelf={editing.id === me?.id} canChangeRole={isAdmin} onSave={handleSave} onClose={() => setEditing(null)} />
      )}

      {/* Delete confirmation */}
      {toDelete && (
        <Modal title="Delete user" onClose={() => !deleting && setToDelete(null)}>
          <p className="text-sm text-gray-600">
            Are you sure you want to delete <span className="font-semibold text-gray-900">{toDelete.name}</span>? Their account will be removed and they won't be able to sign in. This can't be undone.
          </p>
          {deleteError && (
            <p role="alert" className="mt-4 flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
              <AlertCircle size={16} className="shrink-0" /> {deleteError}
            </p>
          )}
          <div className="mt-6 flex justify-end gap-3">
            <button onClick={() => setToDelete(null)} disabled={deleting} className="cursor-pointer rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-200 disabled:opacity-60">
              Cancel
            </button>
            <button onClick={confirmDelete} disabled={deleting} className="flex cursor-pointer items-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60">
              {deleting && <Loader2 size={16} className="animate-spin" />}
              {deleting ? "Deleting..." : "Delete"}
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}

export default Users;