"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { 
  Plus, 
  X, 
  ExternalLink, 
  Image as ImageIcon, 
  ArrowRight,
  Trash2,
  LayoutGrid,
  Type,
  AlignLeft,
  Link as LinkIcon
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { saveProjects } from "@/lib/actions/onboarding";

interface Project {
  id: string;
  title: string;
  description: string;
  url?: string;
  image?: string;
  skills: string[];
}

export default function PortfolioStep() {
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);
  const [projects, setProjects] = useState<Project[]>([]);
  const [isAddingProject, setIsAddingProject] = useState(false);
  
  // Form state
  const [newProject, setNewProject] = useState<Partial<Project>>({
    title: "",
    description: "",
    url: "",
    skills: []
  });

  const handleAddProject = () => {
    if (!newProject.title) return;
    
    const project: Project = {
      id: Math.random().toString(36).substr(2, 9),
      title: newProject.title,
      description: newProject.description || "",
      url: newProject.url,
      skills: newProject.skills || [],
    };

    setProjects([...projects, project]);
    setNewProject({ title: "", description: "", url: "", skills: [] });
    setIsAddingProject(false);
  };

  const removeProject = (id: string) => {
    setProjects(projects.filter(p => p.id !== id));
  };

  const onContinue = async () => {
    setIsSaving(true);
    try {
      if (projects.length > 0) {
        await saveProjects(projects.map(p => ({
          title: p.title,
          description: p.description,
          url: p.url
        })));
      }
      router.push("/onboarding/rate");
    } catch (error) {
      console.error("Failed to save projects:", error);
      setIsSaving(false);
    }
  };

  return (
    <div className="w-full animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-baseline mb-16 gap-4">
        <div className="text-center sm:text-left">
          <h2 className="text-step-title mb-6">Showcase your work.</h2>
          <p className="text-paragraph">Add up to 3 projects to build credibility. This is optional.</p>
        </div>
        <button 
          onClick={onContinue}
          disabled={isSaving}
          className="text-label hover:text-black hover:opacity-100 transition-all underline underline-offset-8"
        >
          {isSaving ? "Saving..." : "Skip for now"}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-10 mb-16">
        <AnimatePresence initial={false}>
          {projects.map((project) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="group relative bg-white border border-border rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all flex flex-col sm:flex-row"
            >
              <div className="w-full sm:w-64 h-48 bg-surface flex items-center justify-center border-b sm:border-b-0 sm:border-r border-border">
                {project.image ? (
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                ) : (
                  <ImageIcon className="w-12 h-12 text-zinc-300 group-hover:text-accent transition-colors" />
                )}
              </div>
              <div className="flex-1 p-8 pr-16 self-center">
                <h3 className="text-3xl font-black text-text-primary mb-3 tracking-tighter group-hover:text-accent transition-colors">{project.title}</h3>
                <p className="text-lg text-text-secondary leading-relaxed mb-6 font-medium opacity-80">{project.description}</p>
                {project.url && (
                  <a href={project.url} target="_blank" className="text-xs font-black uppercase tracking-widest text-accent flex items-center gap-2 hover:opacity-80 transition-opacity">
                    View Case Study <ExternalLink size={14} />
                  </a>
                )}
              </div>
              <button 
                onClick={() => removeProject(project.id)}
                className="absolute top-6 right-6 p-3 bg-surface rounded-full text-zinc-400 hover:text-red-500 hover:bg-red-50 transition-all opacity-0 group-hover:opacity-100 shadow-sm"
              >
                <Trash2 size={20} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>

        {projects.length < 3 && !isAddingProject && (
          <button
            onClick={() => setIsAddingProject(true)}
            className="w-full border-2 border-dashed border-border rounded-3xl p-16 flex flex-col items-center justify-center gap-6 text-text-secondary hover:border-black hover:text-black transition-all bg-surface/30 group"
          >
            <div className="p-5 bg-white rounded-full border border-border shadow-sm group-hover:scale-110 transition-transform">
              <Plus size={32} />
            </div>
            <div className="text-center">
              <span className="font-black text-2xl tracking-tight block">Add your first project</span>
              <span className="text-sm font-medium opacity-60">Show the results of your craft</span>
            </div>
          </button>
        )}

        {isAddingProject && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border-2 border-black rounded-3xl p-10 space-y-12 shadow-2xl relative"
          >
            <div className="flex justify-between items-center">
              <h3 className="text-label text-black">Project Details</h3>
              <button onClick={() => setIsAddingProject(false)} className="p-2 hover:bg-surface rounded-full transition-colors">
                <X size={24} className="text-zinc-400 hover:text-black" />
              </button>
            </div>
            
            <div className="space-y-10">
              <div className="space-y-4">
                <label className="text-field-label flex items-center gap-4">
                  <Type className="w-8 h-8 text-accent" />
                  Project Title
                </label>
                <input 
                  type="text" 
                  value={newProject.title}
                  onChange={e => setNewProject({...newProject, title: e.target.value})}
                  placeholder="e.g. Jira Optimization for Fintech"
                  className="w-full bg-surface border-border border px-6 py-6 rounded-2xl outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-all text-2xl font-medium tracking-tight"
                />
              </div>

              <div className="space-y-4">
                <label className="text-field-label flex items-center gap-4">
                  <AlignLeft className="w-8 h-8 text-accent" />
                  Description
                </label>
                <textarea 
                  value={newProject.description}
                  onChange={e => setNewProject({...newProject, description: e.target.value})}
                  placeholder="What did you achieve? (max 200 chars)"
                  maxLength={200}
                  className="w-full bg-surface border-border border px-6 py-6 rounded-2xl outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-all text-2xl font-medium tracking-tight h-40 resize-none leading-tight"
                />
              </div>

              <div className="space-y-4">
                <label className="text-field-label flex items-center gap-4">
                  <LinkIcon className="w-8 h-8 text-accent" />
                  URL (Optional)
                </label>
                <input 
                  type="url" 
                  value={newProject.url}
                  onChange={e => setNewProject({...newProject, url: e.target.value})}
                  placeholder="https://github.com/..."
                  className="w-full bg-surface border-border border px-6 py-6 rounded-2xl outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-all text-2xl font-medium tracking-tight"
                />
              </div>

              <div className="pt-6 flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleAddProject}
                  disabled={!newProject.title}
                  className={cn(
                    "flex-1 bg-black text-white py-6 rounded-2xl font-black text-xl transition-all shadow-xl hover:bg-zinc-800",
                    !newProject.title && "opacity-50 cursor-not-allowed"
                  )}
                >
                  Save Project
                </button>
                <button
                  onClick={() => setIsAddingProject(false)}
                  className="px-10 py-6 border-2 border-border rounded-2xl font-black text-xl text-text-secondary hover:bg-surface hover:text-text-primary transition-all"
                >
                  Cancel
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      <button
        onClick={onContinue}
        disabled={isSaving}
        className={cn(
          "btn-primary w-full py-8 text-2xl flex items-center justify-center gap-4 shadow-2xl transition-all",
          isSaving && "opacity-50 cursor-not-allowed grayscale"
        )}
      >
        {isSaving ? "Saving..." : (projects.length === 0 ? "Skip and Calculate Rate" : "Continue to Rate Calculation")}
        {!isSaving && <ArrowRight className="w-8 h-8" />}
      </button>
    </div>
  );
}
