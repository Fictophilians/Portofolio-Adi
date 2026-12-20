import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Search, Star, Users } from "lucide-react";
import { useI18n } from "../i18n";
import { projects, type Project } from "../data/projects";
import { repoUrl, useProjectMeta, type RepoMeta } from "../github";
import TechIcon from "./ui/TechIcon";
import LangFade from "./ui/LangFade";
import { Reveal, SectionHeading } from "./motion/Reveal";

function ProjectCard({ project, index, meta }: { project: Project; index: number; meta?: RepoMeta }) {
  const { t, lang } = useI18n();
  const url = repoUrl(project);
  const updated = meta?.pushedAt ? meta.pushedAt.slice(0, 10) : null;

  return (
    <Reveal delay={Math.min(index * 0.06, 0.3)} className="h-full min-w-0">
      <article className="group relative flex h-full min-w-0 flex-col rounded-lg border border-surface-border bg-surface-card p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-[0_10px_28px_rgba(20,22,26,0.08)] has-[a:focus-visible]:border-primary has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-primary">
        <div className="flex items-center justify-between gap-3 font-mono text-xs text-text-muted">
          <span className="min-w-0 truncate">
            <span className="tabular-nums text-primary">{String(index + 1).padStart(2, "0")}</span>
            <span aria-hidden="true"> — </span>
            {project.slug}
          </span>
          <ArrowUpRight
            size={17}
            aria-hidden="true"
            className="shrink-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
          />
        </div>

        <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-text-main">
          <a
            href={url}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-block min-h-6 after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none"
          >
            {project.name}
            <span className="sr-only">
              {" "}
              — {lang === "id" ? "buka repositori GitHub" : "open GitHub repository"}
            </span>
          </a>
        </h3>

        <div className="mt-1.5 flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-text-muted">
          {project.featured ? <span className="text-primary">{t("projects.featured")}</span> : null}
          {project.collaboration ? (
            <span className="inline-flex items-center gap-1">
              <Users size={12} aria-hidden="true" />
              {t("projects.collaboration")}
            </span>
          ) : null}
          {meta?.language ? <span>{meta.language}</span> : null}
          {typeof meta?.stars === "number" && meta.stars > 0 ? (
            <span className="inline-flex items-center gap-1">
              <Star size={12} aria-hidden="true" />
              {meta.stars} {t("projects.star")}
            </span>
          ) : null}
          {updated ? <span className="tabular-nums">{updated}</span> : null}
        </div>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-text-muted">
        <LangFade text={project.description[lang]} />
      </p>

        <ul className="mt-5 flex flex-wrap gap-1.5 border-t border-surface-border pt-4" aria-label={`${project.name} stack`}>
          {project.stack.map((s) => (
            <li
              key={s}
              className="inline-flex items-center gap-1.5 rounded-sm border border-surface-border bg-bg-base px-2.5 py-1 font-mono text-xs text-text-main"
            >
              <TechIcon name={s} size={13} />
              {s}
            </li>
          ))}
        </ul>
      </article>
    </Reveal>
  );
}

export default function Projects() {
  const { t, lang } = useI18n();
  const { meta, loading } = useProjectMeta(projects);
  const [selected, setSelected] = useState<string[]>([]);
  const [query, setQuery] = useState("");
  const [sortMode, setSortMode] = useState<"updated" | "name" | "stars">("updated");
  const searchRef = useRef<HTMLInputElement>(null);

  // "/" jumps to project search from anywhere except form fields.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName.toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select" || target?.isContentEditable) {
        return;
      }
      e.preventDefault();
      searchRef.current?.focus();
      searchRef.current?.select();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const stacks = [...new Set(projects.flatMap((p) => p.stack))];
  const normalizedQuery = query.trim().toLowerCase();
  const filtered = projects
    .map((project, index) => ({ project, index }))
    .filter(({ project }) => {
      const matchesStack =
        selected.length === 0 || project.stack.some((stack) => selected.includes(stack));
      const haystack = [project.name, project.description[lang], project.slug, ...project.stack]
        .join(" ")
        .toLowerCase();
      const matchesQuery = normalizedQuery === "" || haystack.includes(normalizedQuery);
      return matchesStack && matchesQuery;
    });

  const sorted = [...filtered].sort((a, b) => {
    if (sortMode === "name") {
      return a.project.name.localeCompare(b.project.name);
    }
    if (sortMode === "stars") {
      const byStars =
        (meta[b.project.slug]?.stars ?? 0) - (meta[a.project.slug]?.stars ?? 0);
      return byStars !== 0 ? byStars : a.index - b.index;
    }
    const pushedA = meta[a.project.slug]?.pushedAt ?? "";
    const pushedB = meta[b.project.slug]?.pushedAt ?? "";
    return pushedB.localeCompare(pushedA) || a.index - b.index;
  });

  const toggleStack = (stack: string) => {
    setSelected((prev) =>
      prev.includes(stack) ? prev.filter((s) => s !== stack) : [...prev, stack],
    );
  };

  const chipClass = (active: boolean) =>
    `inline-flex min-h-10 items-center rounded-sm border px-3 font-mono text-xs font-medium transition-all duration-200 active:scale-[0.97] ${
      active
        ? "border-primary bg-primary text-primary-contrast"
        : "border-surface-border bg-surface-card text-text-muted hover:border-primary/50 hover:text-text-main"
    }`;

  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14 sm:px-6 sm:py-20">
      <SectionHeading method="GET" path="/projects" subtitle={t("projects.subtitle")} />

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative w-full sm:max-w-sm">
        <Search
          size={16}
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
        />
        <input
          ref={searchRef}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setQuery("");
              e.currentTarget.blur();
            }
          }}
          aria-label={t("projects.searchLabel")}
          placeholder={t("projects.searchPlaceholder")}
          className="min-h-10 w-full rounded-sm border border-surface-border bg-surface-card py-2 pl-9 pr-10 font-mono text-sm text-text-main placeholder:text-text-muted"
        />
        {query === "" ? (
          <kbd
            aria-hidden="true"
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rounded border border-surface-border bg-bg-base px-1.5 py-0.5 font-mono text-xs text-text-muted"
          >
            /
          </kbd>
        ) : null}
      </div>

      <div role="group" aria-label={t("projects.sortLabel")} className="flex flex-wrap gap-2">
        {(
          [
            { value: "updated", label: t("projects.sortUpdated") },
            { value: "name", label: t("projects.sortName") },
            { value: "stars", label: t("projects.sortStars") },
          ] as const
        ).map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={sortMode === option.value}
            onClick={() => setSortMode(option.value)}
            className={chipClass(sortMode === option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
      </div>

      <div role="group" aria-label={t("projects.filterLabel")} className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          aria-pressed={selected.length === 0}
          onClick={() => setSelected([])}
          className={chipClass(selected.length === 0)}
        >
          {t("projects.filterAll")}
        </button>
        {stacks.map((stack) => (
          <button
            key={stack}
            type="button"
            aria-pressed={selected.includes(stack)}
            onClick={() => toggleStack(stack)}
            className={chipClass(selected.includes(stack))}
          >
            {stack}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-60 animate-pulse rounded-lg bg-surface-card" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <p
          role="status"
          className="mt-8 rounded-lg border border-dashed border-surface-border p-8 text-center text-sm text-text-muted sm:mt-6"
        >
          {t("projects.noResults")}
        </p>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-6 sm:grid-cols-2 lg:grid-cols-3">
          {sorted.map(({ project, index }) => (
            <ProjectCard key={project.slug} project={project} index={index} meta={meta[project.slug]} />
          ))}
        </div>
      )}
    </section>
  );
}
