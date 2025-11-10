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
    <div className="card max-w-md mx-auto bg-white p-6 rounded-xl text-black">
      <h3 className="text-4xl text-black tracking-tighter mb-4 text-center">{mode === "signup" ? "Create account" : "Log in"}</h3>
      <form onSubmit={onSubmit} className="space-y-3 text-xl">
        <input className="w-full p-2 border rounded" placeholder="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input className="w-full p-2 border rounded" placeholder="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        {err && <div className="text-sm text-red-600">{err}</div>}
        <button className="btn w-full bg-black text-white h-12 rounded-xl text-xl" type="submit" disabled={loading}>{loading ? "Please wait…" : mode === "signup" ? "Sign up" : "Log in"}</button>
      </form>
    </div>
  );
}
