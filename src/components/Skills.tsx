import { Database, Hammer, MonitorSmartphone, Server, type LucideIcon } from "lucide-react";
import { useI18n } from "../i18n";
import { skillCategories } from "../data/skills";
import LangTitle from "./ui/LangTitle";
import { RevealItem, RevealStagger, SectionHeading } from "./motion/Reveal";

const ICONS: Record<string, LucideIcon> = {
  backend: Server,
  frontend: MonitorSmartphone,
  database: Database,
  tools: Hammer,
};

export default function Skills() {
  const { t, lang } = useI18n();
  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14 sm:px-6 sm:py-20">
      <SectionHeading overline="Skills" title={<LangTitle k="skills.title" />} subtitle={t("skills.subtitle")} />

      <RevealStagger className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2">
        {skillCategories.map((cat) => {
          const Icon = ICONS[cat.id] ?? Hammer;
          return (
            <RevealItem key={cat.id}>
              <article className="h-full rounded-2xl border border-surface-border bg-surface-card p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_8px_24px_rgba(20,20,25,0.08)]">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-soft text-primary">
                    <Icon size={19} aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-lg font-semibold tracking-tight text-text-main">
                    {cat.title[lang]}
                  </h3>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label={cat.title[lang]}>
                  {cat.skills.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-surface-border bg-bg-base px-3 py-1.5 text-sm font-medium text-text-main transition-colors duration-200 hover:border-primary/50 hover:text-primary"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </article>
            </RevealItem>
          );
        })}
      </RevealStagger>
    </section>
  );
}
