import fs from "fs";
import path from "path";

export interface Skill {
  slug: string;
  name: string;
  description: string;
  icon?: string;
  parent?: string;
  aliases?: string[];
}

export interface SkillCategory {
  category: string;
  slug: string;
  skills: Skill[];
}

export function getAllSkills(): SkillCategory[] {
  const skillsDir = path.join(process.cwd(), "data", "skills");
  const files = fs.readdirSync(skillsDir).filter((file) => file.endsWith(".json"));

  return files.map((file) => {
    const rawData = fs.readFileSync(path.join(skillsDir, file), "utf8");
    return JSON.parse(rawData);
  });
}
