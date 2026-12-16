"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { api, fmtDate, money } from "@/app/lib/api";
import { Spinner, EmptyState, badgeCls } from "@/app/components/ui/controls";

export default function Page() {
  const [txs, setTxs] = useState(null);
  const load = () => { api("/api/admin/transactions").then((d) => setTxs(d.transactions)).catch((e) => toast.error(e.message)); };
  useEffect(load, []);
  const review = async (id, action) => {
    try { const d = await api(`/api/admin/transactions/${id}`, { method: "PATCH", body: JSON.stringify({ action }) }); toast.success(d.message); load(); }
    catch (e) { toast.error(e.message); }
  };
  if (!txs) return <Spinner label="Loading transactions…" />;
  return (
    <div>
      <h1 className="font-display text-3xl font-extrabold">Transactions</h1>
      <p className="text-sm opacity-70 mt-1">Vendor Premium payments, already verified with Stripe. Admin approves a payment to activate the vendor&apos;s Premium, or rejects it. Unpaid/failed payments can never be approved.</p>
      {txs.length === 0 ? <div className="mt-6"><EmptyState title="No transactions yet" hint="Payments will appear here after a vendor upgrades." /></div> : (
        <div className="mt-6 overflow-x-auto bg-white dark:bg-[#2c1a10] border border-orange-900/10 rounded-none">
          <table className="w-full text-sm min-w-[760px]">
            <thead><tr className="text-left border-b border-orange-900/10"><th className="p-4">Vendor</th><th>Plan</th><th>Amount</th><th>Status</th><th>Stripe session</th><th>Date</th><th>Action</th></tr></thead>
            <tbody>{txs.map((t) => (
              <tr key={t._id} className="border-b border-orange-900/5">
                <td className="p-4"><span className="font-semibold">{t.vendor?.name || "Vendor"}</span><br /><span className="text-xs opacity-60">{t.vendor?.email}</span></td>
                <td className="capitalize">{t.plan}</td><td>{money(t.amount)} {t.currency}</td>
                <td><span className={badgeCls(t.status)}>{t.status}</span></td>
                <td className="text-xs max-w-[180px] truncate" title={t.stripeSessionId}>{t.stripeSessionId}</td><td>{fmtDate(t.createdAt)}</td>
                <td className="p-2">{t.status === "pending" ? (
                  <span className="flex gap-1.5">
                    <button onClick={() => review(t._id, "approve")} className="bg-basil text-white text-xs font-extrabold uppercase px-3 py-1.5 border border-ink">Approve</button>
                    <button onClick={() => review(t._id, "reject")} className="border-2 border-tomato text-tomato text-xs font-extrabold uppercase px-3 py-1.5 hover:bg-tomato hover:text-white">Reject</button>
                  </span>
                ) : <span className="text-xs opacity-50">—</span>}</td>
              </tr>))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
