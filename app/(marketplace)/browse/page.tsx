import { createClient } from "@/lib/supabase-server";
import ProfileCard from "@/components/ProfileCard";
import Link from "next/link";
import { 
  Search, 
  Filter, 
  ChevronRight, 
  MapPin, 
  TrendingUp,
  Star
} from "lucide-react";
import { formatCurrency } from "@/lib/utils";

export const metadata = {
  title: "Professional Directory | Craftd",
  description: "Browse top digital craftspeople and their AI-calibrated market rates.",
};

export default async function BrowsePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; skill?: string }>;
}) {
  const { q, skill } = await searchParams;
  const supabase = await createClient();

  if (!supabase) {
    return (
      <div className="pt-32 pb-20 text-center">
        <h1 className="text-2xl font-bold">Browse (Preview Mode)</h1>
        <p className="text-text-secondary mt-2">Connect Supabase to see real professional data.</p>
      </div>
    );
  }

  // Fetch profiles that have completed onboarding
  let query = supabase
    .from("profiles")
    .select(`
      *,
      user_skills(
        skill_slug,
        is_primary
      )
    `)
    .eq("onboarding_completed", true);

  if (q) {
    query = query.ilike("full_name", `%${q}%`);
  }

  const { data: profiles, error } = await query;

  return (
    <div className="min-h-screen bg-surface pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center max-w-3xl mx-auto">
          <h1 className="text-display mb-6">Discover the best in craft.</h1>
          <p className="text-paragraph text-lg">
            Every professional on Craftd has been calibrated by our AI to ensure fair market pricing based on verified skills.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-20">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary opacity-50" size={20} />
            <input 
              type="text" 
              placeholder="Search by specialty..."
              className="w-full bg-white border border-border rounded-2xl pl-12 pr-4 py-5 outline-none focus:ring-2 focus:ring-black/5 shadow-sm transition-all font-medium tracking-tight"
            />
          </div>
          <button className="px-8 py-5 bg-white border border-border rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-surface transition-colors shadow-sm">
            <Filter size={16} /> Filters
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {(profiles || []).map((profile) => (
            <Link 
              key={profile.id} 
              href={`/u/${profile.username}`}
              className="group bg-white border border-border rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-700 hover:-translate-y-2 flex flex-col"
            >
              <div className="p-10 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-10">
                  <div className="w-16 h-16 rounded-2xl bg-surface border border-border flex items-center justify-center text-2xl font-black text-accent shadow-sm group-hover:scale-110 transition-transform">
                    {profile.full_name?.charAt(0)}
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-black text-black font-mono tracking-tighter">{formatCurrency(profile.hourly_rate || 0)}<span className="text-[10px] opacity-40 ml-0.5">/hr</span></div>
                    <div className="text-label mt-1">Market Rate</div>
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="text-2xl font-black text-text-primary tracking-tighter group-hover:text-accent transition-colors">{profile.full_name}</h3>
                  <div className="flex items-center gap-1.5 text-text-secondary text-[10px] font-bold uppercase tracking-widest mt-2 opacity-50">
                    <MapPin size={12} /> {profile.country}
                  </div>
                </div>

                <p className="text-sm text-text-secondary line-clamp-3 mb-10 font-medium leading-relaxed opacity-80 flex-1">
                  "{profile.bio}"
                </p>

                <div className="space-y-6">
                  <div className="flex flex-wrap gap-2">
                    {profile.user_skills
                      ?.filter((s: any) => s.is_primary)
                      .slice(0, 3)
                      .map((s: any) => (
                        <span key={s.skill_slug} className="px-3 py-1 bg-surface rounded-md text-[9px] font-black uppercase tracking-widest text-text-primary">
                          {s.skill_slug.replace(/-/g, ' ')}
                        </span>
                      ))}
                  </div>

                  <div className="pt-6 border-t border-border flex justify-between items-center group/btn">
                    <span className="text-label text-black flex items-center gap-2 group-hover/btn:gap-3 transition-all">
                      View Profile <ChevronRight size={14} />
                    </span>
                    <div className="flex items-center gap-1 text-green-500 text-[9px] font-black uppercase tracking-wider">
                       <span className="w-1.5 h-1.5 rounded-full bg-green-500" /> Available
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}

          {(!profiles || profiles.length === 0) && (
            <div className="col-span-full py-20 text-center bg-white rounded-3xl border border-dashed border-border">
              <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
                <Search size={24} className="text-text-secondary" />
              </div>
              <h3 className="text-xl font-bold text-text-primary mb-2">No craftspeople found</h3>
              <p className="text-text-secondary max-w-xs mx-auto">Try adjusting your filters or search terms to find what you're looking for.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
