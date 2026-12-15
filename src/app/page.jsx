"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Flame, Bike, ShieldCheck, Store, ArrowRight, Star, Timer } from "lucide-react";
import { api } from "@/lib/api";
import MenuCard from "@/components/MenuCard";
import { Spinner, EmptyState, btnGhost } from "@/components/ui/controls";

const CATEGORIES = [
  ["Classic Pizzas", "The timeless pies — Margherita, Marinara and friends.", "photo-1574071318508-1cdbab80d002"],
  ["Vegetarian Pizzas", "Garden-fresh toppings, zero meat, all flavour.", "photo-1511689660979-10d2b1aada49"],
  ["Meat Lovers", "Pepperoni, BBQ chicken and loaded carnivore builds.", "photo-1628840042765-356cda07504e"],
  ["Specialty / Gourmet Pizzas", "Chef specials, four-cheese and limited runs.", "photo-1571407970349-bc81e7e96d47"],
  ["Sides & Appetizers", "Garlic knots, wings and starters to share.", "photo-1571066811602-716837d681de"],
  ["Beverages & Desserts", "Mint lemonade, tiramisu and sweet finishes.", "photo-1556679343-c7306c1976bc"],
];

function SectionHead({ eyebrow, title, serifWord, right }) {
  const [before, after] = title.split(serifWord);
  return (
    <div className="flex items-end justify-between gap-4 flex-wrap">
      <div>
        <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-tomato">{eyebrow}</p>
        <h2 className="font-display display-tight text-4xl md:text-5xl font-extrabold mt-2">
          {before}<span className="font-serif-accent italic font-medium text-tomato">{serifWord}</span>{after}
        </h2>
      </div>
      {right}
    </div>
  );
}

export default function Home() {
  const [items, setItems] = useState(null);
  const [error, setError] = useState("");
  const loadFeatured = () => { setItems(null); setError(""); api("/api/menu/featured").then((d) => setItems(d.items)).catch((e) => setError(e.message)); };
  useEffect(loadFeatured, []);

  const marquee = ["Wood-fired crusts", "Local ovens only", "Order ahead", "Premium bakeries", "Approved menus", "Fresh basil daily"];

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ember text-cream">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1800&q=80" alt="Fresh wood-fired pizza" className="w-full h-full object-cover opacity-55" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#170a05] via-[#170a05]/82 to-[#170a05]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#170a05] via-transparent to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 pt-20 pb-28 md:pt-28 md:pb-36">
          <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }} className="max-w-3xl">
            <p className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/15 rounded-full pl-2 pr-4 py-1.5 text-xs font-bold uppercase tracking-widest">
              <span className="bg-amber-brand text-ember rounded-full px-2.5 py-1 flex items-center gap-1"><Flame size={12} /> Live ovens</span> Neighbourhood pizzerias
            </p>
            <h1 className="font-display display-tight text-[3.4rem] leading-[0.95] md:text-8xl font-extrabold mt-6">
              Hot &amp; fresh,<br />straight from<br /><span className="font-serif-accent italic font-medium text-amber-brand">local ovens.</span>
            </h1>
            <p className="mt-6 text-lg text-cream/85 max-w-xl leading-relaxed">PizzaHub connects you with real neighbourhood kitchens — browse reviewed menus, order ahead for your slot, and follow your pizza from pending to fired.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/menu" className="group bg-tomato hover:bg-tomato-dark text-white font-semibold px-8 py-4 rounded-full inline-flex items-center gap-2 shadow-[0_18px_35px_-12px_rgba(188,51,31,.65)]">Explore Pizza Menu <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" /></Link>
              <Link href="/signup" className="bg-cream/10 hover:bg-cream/20 backdrop-blur border border-cream/25 font-semibold px-8 py-4 rounded-full">Sell on PizzaHub</Link>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-cream/75">
              <span className="flex items-center gap-2"><Star size={16} className="text-amber-brand fill-amber-brand" /> Premium bakeries featured daily</span>
              <span className="flex items-center gap-2"><Timer size={16} className="text-amber-brand" /> Order ahead — zero queue</span>
            </div>
          </motion.div>
        </div>
        <div className="absolute -bottom-6 right-6 md:right-16 hidden md:flex rotate-3 bg-cream text-oven rounded-3xl px-5 py-4 shadow-2xl items-center gap-3">
          <img src="https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=300&q=80" alt="" className="w-14 h-14 rounded-2xl object-cover" />
          <div><p className="font-display font-bold leading-tight">Margherita Classica</p><p className="text-xs opacity-60">Demo Pizza Co. · Banani</p></div>
          <span className="price-stamp bg-tomato text-cream font-display font-extrabold text-xs px-2.5 py-1.5 rounded-xl">$12.99</span>
        </div>
      </section>

      {/* Marquee */}
      <div className="bg-tomato text-cream overflow-hidden py-3 border-y-4 border-ember/90 -rotate-[0.4deg] scale-[1.01] my-2 shadow-lg" aria-hidden="true">
        <div className="marquee-track flex whitespace-nowrap gap-0 w-max">
          {[0, 1].map((n) => (
            <span key={n} className="flex items-center">
              {marquee.map((t) => <span key={t} className="mx-6 font-display font-bold uppercase tracking-widest text-sm flex items-center gap-6">{t} <Flame size={14} className="text-amber-brand" /></span>)}
            </span>
          ))}
        </div>
      </div>

      {/* Featured */}
      <section className="max-w-7xl mx-auto px-4 pt-16 pb-8">
        <SectionHead eyebrow="From the ovens" title="Featured*menu items" serifWord="menu" serifFallback right={<Link href="/menu" className="hidden sm:inline-flex items-center gap-1.5 text-tomato font-bold text-sm hover:gap-2.5 transition-all">See all <ArrowRight size={16} /></Link>} />
        <div className="mt-9">
          {error ? <EmptyState title="Couldn't load the menu" hint={error} action={<button onClick={loadFeatured} className={`${btnGhost} mt-4`}>Try again</button>} /> : !items ? <Spinner label="Firing up the ovens…" /> : items.length === 0 ? <EmptyState title="No featured pizzas yet" hint="Approved items from local vendors will appear here." /> : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{items.map((it, i) => <motion.div key={it._id} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06, duration: 0.5 }}><MenuCard item={it} /></motion.div>)}</div>
          )}
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <SectionHead eyebrow="Start anywhere" title="Browse by*craving" serifWord="craving" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-9">
          {CATEGORIES.map(([name, desc, img], i) => (
            <motion.div key={name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05, duration: 0.5 }}>
              <Link href={`/menu?category=${encodeURIComponent(name)}`} className={`card-shine group block rounded-[1.75rem] overflow-hidden border border-[#211009]/10 h-full ${i % 2 ? "sm:translate-y-4" : ""}`}>
                <div className="relative h-44 overflow-hidden">
                  <img src={`https://images.unsplash.com/${img}?auto=format&fit=crop&w=800&q=80`} alt={name} className="zoomable w-full h-full object-cover" loading="lazy" />
                  <span className="absolute bottom-3 left-3 bg-ember/85 backdrop-blur text-cream text-[10px] font-extrabold uppercase tracking-wider px-3 py-1.5 rounded-full">{name}</span>
                  <span className="absolute top-3 right-3 bg-cream text-oven w-9 h-9 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"><ArrowRight size={16} className="-rotate-45" /></span>
                </div>
                <p className="bg-white dark:bg-[#26140b] px-5 py-4 text-sm opacity-75 leading-relaxed">{desc}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why PizzaHub */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <SectionHead eyebrow="The PizzaHub promise" title="Why *PizzaHub?*" serifWord="PizzaHub?" />
        <div className="grid md:grid-cols-3 gap-5 mt-9">
          {[
            [Flame, "Wood-fired, never warehouse", "Every vendor is a real local kitchen. Menus are reviewed by admins before they go live — what you see is what's firing."],
            [Bike, "Order ahead, skip the wait", "Pick your delivery date, place the order, and the vendor accepts it in their dashboard. No courier chaos, no guessing."],
            [ShieldCheck, "Accounts you can trust", "Verified vendors, admin-reviewed menus and premium bakeries flagged with a crown. Blocked accounts lose access instantly."],
          ].map(([Icon, t, d], i) => (
            <motion.div key={t} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }} className="relative bg-white dark:bg-[#26140b] rounded-[1.75rem] border border-[#211009]/10 p-7 overflow-hidden">
              <span className="absolute -right-3 -top-5 font-display text-[6rem] font-extrabold text-tomato/8 select-none">{i + 1}</span>
              <span className="relative inline-flex bg-gradient-to-br from-tomato to-amber-brand text-white rounded-2xl p-3 shadow-lg"><Icon size={24} /></span>
              <h3 className="relative font-display text-xl font-bold mt-4">{t}</h3>
              <p className="relative text-sm opacity-75 mt-2 leading-relaxed">{d}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="relative bg-ember text-cream overflow-hidden mt-8">
        <div className="absolute inset-0 opacity-25"><img src="https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=1600&q=80" alt="" className="w-full h-full object-cover" /></div>
        <div className="relative max-w-7xl mx-auto px-4 py-20">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-amber-brand">Three steps to hot</p>
          <h2 className="font-display display-tight text-4xl md:text-5xl font-extrabold mt-2">How PizzaHub <span className="font-serif-accent italic font-medium text-amber-brand">works</span></h2>
          <div className="grid md:grid-cols-3 gap-5 mt-10">
            {[[Store, "Vendors open their ovens", "Restaurant owners sign up, add pizzas with photos and prices, and get approved by our team."], [Flame, "You pick & order ahead", "Browse by category, area or price. Choose a delivery date and send your order to the kitchen."], [Bike, "Accepted, fired, ready", "The vendor accepts your order and fires it fresh. Track every step in your own dashboard."]].map(([Icon, t, d], i) => (
              <div key={t} className="bg-white/6 backdrop-blur border border-white/12 rounded-[1.75rem] p-7">
                <div className="flex items-center justify-between"><Icon className="text-amber-brand" size={28} /><span className="font-display text-5xl font-extrabold text-outline">{i + 1}</span></div>
                <h3 className="font-display font-bold text-xl mt-4">{t}</h3>
                <p className="text-sm text-cream/80 mt-2 leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
          <Link href="/menu" className="group inline-flex items-center gap-2 mt-10 bg-tomato hover:bg-tomato-dark text-white font-semibold px-8 py-4 rounded-full shadow-[0_18px_35px_-12px_rgba(188,51,31,.65)]">Browse the menu <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" /></Link>
        </div>
      </section>
    </div>
  );
}
