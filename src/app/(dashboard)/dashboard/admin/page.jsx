"use client";
import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { api } from "@/app/lib/api";
import { StatCard, Spinner, EmptyState } from "@/app/components/ui/controls";

export default function Page() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => { api("/api/admin/stats").then((d) => setStats(d.stats)).catch((e) => setError(e.message)); }, []);
  if (error) return <EmptyState title="Couldn't load overview" hint={error} />;
  if (!stats) return <Spinner label="Loading admin overview…" />;
  const data = [
    { name: "Users", value: stats.users }, { name: "Vendors", value: stats.vendors },
    { name: "Customers", value: stats.customers }, { name: "Menu items", value: stats.items },
    { name: "Pending items", value: stats.pendingItems }, { name: "Orders", value: stats.orders },
    { name: "Transactions", value: stats.transactions },
  ];
  return (
    <div>
      <h1 className="font-display text-3xl font-extrabold">Admin Overview</h1>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        <StatCard label="Registered users" value={stats.users} />
        <StatCard label="Vendors" value={stats.vendors} />
        <StatCard label="Customers" value={stats.customers} />
        <StatCard label="Total menu items" value={stats.items} />
        <StatCard label="Pending menu items" value={stats.pendingItems} />
        <StatCard label="Total transactions" value={stats.transactions} />
      </div>
      <div className="bg-white dark:bg-[#2c1a10] border border-orange-900/10 rounded-none p-5 mt-8">
        <h3 className="font-display font-bold mb-4">Platform at a glance</h3>
        <ResponsiveContainer width="100%" height={280}><BarChart data={data}><XAxis dataKey="name" tick={{ fontSize: 11 }} /><YAxis allowDecimals={false} /><Tooltip /><Bar dataKey="value" fill="#e8871e" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer>
      </div>
    </div>
  );
}
