"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { api } from "@/app/lib/api";
import MenuCard from "@/app/components/MenuCard";
import { Spinner, EmptyState, btnGhost } from "@/app/components/ui/controls";

const CATEGORIES = [
  ["Classic Pizzas", "Margherita, Marinara & the timeless first slices.", "photo-1574071318508-1cdbab80d002"],
  ["Vegetarian Pizzas", "Garden toppings. Zero meat, all flavour.", "photo-1511689660979-10d2b1aada49"],
  ["Meat Lovers", "Pepperoni, BBQ chicken, loaded builds.", "photo-1628840042765-356cda07504e"],
  ["Specialty / Gourmet", "Chef specials & four-cheese affairs.", "photo-1571407970349-bc81e7e96d47"],
  ["Sides & Appetizers", "Garlic knots, starters & shares.", "photo-1571066811602-716837d681de"],
  ["Beverages & Desserts", "Mint lemonade, tiramisu, sweet ends.", "photo-1556679343-c7306c1976bc"],
];
const CAT_FULL = ["Classic Pizzas","Vegetarian Pizzas","Meat Lovers","Specialty / Gourmet Pizzas","Sides & Appetizers","Beverages & Desserts"];

function RotatingBadge() {
  return (
    <div className="relative w-28 h-28 md:w-36 md:h-36" aria-hidden="true">
      <svg viewBox="0 0 100 100" className="spin-slow w-full h-full">
        <defs><path id="circ" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
        <text className="fill-ink dark:fill-paper" style={{ fontSize: 9.5, fontWeight: 800, letterSpacing: 2 }}>
          <textPath href="#circ">WOOD FIRED • LOCAL OVENS • ORDER AHEAD •</textPath>
        </text>
      </svg>
      <span className="absolute inset-0 flex items-center justify-center"><span className="bg-tomato text-white border-2 border-ink w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center font-display font-black text-lg shadow-[3px_3px_0_#16130e]">P</span></span>
    </div>
  );
}

function SectionHead({ index, eyebrow, title, right }) {
  return (
    <div className="flex items-end justify-between gap-4 flex-wrap border-b-[3px] border-ink dark:border-cream pb-4">
      <div className="flex items-start gap-4">
        <span className="font-display display-black text-tomato text-lg leading-none pt-1.5">{index}</span>
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.24em] opacity-60">{eyebrow}</p>
          <h2 className="font-display display-black uppercase text-4xl md:text-5xl mt-1">{title}</h2>
        </div>
      </div>
      {right}
    </div>
  );
}

export default function Home() {
  const [items, setItems] = useState(null);
  const [error, setError] = useState("");
  const loadFeatured = () => { setItems(null); setError(""); api("/api/menu/featured", { public: true }).then((d) => setItems(d.items)).catch((e) => setError(e.message)); };
  useEffect(loadFeatured, []);

  return (
    <div>
      {/* HERO — poster type + arch photo (no banner image) */}
      <section className="max-w-7xl mx-auto px-4 pt-12 md:pt-16 pb-0">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <motion.div initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }} className="lg:col-span-7">
            <p className="inline-block bg-ink text-paper text-[11px] font-extrabold uppercase tracking-[0.22em] px-3 py-1.5">No. 001 — Neighbourhood ovens</p>
            <h1 className="font-display display-black uppercase text-[17vw] sm:text-7xl lg:text-[6.2rem] mt-5">
              Hot &amp; fresh<br />
              <span className="text-outline-ink">pizza,</span> <span className="text-tomato">straight</span><br />
              from local ovens
            </h1>
            <p className="mt-6 text-lg leading-relaxed opacity-75 max-w-xl">Real pizzerias, reviewed menus, orders placed ahead for your slot. Pick a slice, pick a time — we&apos;ll keep the oven hot.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/menu" className="group bg-tomato text-white font-extrabold uppercase tracking-wide px-7 py-3.5 border-2 border-ink shadow-[5px_5px_0_#16130e] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#16130e] transition-all inline-flex items-center gap-2">Explore the menu <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" /></Link>
              <Link href="/signup" className="bg-paper dark:bg-transparent font-extrabold uppercase tracking-wide px-7 py-3.5 border-2 border-ink dark:border-cream shadow-[5px_5px_0_#16130e] dark:shadow-[5px_5px_0_rgba(243,234,216,.9)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#16130e] transition-all">Sell on PizzaHub</Link>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.12 }} className="lg:col-span-5 relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="brutal-red overflow-hidden rounded-t-[999px] rounded-b-none aspect-[4/5]">
              <img src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1000&q=80" alt="Wood-fired pizza, fresh from the oven" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -left-8 -bottom-8 md:-left-12"><RotatingBadge /></div>
            <div className="absolute -right-2 top-10 rotate-3 bg-saffron border-2 border-ink px-3.5 py-2 shadow-[4px_4px_0_#16130e]">
              <p className="text-[10px] font-extrabold uppercase tracking-widest">From</p>
              <p className="font-display display-black text-xl leading-none">$3.99</p>
            </div>
          </motion.div>
        </div>

        {/* Stats strip */}
        <div className="mt-20 border-y-[3px] border-ink dark:border-cream grid grid-cols-2 md:grid-cols-4 divide-x-2 divide-ink dark:divide-cream">
          {[["06", "Pizza categories"], ["100%", "Admin-approved menus"], ["03", "Roles, one dashboard each"], ["0", "Queue when you order ahead"]].map(([n, l]) => (
            <div key={l} className="px-4 py-5 text-center">
              <p className="font-display display-black text-3xl md:text-4xl">{n}</p>
              <p className="text-[11px] font-bold uppercase tracking-widest opacity-60 mt-1">{l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="max-w-7xl mx-auto px-4 pt-16">
        <SectionHead index="01" eyebrow="Fresh off the stone" title="Featured menu" right={<Link href="/menu" className="hidden sm:inline-flex items-center gap-1.5 font-extrabold uppercase tracking-wide text-sm text-tomato">See all <ArrowRight size={16} /></Link>} />
        <div className="mt-9">
          {error ? <EmptyState title="Couldn't load the menu" hint={error} action={<button onClick={loadFeatured} className={`${btnGhost} mt-4`}>Try again</button>} /> : !items ? <Spinner label="Firing the ovens…" /> : items.length === 0 ? <EmptyState title="No featured pizzas yet" hint="Approved items from local vendors will appear here." /> : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">{items.map((it, i) => <motion.div key={it._id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05, duration: 0.45 }}><MenuCard item={it} /></motion.div>)}</div>
          )}
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 pt-16">
        <SectionHead index="02" eyebrow="Pick your poison" title="Categories" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7 mt-9">
          {CATEGORIES.map(([name, desc, img], i) => (
            <motion.div key={name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05, duration: 0.45 }}>
              <Link href={`/menu?category=${encodeURIComponent(CAT_FULL[i])}`} className="card-brutal brutal block bg-white dark:bg-[#1e1a14] h-full group">
                <div className="relative h-44 overflow-hidden border-b-2 border-ink dark:border-cream">
                  <img src={`https://images.unsplash.com/${img}?auto=format&fit=crop&w=800&q=80`} alt={name} className="zoomable w-full h-full object-cover" loading="lazy" />
                  <span className="absolute bottom-3 right-3 bg-tomato text-white border border-ink w-9 h-9 flex items-center justify-center transition-transform group-hover:rotate-45"><ArrowUpRight size={17} /></span>
                </div>
                <div className="p-5">
                  <p className="text-[10px] font-extrabold tracking-[0.2em] text-tomato">CAT. 0{i + 1}</p>
                  <h3 className="font-display display-black uppercase text-xl mt-1">{name}</h3>
                  <p className="text-sm opacity-65 mt-1.5">{desc}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why */}
      <section className="max-w-7xl mx-auto px-4 pt-16">
        <SectionHead index="03" eyebrow="House promise" title="Why PizzaHub" />
        <div className="mt-4">
          {[
            ["Wood-fired, never warehouse", "Every vendor is a real local kitchen. Menus are reviewed by admins before they go live — what you see is what's firing."],
            ["Order ahead, skip the wait", "Pick your date, place the order, the vendor accepts it in their dashboard. No courier chaos, no guessing."],
            ["Accounts you can trust", "Verified vendors, approved menus, premium bakeries crowned. Blocked accounts lose access instantly."],
          ].map(([t, d], i) => (
            <div key={t} className="grid md:grid-cols-[90px_1fr_1.4fr] gap-3 md:gap-6 items-baseline py-6 border-b-2 border-ink/15 dark:border-cream/15">
              <span className="font-display display-black text-3xl text-tomato">0{i + 1}</span>
              <h3 className="font-display display-black uppercase text-xl md:text-2xl">{t}</h3>
              <p className="opacity-70 leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-ink text-paper mt-16 border-y-[6px] border-tomato">
        <div className="max-w-7xl mx-auto px-4 py-16">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-saffron">04 — The ritual</p>
          <h2 className="font-display display-black uppercase text-4xl md:text-5xl mt-2">Order to oven in <span className="text-tomato">3 moves</span></h2>
          <div className="grid md:grid-cols-3 gap-7 mt-10">
            {[["Vendors open", "Restaurant owners sign up, add pizzas with photos & prices, and get approved by our team."], ["You order ahead", "Browse by category, area or price. Choose a delivery date and send your order to the kitchen."], ["Accepted & fired", "The vendor accepts, fires it fresh, and you track the status in your dashboard."]].map(([t, d], i) => (
              <div key={t} className="border-t-[3px] border-paper/25 pt-5">
                <span className="font-display display-black text-6xl text-outline-paper">{i + 1}</span>
                <h3 className="font-display display-black uppercase text-xl mt-3 text-saffron">{t}</h3>
                <p className="text-sm text-paper/75 mt-2 leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
          <Link href="/menu" className="group inline-flex items-center gap-2 mt-10 bg-tomato text-white font-extrabold uppercase tracking-wide px-7 py-3.5 border-2 border-paper shadow-[5px_5px_0_rgba(250,244,232,.9)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_rgba(250,244,232,.9)] transition-all">Browse the menu <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" /></Link>
        </div>
      </section>
    </div>
  );
}
