"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { api, money } from "@/app/lib/api";
import { Spinner, EmptyState, badgeCls, inputCls, btnGhost } from "@/app/components/ui/controls";

export default function Page() {
  const [items, setItems] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const load = () => {
    const q = new URLSearchParams();
    if (search) q.set("search", search);
    if (statusFilter) q.set("status", statusFilter);
    api(`/api/admin/menu-items?${q}`).then((d) => setItems(d.items)).catch((e) => toast.error(e.message));
  };
  useEffect(load, [search, statusFilter]);
  const setStatus = async (id, s) => {
    try { await api(`/api/admin/menu-items/${id}/status`, { method: "PATCH", body: JSON.stringify({ status: s }) }); toast.success(`Item ${s}`); load(); }
    catch (e) { toast.error(e.message); }
  };
  const remove = async (id) => {
    if (!confirm("Delete this menu item permanently?")) return;
    try { await api(`/api/admin/menu-items/${id}`, { method: "DELETE" }); toast.success("Deleted"); load(); } catch (e) { toast.error(e.message); }
  };
  if (!items) return <Spinner label="Loading menu items…" />;
  return (
    <div>
      <h1 className="font-display text-3xl font-extrabold">Manage Menu Items</h1>
      <p className="text-sm opacity-70 mt-1">Approve pending submissions. Only approved + active items appear on the public menu.</p>
      <div className="grid sm:grid-cols-[1fr_200px] gap-3 mt-6">
        <input className={inputCls} placeholder="Search item name…" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select aria-label="Filter by item status" className={inputCls} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">All statuses</option><option>pending</option><option>approved</option><option>rejected</option><option>inactive</option>
        </select>
      </div>
      {items.length === 0 ? <div className="mt-6"><EmptyState title="No items found" hint="Nothing matches this filter." /></div> : (
        <div className="mt-6 space-y-4">{items.map((it) => (
          <div key={it._id} className="bg-white dark:bg-[#2c1a10] border border-orange-900/10 rounded-none p-4 flex flex-wrap gap-4 items-start">
            <img src={it.images?.[0]} alt="" className="w-20 h-20 rounded-none object-cover" />
            <div className="flex-1 min-w-[220px]">
              <div className="flex items-center gap-2 flex-wrap"><h3 className="font-display font-bold">{it.itemName}</h3><span className={badgeCls(it.status)}>{it.status}</span></div>
              <p className="text-sm opacity-70 mt-1">{it.category} · {money(it.price)} · {it.location}</p>
              <p className="text-sm opacity-70">Vendor: {it.vendor?.businessName || it.vendor?.name} ({it.vendor?.email})</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {it.status === "pending" && <><button onClick={() => setStatus(it._id, "approved")} className="bg-basil text-white text-sm font-semibold px-4 py-2 rounded-full">Approve</button><button onClick={() => setStatus(it._id, "rejected")} className="border border-tomato text-tomato text-sm font-semibold px-4 py-2 rounded-full">Reject</button></>}
              {it.status === "approved" && <button onClick={() => setStatus(it._id, "inactive")} className={btnGhost}>Deactivate</button>}
              {it.status === "inactive" && <button onClick={() => setStatus(it._id, "approved")} className={btnGhost}>Re-approve</button>}
              <button onClick={() => remove(it._id)} className="text-sm font-semibold text-tomato px-3 py-2">Delete</button>
            </div>
          </div>))}
        </div>
      )}
    </div>
  );
}
