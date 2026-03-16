"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const STEPS = [
  { id: 1, name: "Welcome", path: "/onboarding/welcome" },
  { id: 2, name: "Basics", path: "/onboarding/basics" },
  { id: 3, name: "Expertise", path: "/onboarding/expertise" },
  { id: 4, name: "Skills", path: "/onboarding/skills" },
  { id: 5, name: "Primary", path: "/onboarding/primary" },
  { id: 6, name: "Portfolio", path: "/onboarding/projects" },
  { id: 7, name: "Rate", path: "/onboarding/rate" },
  { id: 8, name: "Preview", path: "/onboarding/preview" },
];

export default function OnboardingProgressBar() {
  const pathname = usePathname();
  const currentStep = STEPS.find((step) => step.path === pathname) || STEPS[0];

  return (
    <div className="w-full bg-border h-1 fixed top-0 left-0 z-[60]">
      <div
        className="bg-accent h-full transition-all duration-500 ease-in-out"
        style={{ width: `${(currentStep.id / STEPS.length) * 100}%` }}
      />
    </div>
  );
}
