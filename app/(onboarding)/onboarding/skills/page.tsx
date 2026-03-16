import { getAllSkills } from "@/lib/skills";
import SkillsWizard from "@/components/onboarding/SkillsWizard";

export const metadata = {
  title: "Skills — Craftd Onboarding",
};

export default function SkillsPage() {
  const categories = getAllSkills();

  return (
    <div className="w-full">
      <SkillsWizard categories={categories} />
    </div>
  );
}
