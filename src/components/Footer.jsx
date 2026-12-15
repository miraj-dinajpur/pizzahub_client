import Link from "next/link";
import { Pizza, Mail, Phone, MapPin } from "lucide-react";

const XIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-label="X"><path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-6.4L6.4 22H3.3l7.3-8.3L2.8 2h6.4l4.4 5.9L18.9 2zm-1.1 18h1.7L7.1 3.9H5.3L17.8 20z"/></svg>
);

export default function Footer() {
  return (
    <footer className="bg-ember text-cream mt-20 border-t-4 border-tomato">
      <div className="max-w-7xl mx-auto px-4 py-12 grid gap-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 font-display font-extrabold text-xl"><span className="bg-tomato rounded-full p-1.5"><Pizza size={20} /></span> Pizza<span className="text-amber-brand">Hub</span></div>
          <p className="text-sm opacity-80 mt-3">Local pizzerias, one hub. Discover neighbourhood ovens, order ahead, and track your pizza from pending to picked up fresh.</p>
        </div>
        <div>
          <h4 className="font-display font-bold mb-3">Explore</h4>
          <ul className="space-y-2 text-sm opacity-90">
            <li><Link href="/" className="hover:text-amber-brand">Home</Link></li>
            <li><Link href="/menu" className="hover:text-amber-brand">Browse Menu</Link></li>
            <li><Link href="/signup" className="hover:text-amber-brand">Become a Vendor</Link></li>
            <li><Link href="/signin" className="hover:text-amber-brand">Sign In</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display font-bold mb-3">Contact</h4>
          <ul className="space-y-2 text-sm opacity-90">
            <li className="flex gap-2 items-center"><Mail size={15} /> hello@pizzahub.example</li>
            <li className="flex gap-2 items-center"><Phone size={15} /> +880 1000-000000</li>
            <li className="flex gap-2 items-center"><MapPin size={15} /> Dhaka, Bangladesh</li>
          </ul>
        </div>
        <div>
          <h4 className="font-display font-bold mb-3">Follow</h4>
          <div className="flex gap-3">
            <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X" className="bg-white/10 rounded-full p-2.5 hover:bg-tomato"><XIcon /></a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="bg-white/10 rounded-full p-2.5 hover:bg-tomato text-sm font-bold">f</a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="bg-white/10 rounded-full p-2.5 hover:bg-tomato text-sm font-bold">in</a>
          </div>
        </div>
      </div>
      <div className="overflow-hidden leading-none select-none" aria-hidden="true"><p className="font-display font-extrabold text-[16vw] text-center text-white/6 -mb-[4vw]">PIZZAHUB</p></div>
      <div className="border-t border-white/10 py-4 text-center text-xs opacity-70">© {new Date().getFullYear()} PizzaHub. Fresh from local ovens.</div>
    </footer>
  );
}
