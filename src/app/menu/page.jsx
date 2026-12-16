"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { api } from "@/app/lib/api";
import MenuCard from "@/app/components/MenuCard";
import { Spinner, EmptyState, btnGhost, inputCls } from "@/app/components/ui/controls";

const CATEGORIES = ["", "Classic Pizzas", "Vegetarian Pizzas", "Meat Lovers", "Specialty / Gourmet Pizzas", "Sides & Appetizers", "Beverages & Desserts"];

function Browse() {
  const params = useSearchParams();
  const [items, setItems] = useState(null);
  const [error, setError] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(params.get("category") || "");
  const [location, setLocation] = useState("");
  const [sort, setSort] = useState("newest");
  const [locations, setLocations] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);

  useEffect(() => { const t = setTimeout(() => setSearch(searchInput.trim()), 400); return () => clearTimeout(t); }, [searchInput]);
  useEffect(() => { api("/api/menu/locations", { public: true }).then((d) => setLocations(d.locations)).catch(() => {}); }, []);

  useEffect(() => {
    setItems(null); setError("");
    const q = new URLSearchParams({ page, limit: 12, sort });
    if (search) q.set("search", search);
    if (category) q.set("category", category);
    if (location) q.set("location", location);
    api(`/api/menu?${q}`, { public: true }).then((d) => { setItems(d.items); setPages(d.pages || 1); setTotal(d.total || 0); }).catch((e) => setError(e.message));
  }, [search, category, location, sort, page]);

  const router = useRouter();
  useEffect(() => {
    const q = new URLSearchParams();
    if (search) q.set("search", search);
    if (category) q.set("category", category);
    if (location) q.set("location", location);
    if (sort !== "newest") q.set("sort", sort);
    router.replace(`/menu${q.toString() ? `?${q}` : ""}`, { scroll: false });
  }, [search, category, location, sort]);
  const reset = () => { setSearchInput(""); setSearch(""); setCategory(""); setLocation(""); setSort("newest"); setPage(1); };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="font-display text-4xl font-extrabold">Browse Menu</h1>
      <p className="opacity-70 mt-1">Approved, active items from local vendors.</p>

      <div className="mt-8 grid gap-3 md:grid-cols-[1fr_220px_220px_200px] items-center">
        <label className="relative">
          <Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 opacity-50" />
          <input className={`${inputCls} pl-10`} placeholder="Search by name…" value={searchInput} onChange={(e) => { setSearchInput(e.target.value); setPage(1); }} />
        </label>
        <select aria-label="Filter by category" className={inputCls} value={category} onChange={(e) => { setCategory(e.target.value); setPage(1); }}>
          {CATEGORIES.map((c) => <option key={c} value={c}>{c || "All categories"}</option>)}
        </select>
        <select aria-label="Filter by location" className={inputCls} value={location} onChange={(e) => { setLocation(e.target.value); setPage(1); }}>
          <option value="">All locations</option>
          {locations.map((l) => <option key={l} value={l}>{l}</option>)}
        </select>
        <select aria-label="Sort menu items" className={inputCls} value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="newest">Newest first</option>
          <option value="price_asc">Price: low to high</option>
          <option value="price_desc">Price: high to low</option>
        </select>
      </div>

      {items && <p className="mt-5 text-sm opacity-65 font-medium">{total} item{total === 1 ? "" : "s"} found</p>}
      <div className="mt-4">
        {error ? <EmptyState title="Couldn't load the menu" hint={error} action={<button onClick={reset} className={`${btnGhost} mt-4`}>Clear filters</button>} />
          : !items ? <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" aria-label="Loading menu">{[...Array(6)].map((_, i) => <div key={i} className="animate-pulse bg-white dark:bg-[#2c1a10] border border-orange-900/10 rounded-none overflow-hidden"><div className="h-48 bg-orange-200/60 dark:bg-white/10" /><div className="p-5 space-y-3"><div className="h-3 w-24 bg-orange-200/70 dark:bg-white/10 rounded" /><div className="h-5 w-3/4 bg-orange-200/70 dark:bg-white/10 rounded" /><div className="h-3 w-1/2 bg-orange-200/70 dark:bg-white/10 rounded" /></div></div>)}</div>
          : items.length === 0 ? <EmptyState title="No pizzas match those filters" hint="Try a different search, category or location." action={<button onClick={reset} className={`${btnGhost} mt-4`}>Clear filters</button>} />
          : <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{items.map((it) => <MenuCard key={it._id} item={it} />)}</div>}
      </div>

      {pages > 1 && (
        <div className="flex items-center justify-center gap-3 mt-10">
          <button className={btnGhost} disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button>
          <span className="text-sm font-semibold">Page {page} of {pages}</span>
          <button className={btnGhost} disabled={page >= pages} onClick={() => setPage(page + 1)}>Next</button>
        </div>
      )}
    </div>
  );
}
export default function Page() { return <Suspense><Browse /></Suspense>; }
