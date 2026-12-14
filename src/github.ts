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

export interface GithubOverview {
  publicRepos: number;
  followers: number;
  following: number;
  languages: { name: string; count: number }[];
  /** ISO date string (YYYY-MM-DD) -> event count. From public events. */
  activity: Record<string, number>;
}

export function useGithubOverview(username: string) {
  const [data, setData] = useState<GithubOverview | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [userRes, reposRes, eventsRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`),
          fetch(`https://api.github.com/users/${username}/repos?per_page=100`),
          fetch(`https://api.github.com/users/${username}/events/public?per_page=100&page=1`),
        ]);
        if (!userRes.ok) throw new Error("user fetch failed");
        const user = (await userRes.json()) as {
          public_repos: number;
          followers: number;
          following: number;
        };

        const langCounts = new Map<string, number>();
        if (reposRes.ok) {
          const repos = (await reposRes.json()) as { language: string | null }[];
          for (const r of repos) {
            if (r.language) langCounts.set(r.language, (langCounts.get(r.language) ?? 0) + 1);
          }
        }

        const activity: Record<string, number> = {};
        if (eventsRes.ok) {
          const events = (await eventsRes.json()) as { created_at: string }[];
          for (const e of events) {
            const day = e.created_at.slice(0, 10);
            activity[day] = (activity[day] ?? 0) + 1;
          }
        }

        if (cancelled) return;
        setData({
          publicRepos: user.public_repos,
          followers: user.followers,
          following: user.following,
          languages: [...langCounts.entries()]
            .map(([name, count]) => ({ name, count }))
            .sort((a, b) => b.count - a.count)
            .slice(0, 5),
          activity,
        });
      } catch {
        if (!cancelled) setData(null);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [username]);

  return { data, loading };
}
