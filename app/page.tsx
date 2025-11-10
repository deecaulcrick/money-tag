// app/page.tsx
import Header from "@/sections/Header";
import Link from "next/link";
export default function Home() {
  return (
    <div className="text-center py-24 bg-blue-50" >
      <Header />
      <h1 className="text-4xl font-bold mb-4">Budget Buddy</h1>
      <p className="mb-6 text-slate-600">Upload CSV or PDF bank statements and get an AI analysis.</p>
      <div className="flex justify-center gap-4">
        <Link href="/login" className="btn">Login</Link>
        <Link href="/signup" className="btn">Sign up</Link>
      </div>
    </div>
  );
}
