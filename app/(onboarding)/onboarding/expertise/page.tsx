"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { 
  ArrowRight, 
  Code2, 
  Cloud, 
  Settings, 
  BarChart3, 
  Palette, 
  Megaphone, 
  Video, 
  MoreHorizontal,
  Check
} from "lucide-react";
import { cn } from "@/lib/utils";

const DOMAINS = [
  { id: "programming", label: "Programming & Development", icon: Code2 },
  { id: "cloud", label: "Cloud & DevOps", icon: Cloud },
  { id: "tools", label: "Tools & Platforms", icon: Settings },
  { id: "data", label: "Data & BI", icon: BarChart3 },
  { id: "design", label: "Design & Creative", icon: Palette },
  { id: "marketing", label: "Marketing & Growth", icon: Megaphone },
  { id: "video", label: "Video & Media", icon: Video },
  { id: "other", label: "Other / Generalist", icon: MoreHorizontal },
];

export default function ExpertiseStep() {
  const router = useRouter();
  const [selectedDomains, setSelectedDomains] = useState<string[]>([]);

  const toggleDomain = (id: string) => {
    setSelectedDomains(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id) 
        : [...prev, id]
    );
  };

  const onContinue = () => {
    // TODO: Save to state/Supabase
    router.push("/onboarding/skills");
  };

  return (
    <div className="w-full animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="mb-16 text-center sm:text-left">
        <h2 className="text-step-title mb-6">What's your domain?</h2>
        <p className="text-paragraph">Select the areas where your expertise lies. You can select multiple.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-16">
        {DOMAINS.map((domain) => {
          const Icon = domain.icon;
          const isSelected = selectedDomains.includes(domain.id);
          
          return (
            <button
              key={domain.id}
              onClick={() => toggleDomain(domain.id)}
              className={cn(
                "flex items-center gap-6 p-8 rounded-2xl border-2 text-left transition-all group",
                isSelected 
                  ? "border-black bg-black/5" 
                  : "border-border bg-surface hover:border-black"
              )}
            >
              <div className={cn(
                "p-4 rounded-xl transition-colors",
                isSelected ? "bg-black text-white" : "bg-white text-text-secondary group-hover:text-black shadow-sm"
              )}>
                <Icon size={32} />
              </div>
              <div className="flex-1">
                <span className={cn(
                   "font-black text-xl tracking-tight block",
                  isSelected ? "text-black" : "text-text-primary"
                )}>
                  {domain.label}
                </span>
              </div>
              <div className={cn(
                "w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all",
                isSelected ? "bg-black border-black text-white" : "border-border bg-white"
              )}>
                {isSelected && <Check size={14} strokeWidth={4} />}
              </div>
            </button>
          );
        })}
      </div>

      <button
        onClick={onContinue}
        disabled={selectedDomains.length === 0}
        className={cn(
          "btn-primary w-full py-8 text-2xl flex items-center justify-center gap-4 shadow-2xl transition-all",
          selectedDomains.length === 0 && "opacity-50 cursor-not-allowed grayscale"
        )}
      >
        Continue
        <ArrowRight className="w-8 h-8" />
      </button>
    </div>
  );
}
