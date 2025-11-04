// // components/Header.tsx
// "use client";
// import Link from "next/link";
// import { useEffect, useState } from "react";
// import { supabase } from "@/lib/supabaseClient";
// import { Button } from "@/components/ui/button";

// export default function Header() {
//   const [user, setUser] = useState<any | null>(null);

//   useEffect(() => {
//     (async () => {
//       const { data } = await supabase.auth.getSession();
//       setUser(data.session?.user ?? null);
//     })();
//     const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
//       setUser(session?.user ?? null);
//     });
//     return () => sub.subscription.unsubscribe();
//   }, []);

//   async function signOut() {
//     await supabase.auth.signOut();
//   }

//   return (
//     <header className="bg-white/80 border-b sticky top-0 backdrop-blur z-50">
//       <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
//         <Link href="/" className="font-bold">
//           Budget Buddy
//         </Link>

//         <nav className="flex items-center gap-3">
//           <Link href="/dashboard" className="text-sm">
//             Dashboard
//           </Link>

//           {!user ? (
//             <>
//               <Link href="/login">
//                 <Button variant="outline" size="sm">Log in</Button>
//               </Link>
//               <Link href="/signup">
//                 <Button size="sm">Sign up</Button>
//               </Link>
//             </>
//           ) : (
//             <Button variant="outline" size="sm" onClick={signOut}>
//               Sign out
//             </Button>
//           )}
//         </nav>
//       </div>
//     </header>
//   );
// }
