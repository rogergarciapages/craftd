import { createClient } from "@/lib/supabase-server";
import ProfileCard from "@/components/ProfileCard";
import { notFound } from "next/navigation";
import { Metadata } from "next";

type Params = Promise<{ username: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { username } = await params;
  const supabase = await createClient();
  
  if (!supabase) return { title: "Craftd | Profile Preview" };

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, bio")
    .eq("username", username)
    .single();

  if (!profile) return { title: "User Not Found | Craftd" };

  return {
    title: `${profile.full_name} (@${username}) | Craftd`,
    description: profile.bio || `View ${profile.full_name}'s professional profile on Craftd.`,
  };
}

export default async function PublicProfilePage({ params }: { params: Params }) {
  const { username } = await params;
  const supabase = await createClient();
  
  // Resilient mode for local preview without DB
  if (!supabase) {
    return (
      <div className="min-h-screen bg-surface py-20 px-4 flex flex-col items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold">Resilient Mode Active</h1>
          <p className="text-text-secondary">Please connect Supabase to view real profile data.</p>
        </div>
      </div>
    );
  }

  // Fetch profile first
  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("*")
    .eq("username", username)
    .single();

  if (profileError || !profile) {
    notFound();
  }

  // Fetch user skills with their details
  const { data: userSkills } = await supabase
    .from("user_skills")
    .select(`
      is_primary,
      years_experience,
      proficiency_level,
      skill_slug
    `)
    .eq("user_id", profile.id);

  // Fetch projects
  const { data: projects } = await supabase
    .from("projects")
    .select("*")
    .eq("user_id", profile.id)
    .order("created_at", { ascending: false });

  // Transform skills - we simple-map the slugs to names for now since we don't have 
  // complex join details yet in case fkeys are missing
  const skillsList = (userSkills || []).map((us: any) => ({
    name: us.skill_slug.charAt(0).toUpperCase() + us.skill_slug.slice(1).replace(/-/g, ' '),
    slug: us.skill_slug,
    category: "Technical Skills", // Default category
    is_primary: us.is_primary
  }));

  const formattedData = {
    full_name: profile.full_name || "Anonymous User",
    username: profile.username,
    country: profile.country || "Unknown",
    bio: profile.bio || "Craftd professional.",
    hourly_rate: profile.hourly_rate || 0,
    is_available: profile.is_available ?? true,
    primary_skills: skillsList
      .filter(s => s.is_primary)
      .map(s => ({ name: s.name, slug: s.slug })),
    all_skills: Object.values(
      skillsList.reduce((acc, s) => {
        if (!acc[s.category]) acc[s.category] = { category: s.category, skills: [] };
        acc[s.category].skills.push(s.name);
        return acc;
      }, {} as Record<string, { category: string; skills: string[] }>)
    ),
    projects: (projects || []).map((p: any) => ({
      title: p.title,
      description: p.description,
      image: p.image_url
    }))
  };

  return (
    <div className="min-h-screen bg-surface py-20 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-5xl mx-auto space-y-12">
        <ProfileCard data={formattedData} />
        
        <div className="flex flex-col items-center gap-4 py-12 border-t border-border mt-20">
            <div className="w-10 h-10 bg-black text-white rounded-lg flex items-center justify-center font-bold text-xl">
                C.
            </div>
            <p className="text-text-secondary text-sm font-medium">
                Professional profile verified by <span className="text-text-primary font-bold">Craftd</span>
            </p>
            <div className="flex gap-6 mt-2">
                <a href="#" className="text-xs text-text-secondary hover:text-text-primary transition-colors">Platform</a>
                <a href="#" className="text-xs text-text-secondary hover:text-text-primary transition-colors">Privacy</a>
                <a href="#" className="text-xs text-text-secondary hover:text-text-primary transition-colors">Terms</a>
            </div>
        </div>
      </div>
    </div>
  );
}
