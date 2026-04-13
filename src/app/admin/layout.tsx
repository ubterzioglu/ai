"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase/client";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session && pathname !== "/admin/login") {
        router.push("/admin/login");
      } else if (session) {
        setAuthenticated(true);
      }
      setLoading(false);
    };
    checkAuth();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setAuthenticated(!!session);
    });

    return () => subscription.unsubscribe();
  }, [pathname, router]);

  if (loading) {
    return <div className="flex items-center justify-center min-h-[50vh] text-neutral-500">Loading...</div>;
  }

  if (!authenticated && pathname !== "/admin/login") {
    return null;
  }

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  return (
    <div>
      <div className="flex gap-4 mb-6 border-b border-neutral-800 pb-3">
        <Link href="/admin/providers" className={`text-sm ${pathname === "/admin/providers" ? "text-white font-medium" : "text-neutral-400 hover:text-white"}`}>
          Providers
        </Link>
        <Link href="/admin/snapshots" className={`text-sm ${pathname === "/admin/snapshots" ? "text-white font-medium" : "text-neutral-400 hover:text-white"}`}>
          Snapshots
        </Link>
        <Link href="/admin/reviews" className={`text-sm ${pathname === "/admin/reviews" ? "text-white font-medium" : "text-neutral-400 hover:text-white"}`}>
          Reviews
        </Link>
        <Link href="/admin/jobs" className={`text-sm ${pathname === "/admin/jobs" ? "text-white font-medium" : "text-neutral-400 hover:text-white"}`}>
          Jobs
        </Link>
        <button
          onClick={async () => {
            await supabase.auth.signOut();
            router.push("/admin/login");
          }}
          className="text-sm text-red-400 hover:text-red-300 ml-auto"
        >
          Sign Out
        </button>
      </div>
      {children}
    </div>
  );
}
