"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase-browser";
import { LogOut, User, LayoutDashboard } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const router = useRouter();
  const supabase = createClient();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return;
    }
    
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, [supabase]);

  const handleSignOut = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    router.refresh(); 
    router.push("/");
  };

  return (
    <header className="fixed top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <Link href="/" className="text-xl font-bold tracking-tight text-text-primary">
            Craftd
          </Link>
        </div>
        <nav className="flex items-center gap-6">
          <Link href="/browse" className="hidden sm:block text-sm font-medium text-text-secondary hover:text-text-primary transition-colors">
            Browse Experts
          </Link>
          
          {!loading && (
            <>
              {user ? (
                <>
                  <Link 
                    href="/dashboard" 
                    className="flex items-center gap-1.5 text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
                  >
                    <LayoutDashboard size={16} />
                    Dashboard
                  </Link>
                  <button 
                    onClick={handleSignOut}
                    className="text-sm font-medium text-text-secondary hover:text-red-500 transition-colors flex items-center gap-1.5"
                  >
                    <LogOut size={16} />
                    <span className="hidden sm:inline">Sign Out</span>
                  </button>
                  <Link href="/onboarding/welcome" className="btn-primary text-xs sm:text-sm">
                    My Profile
                  </Link>
                </>
              ) : (
                <>
                  <Link href="/pricing" className="hidden sm:block text-sm font-medium text-text-secondary hover:text-text-primary transition-colors">
                    Pricing
                  </Link>
                  <Link href="/login" className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors">
                    Sign In
                  </Link>
                  <Link href="/onboarding/welcome" className="btn-primary text-xs sm:text-sm">
                    Get Started
                  </Link>
                </>
              )}
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
