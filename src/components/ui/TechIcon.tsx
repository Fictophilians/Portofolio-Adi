import { ArrowLeftRight, type LucideIcon } from "lucide-react";
import {
  siCloudinary,
  siCss,
  siDart,
  siExpress,
  siFigma,
  siFlutter,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siJsonwebtokens,
  siMysql,
  siNetlify,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPostman,
  siPrisma,
  siReact,
  siSupabase,
  siSvelte,
  siTailwindcss,
  siTypescript,
  siVercel,
  type SimpleIcon,
} from "simple-icons";
import { useTheme } from "../../theme";

/** Brand marks that are near-black and would vanish on the dark canvas. */
const DARK_MONO = new Set(["Next.js", "Express", "Vercel", "GitHub", "JWT Auth", "JWT", "Netlify"]);

const BRAND: Record<string, SimpleIcon> = {
  react: siReact,
  typescript: siTypescript,
  javascript: siJavascript,
  "node.js": siNodedotjs,
  express: siExpress,
  "next.js": siNextdotjs,
  "tailwind css": siTailwindcss,
  dart: siDart,
  flutter: siFlutter,
  svelte: siSvelte,
  postgresql: siPostgresql,
  mysql: siMysql,
  supabase: siSupabase,
  prisma: siPrisma,
  "prisma orm": siPrisma,
  git: siGit,
  "git & github": siGit,
  github: siGithub,
  vercel: siVercel,
  netlify: siNetlify,
  cloudinary: siCloudinary,
  postman: siPostman,
  figma: siFigma,
  html: siHtml5,
  css: siCss,
  "jwt auth": siJsonwebtokens,
  jwt: siJsonwebtokens,
};

const GENERIC: Record<string, LucideIcon> = {
  "rest api": ArrowLeftRight,
};

export const BRAND_ICONS = BRAND;
export const GENERIC_ICONS = GENERIC;

/** Brand logo shown beside a tech-stack pill label. Decorative; the text carries the name. */
export default function TechIcon({ name, size = 14 }: { name: string; size?: number }) {
  const { theme } = useTheme();
  const key = name.trim().toLowerCase();
  const icon = BRAND[key];

  if (!icon) {
    const Fallback = GENERIC[key] ?? ArrowLeftRight;
    return <Fallback size={size} aria-hidden="true" className="shrink-0 text-primary" />;
  }

  const fill = theme === "dark" && DARK_MONO.has(name) ? "#F2F3F5" : `#${icon.hex}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill}
      aria-hidden="true"
      focusable="false"
      className="shrink-0"
    >
      <path d={icon.path} />
    </svg>
  );
}
