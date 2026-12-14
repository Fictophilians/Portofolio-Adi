import { useMemo } from "react";
import { Github } from "lucide-react";
import { useI18n } from "../i18n";
import { useGithubOverview } from "../github";
import { profile } from "../data/profile";
import LangTitle from "./ui/LangTitle";
import { Reveal, SectionHeading } from "./motion/Reveal";

function level(count: number) {
  if (count <= 0) return 0;
  if (count === 1) return 1;
  if (count <= 3) return 2;
  if (count <= 6) return 3;
  return 4;
}

const LEVEL_BG = [
  "bg-accent-soft",
  "bg-primary/35",
  "bg-primary/55",
  "bg-primary/80",
  "bg-primary",
];

function Heatmap({ activity }: { activity: Record<string, number> }) {
  const { t } = useI18n();
  const weeks = useMemo(() => {
    const cols: { date: string; count: number }[][] = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    // Align to Sunday-start weeks, 26 columns ending today.
    const start = new Date(today);
    start.setDate(today.getDate() - today.getDay() - 25 * 7);
    for (let w = 0; w < 26; w++) {
      const col: { date: string; count: number }[] = [];
      for (let d = 0; d < 7; d++) {
        const day = new Date(start);
        day.setDate(start.getDate() + w * 7 + d);
        const key = day.toISOString().slice(0, 10);
        col.push({ date: key, count: day > today ? -1 : activity[key] ?? 0 });
      }
      cols.push(col);
    }
    return cols;
  }, [activity]);

  return (
    <div>
      <div className="flex gap-[3px] overflow-x-auto pb-1" role="img" aria-label={t("github.activity")}>
        {weeks.map((col, wi) => (
          <div key={wi} className="flex shrink-0 flex-col gap-[3px]">
            {col.map((cell) =>
              cell.count < 0 ? (
                <span key={cell.date} className="h-[11px] w-[11px]" aria-hidden="true" />
              ) : (
                <span
                  key={cell.date}
                  title={`${cell.date}: ${cell.count}`}
                  className={`h-[11px] w-[11px] rounded-[3px] ${LEVEL_BG[level(cell.count)]}`}
                />
              ),
            )}
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center justify-end gap-1.5 font-mono text-[11px] text-text-muted">
        <span>{t("github.less")}</span>
        {LEVEL_BG.map((bg, i) => (
          <span key={i} className={`h-[11px] w-[11px] rounded-[3px] ${bg}`} aria-hidden="true" />
        ))}
        <span>{t("github.more")}</span>
      </div>
    </div>
  );
}

export default function GithubStats() {
  const { t } = useI18n();
  const { data, loading } = useGithubOverview(profile.username);
  const maxLang = data?.languages.reduce((m, l) => Math.max(m, l.count), 0) ?? 1;

  return (
    <section id="github" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14 sm:px-6 sm:py-20">
      <SectionHeading overline="GitHub" title={<LangTitle k="github.title" />} subtitle={t("github.subtitle")} />

      <Reveal className="mt-8 sm:mt-10">
        <div className="rounded-2xl border border-surface-border bg-surface-card p-6 sm:p-8" aria-busy={loading}>
          {loading ? (
            <div className="space-y-4" aria-hidden="true">
              <div className="h-8 w-48 animate-pulse rounded bg-accent-soft" />
              <div className="h-32 animate-pulse rounded bg-accent-soft" />
            </div>
          ) : data ? (
            <>
              <div className="grid grid-cols-3 divide-x divide-surface-border">
                {[
                  { label: t("github.publicRepos"), value: data.publicRepos },
                  { label: t("github.followers"), value: data.followers },
                  { label: t("github.following"), value: data.following },
                ].map((s) => (
                  <div key={s.label} className="px-3 text-center first:pl-0 sm:px-6">
                    <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-text-muted">{s.label}</p>
                    <p className="mt-1 font-display text-2xl font-semibold tabular-nums text-text-main sm:text-3xl">
                      {s.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 grid gap-8 border-t border-surface-border pt-8 lg:grid-cols-[1fr_280px]">
                <div>
                  <h3 className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-text-muted">
                    {t("github.activity")}
                  </h3>
                  <div className="mt-4">
                    <Heatmap activity={data.activity} />
                  </div>
                </div>
                <div>
                  <h3 className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-text-muted">
                    {t("github.languages")}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {data.languages.map((l) => (
                      <li key={l.name}>
                        <div className="flex items-baseline justify-between text-sm">
                          <span className="font-medium text-text-main">{l.name}</span>
                          <span className="font-mono text-xs tabular-nums text-text-muted">{l.count}</span>
                        </div>
                        <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-accent-soft" aria-hidden="true">
                          <div className="h-full rounded-full bg-primary" style={{ width: `${(l.count / maxLang) * 100}%` }} />
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </>
          ) : (
            <p className="text-sm text-text-muted">
              GitHub API —{" "}
              <a className="font-medium text-primary underline-offset-4 hover:underline" href={profile.github} target="_blank" rel="noreferrer noopener">
                @{profile.username}
              </a>
            </p>
          )}

          <p className="mt-8 border-t border-surface-border pt-5">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-surface-border px-4 py-2 text-sm font-medium text-text-main transition-all duration-200 hover:-translate-y-px hover:bg-accent-soft"
            >
              <Github size={16} aria-hidden="true" />
              @{profile.username}
            </a>
          </p>
        </div>
      </Reveal>
    </section>
  );
}
