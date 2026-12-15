import Link from "next/link";
import { XCircle } from "lucide-react";
export default function Page() {
  return (
    <div className="max-w-lg mx-auto px-4 py-20 text-center">
      <XCircle size={64} className="mx-auto text-tomato" />
      <h1 className="font-display text-3xl font-extrabold mt-4">Payment cancelled</h1>
      <p className="opacity-75 mt-2 text-sm">No charge was made and your plan stays Free. You can upgrade any time — your 3 free active items keep working.</p>
      <Link href="/dashboard/vendor/subscription" className="inline-block mt-8 bg-tomato hover:bg-tomato-dark text-white font-semibold px-7 py-3 rounded-full">Back to Subscription</Link>
    </div>
  );
}
