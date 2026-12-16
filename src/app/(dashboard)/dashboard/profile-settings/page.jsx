"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { api, uploadImage } from "@/app/lib/api";
import { inputCls, btnPrimary, btnGhost } from "@/app/components/ui/controls";

export default function Page() {
  const [user, setUser] = useState(null);
  const [name, setName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => { api("/api/users/me").then(({ user }) => { setUser(user); setName(user.name); setBusinessName(user.businessName || ""); }).catch((e) => toast.error(e.message)); }, []);

  const save = async (e) => {
    e.preventDefault(); setBusy(true);
    try {
      let image = user.image;
      if (file) image = await uploadImage(file);
      const { user: updated } = await api("/api/users/me", { method: "PATCH", body: JSON.stringify({ name, businessName, image }) });
      setUser(updated); setFile(null);
      toast.success("Profile updated");
    } catch (err) { toast.error(err.message); }
    setBusy(false);
  };

  if (!user) return <p className="py-14 text-center font-medium">Loading profile…</p>;
  return (
    <div className="max-w-xl">
      <h1 className="font-display text-3xl font-extrabold">Profile Settings</h1>
      <p className="text-sm opacity-70 mt-1">Role and subscription cannot be changed here — they are managed securely by PizzaHub.</p>
      <div className="flex items-center gap-4 mt-6">
        {user.image ? <img src={user.image} alt="" referrerPolicy="no-referrer" className="w-20 h-20 rounded-full object-cover" /> : <span className="w-20 h-20 rounded-full bg-amber-brand text-white flex items-center justify-center text-2xl font-bold">{user.name?.[0]}</span>}
        <div><p className="font-display font-bold text-lg">{user.name}</p><p className="text-sm opacity-60">{user.email}</p><span className="text-[11px] font-bold capitalize bg-tomato text-white px-2 py-0.5 rounded-full">{user.role}{user.subscriptionPlan === "premium" ? " · Premium" : ""}</span></div>
      </div>
      <form onSubmit={save} className="mt-8 space-y-4 bg-white dark:bg-[#2c1a10] border border-orange-900/10 rounded-none p-6">
        <div><label className="text-sm font-semibold">Full name</label><input className={`${inputCls} mt-1`} value={name} onChange={(e) => setName(e.target.value)} required /></div>
        {user.role === "vendor" && <div><label className="text-sm font-semibold">Business name</label><input className={`${inputCls} mt-1`} value={businessName} onChange={(e) => setBusinessName(e.target.value)} /></div>}
        <div><label className="text-sm font-semibold">New profile image (optional)</label><input className={`${inputCls} mt-1`} type="file" accept="image/*" onChange={(e) => setFile(e.target.files?.[0] || null)} /></div>
        <div className="flex gap-3"><button disabled={busy} className={btnPrimary}>{busy ? "Saving…" : "Save Changes"}</button></div>
      </form>
    </div>
  );
}
