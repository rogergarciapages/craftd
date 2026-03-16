import Link from "next/link";
import { ArrowRight, CheckCircle2, TrendingUp, Search } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <main className="flex-1 pt-16">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <div className="mx-auto max-w-4xl">
              <h1 className="text-display">
                Find out what your time is <span className="text-accent">actually</span> worth.
              </h1>
              <p className="mt-8 text-paragraph max-w-2xl mx-auto text-lg sm:text-xl">
                Craftd analyzes your unique skill combination to generate an AI-calibrated market rate that reflects your true professional value.
              </p>
              <div className="mt-10 flex items-center justify-center gap-x-6">
                <Link href="/onboarding/welcome" className="btn-primary text-lg px-8 py-3 flex items-center gap-2 group">
                  Build my profile
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link href="/browse" className="text-sm font-semibold leading-6 text-text-primary flex items-center gap-1 group">
                  Browse professionals <span className="group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Decorative element */}
          <div className="absolute top-1/2 left-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 blur-3xl opacity-20 pointer-events-none">
            <div className="h-[40rem] w-[40rem] rounded-full bg-accent/30" />
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 bg-surface border-y border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 sm:grid-cols-3">
              <div className="flex flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white border border-border mb-6">
                  <TrendingUp className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-text-primary">AI-Powered Valuation</h3>
                <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                  Get a market-calibrated hourly rate based on skill rarity, demand, and local conditions.
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white border border-border mb-6">
                  <CheckCircle2 className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-text-primary">Verified Skills</h3>
                <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                  Showcase your proficiency levels and years of experience across specialized digital crafts.
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white border border-border mb-6">
                  <Search className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-text-primary">Searchable Directory</h3>
                <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                  Find and contact experts for short-term engagements via our granular skill-based directory.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
