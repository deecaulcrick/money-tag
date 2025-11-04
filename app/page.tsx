// app/page.tsx
import Link from "next/link";

export default function Home() {
  return (
    <div className="max-w-3xl mx-auto text-center py-24">
      <h1 className="text-4xl font-bold mb-4">Budget Buddy</h1>
      <p className="text-lg text-slate-600 mb-6">Upload your bank statement (CSV or PDF) and get instant spending insights & an actionable 30-day plan powered by AI.</p>
      <div className="flex justify-center gap-4">
        <Link href="/dashboard" className="btn">Go to Dashboard</Link>
      </div>
    </div>
  );
}
