"use client";

import { createClient } from "@/lib/supabase-browser";
import { Github, Chrome, ArrowLeft, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState<string | null>(null);
  const supabase = createClient();

  const handleOAuthLogin = async (provider: 'google' | 'github') => {
    setIsLoading(provider);

    if (!supabase) {
      console.error("Supabase client is not initialized.");
      setIsLoading(null);
      return;
    }

    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) {
      console.error("Auth error:", error.message);
      setIsLoading(null);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-background relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-1 bg-accent/20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[120px] -z-10" />

      <Link 
        href="/" 
        className="absolute top-8 left-8 flex items-center gap-2 text-sm font-medium text-text-secondary hover:text-text-primary transition-colors group"
      >
        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
        Back to Home
      </Link>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white border border-border p-8 sm:p-12 rounded-2xl shadow-2xl relative"
      >
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-accent/10 rounded-xl mb-6">
            <ShieldCheck className="text-accent w-6 h-6" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-text-primary mb-2">Welcome to Craftd</h1>
          <p className="text-text-secondary">Sign in to build your professional profile and discover your worth.</p>
        </div>

        <div className="space-y-4">
          <button
            onClick={() => handleOAuthLogin('github')}
            disabled={!!isLoading}
            className="w-full flex items-center justify-center gap-3 bg-black text-white py-4 rounded-lg font-bold hover:bg-[#24292e] transition-all disabled:opacity-50 group"
          >
            {isLoading === 'github' ? (
              <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
            ) : (
              <Github size={20} className="group-hover:scale-110 transition-transform" />
            )}
            Continue with GitHub
          </button>

          <button
            onClick={() => handleOAuthLogin('google')}
            disabled={!!isLoading}
            className="w-full flex items-center justify-center gap-3 bg-white border border-border text-text-primary py-4 rounded-lg font-bold hover:bg-surface transition-all disabled:opacity-50 group"
          >
            {isLoading === 'google' ? (
              <div className="w-5 h-5 border-2 border-black/10 border-t-black rounded-full animate-spin" />
            ) : (
              <Chrome size={20} className="group-hover:scale-110 transition-transform" />
            )}
            Continue with Google
          </button>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <p className="text-xs text-center text-text-secondary leading-relaxed">
            By signing in, you agree to our <br />
            <Link href="/terms" className="underline hover:text-text-primary">Terms of Service</Link> & <Link href="/privacy" className="underline hover:text-text-primary">Privacy Policy</Link>
          </p>
        </div>
      </motion.div>

      <div className="mt-8 text-sm text-text-secondary flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-accent" />
        Safe & Secure OAuth Verification
      </div>
    </div>
  );
}
