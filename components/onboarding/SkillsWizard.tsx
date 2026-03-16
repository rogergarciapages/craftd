"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { 
  Search, 
  ChevronDown, 
  ChevronRight, 
  Plus, 
  X, 
  Star,
  ArrowRight,
  Info
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Skill, SkillCategory } from "@/lib/skills";
import { saveUserSkills } from "@/lib/actions/onboarding";

interface SelectedSkill extends Skill {
  years: number;
  level: "beginner" | "intermediate" | "advanced" | "expert";
}

interface SkillsWizardProps {
  categories: SkillCategory[];
}

export default function SkillsWizard({ categories }: SkillsWizardProps) {
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedCategories, setExpandedCategories] = useState<string[]>(
    categories.map(c => c.slug)
  );
  const [selectedSkills, setSelectedSkills] = useState<SelectedSkill[]>([]);

  // Filter skills based on search
  const filteredCategories = useMemo(() => {
    if (!searchQuery) return categories;
    
    return categories.map(cat => ({
      ...cat,
      skills: cat.skills.filter(skill => 
        skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        skill.aliases?.some(a => a.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    })).filter(cat => cat.skills.length > 0);
  }, [categories, searchQuery]);

  const toggleCategory = (slug: string) => {
    setExpandedCategories(prev => 
      prev.includes(slug) ? prev.filter(s => s !== slug) : [...prev, slug]
    );
  };

  const handleAddSkill = (skill: Skill) => {
    if (selectedSkills.some(s => s.slug === skill.slug)) return;
    
    setSelectedSkills(prev => [
      ...prev,
      { ...skill, years: 1, level: "intermediate" }
    ]);
  };

  const handleRemoveSkill = (slug: string) => {
    setSelectedSkills(prev => prev.filter(s => s.slug !== slug));
  };

  const updateSkill = (slug: string, updates: Partial<SelectedSkill>) => {
    setSelectedSkills(prev => prev.map(s => 
      s.slug === slug ? { ...s, ...updates } : s
    ));
  };

  const onContinue = async () => {
    setIsSaving(true);
    try {
      await saveUserSkills(selectedSkills);
      router.push("/onboarding/primary");
    } catch (error) {
      console.error("Failed to save skills:", error);
      setIsSaving(false);
    }
  };

  return (
    <div className="w-full flex flex-col lg:flex-row gap-8 animate-in fade-in slide-in-from-right-4 duration-500 max-w-6xl mx-auto">
      {/* Left: Skill Picker */}
      <div className="flex-1 space-y-6">
        <div className="text-center lg:text-left">
          <h2 className="text-3xl font-bold tracking-tight text-text-primary mb-2">Build your skill tree.</h2>
          <p className="text-text-secondary">Search and add the technical skills you've mastered.</p>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary" />
          <input
            type="text"
            placeholder="Search skills (e.g. React, AWS, Jira...)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-surface border-border border pl-10 pr-4 py-3 rounded-md outline-none focus:ring-2 focus:ring-amber-400 transition-all"
          />
        </div>

        {/* Categories */}
        <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
          {filteredCategories.map((cat) => (
            <div key={cat.slug} className="border border-border rounded-lg overflow-hidden bg-white">
              <button
                onClick={() => toggleCategory(cat.slug)}
                className="w-full flex items-center justify-between p-4 bg-surface hover:bg-zinc-100 transition-colors"
              >
                <span className="font-semibold text-sm text-text-primary uppercase tracking-wider">
                  {cat.category}
                </span>
                {expandedCategories.includes(cat.slug) ? (
                  <ChevronDown className="w-4 h-4 text-text-secondary" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-text-secondary" />
                )}
              </button>

              <AnimatePresence>
                {expandedCategories.includes(cat.slug) && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: "auto" }}
                    exit={{ height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-4 flex flex-wrap gap-2">
                      {cat.skills.map((skill) => {
                        const isSelected = selectedSkills.some(s => s.slug === skill.slug);
                        return (
                          <button
                            key={skill.slug}
                            onClick={() => isSelected ? handleRemoveSkill(skill.slug) : handleAddSkill(skill)}
                            className={cn(
                              "px-3 py-1.5 rounded-md text-sm transition-all flex items-center gap-1.5 border",
                              isSelected 
                                ? "bg-accent border-accent text-white" 
                                : "bg-white border-border text-text-primary hover:border-accent"
                            )}
                          >
                            {skill.name}
                            {isSelected ? <X className="w-3" /> : <Plus className="w-3" />}
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>

      {/* Right: Selected Skills & Controls */}
      <div className="w-full lg:w-80 space-y-6">
        <div className="bg-surface rounded-xl p-6 border border-border sticky top-20">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-text-primary">Your Skills</h3>
            <span className="bg-black text-white text-xs px-2 py-0.5 rounded-full font-mono">
              {selectedSkills.length}
            </span>
          </div>

          <div className="space-y-6 max-h-[500px] overflow-y-auto pr-1">
            <AnimatePresence initial={false}>
              {selectedSkills.length === 0 ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-12 border-2 border-dashed border-border rounded-lg"
                >
                  <p className="text-sm text-text-secondary">Add at least one skill to continue</p>
                </motion.div>
              ) : (
                selectedSkills.map((skill) => (
                  <motion.div
                    key={skill.slug}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="p-4 bg-white rounded-lg border border-border space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-text-primary">{skill.name}</span>
                      <button 
                        onClick={() => handleRemoveSkill(skill.slug)}
                        className="text-text-secondary hover:text-red-500 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Years Slider */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-[10px] font-bold uppercase text-text-secondary tracking-wider">
                        <span>Experience (Years)</span>
                        <span className="text-accent font-mono">{skill.years} {skill.years === 20 ? "20+" : "y"}</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="20"
                        step="0.5"
                        value={skill.years}
                        onChange={(e) => updateSkill(skill.slug, { years: parseFloat(e.target.value) })}
                        className="w-full accent-accent h-1.5 bg-zinc-100 rounded-lg appearance-none cursor-pointer"
                      />
                    </div>

                    {/* Proficiency Level */}
                    <div className="space-y-2">
                      <div className="text-[10px] font-bold uppercase text-text-secondary tracking-wider">
                        Proficiency
                      </div>
                      <div className="grid grid-cols-4 gap-1">
                        {["beginner", "intermediate", "advanced", "expert"].map((lvl) => (
                          <button
                            key={lvl}
                            onClick={() => updateSkill(skill.slug, { level: lvl as any })}
                            className={cn(
                              "text-[8px] uppercase font-bold py-1.5 rounded transition-all border",
                              skill.level === lvl 
                                ? "bg-black text-white border-black" 
                                : "bg-white text-text-secondary border-border hover:border-accent"
                            )}
                          >
                            {lvl.slice(0, 3)}
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>

          <button
            onClick={onContinue}
            disabled={selectedSkills.length === 0 || isSaving}
            className={cn(
              "btn-primary w-full mt-8 py-4 flex items-center justify-center gap-2",
              (selectedSkills.length === 0 || isSaving) && "opacity-50 cursor-not-allowed grayscale"
            )}
          >
            {isSaving ? "Saving..." : "Continue"}
            {!isSaving && <ArrowRight className="w-5 h-5" />}
          </button>

          {selectedSkills.length > 0 && selectedSkills.length < 3 && (
            <p className="mt-4 text-center text-[10px] text-text-secondary flex items-center justify-center gap-1">
              <Info className="w-3 h-3 text-accent" />
              Add {3 - selectedSkills.length} more for a precise AI rate
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
