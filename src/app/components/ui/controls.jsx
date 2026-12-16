"use client";
export const inputCls = "w-full rounded-none border-2 border-ink bg-white dark:bg-white/5 dark:border-cream px-3.5 py-2.5 text-sm placeholder:opacity-50";
export const btnPrimary = "bg-tomato hover:bg-tomato-dark text-white font-bold px-5 py-2.5 rounded-none border-2 border-ink shadow-[4px_4px_0_#16130e] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#16130e] transition-all text-sm disabled:opacity-50 inline-flex items-center justify-center gap-2 uppercase tracking-wide";
export const btnGhost = "border-2 border-ink hover:bg-ink hover:text-paper dark:border-cream dark:hover:bg-cream dark:hover:text-ink font-bold px-5 py-2.5 rounded-none text-sm disabled:opacity-50 inline-flex items-center justify-center gap-2 uppercase tracking-wide transition-colors";
export const badgeCls = (s) => ({
  pending: "bg-saffron text-ink",
  approved: "bg-basil text-white",
  accepted: "bg-basil text-white",
  rejected: "bg-tomato text-white",
  cancelled: "bg-neutral-300 text-ink",
  inactive: "bg-neutral-300 text-ink",
}[s] || "bg-paper text-ink") + " px-2.5 py-0.5 rounded-none border border-ink text-[11px] font-extrabold uppercase tracking-wide";

export function Spinner({ label = "Loading…" }) {
  return <div className="flex items-center justify-center gap-3 py-14"><span className="w-6 h-6 border-[3px] border-ink/25 border-t-tomato animate-spin" /><span className="font-bold uppercase tracking-wide text-sm">{label}</span></div>;
}
export function EmptyState({ title, hint, action }) {
  return <div className="text-center py-16 px-4 border-2 border-dashed border-ink/40 dark:border-cream/40"><h3 className="font-display display-black text-2xl uppercase">{title}</h3><p className="opacity-70 mt-2 text-sm">{hint}</p>{action}</div>;
}
export function StatCard({ label, value, sub }) {
  return <div className="brutal bg-white dark:bg-[#1e1a14] p-5"><p className="text-[11px] uppercase tracking-[0.16em] opacity-60 font-extrabold">{label}</p><p className="font-display display-black text-4xl mt-1.5 capitalize">{value}</p>{sub && <p className="text-xs opacity-60 mt-1">{sub}</p>}</div>;
}
