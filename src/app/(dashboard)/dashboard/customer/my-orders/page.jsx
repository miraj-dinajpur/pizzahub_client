"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { api, fmtDate } from "@/app/lib/api";
import OrderTimeline from "@/app/components/OrderTimeline";
import { Spinner, EmptyState, badgeCls } from "@/app/components/ui/controls";

export default function Page() {
  const [orders, setOrders] = useState(null);
  const [expanded, setExpanded] = useState(null);
  const load = () => { api("/api/orders/my").then((d) => setOrders(d.orders)).catch((e) => toast.error(e.message)); };
  useEffect(load, []);
  const cancel = async (id) => {
    try { await api(`/api/orders/${id}/cancel`, { method: "PATCH" }); toast.success("Order cancelled"); load(); }
    catch (e) { toast.error(e.message); }
  };
  if (!orders) return <Spinner label="Loading your orders…" />;
  return (
    <div>
      <h1 className="font-display text-3xl font-extrabold">My Orders</h1>
      {orders.length === 0 ? <div className="mt-6"><EmptyState title="No orders yet" hint="Browse the menu and place your first order." /></div> : (
        <div className="mt-6 space-y-4">{orders.map((o) => (
          <div key={o._id} className="bg-white dark:bg-[#2c1a10] border border-orange-900/10 rounded-none p-5">
            <div className="flex flex-wrap gap-4">
              <img src={o.item?.images?.[0]} alt="" className="w-20 h-20 rounded-none object-cover" />
              <div className="flex-1 min-w-[200px]">
                <div className="flex items-center gap-3 flex-wrap"><h3 className="font-display font-bold">{o.item?.itemName}</h3><span className={badgeCls(o.status)}>{o.status}</span></div>
                <p className="text-sm opacity-75 mt-1">{o.vendor?.businessName || o.vendor?.name} · {o.item?.location}</p>
                <p className="text-sm opacity-75">Delivery: <b>{o.deliveryDate}</b> — {o.deliveryAddress}</p>
                {o.message && <p className="text-sm opacity-75">Note: “{o.message}”</p>}
                <p className="text-xs opacity-50 mt-1">Requested {fmtDate(o.createdAt)}</p>
                <OrderTimeline status={o.status} />
                <button onClick={() => setExpanded(expanded === o._id ? null : o._id)} className="mt-2 text-xs font-bold text-tomato">{expanded === o._id ? "Hide details" : "Order details"}</button>
                {expanded === o._id && (
                  <div className="mt-2 text-sm bg-orange-50 dark:bg-white/5 rounded-none p-3 space-y-1">
                    <p><b>Vendor:</b> {o.vendor?.businessName || o.vendor?.name}{o.vendor?.email ? ` · ${o.vendor.email}` : ""}</p>
                    <p><b>Delivery date:</b> {o.deliveryDate}</p>
                    <p><b>Address:</b> {o.deliveryAddress}</p>
                    <p><b>Your message:</b> {o.message || "—"}</p>
                    <p><b>Requested:</b> {fmtDate(o.createdAt)}</p>
                  </div>
                )}
              </div>
              {o.status === "pending" && <button onClick={() => cancel(o._id)} className="self-start text-sm font-semibold text-tomato border border-tomato/40 rounded-full px-4 py-1.5 hover:bg-tomato hover:text-white">Cancel order</button>}
            </div>
          </div>))}
        </div>
      )}
    </div>
  );
}
