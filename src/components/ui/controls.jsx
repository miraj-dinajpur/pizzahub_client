"use client";
export const inputCls = "w-full rounded-xl border border-orange-900/20 bg-white dark:bg-white/5 px-3.5 py-2.5 text-sm";
export const btnPrimary = "bg-tomato hover:bg-tomato-dark text-white font-semibold px-5 py-2.5 rounded-full text-sm disabled:opacity-50 inline-flex items-center justify-center gap-2";
export const btnGhost = "border border-orange-900/25 hover:bg-orange-100 dark:hover:bg-white/10 font-semibold px-5 py-2.5 rounded-full text-sm disabled:opacity-50 inline-flex items-center justify-center gap-2";
export const badgeCls = (s) => ({
  pending: "bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-200",
  approved: "bg-green-100 text-green-800 dark:bg-green-500/20 dark:text-green-200",
  accepted: "bg-green-100 text-green-800 dark:bg-green-500/20 dark:text-green-200",
  rejected: "bg-red-100 text-red-800 dark:bg-red-500/20 dark:text-red-200",
  cancelled: "bg-neutral-200 text-neutral-700 dark:bg-white/10 dark:text-neutral-200",
  inactive: "bg-neutral-200 text-neutral-700 dark:bg-white/10",
}[s] || "bg-orange-100 text-orange-800 dark:bg-white/10") + " px-2.5 py-0.5 rounded-full text-[11px] font-bold capitalize";

export function Spinner({ label = "Loading…" }) {
  return <div className="flex items-center justify-center gap-3 py-14"><span className="w-6 h-6 rounded-full border-4 border-orange-300 border-t-tomato animate-spin" /><span className="font-medium">{label}</span></div>;
}
export function EmptyState({ title, hint, action }) {
  return <div className="text-center py-16 px-4 border-2 border-dashed border-orange-900/15 rounded-3xl"><h3 className="font-display text-xl font-bold">{title}</h3><p className="opacity-70 mt-2 text-sm">{hint}</p>{action}</div>;
}
export function StatCard({ label, value, sub }) {
  return <div className="bg-white dark:bg-[#2c1a10] rounded-2xl border border-orange-900/10 p-5"><p className="text-xs uppercase tracking-wide opacity-60 font-semibold">{label}</p><p className="font-display text-3xl font-extrabold mt-1">{value}</p>{sub && <p className="text-xs opacity-60 mt-1">{sub}</p>}</div>;
}
