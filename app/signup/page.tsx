// app/signup/page.tsx
"use client";
import Link from "next/link";
import AuthForm from "@/components/AuthForm";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

export default function SignupPage() {
    
    return (
        <div className="flex flex-col items-center justify-center py-12 px-4">
            <AuthForm mode="signup" />
            <p className="text-sm text-center mt-4">
                Already have an account?{" "}
                <Link className="underline" href="/login">
                    Log in
                </Link>
            </p>
        </div>
    );
}
