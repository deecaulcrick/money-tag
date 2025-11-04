// app/login/page.tsx
"use client";
import Link from "next/link";
import AuthForm from "@/components/AuthForm";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";


export default function LoginPage() {
   

    return (
        <div className="flex flex-col items-center justify-center py-12 px-4">
            <AuthForm mode="login" />
            <p className="text-sm text-center mt-4">
                Don’t have an account?{" "}
                <Link className="underline" href="/signup">
                    Sign up
                </Link>
            </p>
        </div>
    );
}
