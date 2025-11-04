// app/dashboard/page.tsx
"use client";
import { useEffect, useState } from "react";
import FileUploader from "@/components/FileUploader";
import SpendingCharts from "@/components/SpendingCharts";
import { supabase } from "@/lib/supabaseClient";
import { Transaction, StructuredAI, Analysis } from "@/types";

export default function DashboardPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<any[]>([]);

  async function fetchHistory() {
    const { data } = await supabase.auth.getSession();
    if (!data?.session) return;
    const userId = data.session.user.id;
    const { data: uploads } = await supabase
      .from("uploads")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(10);

    setHistory(uploads ?? []);
  }

  useEffect(() => {
    fetchHistory();
  }, []);

  async function analyze(parsed: Transaction[]) {
    setTransactions(parsed);
    setLoading(true);

    const { data } = await supabase.auth.getSession();
    const userId = data?.session?.user?.id;

    const res = await fetch("/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ transactions: parsed, user_id: userId })
    });

    const json = await res.json();
    if (json.structured) {
      setAnalysis((json.structured as StructuredAI).analysis);
    } else if (json.raw) {
      // try fallback: raw text summary
      setAnalysis(null);
      alert("AI returned non-structured result; check server logs");
    } else {
      alert(json.error || "Analysis failed");
    }

    setLoading(false);
    fetchHistory();
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <div className="card">
            <h2 className="text-xl font-semibold mb-2">Upload statement</h2>
            <FileUploader onParsed={analyze} />
            {loading && <div className="mt-2 text-sm text-slate-500">Analyzing…</div>}
          </div>
        </div>

        <div>
          <div className="card">
            <h3 className="font-semibold mb-2">Recent uploads</h3>
            <ul className="space-y-2">
              {history.map((h: any) => (
                <li key={h.id} className="text-sm text-slate-700">
                  <div className="flex justify-between">
                    <div>{new Date(h.created_at).toLocaleString()} — {h.filename ?? "parsed"}</div>
                    <div>
                      <button
                        className="text-xs underline"
                        onClick={() => {
                          // naive: show AI summary if present
                          if (h.ai_summary) alert(h.ai_summary);
                          else alert("No summary stored");
                        }}
                      >
                        View
                      </button>
                    </div>
                  </div>
                </li>
              ))}
              {history.length === 0 && <li className="text-sm text-slate-500">No uploads yet</li>}
            </ul>
          </div>
        </div>
      </div>

      {analysis && (
        <section className="space-y-4">
          <div className="card">
            <h3 className="text-lg font-semibold">Summary</h3>
            <p className="text-sm text-slate-700 whitespace-pre-wrap">{(analysis as any)?.summary ?? "—"}</p>
          </div>

          <SpendingCharts categoryTotals={analysis.category_totals} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="card">
              <h4 className="font-semibold">30-Day Plan</h4>
              <ol className="list-decimal list-inside mt-2">
                {analysis["30_day_plan"].map((s, i) => <li key={i}>{s}</li>)}
              </ol>
            </div>

            <div className="card">
              <h4 className="font-semibold">Quick Tips</h4>
              <ul className="list-disc list-inside mt-2">
                {analysis.quick_tips.map((t, i) => <li key={i}>{t}</li>)}
              </ul>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
