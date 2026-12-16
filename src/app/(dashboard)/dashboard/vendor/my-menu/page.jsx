"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { api, money, uploadImage } from "@/app/lib/api";
import { Spinner, EmptyState, badgeCls, btnGhost, btnPrimary, inputCls } from "@/app/components/ui/controls";

export default function Page() {
  const [items, setItems] = useState(null);
  const [editing, setEditing] = useState(null);
  const load = () => { api("/api/menu/vendor/mine").then((d) => setItems(d.items)).catch((e) => toast.error(e.message)); };
  useEffect(load, []);

  const [editFile, setEditFile] = useState(null);
  const save = async (e) => {
    e.preventDefault();
    try {
      let images = editing.images;
      if (editFile) { images = [await uploadImage(editFile)]; }
      await api(`/api/menu/vendor/${editing._id}`, { method: "PUT", body: JSON.stringify({ ...editing, price: Number(editing.price), images }) });
      toast.success("Item updated (re-approval needed if content changed)");
      setEditing(null); load();
    } catch (err) { toast.error(err.message); }
  };
  const remove = async (id) => {
    if (!confirm("Delete this menu item?")) return;
    try { await api(`/api/menu/vendor/${id}`, { method: "DELETE" }); toast.success("Deleted"); load(); } catch (e) { toast.error(e.message); }
  };
  const toggleActive = async (item) => {
    try { await api(`/api/menu/vendor/${item._id}`, { method: "PUT", body: JSON.stringify({ isActive: item.isActive === false ? true : false }) }); load(); } catch (e) { toast.error(e.message); }
  };

  if (!items) return <Spinner label="Loading your menu…" />;
  return (
    <div>
      <h1 className="font-display text-3xl font-extrabold">My Menu Items</h1>
      {items.length === 0 ? <div className="mt-6"><EmptyState title="No menu items yet" hint="Add your first pizza — it goes live after admin approval." /></div> : (
        <div className="mt-6 space-y-4">{items.map((it) => (
          <div key={it._id} className="bg-white dark:bg-[#2c1a10] border border-orange-900/10 rounded-none p-4">
            <div className="flex flex-wrap gap-4 items-start">
              <img src={it.images?.[0]} alt="" className="w-24 h-24 rounded-none object-cover" />
              <div className="flex-1 min-w-[200px]">
                <div className="flex items-center gap-2 flex-wrap"><h3 className="font-display font-bold">{it.itemName}</h3><span className={badgeCls(it.status)}>{it.status}</span>{it.isActive === false && <span className={badgeCls("inactive")}>inactive</span>}</div>
                <p className="text-sm opacity-70 mt-1">{it.category} · {money(it.price)} · {it.location}</p>
                <p className="text-sm opacity-70 line-clamp-2">{it.description}</p>
              </div>
              <div className="flex flex-col gap-2">
                <button onClick={() => setEditing(it)} className={btnGhost}>Edit</button>
                <button onClick={() => toggleActive(it)} className={btnGhost}>{it.isActive === false ? "Activate" : "Deactivate"}</button>
                <button onClick={() => remove(it._id)} className="text-sm font-semibold text-tomato px-4 py-1.5">Delete</button>
              </div>
            </div>
            {editing?._id === it._id && (
              <form onSubmit={save} className="mt-4 grid sm:grid-cols-2 gap-3 border-t border-orange-900/10 pt-4">
                <input className={inputCls} value={editing.itemName} onChange={(e) => setEditing({ ...editing, itemName: e.target.value })} required />
                <input className={inputCls} type="number" step="0.01" min="0.01" value={editing.price} onChange={(e) => setEditing({ ...editing, price: e.target.value })} required />
                <input className={inputCls} value={editing.location} onChange={(e) => setEditing({ ...editing, location: e.target.value })} required />
                <select className={inputCls} value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value })}>
                  {["Classic Pizzas","Vegetarian Pizzas","Meat Lovers","Specialty / Gourmet Pizzas","Sides & Appetizers","Beverages & Desserts"].map((c) => <option key={c}>{c}</option>)}
                </select>
                <textarea className={`${inputCls} sm:col-span-2`} rows={2} value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} required />
                <div className="sm:col-span-2"><label className="text-sm font-semibold">Replace image (optional)</label><input className={`${inputCls} mt-1`} type="file" accept="image/*" onChange={(e) => setEditFile(e.target.files?.[0] || null)} /></div>
                <div className="flex gap-2 sm:col-span-2"><button className={btnPrimary}>Save changes</button><button type="button" onClick={() => setEditing(null)} className={btnGhost}>Cancel</button></div>
              </form>
            )}
          </div>))}
        </div>
      )}
    </div>
  );
}
