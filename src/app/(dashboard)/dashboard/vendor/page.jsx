"use client";
import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { api } from "@/app/lib/api";
import { StatCard, Spinner, EmptyState } from "@/app/components/ui/controls";

export default function Page() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => { api("/api/users/vendor-stats").then((d) => setStats(d.stats)).catch((e) => setError(e.message)); }, []);
  if (error) return <EmptyState title="Couldn't load overview" hint={error} />;
  if (!stats) return <Spinner label="Loading vendor overview…" />;
  const bar = [
    { name: "Menu items", value: stats.totalItems },
    { name: "Active", value: stats.activeItems },
    { name: "Pending items", value: stats.pendingItems },
    { name: "Orders", value: stats.totalOrders },
  ];
  const pie = [
    { name: "Pending orders", value: stats.pendingOrders },
    { name: "Accepted orders", value: stats.acceptedOrders },
    { name: "Other orders", value: Math.max(0, stats.totalOrders - stats.pendingOrders - stats.acceptedOrders) },
  ].filter((d) => d.value > 0);
  const COLORS = ["#e8871e", "#3e7a3a", "#c0392b"];
  return (
    <div>
      <h1 className="font-display text-3xl font-extrabold">Vendor Overview</h1>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        <StatCard label="Total menu items" value={stats.totalItems} />
        <StatCard label="Active menu items" value={stats.activeItems} sub={stats.subscriptionPlan === "premium" ? "Premium: unlimited" : "Free plan: max 3 active"} />
        <StatCard label="Pending items" value={stats.pendingItems} />
        <StatCard label="Pending orders" value={stats.pendingOrders} />
        <StatCard label="Accepted orders" value={stats.acceptedOrders} />
        <StatCard label="Current plan" value={stats.subscriptionPlan} sub={stats.subscriptionPlan === "premium" ? "Featured placement + badge" : "Upgrade for unlimited items"} />
      </div>
      <div className="grid lg:grid-cols-2 gap-6 mt-8">
        <div className="bg-white dark:bg-[#2c1a10] border border-orange-900/10 rounded-none p-5">
          <h3 className="font-display font-bold mb-4">Menu &amp; orders at a glance</h3>
          <ResponsiveContainer width="100%" height={260}><BarChart data={bar}><XAxis dataKey="name" tick={{ fontSize: 11 }} /><YAxis allowDecimals={false} /><Tooltip /><Bar dataKey="value" fill="#c0392b" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer>
        </div>
        <div className="bg-white dark:bg-[#2c1a10] border border-orange-900/10 rounded-none p-5">
          <h3 className="font-display font-bold mb-4">Order status mix</h3>
          {pie.length ? <ResponsiveContainer width="100%" height={260}><PieChart><Pie data={pie} dataKey="value" nameKey="name" outerRadius={90} label>{pie.map((_, i) => <Cell key={i} fill={COLORS[i % 3]} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer> : <p className="text-sm opacity-60 py-16 text-center">No orders yet — chart appears when orders arrive.</p>}
        </div>
      </div>
    </div>
  );
}
