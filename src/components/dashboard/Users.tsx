import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Pencil, Plus, Search, Trash2, UserX } from "lucide-react";
import Modal from "../../components/dashboard/Modal";
import UserModal, { type UserFormData } from "../../components/dashboard/UserModal";
import { RoleBadge, StatusBadge } from "../../components/dashboard/StatusBadge";
import { users as initialUsers } from "../../data/mock";
import { roles, statuses, type User } from "../../types/user";

const PAGE_SIZE = 8;

type ModalState = { mode: "add" } | { mode: "edit"; user: User } | null;

const initials = (name: string) =>
  name.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase();

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

const filterClass =
  "rounded-xl border border-gray-200 cursor-pointer bg-white px-4 py-2.5 text-sm font-medium text-gray-700 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100";

function Users() {
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [modal, setModal] = useState<ModalState>(null);
  const [toDelete, setToDelete] = useState<User | null>(null);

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

  const handleSave = (data: UserFormData) => {
    if (modal?.mode === "edit") {
      const id = modal.user.id;
      setUsers((list) => list.map((u) => (u.id === id ? { ...u, ...data } : u)));
    } else {
      const newUser: User = { id: crypto.randomUUID(), joined: new Date().toISOString().slice(0, 10), ...data };
      setUsers((list) => [newUser, ...list]);
    }
    setModal(null);
  };

  const confirmDelete = () => {
    if (toDelete) setUsers((list) => list.filter((u) => u.id !== toDelete.id));
    setToDelete(null);
  };

  // Reset to page 1 whenever a filter changes
  const onFilter = (setter: (v: string) => void) => (e: { target: { value: string } }) => {
    setter(e.target.value);
    setPage(1);
  };

  return (
    <div className="mx-auto max-w-7xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Users</h1>
          <p className="mt-1 text-sm text-gray-600">{users.length} users in total</p>
        </div>
        <button
          onClick={() => setModal({ mode: "add" })}
          className="flex items-center cursor-pointer gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          <Plus size={18} /> Add user
        </button>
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
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
              <tr>
                <th className="px-5 py-3 font-semibold">User</th>
                <th className="px-5 py-3 font-semibold">Role</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 font-semibold">Joined</th>
                <th className="px-5 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {pageItems.map((u) => (
                <tr key={u.id} className="transition-colors hover:bg-gray-50">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-300 text-sm font-bold text-blue-700">
                        {initials(u.name)}
                      </span>
                      <div>
                        <p className="font-semibold">{u.name}</p>
                        <p className="text-xs text-gray-500">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5"><RoleBadge role={u.role} /></td>
                  <td className="px-5 py-3.5"><StatusBadge status={u.status} /></td>
                  <td className="px-5 py-3.5 text-gray-600">{formatDate(u.joined)}</td>
                  <td className="px-5 py-3.5">
                    <div className="flex justify-end gap-1">
                      <button onClick={() => setModal({ mode: "edit", user: u })} aria-label={`Edit ${u.name}`} className="rounded-lg cursor-pointer p-2 text-gray-500 transition hover:bg-blue-50 hover:text-blue-600">
                        <Pencil size={16} />
                      </button>
                      <button onClick={() => setToDelete(u)} aria-label={`Delete ${u.name}`} className="rounded-lg cursor-pointer p-2 text-gray-500 transition hover:bg-red-50 hover:text-red-600">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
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
                className="rounded-lg cursor-pointer p-2 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
              >
                <ChevronLeft size={18} />
              </button>
              <span className="px-2 font-medium">{current} / {totalPages}</span>
              <button
                onClick={() => setPage(current + 1)}
                disabled={current === totalPages}
                aria-label="Next page"
                className="rounded-lg p-2 cursor-pointer hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Add / edit modal */}
      {modal && (
        <UserModal
          user={modal.mode === "edit" ? modal.user : null}
          onSave={handleSave}
          onClose={() => setModal(null)}
        />
      )}

      {/* Delete confirmation */}
      {toDelete && (
        <Modal title="Delete user" onClose={() => setToDelete(null)}>
          <p className="text-sm text-gray-600">
            Are you sure you want to delete <span className="font-semibold text-gray-900">{toDelete.name}</span>? This can't be undone.
          </p>
          <div className="mt-6 flex justify-end gap-3">
            <button onClick={() => setToDelete(null)} className="rounded-xl cursor-pointer border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-200">
              Cancel
            </button>
            <button onClick={confirmDelete} className="rounded-xl cursor-pointer bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700">
              Delete
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}

export default Users;