"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Flame, Bike, ShieldCheck, Store, ArrowRight } from "lucide-react";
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

export default function Home() {
  const [items, setItems] = useState(null);
  const [error, setError] = useState("");
  const loadFeatured = () => { setItems(null); setError(""); api("/api/menu/featured").then((d) => setItems(d.items)).catch((e) => setError(e.message)); };
  useEffect(loadFeatured, []);

  return (
    <div>
      {/* Banner */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0"><img src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1800&q=80" alt="" className="w-full h-full object-cover" /><div className="absolute inset-0 bg-gradient-to-r from-[#241209]/92 via-[#241209]/75 to-transparent" /></div>
        <div className="relative max-w-7xl mx-auto px-4 py-24 md:py-32 text-cream max-w-2xl">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="font-display text-5xl md:text-6xl font-extrabold leading-[1.05]">Hot &amp; fresh pizza, straight from local ovens.</h1>
            <p className="mt-5 text-lg opacity-90 max-w-xl">PizzaHub connects you with neighbourhood pizzerias — browse real menus, order ahead for pickup, and follow your order from pending to ready.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/menu" className="bg-tomato hover:bg-tomato-dark text-white font-semibold px-7 py-3.5 rounded-full inline-flex items-center gap-2">Explore Pizza Menu <ArrowRight size={18} /></Link>
              <Link href="/signup" className="bg-white/10 hover:bg-white/20 backdrop-blur font-semibold px-7 py-3.5 rounded-full">Sell on PizzaHub</Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <h2 className="font-display text-3xl md:text-4xl font-extrabold">Featured menu items</h2>
          <Link href="/menu" className="text-tomato font-semibold text-sm">See all →</Link>
        </div>
        <div className="mt-8">
          {error ? <EmptyState title="Couldn't load the menu" hint={error} action={<button onClick={loadFeatured} className={`${btnGhost} mt-4`}>Try again</button>} /> : !items ? <Spinner label="Firing up the ovens…" /> : items.length === 0 ? <EmptyState title="No featured pizzas yet" hint="Approved items from local vendors will appear here." /> : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{items.map((it, i) => <motion.div key={it._id} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}><MenuCard item={it} /></motion.div>)}</div>
          )}
        </div>
      </section>

      {/* Categories */}
      <section className="bg-white/50 dark:bg-white/5 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="font-display text-3xl md:text-4xl font-extrabold">Browse by craving</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {CATEGORIES.map(([name, desc, img], i) => (
              <motion.div key={name} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <Link href={`/menu?category=${encodeURIComponent(name)}`} className="card-shine block bg-white dark:bg-[#2c1a10] rounded-3xl overflow-hidden border border-orange-900/10 h-full">
                  <img src={`https://images.unsplash.com/${img}?auto=format&fit=crop&w=800&q=80`} alt={name} className="h-40 w-full object-cover" loading="lazy" />
                  <div className="p-5"><h3 className="font-display font-bold text-lg">{name}</h3><p className="text-sm opacity-70 mt-1">{desc}</p></div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why PizzaHub */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="font-display text-3xl md:text-4xl font-extrabold">Why choose PizzaHub?</h2>
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          {[
            [Flame, "Wood-fired, never warehouse pizza", "Every vendor is a real local kitchen. Menus are reviewed before they go live, so what you see is what's firing."],
            [Bike, "Order ahead, skip the wait", "Pick your delivery date, place the order, and vendors accept it in their dashboard. No courier chaos, no guessing."],
            [ShieldCheck, "Accounts you can trust", "Verified vendors, admin-reviewed menus and premium bakeries flagged with a crown badge."],
          ].map(([Icon, t, d]) => (
            <div key={t} className="bg-white dark:bg-[#2c1a10] rounded-3xl border border-orange-900/10 p-6"><Icon className="text-tomato" size={30} /><h3 className="font-display font-bold text-lg mt-3">{t}</h3><p className="text-sm opacity-75 mt-1">{d}</p></div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-oven text-cream py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="font-display text-3xl md:text-4xl font-extrabold">How PizzaHub works</h2>
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            {[[Store, "1 · Vendors open their ovens", "Restaurant owners sign up, add their pizzas (photos, prices, area) and get approved by our team."], [Flame, "2 · You pick & order ahead", "Browse by category, area or price. Choose a delivery date and send your order to the kitchen."], [Bike, "3 · Accepted, fired, ready", "The vendor accepts your order and fires it fresh. Track the status right in your dashboard."]].map(([Icon, t, d]) => (
              <div key={t} className="bg-white/5 rounded-3xl border border-white/10 p-6"><Icon className="text-amber-brand" size={30} /><h3 className="font-display font-bold text-lg mt-3">{t}</h3><p className="text-sm opacity-80 mt-1">{d}</p></div>
            ))}
          </div>
          <Link href="/menu" className="inline-block mt-10 bg-tomato hover:bg-tomato-dark text-white font-semibold px-7 py-3.5 rounded-full">Browse the menu</Link>
        </div>
      </section>
    </div>
  );
}
