// components/FileUploader.tsx
"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { Transaction } from "@/types";

type Props = { onParsed: (parsed: Transaction[]) => void };

export default function FileUploader({ onParsed }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleUpload() {
    if (!file) return alert("Choose a file first");
    setLoading(true);

    const form = new FormData();
    form.append("file", file);

    const { data: sessionData } = await supabase.auth.getSession();
    const userId = sessionData?.session?.user?.id;
    if (userId) form.append("user_id", userId);

    const res = await fetch("/api/upload", {
      method: "POST",
      body: form
    });
    const json = await res.json();
    setLoading(false);

    if (json.parsed) onParsed(json.parsed);
    else alert(json.error || "Upload failed");
  }

  return (
    <div className="space-y-2">
      <input
        type="file"
        accept=".csv,.pdf"
        onChange={(e) => setFile(e.target.files?.[0] ?? null)}
      />
      <div>
        <button className="btn" onClick={handleUpload} disabled={loading}>
          {loading ? "Parsing..." : "Upload & Parse"}
        </button>
      </div>
    </div>
  );
}
