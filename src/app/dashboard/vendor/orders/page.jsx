"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { api, fmtDate, money } from "@/lib/api";
import { Spinner, EmptyState, badgeCls } from "@/components/ui/controls";

export default function Page() {
  const [orders, setOrders] = useState(null);
  const load = () => api("/api/orders/vendor/incoming").then((d) => setOrders(d.orders)).catch((e) => toast.error(e.message));
  useEffect(load, []);
  const act = async (id, status) => {
    try { await api(`/api/orders/vendor/${id}`, { method: "PATCH", body: JSON.stringify({ status }) }); toast.success(`Order ${status}`); load(); }
    catch (e) { toast.error(e.message); }
  };
  if (!orders) return <Spinner label="Loading incoming orders…" />;
  return (
    <div>
      <h1 className="font-display text-3xl font-extrabold">Customer Orders</h1>
      {orders.length === 0 ? <div className="mt-6"><EmptyState title="No orders yet" hint="When customers order your pizzas, they'll appear here." /></div> : (
        <div className="mt-6 space-y-4">{orders.map((o) => (
          <div key={o._id} className="bg-white dark:bg-[#2c1a10] border border-orange-900/10 rounded-3xl p-5">
            <div className="flex flex-wrap gap-4">
              <img src={o.item?.images?.[0]} alt="" className="w-20 h-20 rounded-2xl object-cover" />
              <div className="flex-1 min-w-[220px]">
                <div className="flex items-center gap-2 flex-wrap"><h3 className="font-display font-bold">{o.item?.itemName}</h3><span className={badgeCls(o.status)}>{o.status}</span></div>
                <p className="text-sm opacity-75 mt-1">Customer: <b>{o.customer?.name}</b> ({o.customer?.email})</p>
                <p className="text-sm opacity-75">Deliver <b>{o.deliveryDate}</b> to {o.deliveryAddress} · {fmtDate(o.createdAt)}</p>
                {o.message && <p className="text-sm opacity-75">Message: “{o.message}”</p>}
              </div>
              {o.status === "pending" && (
                <div className="flex gap-2 self-start">
                  <button onClick={() => act(o._id, "accepted")} className="bg-basil hover:opacity-90 text-white font-semibold text-sm px-4 py-2 rounded-full">Accept</button>
                  <button onClick={() => act(o._id, "rejected")} className="border border-tomato text-tomato font-semibold text-sm px-4 py-2 rounded-full hover:bg-tomato hover:text-white">Reject</button>
                </div>
              )}
            </div>
          </div>))}
        </div>
      )}
    </div>
  );
}
