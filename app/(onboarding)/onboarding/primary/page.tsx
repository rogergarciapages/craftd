import PrimarySkillsPicker from "@/components/onboarding/PrimarySkillsPicker";
import { createClient } from "@/lib/supabase-server";

export const metadata = {
  title: "Primary Skills — Craftd Onboarding",
};

export default async function PrimarySkillsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return null;

  // Fetch skills for this user
  // We need to join with the skills table to get names
  const { data: userSkills } = await supabase
    .from("user_skills")
    .select(`
      slug: skill_slug,
      years: years_experience,
      level: proficiency_level
    `)
    .eq("user_id", user.id);

  // For display, we might want names. Since we don't have a direct join easy without complex type mapping, 
  // let's just use the slugs or do a quick lookup.
  // Actually, let's assume the slug is readable enough or do a secondary fetch if needed.
  // In the seed, we have slugs like 'react', 'typescript'.
  
  const skillsWithNames = (userSkills || []).map(s => ({
    ...s,
    name: s.slug.charAt(0).toUpperCase() + s.slug.slice(1).replace(/-/g, ' ')
  }));

  return (
    <div className="w-full">
      <PrimarySkillsPicker initialSkills={skillsWithNames} />
    </div>
  );
}
