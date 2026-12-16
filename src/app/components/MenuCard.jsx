import Link from "next/link";
import { Crown, ArrowRight } from "lucide-react";
import { money } from "@/app/lib/api";

export default function MenuCard({ item }) {
  const premium = item.vendor?.subscriptionPlan === "premium";
  return (
    <article className="card-brutal brutal bg-white dark:bg-[#1e1a14] flex flex-col h-full">
      <div className="relative h-52 shrink-0 overflow-hidden border-b-2 border-ink dark:border-cream">
        <img src={item.images?.[0] || ""} alt={`${item.itemName} pizza photo`} className="zoomable w-full h-full object-cover" loading="lazy" />
        {premium && <span className="absolute top-3 left-3 bg-saffron text-ink border border-ink text-[10px] font-extrabold uppercase tracking-wide px-2.5 py-1 inline-flex items-center gap-1"><Crown size={11} /> Premium</span>}
        <span className="absolute bottom-3 right-3 bg-ink text-paper font-display font-black px-3 py-1.5">{money(item.price)}</span>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-tomato">{item.category}</p>
          <p className="text-[11px] font-bold uppercase tracking-wide opacity-55">{item.location}</p>
        </div>
        <h3 className="font-display display-black text-[1.45rem] uppercase leading-[1.02] mt-2">{item.itemName}</h3>
        <p className="text-sm mt-2 opacity-70">by <span className="font-bold">{item.vendor?.businessName || item.vendor?.name || "Local pizzeria"}</span></p>
        <div className="mt-auto pt-5">
          <Link href={`/menu/${item._id}`} className="group flex items-center justify-between border-2 border-ink dark:border-cream px-4 py-2.5 font-extrabold uppercase tracking-wide text-sm hover:bg-tomato hover:text-white hover:border-tomato transition-colors">
            View Details <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}
