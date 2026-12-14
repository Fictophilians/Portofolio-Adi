import { useEffect, useState } from "react";
import type { Project } from "./data/projects";

export interface RepoMeta {
  language: string | null;
  stars: number;
  pushedAt: string;
}

export function repoUrl(p: Project) {
  return p.repo ?? `https://github.com/${p.slug}`;
}

/** Enrich curated projects with live GitHub metadata; static data is the fallback. */
export function useProjectMeta(list: Project[]) {
  const [meta, setMeta] = useState<Record<string, RepoMeta>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const results = await Promise.allSettled(
        list.map(async (p) => {
          const res = await fetch(`https://api.github.com/repos/${p.slug}`, {
            headers: { Accept: "application/vnd.github+json" },
          });
          if (!res.ok) throw new Error(String(res.status));
          const j = (await res.json()) as {
            language: string | null;
            stargazers_count: number;
            pushed_at: string;
          };
          return [p.slug, { language: j.language, stars: j.stargazers_count, pushedAt: j.pushed_at }] as const;
        }),
      );
      if (cancelled) return;
      const next: Record<string, RepoMeta> = {};
      for (const r of results) {
        if (r.status === "fulfilled") next[r.value[0]] = r.value[1];
      }
      setMeta(next);
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
    // curated list is a module constant
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { meta, loading };
}
