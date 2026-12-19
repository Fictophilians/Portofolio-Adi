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

export const META_CACHE_PREFIX = "portfolio:gh-meta:v1:";
export const META_CACHE_TTL_MS = 60 * 60 * 1000;

interface CacheEntry {
  meta: RepoMeta;
  expiresAt: number;
}

export function parseCachedMeta(raw: string | null, now: number): RepoMeta | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<CacheEntry> | null;
    if (!parsed || typeof parsed.expiresAt !== "number" || parsed.expiresAt <= now) return null;
    const meta = parsed.meta;
    if (!meta || typeof meta !== "object") return null;
    if (!(typeof meta.language === "string" || meta.language === null)) return null;
    if (typeof meta.stars !== "number" || typeof meta.pushedAt !== "string") return null;
    return meta;
  } catch {
    return null;
  }
}

export function serializeCachedMeta(
  meta: RepoMeta,
  now: number,
  ttl: number = META_CACHE_TTL_MS,
): string {
  const entry: CacheEntry = { meta, expiresAt: now + ttl };
  return JSON.stringify(entry);
}

function readCachedMeta(slug: string, now: number): RepoMeta | null {
  try {
    return parseCachedMeta(window.sessionStorage.getItem(META_CACHE_PREFIX + slug), now);
  } catch {
    return null;
  }
}

function writeCachedMeta(slug: string, meta: RepoMeta, now: number) {
  try {
    window.sessionStorage.setItem(META_CACHE_PREFIX + slug, serializeCachedMeta(meta, now));
  } catch {
    /* storage unavailable (private mode); metadata still renders uncached */
  }
}

/** Enrich curated projects with live GitHub metadata; static data is the fallback. */
export function useProjectMeta(list: Project[]) {
  const [meta, setMeta] = useState<Record<string, RepoMeta>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const now = Date.now();
      const next: Record<string, RepoMeta> = {};
      const missing: Project[] = [];

      for (const project of list) {
        const cached = readCachedMeta(project.slug, now);
        if (cached) next[project.slug] = cached;
        else missing.push(project);
      }

      const results = await Promise.allSettled(
        missing.map(async (p) => {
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
      for (const r of results) {
        if (r.status === "fulfilled") {
          next[r.value[0]] = r.value[1];
          writeCachedMeta(r.value[0], r.value[1], now);
        }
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
