import Link from "next/link";
import { MapPin, Crown } from "lucide-react";
import { money } from "@/lib/api";

export default function MenuCard({ item }) {
  const premium = item.vendor?.subscriptionPlan === "premium";
  return (
    <article className="card-shine bg-white dark:bg-[#2c1a10] rounded-3xl overflow-hidden border border-orange-900/10 flex flex-col h-full">
      <div className="relative h-48 shrink-0">
        <img src={item.images?.[0] || ""} alt={`${item.itemName} pizza photo`} className="w-full h-full object-cover" loading="lazy" />
        {premium && <span className="absolute top-3 left-3 bg-amber-brand text-white text-[11px] font-bold px-2.5 py-1 rounded-full inline-flex items-center gap-1"><Crown size={12} /> Premium</span>}
        <span className="absolute bottom-3 right-3 bg-oven text-cream font-display font-bold px-3 py-1 rounded-full">{money(item.price)}</span>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <p className="text-[11px] font-bold uppercase tracking-wide text-tomato">{item.category}</p>
        <h3 className="font-display text-lg font-bold leading-snug mt-1">{item.itemName}</h3>
        <p className="text-sm opacity-70 mt-1 flex items-center gap-1"><MapPin size={14} /> {item.location}</p>
        <p className="text-sm mt-1 opacity-80">{item.vendor?.businessName || item.vendor?.name || "Local pizzeria"}</p>
        <div className="mt-auto pt-4">
          <Link href={`/menu/${item._id}`} className="block text-center bg-tomato hover:bg-tomato-dark text-white font-semibold px-5 py-2.5 rounded-full text-sm">View Details</Link>
        </div>
      </div>
    </article>
  );
}
