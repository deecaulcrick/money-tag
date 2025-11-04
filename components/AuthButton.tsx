// components/AuthButton.tsx
"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function AuthButton() {
  const [user, setUser] = useState<any | null>(null);

  useEffect(() => {
    (async () => {
      const { data } = await supabase.auth.getSession();
      setUser(data.session?.user ?? null);
    })();

    const { data: sub } = supabase.auth.onAuthStateChange((_ev, session) => {
      setUser(session?.user ?? null);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  async function signIn() {
    const email = window.prompt("Email for magic link?");
    if (!email) return;
    const { error } = await supabase.auth.signInWithOtp({ email });
    if (error) alert(error.message);
    else alert("Check your email for the magic link.");
  }

  async function signOut() {
    await supabase.auth.signOut();
  }

  if (!user) return <button className="btn" onClick={signIn}>Sign in</button>;
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-slate-700">{user.email}</span>
      <button className="btn" onClick={signOut}>Sign out</button>
    </div>
  );
}
