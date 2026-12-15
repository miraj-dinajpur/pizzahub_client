import Link from "next/link";
import { MapPin, Crown, ArrowUpRight, Store } from "lucide-react";
import { money } from "@/lib/api";

export default function MenuCard({ item }) {
  const premium = item.vendor?.subscriptionPlan === "premium";
  return (
    <article className="card-shine group bg-white dark:bg-[#26140b] rounded-[1.75rem] overflow-hidden border border-[#211009]/10 dark:border-white/10 flex flex-col h-full">
      <div className="relative h-52 shrink-0 overflow-hidden">
        <img src={item.images?.[0] || ""} alt={`${item.itemName} pizza photo`} className="zoomable w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#170a05]/35 via-transparent to-transparent" />
        <span className="absolute top-3.5 left-3.5 bg-[#fdf3e3]/95 text-[#211009] text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full">{item.category}</span>
        {premium && <span className="absolute top-3.5 right-3.5 bg-gradient-to-r from-amber-brand to-tomato text-white text-[10px] font-extrabold uppercase tracking-wide px-2.5 py-1 rounded-full inline-flex items-center gap-1 shadow-lg"><Crown size={11} /> Premium</span>}
        <span className="price-stamp absolute -bottom-1 right-4 bg-tomato text-cream font-display font-extrabold text-sm px-3.5 py-2 rounded-2xl border-2 border-dashed border-cream/60">{money(item.price)}</span>
      </div>
      <div className="p-5 pt-6 flex flex-col flex-1">
        <h3 className="font-display text-[1.35rem] font-bold leading-tight">{item.itemName}</h3>
        <p className="text-sm opacity-65 mt-1.5 flex items-center gap-1.5"><MapPin size={14} className="text-tomato shrink-0" /> {item.location}</p>
        <p className="text-sm mt-1 opacity-80 flex items-center gap-1.5"><Store size={14} className="text-amber-brand shrink-0" /> {item.vendor?.businessName || item.vendor?.name || "Local pizzeria"}</p>
        <div className="mt-auto pt-5">
          <Link href={`/menu/${item._id}`} className="group/btn flex items-center justify-center gap-2 bg-[#211009] dark:bg-cream text-cream dark:text-[#211009] hover:bg-tomato hover:text-white transition-colors font-semibold px-5 py-3 rounded-full text-sm">
            View Details <ArrowUpRight size={16} className="transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
