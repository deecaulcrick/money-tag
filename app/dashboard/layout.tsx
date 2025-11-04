// app/dashboard/layout.tsx
import { redirect } from "next/navigation";
import { supabaseServer } from "@/lib/supabaseServer";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const {
    data: { user },
  } = await supabaseServer.auth.getUser();

//   if (!user) {
//     redirect("/login");
//   }

  return <>{children}</>;
}
