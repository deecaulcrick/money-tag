// components/AuthForm.tsx
"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabaseClient";

type Props = { mode: "login" | "signup" };

export default function AuthForm({ mode }: Props) {
  const supabase = createClient();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    setLoading(true);
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      }
      router.push("/dashboard");
    } catch (e: any) {
      setErr(e?.message || "Auth error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card max-w-md mx-auto">
      <h3 className="text-xl font-semibold mb-4">{mode === "signup" ? "Create account" : "Log in"}</h3>
      <form onSubmit={onSubmit} className="space-y-3">
        <input className="w-full p-2 border rounded" placeholder="email" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required />
        <input className="w-full p-2 border rounded" placeholder="password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} required />
        {err && <div className="text-sm text-red-600">{err}</div>}
        <button className="btn w-full" type="submit" disabled={loading}>{loading ? "Please wait…" : mode === "signup" ? "Sign up" : "Log in"}</button>
      </form>
    </div>
  );
}
