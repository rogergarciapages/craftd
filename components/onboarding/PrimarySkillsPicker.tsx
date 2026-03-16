"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Star, ArrowRight, Info, Check } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { saveUserSkills } from "@/lib/actions/onboarding";

interface PrimarySkillsPickerProps {
  initialSkills: Array<{
    slug: string;
    name: string;
    years: number;
    level: string;
  }>;
}

export default function PrimarySkillsPicker({ initialSkills }: PrimarySkillsPickerProps) {
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);
  const [primarySlugs, setPrimarySlugs] = useState<string[]>([]);

  const togglePrimary = (slug: string) => {
    setPrimarySlugs((prev) => {
      if (prev.includes(slug)) {
        return prev.filter((s) => s !== slug);
      }
      if (prev.length >= 5) {
        return [...prev.slice(1), slug];
      }
      return [...prev, slug];
    });
  };

  const onContinue = async () => {
    setIsSaving(true);
    try {
      // For now using mock skills, but marking selected as primary
      const skillsToSave = initialSkills.map(s => ({
        ...s,
        is_primary: primarySlugs.includes(s.slug)
      }));
      
      await saveUserSkills(skillsToSave);
      router.push("/onboarding/projects");
    } catch (error) {
      console.error("Failed to save primary skills:", error);
      setIsSaving(false);
    }
  };

  return (
    <div className="w-full animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="mb-10 text-center sm:text-left">
        <h2 className="text-3xl font-bold tracking-tight text-text-primary mb-2">
          Which skills define you most?
        </h2>
        <p className="text-text-secondary">
          Select up to 5 primary skills. These will be featured prominently on your profile.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
        {initialSkills.map((skill) => {
          const isPrimary = primarySlugs.includes(skill.slug);
          
          return (
            <button
              key={skill.slug}
              onClick={() => togglePrimary(skill.slug)}
              disabled={isSaving}
              className={cn(
                "relative flex flex-col p-5 rounded-lg border-2 text-left transition-all",
                isPrimary 
                  ? "border-accent bg-accent/5 ring-1 ring-accent" 
                  : "border-border bg-surface hover:border-amber-200"
              )}
            >
              <div className="flex justify-between items-start mb-2">
                <span className={cn(
                  "font-bold text-lg",
                  isPrimary ? "text-accent" : "text-text-primary"
                )}>
                  {skill.name}
                </span>
                <div className={cn(
                  "w-6 h-6 rounded-full border flex items-center justify-center transition-all",
                  isPrimary ? "bg-accent border-accent text-white" : "border-border bg-white"
                )}>
                  {isPrimary ? <Star size={12} fill="currentColor" /> : <Check size={12} className="text-zinc-300" />}
                </div>
              </div>
              
              <div className="flex gap-3 text-xs font-mono uppercase tracking-wider text-text-secondary">
                <span>{skill.years}y experience</span>
                <span className="text-zinc-300">|</span>
                <span className="text-accent">{skill.level}</span>
              </div>

              {isPrimary && (
                <motion.div 
                  layoutId="star-glow"
                  className="absolute -top-2 -right-2 bg-accent text-white p-1 rounded-full shadow-lg"
                >
                  <Star size={12} fill="currentColor" />
                </motion.div>
              )}
            </button>
          );
        })}
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-2 text-sm text-text-secondary">
            <Info size={16} className="text-accent" />
            <span>{primarySlugs.length} of 5 selected</span>
          </div>
          {primarySlugs.length === 5 && (
            <span className="text-[10px] font-bold uppercase text-accent animate-pulse">
              Limit reached
            </span>
          )}
        </div>

        <button
          onClick={onContinue}
          disabled={primarySlugs.length === 0 || isSaving}
          className={cn(
            "btn-primary w-full py-4 flex items-center justify-center gap-2 shadow-lg transition-all",
            (primarySlugs.length === 0 || isSaving) && "opacity-50 cursor-not-allowed grayscale"
          )}
        >
          {isSaving ? "Saving..." : "Continue"}
          {!isSaving && <ArrowRight className="w-5 h-5" />}
        </button>
      </div>
    </div>
  );
}
