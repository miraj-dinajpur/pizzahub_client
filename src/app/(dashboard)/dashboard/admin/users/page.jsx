"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { api, fmtDate } from "@/app/lib/api";
import { Spinner, EmptyState, inputCls, btnGhost } from "@/app/components/ui/controls";

export default function Page() {
  const [users, setUsers] = useState(null);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [plan, setPlan] = useState("");
  const load = () => {
    const q = new URLSearchParams();
    if (search) q.set("search", search);
    if (role) q.set("role", role);
    if (plan) q.set("plan", plan);
    api(`/api/admin/users?${q}`).then((d) => setUsers(d.users)).catch((e) => toast.error(e.message));
  };
  useEffect(load, [search, role, plan]);
  const toggleBlock = async (u) => {
    try { await api(`/api/admin/users/${u.id}/block`, { method: "PATCH", body: JSON.stringify({ isBlocked: !u.isBlocked }) }); toast.success(u.isBlocked ? "User unblocked" : "User blocked"); load(); }
    catch (e) { toast.error(e.message); }
  };
  if (!users) return <Spinner label="Loading users…" />;
  return (
    <div>
      <h1 className="font-display text-3xl font-extrabold">Manage Users</h1>
      <div className="grid sm:grid-cols-[1fr_180px_180px] gap-3 mt-6">
        <input className={inputCls} placeholder="Search by name or email…" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select aria-label="Filter by role" className={inputCls} value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="">All roles</option><option value="customer">Customer</option><option value="vendor">Vendor</option><option value="admin">Admin</option>
        </select>
        <select className={inputCls} value={plan} onChange={(e) => setPlan(e.target.value)} aria-label="Filter by plan">
          <option value="">All plans</option><option value="premium">Premium</option><option value="free">Free</option>
        </select>
      </div>
      {users.length === 0 ? <div className="mt-6"><EmptyState title="No users found" hint="Try a different search or filter." /></div> : (
        <div className="mt-6 overflow-x-auto bg-white dark:bg-[#2c1a10] border border-orange-900/10 rounded-none">
          <table className="w-full text-sm min-w-[720px]">
            <thead><tr className="text-left border-b border-orange-900/10"><th className="p-4">User</th><th>Email</th><th>Role</th><th>Plan</th><th>Joined</th><th>Status</th><th /></tr></thead>
            <tbody>{users.map((u) => (
              <tr key={u.id} className="border-b border-orange-900/5">
                <td className="p-4"><span className="flex items-center gap-2 font-semibold">{u.image ? <img src={u.image} alt="" referrerPolicy="no-referrer" className="w-8 h-8 rounded-full object-cover" /> : <span className="w-8 h-8 rounded-full bg-amber-brand text-white flex items-center justify-center text-xs font-bold">{u.name?.[0]}</span>}{u.name}</span></td>
                <td>{u.email}</td><td className="capitalize">{u.role}</td><td className="capitalize">{u.subscriptionPlan}</td><td>{fmtDate(u.createdAt)}</td>
                <td>{u.isBlocked ? <span className="text-tomato font-bold">Blocked</span> : <span className="text-basil font-bold">Active</span>}</td>
                <td className="p-2"><button onClick={() => toggleBlock(u)} className={`${btnGhost} !py-1.5 !px-3.5 text-xs`}>{u.isBlocked ? "Unblock" : "Block"}</button></td>
              </tr>))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
