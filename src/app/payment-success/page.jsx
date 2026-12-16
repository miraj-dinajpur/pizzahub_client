"use client";
import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { api } from "@/app/lib/api";
import { checkoutVerify } from "@/app/lib/payment";
import { btnPrimary, btnGhost } from "@/app/components/ui/controls";

function Content() {
  const params = useSearchParams();
  const [state, setState] = useState("waiting"); // waiting | done | timeout
  useEffect(() => {
    let tries = 0;
    const timer = setInterval(async () => {
      tries++;
      // First ask the backend to verify with Stripe directly (mentor flow);
      // the webhook may also activate in parallel — both are idempotent.
      if (tries <= 3) { try { await checkoutVerify(params.get("session_id")); } catch {} }
      try {
        const { subscriptionPlan } = await api("/api/payments/my-status");
        if (subscriptionPlan === "premium") { setState("done"); clearInterval(timer); }
        else if (tries >= 12) { setState("timeout"); clearInterval(timer); }
      } catch {}
    }, 2500);
    return () => clearInterval(timer);
  }, [params]);
  return (
    <div className="max-w-lg mx-auto px-4 py-20 text-center">
      <CheckCircle2 size={64} className="mx-auto text-basil" />
      <h1 className="font-display text-3xl font-extrabold mt-4">{state === "done" ? "Premium activated!" : "Confirming your payment…"}</h1>
      <p className="opacity-75 mt-2 text-sm">
        {state === "done" ? "Stripe has confirmed your payment and your vendor account is now Premium — unlimited menu items, badge and featured placement."
          : state === "timeout" ? "Payment received, but confirmation is taking longer than usual. Premium activates automatically once Stripe's confirmation reaches our server — check the Subscription page in a minute."
          : "We never activate Premium from this page — we're waiting for Stripe's secure confirmation to reach our server."}
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/dashboard/vendor/add-item" className={btnPrimary}>Add a menu item</Link>
        <Link href="/dashboard/vendor/subscription" className={btnGhost}>View subscription</Link>
      </div>
    </div>
  );
}
export default function Page() { return <Suspense><Content /></Suspense>; }
