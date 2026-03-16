"use client";

import { Star, MapPin, Globe, Github, Linkedin, ExternalLink, Info } from "lucide-react";
import { cn, formatCurrency } from "@/lib/utils";

interface ProfileData {
  full_name: string;
  username: string;
  country: string;
  bio: string;
  hourly_rate: number;
  is_available: boolean;
  primary_skills: Array<{ name: string; slug: string }>;
  all_skills: Array<{ category: string; skills: string[] }>;
  projects: Array<{ title: string; description: string; image?: string }>;
}

export default function ProfileCard({ data }: { data: ProfileData }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-2xl border border-border max-w-4xl mx-auto">
      {/* Header Band */}
      <div className="h-40 sm:h-52 bg-[linear-gradient(135deg,#F5A623,#D4891A)] relative">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
      </div>

      {/* Profile Info Section */}
      <div className="px-6 sm:px-12 pb-12 relative">
        {/* Avatar overlapping */}
        <div className="flex flex-col sm:flex-row items-end gap-6 -mt-12 mb-10">
          <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-3xl border-4 border-white bg-surface flex items-center justify-center text-4xl font-black text-accent shadow-2xl overflow-hidden">
            {data.full_name.charAt(0)}
          </div>
          <div className="flex-1 pb-2">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-4xl font-black tracking-[-0.05em] text-text-primary">{data.full_name}</h1>
              <span className="px-2 py-0.5 rounded-full bg-green-50 text-green-700 text-[9px] font-black uppercase tracking-[0.1em] flex items-center gap-1 border border-green-100">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                Available
              </span>
            </div>
            <p className="text-text-secondary font-bold tracking-tight mt-1 opacity-70">@{data.username}</p>
          </div>
          <div className="flex gap-2 pb-2">
            {/* ... social icons same but minimal ... */}
            <div className="p-2 border border-border rounded-lg text-text-secondary hover:text-black transition-colors hover:bg-surface">
              <Github size={18} />
            </div>
            <div className="p-2 border border-border rounded-lg text-text-secondary hover:text-black transition-colors hover:bg-surface">
              <Linkedin size={18} />
            </div>
          </div>
        </div>

        {/* Core Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 py-10 border-y border-border/80">
          <div className="space-y-1">
            <p className="text-label">Expected Rate</p>
            <div className="flex items-center gap-2">
              <span className="text-4xl font-black text-accent font-mono tracking-tighter">{formatCurrency(data.hourly_rate)}<span className="text-sm font-bold text-text-secondary ml-1 opacity-50">/hr</span></span>
            </div>
          </div>
          <div className="space-y-1">
            <p className="text-label">Location</p>
            <div className="flex items-center gap-1.5 text-xl font-extrabold text-text-primary tracking-tight">
              <MapPin size={18} className="text-accent" />
              {data.country === 'ES' ? 'Spain' : data.country}
            </div>
          </div>
          <div className="space-y-1">
            <p className="text-label">Primary Expertise</p>
            <div className="flex flex-wrap gap-1.5">
              {data.primary_skills.slice(0, 2).map(s => (
                <span key={s.slug} className="px-2 py-0.5 bg-black rounded text-[9px] font-black uppercase tracking-widest text-white">
                  {s.name}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bio & Skills */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-12">
            <section>
              <h2 className="text-label mb-5">About</h2>
              <p className="text-text-primary text-xl font-medium leading-relaxed tracking-tight">
                "{data.bio}"
              </p>
            </section>

            <section>
              <h2 className="text-label mb-8">Expertise & Skills</h2>
              <div className="space-y-10">
                {data.all_skills.map(cat => (
                  <div key={cat.category} className="space-y-4">
                    <h3 className="text-xs font-black text-text-primary uppercase tracking-[0.1em] opacity-40">
                      {cat.category}
                    </h3>
                    <div className="flex flex-wrap gap-2.5">
                      {cat.skills.map(skill => (
                        <span key={skill} className="px-4 py-1.5 bg-surface border border-transparent rounded-lg font-bold text-sm text-text-secondary hover:border-border hover:text-text-primary transition-all cursor-default hover:shadow-sm">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="space-y-12">
            <section>
              <h2 className="text-label mb-8">Portfolio</h2>
              <div className="space-y-6">
                {data.projects.map(project => (
                  <div key={project.title} className="group border-b border-border pb-6 last:border-0 hover:border-accent transition-colors">
                    <div className="h-40 bg-surface rounded-2xl mb-5 flex items-center justify-center overflow-hidden border border-border relative">
                       {project.image ? (
                         <img src={project.image} alt={project.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                       ) : (
                         <span className="text-[10px] font-black text-zinc-300 uppercase tracking-widest">Preview</span>
                       )}
                    </div>
                    <h3 className="font-extrabold text-text-primary text-base group-hover:text-accent transition-colors tracking-tight">{project.title}</h3>
                    <p className="text-xs text-text-secondary leading-relaxed mt-1 opacity-70">{project.description}</p>
                    <div className="mt-4 flex items-center gap-1 text-[9px] font-black uppercase tracking-[0.1em] text-accent opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                      View case study <ExternalLink size={10} />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
