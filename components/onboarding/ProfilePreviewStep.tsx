"use client";

import { useRouter } from "next/navigation";
import { 
  ArrowRight, 
  Settings, 
  Rocket, 
  Monitor, 
  Laptop, 
  Smartphone,
  Edit2,
  CheckCircle2
} from "lucide-react";
import { motion } from "framer-motion";
import ProfileCard from "@/components/ProfileCard";
import { cn } from "@/lib/utils";

// Mock full data for preview
const PREVIEW_DATA = {
  full_name: "Alex Rivera",
  username: "arivera",
  country: "ES",
  bio: "Specializing in cloud-native automation and high-scale DevOps architectures. Helping teams ship faster with optimized Jira workflows and AWS infrastructure.",
  hourly_rate: 85,
  is_available: true,
  primary_skills: [
    { name: "AWS Cloud", slug: "aws" },
    { name: "Jira Mastery", slug: "jira" }
  ],
  all_skills: [
    { 
      category: "Cloud & DevOps", 
      skills: ["AWS Lambda", "Terraform", "Docker", "Kubernetes", "CI/CD"] 
    },
    { 
      category: "Platform Ops", 
      skills: ["Jira Admin", "ScriptRunner", "Confluence", "Service Management"] 
    },
    { 
      category: "Development", 
      skills: ["TypeScript", "Node.js", "Python", "Rust"] 
    }
  ],
  projects: [
    { 
      title: "Enterprise Jira Migration", 
      description: "Led the migration of 5,000+ users to Jira Cloud with custom automation logic." 
    },
    { 
      title: "Serverless Order Engine", 
      description: "Built a high-availability checkout system processing 1M daily events on AWS." 
    }
  ]
};

import { goLive } from "@/lib/actions/onboarding";
import { useState } from "react";

export default function ProfilePreviewStep() {
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);

  const onGoLive = async () => {
    setIsSaving(true);
    try {
      await goLive();
      router.push("/dashboard");
    } catch (error) {
      console.error("Failed to go live:", error);
      setIsSaving(false);
    }
  };

  return (
    <div className="w-full animate-in fade-in slide-in-from-right-4 duration-500 max-w-5xl mx-auto pb-20">
      <div className="text-center mb-10">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/10 text-accent text-[10px] font-bold uppercase tracking-widest border border-accent/20 mb-4">
          Step 8: Final Review
        </span>
        <h2 className="text-4xl font-bold text-text-primary tracking-tight mb-4">Looking sharp, Alex!</h2>
        <p className="text-text-secondary max-w-lg mx-auto">
          This is exactly how your profile will look to hiring managers and companies on Craftd.
        </p>
      </div>

      {/* Device Frame Mockup */}
      <div className="relative mb-12 group">
        <div className="absolute inset-0 bg-accent/5 blur-3xl -z-10 rounded-full opacity-50" />
        
        {/* Browser Chrome */}
        <div className="bg-zinc-100 rounded-t-xl border-t border-x border-zinc-300 p-3 flex items-center gap-2">
            <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-zinc-300" />
                <div className="w-3 h-3 rounded-full bg-zinc-300" />
                <div className="w-3 h-3 rounded-full bg-zinc-300" />
            </div>
            <div className="flex-1 max-w-md bg-white rounded-md border border-zinc-200 h-6 mx-auto flex items-center px-3 gap-2">
                <Settings size={10} className="text-zinc-400" />
                <span className="text-[10px] text-zinc-400 font-mono">craftd.io/u/{PREVIEW_DATA.username}</span>
            </div>
        </div>
        
        {/* Profile Content Container */}
        <div className="bg-white border-x border-b border-zinc-300 rounded-b-xl max-h-[70vh] overflow-y-auto custom-scrollbar p-0 sm:p-2 bg-zinc-50">
            <div className="transform scale-[0.98] sm:scale-1 origin-top transition-transform duration-500">
                <ProfileCard data={PREVIEW_DATA} />
            </div>
        </div>
      </div>

      {/* Action Bar */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-center pt-8 border-t border-border">
        <button
          onClick={() => router.push("/dashboard/profile")}
          className="flex items-center gap-2 px-8 py-4 border-2 border-border rounded-md font-bold text-text-secondary hover:border-black hover:text-black transition-all"
        >
          <Edit2 size={18} /> Make changes
        </button>
        
        <button
          onClick={onGoLive}
          className="btn-primary px-12 py-4 text-lg flex items-center justify-center gap-2 group shadow-2xl shadow-amber-200/40"
        >
          <Rocket className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
          Go Live Now
        </button>
      </div>

      <p className="text-center mt-6 text-xs text-text-secondary flex items-center justify-center gap-1.5">
        <CheckCircle2 size={14} className="text-green-500" />
        By going live, you agree to our Terms of Service.
      </p>
    </div>
  );
}
