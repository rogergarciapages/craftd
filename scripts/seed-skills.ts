import fs from 'fs';
import path from 'path';
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function seedSkills() {
  const skillsDir = path.join(process.cwd(), 'data', 'skills');
  const files = fs.readdirSync(skillsDir).filter(file => file.endsWith('.json'));

  console.log(`Found ${files.length} skill files. Starting seed...`);

  for (const file of files) {
    const rawData = fs.readFileSync(path.join(skillsDir, file), 'utf8');
    const data = JSON.parse(rawData);
    const category = data.category;
    
    console.log(`Processing category: ${category}`);

    const skillsToUpsert = data.skills.map((skill: any) => ({
      slug: skill.slug,
      name: skill.name,
      category: data.slug, // Use category slug
      description: skill.description,
      icon: skill.icon,
      parent_slug: skill.parent || null,
      aliases: skill.aliases || []
    }));

    const { error } = await supabase
      .from('skills')
      .upsert(skillsToUpsert, { onConflict: 'slug' });

    if (error) {
      console.error(`Error seeding ${file}:`, error.message);
    } else {
      console.log(`Successfully seeded ${skillsToUpsert.length} skills from ${file}`);
    }
  }

  console.log('Skill seeding completed.');
}

seedSkills().catch(err => {
  console.error('Fatal error during seeding:', err);
  process.exit(1);
});
