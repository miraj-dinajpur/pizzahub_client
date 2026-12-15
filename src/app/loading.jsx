export default function Loading() {
  return <div className="max-w-7xl mx-auto px-4 py-16 animate-pulse"><div className="h-10 w-64 bg-orange-200/60 rounded mb-6" /><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{[1,2,3].map(i => <div key={i} className="h-72 bg-orange-200/50 rounded-none" />)}</div></div>;
}
