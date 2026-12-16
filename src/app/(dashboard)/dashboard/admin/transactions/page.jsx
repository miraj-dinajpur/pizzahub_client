"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { api, fmtDate, money } from "@/app/lib/api";
import { Spinner, EmptyState } from "@/app/components/ui/controls";

export default function Page() {
  const [txs, setTxs] = useState(null);
  useEffect(() => { api("/api/admin/transactions").then((d) => setTxs(d.transactions)).catch((e) => toast.error(e.message)); }, []);
  if (!txs) return <Spinner label="Loading transactions…" />;
  return (
    <div>
      <h1 className="font-display text-3xl font-extrabold">Transactions</h1>
      <p className="text-sm opacity-70 mt-1">Vendor Premium payments. These records are read-only — Premium is activated by verified Stripe webhooks only.</p>
      {txs.length === 0 ? <div className="mt-6"><EmptyState title="No transactions yet" hint="Payments will appear here after a vendor upgrades." /></div> : (
        <div className="mt-6 overflow-x-auto bg-white dark:bg-[#2c1a10] border border-orange-900/10 rounded-none">
          <table className="w-full text-sm min-w-[760px]">
            <thead><tr className="text-left border-b border-orange-900/10"><th className="p-4">Vendor</th><th>Plan</th><th>Amount</th><th>Status</th><th>Stripe session</th><th>Date</th></tr></thead>
            <tbody>{txs.map((t) => (
              <tr key={t._id} className="border-b border-orange-900/5">
                <td className="p-4"><span className="font-semibold">{t.vendor?.name || "Vendor"}</span><br /><span className="text-xs opacity-60">{t.vendor?.email}</span></td>
                <td className="capitalize">{t.plan}</td><td>{money(t.amount)} {t.currency}</td>
                <td><span className="bg-green-100 text-green-800 dark:bg-green-500/20 dark:text-green-200 px-2.5 py-0.5 rounded-full text-[11px] font-bold capitalize">{t.status}</span></td>
                <td className="text-xs max-w-[180px] truncate" title={t.stripeSessionId}>{t.stripeSessionId}</td><td>{fmtDate(t.createdAt)}</td>
              </tr>))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
