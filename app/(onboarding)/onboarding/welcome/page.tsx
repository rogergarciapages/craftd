import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function WelcomeStep() {
  return (
    <div className="text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="mb-12 flex justify-center">
        <span className="text-3xl font-black tracking-[-0.05em] border-b-4 border-accent pb-2">Craftd.</span>
      </div>
      
      <h1 className="text-display mb-10">
        Find out what your <br className="hidden sm:block" /> skills are worth.
      </h1>
      
      <p className="text-paragraph mb-16 max-w-xl mx-auto">
        We'll analyze your craft, experience, and location to provide an objective, AI-generated hourly rate.
      </p>

      <div className="flex flex-col items-center gap-8">
        <Link 
          href="/onboarding/basics" 
          className="btn-primary w-full sm:w-[320px] py-10 text-3xl flex items-center justify-center gap-4 group shadow-2xl"
        >
          Build my profile
          <ArrowRight className="w-10 h-10 group-hover:translate-x-2 transition-transform" />
        </Link>
        
        <Link 
          href="/login" 
          className="text-label hover:text-black hover:opacity-100 transition-all underline underline-offset-8"
        >
          Already have an account? Sign in
        </Link>
      </div>
    </div>
  );
}
