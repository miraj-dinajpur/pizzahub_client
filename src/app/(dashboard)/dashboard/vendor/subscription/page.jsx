"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Crown, Check } from "lucide-react";
import { api } from "@/app/lib/api";
import { Spinner, btnPrimary } from "@/app/components/ui/controls";

export default function Page() {
  const [user, setUser] = useState(null);
  const [pendingPayment, setPendingPayment] = useState(false);
  const [price, setPrice] = useState(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    api("/api/users/me").then((d) => setUser(d.user)).catch(() => {});
    api("/api/payments/my-status").then((d) => setPendingPayment(!!d.pendingPayment)).catch(() => {});
    api("/api/payments/price", { public: true }).then((d) => { if (d.success) setPrice(d); }).catch(() => {});
  }, []);
  if (!user) return <Spinner label="Loading subscription…" />;
  const premium = user.subscriptionPlan === "premium";
  const pending = !premium && pendingPayment;

  const upgrade = () => setBusy(true); // form below POSTs to the Next.js checkout route, which redirects to Stripe

  return (
    <div className="max-w-3xl">
      <h1 className="font-display text-3xl font-extrabold">Subscription</h1>
      <div className={`mt-5 border-2 border-ink dark:border-cream px-5 py-4 flex flex-wrap items-center gap-3 ${premium ? "bg-basil text-white" : pending ? "bg-tomato text-white" : "bg-saffron text-ink"}`}>
        <Crown size={22} />
        <p className="font-extrabold uppercase tracking-wide text-sm">Current membership: {premium ? "Premium" : pending ? "Free — payment pending approval" : "Free"}</p>
        <p className="text-sm opacity-90">{premium ? "Unlimited menu items · Premium badge · Featured on homepage" : pending ? "Your payment was verified by Stripe and is waiting for admin approval. The payment button is locked until a decision is made." : "Max 3 active menu items · Upgrade below for unlimited"}</p>
      </div>
      <div className="grid md:grid-cols-2 gap-5 mt-6">
        <div className={`rounded-none border p-6 ${!premium ? "bg-white dark:bg-[#2c1a10] border-orange-900/15 ring-2 ring-tomato/40" : "bg-white dark:bg-[#2c1a10] border-orange-900/10 opacity-80"}`}>
          <h3 className="font-display text-xl font-bold">Free</h3>
          <p className="font-display text-4xl font-extrabold mt-2">$0</p>
          <ul className="mt-4 space-y-2 text-sm">{["Max 3 active menu items", "Basic vendor dashboard", "Order management"].map((f) => <li key={f} className="flex gap-2"><Check size={16} className="text-basil" />{f}</li>)}</ul>
          {!premium && !pending && <p className="mt-5 text-sm font-semibold">Your current plan</p>}
          {pending && <p className="mt-5 text-sm font-bold text-tomato">Payment pending admin approval</p>}
        </div>
        <div className="rounded-none border-2 border-amber-brand bg-gradient-to-b from-amber-50 to-white dark:from-amber-500/10 dark:to-[#2c1a10] p-6 relative">
          <Crown className="absolute top-5 right-5 text-amber-brand" size={26} />
          <h3 className="font-display text-xl font-bold">Premium</h3>
          <p className="font-display text-4xl font-extrabold mt-2">{price ? `$${Number(price.amount).toFixed(2)}` : "One-time"}</p>
          <p className="text-xs font-bold uppercase tracking-wide opacity-70">{price ? `${price.currency?.toUpperCase()} · ${price.recurring === "one-time" ? "One-time payment" : `per ${price.recurring}`}` : "One-time payment"}</p>
          <ul className="mt-4 space-y-2 text-sm">{["Unlimited active menu items", "Premium vendor badge", "Featured placement on homepage", "All Free features"].map((f) => <li key={f} className="flex gap-2"><Check size={16} className="text-basil" />{f}</li>)}</ul>
          {premium ? <p className="mt-5 font-semibold text-basil inline-flex items-center gap-2"><Check size={17} /> Premium active</p>
            : pending ? <p className="mt-5 font-extrabold uppercase tracking-wide text-sm border-2 border-dashed border-ink dark:border-cream px-4 py-3 text-center">{busy ? "Checking…" : "⏳ Pending admin approval"}</p>
            : <form action="/api/checkout_sessions" method="POST" onSubmit={upgrade}><button disabled={busy} className={`${btnPrimary} mt-5 w-full`}>{busy ? "Opening Stripe…" : "Upgrade to Premium"}</button></form>}
        </div>
      </div>
      <p className="text-xs opacity-60 mt-4">Payments are processed by Stripe Checkout and verified on our server. Premium activates after an admin approves your verified payment in Transactions — until then your membership stays Free and the payment button stays locked.</p>
    </div>
  );
}
