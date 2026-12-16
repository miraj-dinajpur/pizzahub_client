"use client";
import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { MapPin, Crown } from "lucide-react";
import { useSession } from "@/app/lib/auth-client";
import { api, money } from "@/app/lib/api";
import { Spinner, EmptyState, inputCls, btnPrimary, btnGhost } from "@/app/components/ui/controls";

// Next.js 16: params is a Promise — resolve it exactly once with use(params).
export default function ItemDetails({ params }) {
  const { id } = use(params);
  const [item, setItem] = useState(null);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [date, setDate] = useState("");
  const [address, setAddress] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const { data: session } = useSession();
  const router = useRouter();

  useEffect(() => {
    // Guard against non-ObjectId ids before hitting the API
    if (!/^[a-f\d]{24}$/i.test(id || "")) { setError("Invalid item id."); return; }
    api(`/api/menu/${id}`).then((d) => setItem(d.item)).catch((e) => setError(e.message));
  }, [id]);

  const placeOrder = async (e) => {
    e.preventDefault();
    if (!session?.user) { router.push(`/login?redirect=/menu/${id}`); return; }
    setBusy(true);
    try {
      await api("/api/orders", { method: "POST", body: JSON.stringify({ itemId: id, deliveryDate: date, deliveryAddress: address, message }) });
      toast.success("Order placed! The vendor will review it shortly.");
      setShowForm(false);
      router.push("/dashboard/customer/my-orders");
    } catch (err) { toast.error(err.message || "Could not place order"); }
    setBusy(false);
  };

  if (error) return <div className="max-w-3xl mx-auto px-4 py-16"><EmptyState title="Item unavailable" hint={error} action={<Link href="/menu" className={`${btnPrimary} mt-4`}>Browse Menu</Link>} /></div>;
  if (!item) return <Spinner label="Loading this pizza…" />;

  const today = new Date().toISOString().slice(0, 10);
  const role = session?.user?.role;
  const canOrder = !session?.user || role === "customer";
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <Link href="/menu" className="text-sm font-semibold text-tomato">← Back to menu</Link>
      <div className="grid md:grid-cols-2 gap-10 mt-6">
        <div>
          <div className="rounded-none overflow-hidden border border-orange-900/10">
            <img src={item.images?.[0]} alt={item.itemName} className="w-full h-96 object-cover" />
          </div>
          {item.images?.length > 1 && (
            <div className="grid grid-cols-3 gap-3 mt-3">{item.images.slice(1, 4).map((src, i) => <img key={i} src={src} alt="" className="rounded-none h-28 w-full object-cover" />)}</div>
          )}
        </div>
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wide text-tomato">{item.category}</p>
          <h1 className="font-display text-4xl font-extrabold mt-1">{item.itemName}</h1>
          <p className="mt-3 opacity-80 leading-relaxed">{item.description}</p>
          <div className="mt-5 space-y-2 text-sm">
            <p className="flex items-center gap-2"><MapPin size={16} /> {item.location}</p>
            <p>By <span className="font-semibold">{item.vendor?.businessName || item.vendor?.name}</span>
              {item.vendor?.subscriptionPlan === "premium" && <span className="ml-2 inline-flex items-center gap-1 bg-amber-brand text-white px-2 py-0.5 rounded-full text-[11px] font-bold"><Crown size={11} /> Premium vendor</span>}
            </p>
          </div>
          <p className="font-display text-4xl font-extrabold mt-6">{money(item.price)}</p>

          {!canOrder ? (
            <p className="mt-6 text-sm bg-orange-100 dark:bg-white/10 rounded-none px-4 py-3">{role === "admin" ? "Admins manage the platform and can't place customer orders." : "Vendors can't order items here. Sign in with a customer account to order."}</p>
          ) : !showForm ? (
            <button onClick={() => session?.user ? setShowForm(true) : router.push(`/login?redirect=/menu/${id}`)} className={`${btnPrimary} mt-6 px-8 py-3.5`}>Order Now</button>
          ) : (
            <form onSubmit={placeOrder} className="mt-6 bg-white dark:bg-[#2c1a10] border border-orange-900/10 rounded-none p-6 space-y-4">
              <h3 className="font-display font-bold text-lg">Place your order</h3>
              <div><label className="text-sm font-semibold">Delivery date</label><input className={`${inputCls} mt-1`} type="date" required min={today} value={date} onChange={(e) => setDate(e.target.value)} /></div>
              <div><label className="text-sm font-semibold">Delivery address</label><input className={`${inputCls} mt-1`} required placeholder="House, road, area…" value={address} onChange={(e) => setAddress(e.target.value)} /></div>
              <div><label className="text-sm font-semibold">Special instructions (optional)</label><textarea className={`${inputCls} mt-1`} rows={3} placeholder="Less spicy, extra cheese…" value={message} onChange={(e) => setMessage(e.target.value)} /></div>
              <p className="text-xs opacity-60">No online payment is taken for food orders — the vendor confirms, then you pay on delivery/pickup.</p>
              <div className="flex gap-3">
                <button disabled={busy} className={btnPrimary}>{busy ? "Placing order…" : "Confirm Order"}</button>
                <button type="button" onClick={() => setShowForm(false)} className={btnGhost}>Cancel</button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
