"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Crown, Check } from "lucide-react";
import { api } from "@/lib/api";
import { Spinner, btnPrimary } from "@/components/ui/controls";

export default function Page() {
  const [user, setUser] = useState(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => { api("/api/users/me").then((d) => setUser(d.user)).catch(() => {}); }, []);
  if (!user) return <Spinner label="Loading subscription…" />;
  const premium = user.subscriptionPlan === "premium";

  const upgrade = async () => {
    setBusy(true);
    try {
      const { url } = await api("/api/payments/create-checkout-session", { method: "POST", body: JSON.stringify({}) });
      window.location.href = url;
    } catch (e) { toast.error(e.message); setBusy(false); }
  };

  return (
    <div className="max-w-3xl">
      <h1 className="font-display text-3xl font-extrabold">Subscription</h1>
      <div className="grid md:grid-cols-2 gap-5 mt-6">
        <div className={`rounded-none border p-6 ${!premium ? "bg-white dark:bg-[#2c1a10] border-orange-900/15 ring-2 ring-tomato/40" : "bg-white dark:bg-[#2c1a10] border-orange-900/10 opacity-80"}`}>
          <h3 className="font-display text-xl font-bold">Free</h3>
          <p className="font-display text-4xl font-extrabold mt-2">$0</p>
          <ul className="mt-4 space-y-2 text-sm">{["Max 3 active menu items", "Basic vendor dashboard", "Order management"].map((f) => <li key={f} className="flex gap-2"><Check size={16} className="text-basil" />{f}</li>)}</ul>
          {!premium && <p className="mt-5 text-sm font-semibold">Your current plan</p>}
        </div>
        <div className="rounded-none border-2 border-amber-brand bg-gradient-to-b from-amber-50 to-white dark:from-amber-500/10 dark:to-[#2c1a10] p-6 relative">
          <Crown className="absolute top-5 right-5 text-amber-brand" size={26} />
          <h3 className="font-display text-xl font-bold">Premium</h3>
          <p className="font-display text-4xl font-extrabold mt-2">One-time</p>
          <ul className="mt-4 space-y-2 text-sm">{["Unlimited active menu items", "Premium vendor badge", "Featured placement on homepage", "All Free features"].map((f) => <li key={f} className="flex gap-2"><Check size={16} className="text-basil" />{f}</li>)}</ul>
          {premium ? <p className="mt-5 font-semibold text-basil inline-flex items-center gap-2"><Check size={17} /> Premium active</p>
            : <button disabled={busy} onClick={upgrade} className={`${btnPrimary} mt-5 w-full`}>{busy ? "Opening Stripe…" : "Upgrade to Premium"}</button>}
        </div>
      </div>
      <p className="text-xs opacity-60 mt-4">Payments are processed by Stripe Checkout. Premium activates only after Stripe confirms payment to our server (webhook) — the success page never activates it directly.</p>
    </div>
  );
}
