"use client";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Sun, Moon, Menu, X, ChevronDown } from "lucide-react";
import { useSession, signOut } from "@/app/lib/auth-client";
import { api, clearJwt } from "@/app/lib/api";
import { useTheme } from "./ThemeProvider";

export default function Navbar() {
  const { data: session } = useSession();
  const [user, setUser] = useState(null);
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState(false);
  const [mobile, setMobile] = useState(false);
  const { theme, toggle } = useTheme();
  const router = useRouter();
  const dropRef = useRef(null);
  useEffect(() => {
    const onDoc = (e) => { if (dropRef.current && !dropRef.current.contains(e.target)) setDrop(false); };
    const onKey = (e) => { if (e.key === "Escape") { setDrop(false); setMobile(false); } };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDoc); document.removeEventListener("keydown", onKey); };
  }, []);
  const pathname = usePathname();

  useEffect(() => {
    if (!session?.user) { setUser(null); return; }
    api("/api/users/me").then((d) => setUser(d.user)).catch(() => setUser(session.user));
  }, [session?.user?.email]);

  const dashHref = user?.role === "admin" ? "/dashboard/admin" : user?.role === "vendor" ? "/dashboard/vendor" : "/dashboard/customer";

  const doLogout = async () => {
    await signOut();
    clearJwt();
    setUser(null);
    router.push("/");
    router.refresh();
  };

  const linkCls = (href) => `text-sm font-medium hover:text-tomato ${pathname === href ? "text-tomato" : ""}`;

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-ink text-paper text-[11px] font-bold uppercase tracking-[0.2em]"><div className="max-w-7xl mx-auto px-4 h-8 flex items-center justify-between"><span>Est. your neighbourhood</span><span className="hidden sm:block text-saffron">Wood-fired · Admin approved · Ordered ahead</span></div></div>
      <nav className="bg-paper dark:bg-[#12100c] border-b-2 border-ink dark:border-cream">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="font-display display-black text-[1.65rem] leading-none text-ink dark:text-paper" aria-label="PizzaHub home">
          pizza<span className="text-tomato">hub</span><span className="text-saffron">.</span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <Link className={linkCls("/")} href="/">Home</Link>
          <Link className={linkCls("/menu")} href="/menu">Browse Menu</Link>
          {user && <Link className={linkCls(dashHref)} href={dashHref}>Dashboard</Link>}
          <button onClick={toggle} aria-label="Toggle theme" className="p-2 border-2 border-ink dark:border-cream hover:bg-saffron hover:text-ink transition-colors">
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          {!user ? (
            <>
              <Link href="/login" className="text-sm font-semibold hover:text-tomato">Sign In</Link>
              <Link href="/signup" className="bg-tomato text-white text-sm font-extrabold uppercase tracking-wide px-4 py-2 border-2 border-ink shadow-[3px_3px_0_#16130e] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0_#16130e] transition-all">Sign Up</Link>
            </>
          ) : (
            <div className="relative" ref={dropRef}>
              <button onClick={() => setDrop(!drop)} aria-haspopup="menu" aria-expanded={drop} className="flex items-center gap-2">
                {user.image ? <img src={user.image} alt="" referrerPolicy="no-referrer" className="w-9 h-9 object-cover border-2 border-ink" /> : <span className="w-9 h-9 bg-saffron text-ink border-2 border-ink flex items-center justify-center font-extrabold">{(user.name || "U")[0]}</span>}
                <span className="text-sm font-semibold hidden lg:block">{user.name}</span>
                <ChevronDown size={16} />
              </button>
              {drop && (
                <div className="absolute right-0 mt-2 w-52 bg-white dark:bg-[#1e1a14] shadow-[6px_6px_0_#16130e] border-2 border-ink dark:border-cream p-2 z-50">
                  <div className="px-3 py-2 border-b border-orange-900/10 mb-1">
                    <p className="font-semibold text-sm">{user.name}</p>
                    <p className="text-xs opacity-70">{user.email}</p>
                    <span className="inline-block mt-1 text-[11px] capitalize bg-orange-100 dark:bg-white/10 px-2 py-0.5 rounded-full">{user.role}{user.subscriptionPlan === "premium" ? " · Premium" : ""}</span>
                  </div>
                  <Link href={dashHref} onClick={() => setDrop(false)} className="block px-3 py-2 rounded-lg text-sm hover:bg-orange-50 dark:hover:bg-white/10">Dashboard</Link>
                  <Link href="/dashboard/profile-settings" onClick={() => setDrop(false)} className="block px-3 py-2 rounded-lg text-sm hover:bg-orange-50 dark:hover:bg-white/10">Profile Settings</Link>
                  <button onClick={doLogout} className="block w-full text-left px-3 py-2 rounded-lg text-sm text-tomato hover:bg-orange-50 dark:hover:bg-white/10">Logout</button>
                </div>
              )}
            </div>
          )}
        </div>

        <button className="md:hidden p-2" onClick={() => setMobile(!mobile)} aria-label="Menu">{mobile ? <X size={22} /> : <Menu size={22} />}</button>
      </div>
      {mobile && (
        <div className="md:hidden px-4 pb-4 flex flex-col gap-2 bg-cream dark:bg-[#241209]">
          <Link href="/" onClick={() => setMobile(false)}>Home</Link>
          <Link href="/menu" onClick={() => setMobile(false)}>Browse Menu</Link>
          {user ? <>
            <Link href={dashHref} onClick={() => setMobile(false)}>Dashboard</Link>
            <Link href="/dashboard/profile-settings" onClick={() => setMobile(false)}>Profile Settings</Link>
            <button onClick={doLogout} className="text-left text-tomato font-semibold">Logout</button>
          </> : <>
            <Link href="/login" onClick={() => setMobile(false)}>Sign In</Link>
            <Link href="/signup" onClick={() => setMobile(false)}>Sign Up</Link>
          </>}
        </div>
      )}
      </nav>
    </header>
  );
}
