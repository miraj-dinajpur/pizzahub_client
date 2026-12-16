"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { api, uploadImage } from "@/app/lib/api";
import { inputCls, btnPrimary } from "@/app/components/ui/controls";

const CATEGORIES = ["Classic Pizzas", "Vegetarian Pizzas", "Meat Lovers", "Specialty / Gourmet Pizzas", "Sides & Appetizers", "Beverages & Desserts"];

export default function Page() {
  const [form, setForm] = useState({ itemName: "", category: CATEGORIES[0], description: "", price: "", location: "" });
  const [files, setFiles] = useState([]);
  const [busy, setBusy] = useState(false);
  const [limitHit, setLimitHit] = useState(false);
  const [usedCount, setUsedCount] = useState(0);
  useEffect(() => {
    Promise.all([api("/api/users/me").catch(() => null), api("/api/menu/vendor/mine").catch(() => null)])
      .then(([meRes, mineRes]) => {
        const used = (mineRes?.items || []).filter((i) => ["pending", "approved"].includes(i.status) && i.isActive !== false).length;
        setUsedCount(used);
        if (meRes?.user?.subscriptionPlan !== "premium" && used >= 3) setLimitHit(true);
      });
  }, []);
  const router = useRouter();
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!files.length) return toast.error("Please upload at least one item image");
    setBusy(true);
    try {
      const images = await Promise.all(files.map((f) => uploadImage(f))); // parallel, not one-by-one
      await api("/api/menu", { method: "POST", body: JSON.stringify({ ...form, price: Number(form.price), images }) });
      toast.success("Menu item submitted — it will go live once an admin approves it");
      router.push("/dashboard/vendor/my-menu");
    } catch (err) {
      if (err.message?.includes("Free plan")) setLimitHit(true);
      toast.error(err.message);
    }
    setBusy(false);
  };

  return (
    <div className="max-w-2xl">
      <h1 className="font-display text-3xl font-extrabold">Add Menu Item</h1>
      <p className="text-sm opacity-70 mt-1">New items start as <b>Pending</b> until an admin approves them. Free plan: {usedCount}/3 items used.</p>
      {limitHit && <div className="mt-5 bg-amber-100 dark:bg-amber-500/15 border border-amber-600/30 rounded-none p-4 text-sm">Your free plan has 3 active items. <Link href="/dashboard/vendor/subscription" className="font-bold text-tomato">Upgrade to Premium</Link> for unlimited items.</div>}
      <form onSubmit={submit} className="mt-6 space-y-4 bg-white dark:bg-[#2c1a10] border border-orange-900/10 rounded-none p-6">
        <div><label className="text-sm font-semibold">Item name</label><input className={`${inputCls} mt-1`} required value={form.itemName} onChange={set("itemName")} placeholder="e.g. Pepperoni Blaze" /></div>
        <div><label className="text-sm font-semibold">Category</label><select className={`${inputCls} mt-1`} value={form.category} onChange={set("category")}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></div>
        <div><label className="text-sm font-semibold">Description</label><textarea className={`${inputCls} mt-1`} required rows={3} value={form.description} onChange={set("description")} /></div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div><label className="text-sm font-semibold">Price ($)</label><input className={`${inputCls} mt-1`} required type="number" min="0.01" step="0.01" value={form.price} onChange={set("price")} /></div>
          <div><label className="text-sm font-semibold">Location (area / city)</label><input className={`${inputCls} mt-1`} required value={form.location} onChange={set("location")} placeholder="Dhaka — Banani" /></div>
        </div>
        <div><label className="text-sm font-semibold">Item images (required, uploaded via ImgBB)</label><input className={`${inputCls} mt-1`} type="file" accept="image/*" multiple onChange={(e) => setFiles([...e.target.files])} /></div>
        <button disabled={busy || limitHit} className={btnPrimary}>{limitHit ? "Free limit reached" : busy ? "Publishing…" : "Submit for Approval"}</button>
      </form>
    </div>
  );
}
