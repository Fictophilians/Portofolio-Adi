import type { PointerEvent } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, GitBranch, Star, Users } from "lucide-react";
import { useI18n } from "../i18n";
import { projects, type Project } from "../data/projects";
import { repoUrl, useProjectMeta, type RepoMeta } from "../github";
import LangTitle from "./ui/LangTitle";
import { SectionHeading } from "./motion/Reveal";

function ProjectCard({ project, index, meta }: { project: Project; index: number; meta?: RepoMeta }) {
  const { t, lang } = useI18n();
  const m = meta;
  const url = repoUrl(project);

  const onMove = (e: PointerEvent<HTMLAnchorElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${((e.clientX - rect.left) / rect.width) * 100}%`);
    el.style.setProperty("--my", `${((e.clientY - rect.top) / rect.height) * 100}%`);
  };

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noreferrer noopener"
      onPointerMove={onMove}
      aria-label={`${project.name} — ${lang === "id" ? "buka repositori GitHub" : "open GitHub repository"}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.07, 0.35), ease: "easeOut" }}
      className="glow-card group relative flex h-full flex-col overflow-hidden rounded-2xl border border-surface-border bg-surface-card p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_12px_32px_rgba(20,20,25,0.10)]"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft font-display text-lg font-semibold text-primary">
          {project.name.slice(0, 1)}
        </span>
        <ArrowUpRight
          size={18}
          aria-hidden="true"
          className="text-text-muted transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
        />
      </div>

      <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-text-main">{project.name}</h3>

      <div className="mt-1.5 flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-text-muted">
        {project.featured ? <span className="text-primary">{t("projects.featured")}</span> : null}
        {project.collaboration ? (
          <span className="inline-flex items-center gap-1">
            <Users size={12} aria-hidden="true" />
            {t("projects.collaboration")}
          </span>
        ) : null}
        {m?.language ? <span>{m.language}</span> : null}
        {typeof m?.stars === "number" && m.stars > 0 ? (
          <span className="inline-flex items-center gap-1">
            <Star size={12} aria-hidden="true" />
            {m.stars} {t("projects.star")}
          </span>
        ) : null}
      </div>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-text-muted">{project.description[lang]}</p>

      <ul className="mt-5 flex flex-wrap gap-1.5 border-t border-surface-border pt-4" aria-label={`${project.name} stack`}>
        {project.stack.map((s) => (
          <li key={s} className="rounded-full bg-accent-soft px-2.5 py-1 font-mono text-[11px] font-medium text-text-main">
            {s}
          </li>
        ))}
      </ul>

      <p className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-text-muted transition-colors group-hover:text-primary">
        <GitBranch size={13} aria-hidden="true" />
        {project.slug}
      </p>
    </motion.a>
  );
}

function ProjectGridWithMeta() {
  const { meta, loading } = useProjectMeta(projects);
  if (loading) {
    return (
      <div className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-64 animate-pulse rounded-2xl bg-surface-card" />
        ))}
      </div>
    );
  }
  return (
    <div className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((p, i) => (
        <ProjectCard key={p.slug} project={p} index={i} meta={meta[p.slug]} />
      ))}
    </div>
  );
}

export default function Projects() {
  const { t } = useI18n();
  return (
    <section id="projects" className="relative mx-auto max-w-6xl scroll-mt-20 px-4 py-14 sm:px-6 sm:py-20">
      <SectionHeading
        overline="Projects"
        title={<LangTitle k="projects.title" />}
        subtitle={t("projects.subtitle")}
      />
      <ProjectGridWithMeta />
    </section>
  );
}
