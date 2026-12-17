import { BadgeCheck, Clock3, ExternalLink } from "lucide-react";
import { useI18n } from "../i18n";
import { certifications, certificationTargets } from "../data/certifications";
import { Reveal, SectionHeading } from "./motion/Reveal";
import LangFade from "./ui/LangFade";

const certImages = import.meta.glob("../assets/sertifikat_*.webp", { eager: true, import: "default" }) as Record<
  string,
  string
>;
const certImage = (file?: string) => (file ? certImages[`../assets/${file}`] : undefined);

export default function Certifications() {
  const { t, lang } = useI18n();

  return (
    <section id="certifications" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14 sm:px-6 sm:py-20">
      <SectionHeading method="GET" path="/certifications" subtitle={t("certs.subtitle")} />

      <div className="mt-8 space-y-4 sm:mt-10">
        {certifications.map((c, i) => {
          const img = certImage(c.image);
          return (
            <Reveal key={`${c.issuer}-${c.title}`} delay={i * 0.08}>
              <article className="grid gap-5 rounded-lg border border-surface-border bg-surface-card p-5 transition-colors duration-200 hover:border-primary/40 sm:grid-cols-[240px_1fr] sm:p-6">
                {img ? (
                  <img
                    src={img}
                    alt={`${c.title} — ${c.issuer}`}
                    loading="lazy"
                    className="w-full rounded-md border border-surface-border object-cover"
                  />
                ) : (
                  <div className="flex h-36 items-center justify-center rounded-md border border-dashed border-surface-border bg-bg-base font-mono text-xs uppercase tracking-[0.08em] text-text-muted sm:h-full">
                    {c.issuer}
                  </div>
                )}

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-sm border border-success/40 bg-success/10 px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-success">
                      <BadgeCheck size={13} aria-hidden="true" />
                      <LangFade text={t("certs.completed")} />
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-text-muted">
                      {c.category}
                      {c.year ? ` · ${c.year}` : ""}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-text-main">{c.title}</h3>
                  <p className="mt-1 font-mono text-sm text-text-muted">{c.issuer}</p>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-text-muted">
                    <LangFade text={c.context[lang]} />
                  </p>

                  {c.link ? (
                    <a
                      href={c.link}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="mt-4 inline-flex min-h-10 items-center gap-1.5 font-mono text-sm font-medium text-primary underline-offset-4 hover:underline"
                    >
                      <BadgeCheck size={15} aria-hidden="true" />
                      {t("certs.verify")}
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>

      <Reveal className="mt-10">
        <h3 className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-text-muted">
          <span className="text-success">PENDING</span> /certificates
        </h3>
        <p className="mt-2 max-w-2xl text-sm text-text-muted">{t("certs.inProgressNote")}</p>
        <ul className="mt-4 flex flex-wrap gap-2.5">
          {certificationTargets.map((c) => (
            <li
              key={`${c.issuer}-${c.title}`}
              className="inline-flex items-center gap-2 rounded-sm border border-dashed border-surface-border bg-surface-card px-3.5 py-2 text-sm text-text-muted"
            >
              <Clock3 size={14} aria-hidden="true" className="text-primary" />
              <span>
                {c.title} <span className="font-mono text-xs">· {c.issuer}</span>
              </span>
            </li>
          ))}
        </ul>
        <p className="sr-only">{t("certs.inProgress")}</p>
      </Reveal>
    </section>
  );
}
