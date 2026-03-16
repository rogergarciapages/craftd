"use server";

import { createClient } from "@/lib/supabase-server";
import { revalidatePath } from "next/cache";

export async function updateBasics(data: {
  username: string;
  full_name: string;
  country: string;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) throw new Error("Unauthorized");

  const { error } = await supabase
    .from("profiles")
    .update({
      username: data.username,
      full_name: data.full_name,
      country: data.country,
      updated_at: new Date().toISOString(),
    })
    .eq("id", user.id);

  if (error) throw error;

  revalidatePath("/onboarding/basics");
}

export async function saveUserSkills(skills: Array<{
  slug: string;
  years: number;
  level: string;
  is_primary?: boolean;
}>) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) throw new Error("Unauthorized");

  // First, clear existing non-primary skills or all if re-running
  // For simplicity in onboarding, we'll replace them
  await supabase.from("user_skills").delete().eq("user_id", user.id);

  const skillsToInsert = skills.map(s => ({
    user_id: user.id,
    skill_slug: s.slug,
    years_experience: s.years,
    proficiency_level: s.level,
    is_primary: s.is_primary || false
  }));

  const { error } = await supabase.from("user_skills").insert(skillsToInsert);

  if (error) throw error;
}

export async function saveProjects(projects: Array<{
  title: string;
  description: string;
  url?: string;
}>) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) throw new Error("Unauthorized");

  // Replace projects for simplification during onboarding
  await supabase.from("projects").delete().eq("user_id", user.id);

  const projectsToInsert = projects.map(p => ({
    user_id: user.id,
    title: p.title,
    description: p.description,
    url: p.url
  }));

  const { error } = await supabase.from("projects").insert(projectsToInsert);
  if (error) throw error;
}

export async function finalizeProfile(data: {
  hourly_rate: number;
  bio: string;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) throw new Error("Unauthorized");

  const { error } = await supabase
    .from("profiles")
    .update({
      hourly_rate: data.hourly_rate,
      bio: data.bio,
      onboarding_completed: true,
      updated_at: new Date().toISOString(),
    })
    .eq("id", user.id);

  if (error) throw error;
  
  revalidatePath(`/u/${user.id}`); // Clear cache for profile
}

export async function goLive() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) throw new Error("Unauthorized");

  const { error } = await supabase
    .from("profiles")
    .update({
      onboarding_completed: true,
      updated_at: new Date().toISOString(),
    })
    .eq("id", user.id);

  if (error) throw error;
  
  revalidatePath("/dashboard");
}
