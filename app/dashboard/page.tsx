// app/dashboard/page.tsx
"use client";
import { useState } from "react";
import FileUploader from "@/components/FileUploader";
import SpendingCharts from "@/components/SpendingCharts";
import { createClient } from "@/lib/supabaseClient";
import type { Transaction } from "@/types";

export default function Dashboard() {
  const supabase = createClient();
  const [analysis, setAnalysis] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleParsed(parsed: Transaction[]) {
    setLoading(true);
    const { data } = await supabase.auth.getSession();
    const userId = data.session?.user?.id;
    const res = await fetch("/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ transactions: parsed, user_id: userId }),
    });
    const json = await res.json();
    setLoading(false);
    if (json.structured) setAnalysis(json.structured);
    else alert("AI returned unexpected result");
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    location.href = "/login";
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <div className="flex gap-2">
          <button className="btn" onClick={handleLogout}>Logout</button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="font-semibold mb-3">Upload statement</h3>
          <FileUploader onParsed={handleParsed} />
          {loading && <div className="text-sm text-slate-500 mt-2">Analyzing…</div>}
        </div>

        <div className="card">
          <h3 className="font-semibold mb-3">Latest analysis</h3>
          {analysis ? (
            <>
              <p className="text-slate-700 whitespace-pre-wrap">{analysis.summary}</p>
            </>
          ) : <p className="text-sm text-slate-500">No analysis yet</p>}
        </div>
      </div>

      {analysis?.analysis && <div className="mt-6"><SpendingCharts categoryTotals={analysis.analysis.category_totals} /></div>}
    </div>
  );
}
