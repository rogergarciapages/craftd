"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { 
  ArrowRight, 
  Check, 
  Edit3, 
  Info,
  Sparkles,
  Loader2,
  TrendingUp,
  ShieldCheck
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn, formatCurrency } from "@/lib/utils";
import { finalizeProfile } from "@/lib/actions/onboarding";

const LOADING_MESSAGES = [
  "Analysing your skill combination...",
  "Checking global market rates...",
  "Calibrating for your location...",
  "Consulting industry benchmarks...",
  "Synthesizing your profile value..."
];

interface RateResult {
  rate: number;
  reasoning: string;
  confidence: "low" | "medium" | "high";
}

export default function RateCalculationStep() {
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);
  const [status, setStatus] = useState<"initial" | "loading" | "result">("initial");
  const [loadingIndex, setLoadingIndex] = useState(0);
  const [result, setResult] = useState<RateResult | null>(null);
  const [isOverriding, setIsOverriding] = useState(false);
  const [overrideRate, setOverrideRate] = useState<number>(0);

  // Simulation parameters (normally from DB)
  const userCountry = "ES";
  const mockSkills = [
    { name: "TypeScript", years: 5 },
    { name: "AWS", years: 3 },
    { name: "Jira", years: 7 }
  ];

  useEffect(() => {
    if (status === "loading") {
      const interval = setInterval(() => {
        setLoadingIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
      }, 1500);

      // Trigger API call
      fetch("/api/rate/generate", {
        method: "POST",
        body: JSON.stringify({ skills: mockSkills, country: userCountry }),
      })
        .then((res) => res.json())
        .then((data) => {
          setResult(data);
          setOverrideRate(data.rate);
          // Wait a bit more for visual satisfaction
          setTimeout(() => setStatus("result"), 2000);
        });

      return () => clearInterval(interval);
    }
  }, [status]);

  const onNext = async () => {
    setIsSaving(true);
    try {
      if (result) {
        await finalizeProfile({
          hourly_rate: isOverriding ? overrideRate : result.rate,
          bio: result.reasoning.substring(0, 500),
        });
      }
      router.push("/onboarding/preview");
    } catch (error) {
      console.error("Failed to finalize profile:", error);
      setIsSaving(false);
    }
  };

  return (
    <div className="w-full flex flex-col items-center justify-center min-h-[400px]">
      <AnimatePresence mode="wait">
        {status === "initial" && (
          <motion.div 
            key="initial"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="text-center"
          >
            <div className="w-24 h-24 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-12">
              <Sparkles className="w-12 h-12 text-accent animate-pulse" />
            </div>
            <h2 className="text-step-title mb-6">Ready for your valuation?</h2>
            <p className="text-paragraph mb-16 max-w-sm mx-auto">
              Our AI engine is ready to process your profile and determine your optimal market rate.
            </p>
            <button
              onClick={() => setStatus("loading")}
              className="btn-primary px-16 py-8 text-2xl shadow-2xl"
            >
              Analyze Profile
            </button>
          </motion.div>
        )}

        {status === "loading" && (
          <motion.div 
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center flex flex-col items-center"
          >
            <div className="relative w-32 h-32 mb-16">
              <Loader2 className="w-full h-full text-accent animate-spin stroke-[1]" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-4xl font-black animate-pulse">C.</span>
              </div>
            </div>
            
            <AnimatePresence mode="wait">
              <motion.p
                key={loadingIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="text-3xl font-black text-text-primary tracking-tight"
              >
                {LOADING_MESSAGES[loadingIndex]}
              </motion.p>
            </AnimatePresence>
            <p className="text-label mt-8">Running secure market scan...</p>
          </motion.div>
        )}

        {status === "result" && result && (
          <motion.div 
            key="result"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-2xl"
          >
            <div className="text-center mb-16">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-50 text-green-700 text-[12px] font-black uppercase tracking-[0.2em] border border-green-100 mb-8">
                <ShieldCheck size={14} /> Calculation Complete
              </span>
              <h2 className="text-step-title">Your market-calibrated rate.</h2>
            </div>

            <div className="bg-surface rounded-[40px] p-16 border border-border text-center mb-12 relative overflow-hidden group shadow-sm transition-all hover:shadow-2xl">
              {/* Background accent */}
              <div className="absolute -top-32 -right-32 w-64 h-64 bg-accent/5 rounded-full blur-3xl group-hover:bg-accent/10 transition-colors" />
              
              <div className="relative">
                <div className="font-mono text-8xl font-black text-accent mb-6 transition-transform hover:scale-105 duration-300 tracking-[-0.05em]">
                  {formatCurrency(isOverriding ? overrideRate : result.rate)}
                  <span className="text-2xl text-text-secondary ml-2 font-sans font-bold">/ hr</span>
                </div>
                
                <div className="flex flex-wrap items-center justify-center gap-8 text-label">
                  <span className="flex items-center gap-2">
                    <TrendingUp size={16} className="text-green-500" />
                    Market Optimized
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-300" />
                  <span className="flex items-center gap-2">
                    Confidence: <span className={cn(
                      "text-black font-black",
                      result.confidence === 'high' ? 'text-green-600' : 'text-amber-600'
                    )}>{result.confidence}</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-12">
              <div className="bg-white border border-border rounded-3xl p-10 shadow-sm transition-all hover:shadow-md">
                <div className="flex items-start gap-5">
                  <div className="p-3 bg-surface rounded-xl mt-1">
                    <Info size={24} className="text-text-secondary" />
                  </div>
                  <p className="text-xl text-text-secondary leading-normal font-medium italic opacity-80">
                    "{result.reasoning}"
                  </p>
                </div>
              </div>

              {isOverriding ? (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="space-y-6"
                >
                  <label className="text-field-label flex items-center gap-4">
                    <Edit3 size={24} className="text-accent" />
                    Set Preferred Rate (USD)
                  </label>
                  <div className="flex gap-4">
                    <input 
                      type="number"
                      value={overrideRate}
                      onChange={(e) => setOverrideRate(parseInt(e.target.value))}
                      className="flex-1 bg-surface border-border border px-8 py-6 rounded-2xl font-mono text-4xl font-black outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-all"
                    />
                    <button 
                      onClick={() => setIsOverriding(false)}
                      className="px-8 border-2 border-border rounded-2xl text-lg font-black hover:bg-surface hover:border-black transition-all uppercase tracking-widest"
                    >
                      Use AI Rate
                    </button>
                  </div>
                </motion.div>
              ) : (
                <button 
                  onClick={() => setIsOverriding(true)}
                  className="w-full flex items-center justify-center gap-3 text-label hover:text-black hover:opacity-100 transition-all py-4"
                >
                  <Edit3 size={16} /> Set your own rate
                </button>
              )}

              <button
                onClick={onNext}
                disabled={isSaving}
                className="btn-primary w-full py-10 text-3xl flex items-center justify-center gap-4 group mt-8 shadow-2xl"
              >
                {isSaving ? "Finalizing..." : "Accept and Continue"}
                {!isSaving && <ArrowRight className="w-10 h-10 group-hover:translate-x-2 transition-transform" />}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
