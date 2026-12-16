"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { signUp, authClient, setAuthIndicator, useSession } from "@/app/lib/auth-client";
import { uploadImage, api } from "@/app/lib/api";
import { inputCls, btnPrimary, btnGhost } from "@/app/components/ui/controls";

export default function Page() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("customer");
  const [businessName, setBusinessName] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  const { data: session } = useSession();
  const redirectedRef = useRef(false);
  useEffect(() => {
    if (session?.user && !redirectedRef.current) { redirectedRef.current = true; router.replace("/dashboard"); }
  }, [session?.user?.id]);

  const pick = (f) => { setFile(f || null); setPreview(f ? URL.createObjectURL(f) : ""); };

  const submit = async (e) => {
    e.preventDefault();
    if (!/(?=.*[a-z])(?=.*[A-Z]).{6,}/.test(password)) return toast.error("Password needs 6+ characters with one uppercase and one lowercase letter");
    setBusy(true);
    try {
      // 1) Create the account first — upload needs an authenticated session/JWT
      const { error } = await signUp.email({ email, password, name, role, ...(role === "vendor" ? { businessName } : {}) });
      if (error) throw new Error(error.message);
      setAuthIndicator(true);
      // 2) Now signed in: upload profile image (Cloudinary via server) and attach to profile
      if (file) {
        try {
          const image = await uploadImage(file);
          await api("/api/users/me", { method: "PATCH", body: JSON.stringify({ image }) });
        } catch (err) { toast.error(`Profile image upload failed: ${err.message}`); }
      }
      toast.success("Account created. Welcome to PizzaHub!");
      router.push(role === "vendor" ? "/dashboard/vendor" : "/dashboard/customer");
      router.refresh();
    } catch (err) { toast.error(err.message || "Sign up failed"); }
    setBusy(false);
  };

  return (
    <div className="max-w-md mx-auto px-4 py-14">
      <div className="bg-white dark:bg-[#2c1a10] rounded-none border border-orange-900/10 p-7">
        <h1 className="font-display text-3xl font-extrabold">Sign Up</h1>
        <p className="text-sm opacity-70 mt-1">Customers order. Vendors run their pizzeria. Admins are assigned securely.</p>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <input className={inputCls} required placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} />
          <input className={inputCls} type="email" required placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input className={inputCls} type="password" required placeholder="Password (6+, upper + lower)" value={password} onChange={(e) => setPassword(e.target.value)} />
          <div>
            <p className="text-sm font-semibold mb-2">Account role</p>
            <div className="grid grid-cols-2 gap-2">
              {[["customer", "Customer"], ["vendor", "Vendor (Restaurant Owner)"]].map(([v, l]) => (
                <button type="button" key={v} onClick={() => setRole(v)} className={`rounded-xl border px-3 py-2.5 text-sm font-semibold ${role === v ? "bg-tomato text-white border-tomato" : "border-orange-900/20"}`}>{l}</button>
              ))}
            </div>
          </div>
          {role === "vendor" && <input className={inputCls} required placeholder="Restaurant / business name" value={businessName} onChange={(e) => setBusinessName(e.target.value)} />}
          <div>
            <p className="text-sm font-semibold mb-2">Profile image (optional)</p>
            {preview ? (
              <div className="flex items-center gap-3">
                <img src={preview} alt="Profile preview" className="w-16 h-16 rounded-full object-cover" />
                <button type="button" onClick={() => pick(null)} className={btnGhost}>Remove</button>
              </div>
            ) : (
              <input className={inputCls} type="file" accept="image/*" onChange={(e) => pick(e.target.files?.[0])} />
            )}
          </div>
          <button disabled={busy} className={`${btnPrimary} w-full`}>{busy ? "Creating account…" : "Create Account"}</button>
        </form>
        <button disabled={busy} onClick={async () => { setBusy(true); await authClient.signIn.social({ provider: "google", callbackURL: `${window.location.origin}/dashboard` }); }} className="w-full mt-4 border border-orange-900/20 rounded-full py-2.5 font-semibold text-sm hover:bg-orange-50 dark:hover:bg-white/10">Continue with Google</button>
        <p className="text-sm text-center mt-5 opacity-75">Already have an account? <Link href="/login" className="text-tomato font-semibold">Sign In</Link></p>
      </div>
    </div>
  );
}
