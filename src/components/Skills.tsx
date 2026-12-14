import type { ComponentType } from "react";
import { Database, Hammer, MonitorSmartphone, Server } from "lucide-react";
import { useI18n } from "../i18n";
import { skillCategories } from "../data/skills";
import TechIcon from "./ui/TechIcon";
import { Reveal, SectionHeading } from "./motion/Reveal";

const ICONS: Record<string, ComponentType<{ size?: number; className?: string }>> = {
  backend: Server,
  frontend: MonitorSmartphone,
  database: Database,
  tools: Hammer,
};

export default function Skills() {
  const { t, lang } = useI18n();

  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14 sm:px-6 sm:py-20">
      <SectionHeading method="GET" path="/skills" subtitle={t("skills.subtitle")} />

      <div className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2">
        {skillCategories.map((cat, i) => {
          const Icon = ICONS[cat.id] ?? Hammer;
          return (
            <Reveal key={cat.id} delay={Math.min(i * 0.08, 0.24)}>
              <article className="h-full rounded-lg border border-surface-border bg-surface-card p-6 transition-colors duration-200 hover:border-primary/40">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-md bg-accent-soft text-primary">
                    <Icon size={17} aria-hidden="true" />
                  </span>
                  <h3 className="font-mono text-sm font-medium uppercase tracking-[0.08em] text-text-main">
                    {cat.title[lang]}
                  </h3>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label={cat.title[lang]}>
                  {cat.skills.map((s) => (
                    <li
                      key={s}
                      className="inline-flex items-center gap-1.5 rounded-sm border border-surface-border bg-bg-base px-2.5 py-1.5 font-mono text-[13px] text-text-main transition-colors duration-200 hover:border-primary/50"
                    >
                      <TechIcon name={s} />
                      {s}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
