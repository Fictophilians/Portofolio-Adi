export interface SkillCategory {
  id: string;
  title: { id: string; en: string };
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "backend",
    title: { id: "Backend", en: "Backend" },
    skills: ["Node.js", "Express", "REST API", "JWT Auth", "Prisma ORM"],
  },
  {
    id: "frontend",
    title: { id: "Frontend & Mobile", en: "Frontend & Mobile" },
    skills: ["TypeScript", "React", "Next.js", "Flutter", "Dart", "Svelte", "Tailwind CSS"],
  },
  {
    id: "database",
    title: { id: "Database", en: "Databases" },
    skills: ["PostgreSQL", "MySQL", "Supabase"],
  },
  {
    id: "tools",
    title: { id: "Tools & Deploy", en: "Tools & Deploy" },
    skills: ["Git & GitHub", "Vercel", "Netlify", "Cloudinary", "Postman", "Figma"],
  },
];
