// app/login/page.tsx
import AuthForm from "@/components/AuthForm";
export default function Login() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-[#e8e8e8] to-[#dcc2ff] p-4 md:p-8 flex items-center justify-center">
            <AuthForm mode="login" />
        </div>
    );
}
