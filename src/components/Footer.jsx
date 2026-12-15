import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

const XIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-label="X"><path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-6.4L6.4 22H3.3l7.3-8.3L2.8 2h6.4l4.4 5.9L18.9 2zm-1.1 18h1.7L7.1 3.9H5.3L17.8 20z"/></svg>
);

export default function Footer() {
  return (
    <footer className="bg-ink text-paper mt-24 border-t-[6px] border-tomato">
      <div className="max-w-7xl mx-auto px-4 pt-14 pb-8 grid gap-10 md:grid-cols-4">
        <div>
          <p className="font-display display-black text-3xl">pizza<span className="text-tomato">hub</span><span className="text-saffron">.</span></p>
          <p className="text-sm text-paper/70 mt-3 leading-relaxed">Local ovens, reviewed menus, orders placed ahead. Fired fresh when you&apos;re ready.</p>
          <div className="flex gap-2 mt-5">
            <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X" className="border-2 border-paper/40 p-2.5 hover:bg-tomato hover:border-tomato transition-colors"><XIcon /></a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="border-2 border-paper/40 px-3 py-2 font-extrabold hover:bg-tomato hover:border-tomato transition-colors">f</a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="border-2 border-paper/40 px-3 py-2 font-extrabold hover:bg-tomato hover:border-tomato transition-colors">ig</a>
          </div>
        </div>
        <div>
          <h4 className="font-display font-black uppercase text-sm tracking-widest text-saffron mb-4">Explore</h4>
          <ul className="space-y-2.5 text-sm text-paper/80">
            <li><Link href="/" className="hover:text-saffron">Home</Link></li>
            <li><Link href="/menu" className="hover:text-saffron">Browse Menu</Link></li>
            <li><Link href="/signup" className="hover:text-saffron">Become a Vendor</Link></li>
            <li><Link href="/signin" className="hover:text-saffron">Sign In</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display font-black uppercase text-sm tracking-widest text-saffron mb-4">Contact</h4>
          <ul className="space-y-2.5 text-sm text-paper/80">
            <li className="flex gap-2 items-center"><Mail size={15} className="text-tomato" /> hello@pizzahub.example</li>
            <li className="flex gap-2 items-center"><Phone size={15} className="text-tomato" /> +880 1000-000000</li>
            <li className="flex gap-2 items-center"><MapPin size={15} className="text-tomato" /> Dhaka, Bangladesh</li>
          </ul>
        </div>
        <div>
          <h4 className="font-display font-black uppercase text-sm tracking-widest text-saffron mb-4">House rules</h4>
          <ul className="space-y-2.5 text-sm text-paper/80">
            <li>Only admin-approved items go live</li>
            <li>Free vendors: 3 active items</li>
            <li>Premium: unlimited + featured</li>
          </ul>
        </div>
      </div>
      <div className="overflow-hidden leading-none select-none" aria-hidden="true"><p className="display-black text-[15vw] text-center text-outline-paper opacity-25 -mb-[3.5vw]">PIZZAHUB</p></div>
      <div className="border-t border-paper/15 py-4 text-center text-xs text-paper/60">© {new Date().getFullYear()} PizzaHub. Fresh from local ovens.</div>
    </footer>
  );
}
