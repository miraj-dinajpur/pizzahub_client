"use client";
import { useEffect, useRef, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { signIn, authClient, setAuthIndicator, useSession } from "@/app/lib/auth-client";
import { api } from "@/app/lib/api";
import { inputCls, btnPrimary } from "@/app/components/ui/controls";

function Form() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  const params = useSearchParams();
  const redirect = params.get("redirect");
  const { data: session } = useSession();
  const redirectedRef = useRef(false);

  // Already signed in (e.g. returning from Google OAuth) -> go to the right dashboard
  useEffect(() => {
    if (session?.user && !redirectedRef.current) {
      redirectedRef.current = true;
      goByRole();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session?.user?.id]);

  const goByRole = async () => {
    setAuthIndicator(true);
    if (redirect && redirect.startsWith("/")) { router.push(redirect); return; }
    try {
      const { user } = await api("/api/users/me");
      router.push(user.role === "admin" ? "/dashboard/admin" : user.role === "vendor" ? "/dashboard/vendor" : "/dashboard/customer");
    } catch { router.push("/"); }
    router.refresh();
  };

  const submit = async (e) => {
    e.preventDefault(); setBusy(true);
    const { error } = await signIn.email({ email, password });
    setBusy(false);
    if (error) return toast.error(error.message || "Sign in failed");
    toast.success("Welcome back to PizzaHub");
    goByRole();
  };

  return (
    <div className="max-w-md mx-auto px-4 py-14">
      <div className="bg-white dark:bg-[#2c1a10] rounded-none border border-orange-900/10 p-7">
        <h1 className="font-display text-3xl font-extrabold">Sign In</h1>
        <p className="text-sm opacity-70 mt-1">Order hot pizza from your neighbourhood ovens.</p>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <input className={inputCls} type="email" required placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input className={inputCls} type="password" required placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <button disabled={busy} className={`${btnPrimary} w-full`}>{busy ? "Signing in…" : "Sign In"}</button>
        </form>
        <button disabled={busy} onClick={async () => { setBusy(true); await authClient.signIn.social({ provider: "google", callbackURL: `${window.location.origin}/dashboard` }); }} className="w-full mt-4 border border-orange-900/20 rounded-full py-2.5 font-semibold text-sm hover:bg-orange-50 dark:hover:bg-white/10">Continue with Google</button>
        <p className="text-sm text-center mt-5 opacity-75">New here? <Link href="/signup" className="text-tomato font-semibold">Create an account</Link></p>
      </div>
    </div>
  );
}
export default function Page() { return <Suspense><Form /></Suspense>; }
