"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { LayoutDashboard, Pizza, PlusCircle, ShoppingBag, Crown, User, Users, CheckCircle2, CreditCard, ClipboardList, Settings, LogOut, Menu, X } from "lucide-react";
import { useSession, signOut } from "@/app/lib/auth-client";
import { api, clearJwt } from "@/app/lib/api";
import { Spinner } from "@/app/components/ui/controls";

const NAVS = {
  customer: [
    ["/dashboard/customer", LayoutDashboard, "Overview"],
    ["/dashboard/customer/my-orders", ShoppingBag, "My Orders"],
  ],
  vendor: [
    ["/dashboard/vendor", LayoutDashboard, "Overview"],
    ["/dashboard/vendor/my-menu", Pizza, "My Menu Items"],
    ["/dashboard/vendor/add-item", PlusCircle, "Add Menu Item"],
    ["/dashboard/vendor/orders", ClipboardList, "Customer Orders"],
    ["/dashboard/vendor/subscription", Crown, "Subscription"],
  ],
  admin: [
    ["/dashboard/admin", LayoutDashboard, "Overview"],
    ["/dashboard/admin/users", Users, "Manage Users"],
    ["/dashboard/admin/menu-items", Pizza, "Manage Menu Items"],
    ["/dashboard/admin/transactions", CreditCard, "Transactions"],
  ],
};

export default function DashboardLayout({ children }) {
  const { data: session, isPending } = useSession();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (isPending) return;
    if (!session?.user) { router.push(`/login?redirect=${pathname}`); return; }
    api("/api/users/me").then((d) => {
      setUser(d.user);
      // Role gate: typing another role's dashboard URL lands you in your own
      const role = d.user.role;
      const expected = role === "admin" ? "/dashboard/admin" : role === "vendor" ? "/dashboard/vendor" : "/dashboard/customer";
      if (pathname.startsWith("/dashboard") && !pathname.startsWith(expected) && pathname !== "/dashboard/profile-settings" && pathname !== "/dashboard") {
        router.replace(expected);
      }
    }).catch(() => router.push("/login")).finally(() => setLoading(false));
  }, [session?.user?.email, isPending]);

  if (loading || !user) return <Spinner label="Opening your dashboard…" />;

  const navs = [...(NAVS[user.role] || NAVS.customer), ["/dashboard/profile-settings", User, "Profile Settings"]];
  const base = user.role === "admin" ? "/dashboard/admin" : user.role === "vendor" ? "/dashboard/vendor" : "/dashboard/customer";

  const logout = async () => { await signOut(); clearJwt(); router.push("/"); };

  return (
    <div className="max-w-[1400px] mx-auto flex min-h-[75vh] md:p-4 gap-4">
      {/* Sidebar */}
      <aside className={`${open ? "block" : "hidden"} md:block w-72 shrink-0 bg-white dark:bg-[#1e1a14] text-ink dark:text-paper border-2 border-ink dark:border-cream shadow-[7px_7px_0_#16130e] p-5 absolute md:static z-30 h-full md:h-auto`}>
        <div className="flex items-center gap-3 pb-5 border-b border-orange-900/10">
          {user.image ? <img src={user.image} alt="" referrerPolicy="no-referrer" className="w-12 h-12 rounded-full object-cover" /> : <span className="w-12 h-12 rounded-full bg-amber-brand text-white flex items-center justify-center font-bold text-lg">{(user.name || "U")[0]}</span>}
          <div className="min-w-0">
            <p className="font-display font-bold truncate">{user.name}</p>
            <p className="text-xs opacity-60 truncate">{user.email}</p>
            <span className="inline-block mt-0.5 text-[10px] font-bold capitalize bg-tomato text-white px-2 py-0.5 rounded-full">{user.role}{user.role === "vendor" && user.subscriptionPlan === "premium" ? " · Premium" : ""}</span>
          </div>
        </div>
        <nav className="mt-5 space-y-1">
          {navs.map(([href, Icon, label]) => {
            const active = href === base ? pathname === href : pathname.startsWith(href);
            return (
              <Link key={href} href={href} onClick={() => setOpen(false)} className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${active ? "bg-tomato text-white border-2 border-ink shadow-[3px_3px_0_#16130e]" : "hover:bg-paper dark:hover:bg-white/10"}`}>
                <Icon size={18} /> {label}
              </Link>
            );
          })}
          <button onClick={logout} className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-tomato hover:bg-paper dark:hover:bg-white/10"><LogOut size={18} /> Logout</button>
        </nav>
        <Link href="/" className="block mt-8 text-xs font-semibold opacity-60 hover:opacity-100">← Back to storefront</Link>
      </aside>

      <section className="flex-1 min-w-0 p-4 md:p-8">
        <button className="md:hidden mb-4 inline-flex items-center gap-2 font-semibold text-sm" onClick={() => setOpen(!open)}>{open ? <X size={18} /> : <Menu size={18} />} {open ? "Close menu" : "Dashboard menu"}</button>
        {children}
      </section>
    </div>
  );
}
