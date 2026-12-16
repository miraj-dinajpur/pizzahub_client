"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api, fmtDate } from "@/app/lib/api";
import { StatCard, Spinner, EmptyState, badgeCls, btnGhost } from "@/app/components/ui/controls";

export default function Page() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");
  const [orders, setOrders] = useState([]);
  useEffect(() => {
    api("/api/users/customer-stats").then((d) => setStats(d.stats)).catch((e) => setError(e.message));
    api("/api/orders/my").then((d) => setOrders(d.orders.slice(0, 5))).catch(() => {});
  }, []);
  if (error) return <EmptyState title="Couldn't load overview" hint={error} />;
  if (!stats) return <Spinner label="Loading your overview…" />;
  return (
    <div>
      <h1 className="font-display text-3xl font-extrabold">Customer Overview</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        <StatCard label="Total orders" value={stats.total} />
        <StatCard label="Pending" value={stats.pending} />
        <StatCard label="Accepted" value={stats.accepted} />
        <StatCard label="Rejected" value={stats.rejected} />
      </div>
      <div className="mt-10">
        <div className="flex items-center justify-between"><h2 className="font-display text-xl font-bold">Recent orders</h2><Link href="/dashboard/customer/my-orders" className={`${btnGhost} !py-1.5 !px-4 text-xs`}>View all</Link></div>
        {orders.length === 0 ? <p className="opacity-60 text-sm mt-4">No orders yet. Your first pizza is waiting in the <Link href="/menu" className="text-tomato font-semibold">menu</Link>.</p> : (
          <div className="mt-4 space-y-3">{orders.map((o) => (
            <div key={o._id} className="bg-white dark:bg-[#2c1a10] border border-orange-900/10 rounded-none p-4 flex items-center gap-4">
              <img src={o.item?.images?.[0]} alt="" className="w-14 h-14 rounded-xl object-cover" />
              <div className="flex-1 min-w-0"><p className="font-semibold truncate">{o.item?.itemName}</p><p className="text-xs opacity-60">{o.vendor?.businessName || o.vendor?.name} · {fmtDate(o.createdAt)}</p></div>
              <span className={badgeCls(o.status)}>{o.status}</span>
            </div>))}
          </div>
        )}
      </div>
    </div>
  );
}
