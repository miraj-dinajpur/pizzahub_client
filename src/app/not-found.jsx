import Link from "next/link";
export default function NotFound() {
  return <div className="text-center py-24 px-4"><h1 className="font-display text-6xl font-extrabold text-tomato">404</h1><p className="mt-3 opacity-80">This slice doesn&apos;t exist. The oven is still hot though.</p><Link href="/" className="inline-block mt-6 bg-tomato text-white px-6 py-3 rounded-full font-semibold">Back Home</Link></div>;
}
