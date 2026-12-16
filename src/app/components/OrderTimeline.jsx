"use client";
// Order status timeline (optional feature #3): pending -> accepted -> (completed) or rejected/cancelled
const STEPS = ["pending", "accepted"];
export default function OrderTimeline({ status }) {
  const terminal = ["rejected", "cancelled"].includes(status);
  return (
    <div className="flex items-center gap-2 mt-3">
      {STEPS.map((s, i) => {
        const done = status === s || (s === "pending" && ["accepted", "rejected", "cancelled"].includes(status)) || (s === "accepted" && status === "accepted");
        return (
          <div key={s} className="flex items-center gap-2">
            <span className={`w-3.5 h-3.5 rounded-full border-2 ${done && !terminal ? "bg-basil border-basil" : terminal && s === "pending" ? "bg-tomato border-tomato" : "border-orange-900/30"}`} />
            <span className="text-[11px] font-bold capitalize">{s}</span>
            {i === 0 && <span className="w-8 h-0.5 bg-orange-900/20" />}
          </div>
        );
      })}
      {terminal && <span className="text-[11px] font-bold capitalize text-tomato ml-1">{status}</span>}
    </div>
  );
}
