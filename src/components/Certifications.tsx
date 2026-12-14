import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Award, BadgeCheck, Clock3, ExternalLink } from "lucide-react";
import { useI18n } from "../i18n";
import { certifications, certificationTargets, type Certification } from "../data/certifications";
import LangTitle from "./ui/LangTitle";
import { Reveal, SectionHeading } from "./motion/Reveal";

const certImages = import.meta.glob("../assets/sertifikat_*.webp", { eager: true, import: "default" }) as Record<
  string,
  string
>;
const certImage = (file?: string) => (file ? certImages[`../assets/${file}`] : undefined);

/** Folder-style card: papers fan out on hover/focus. Each paper links to verification when available. */
function FolderCard({ certs, index }: { certs: Certification[]; index: number }) {
  const { t, lang } = useI18n();
  const rotations = [-4, 0, 4];
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.12, ease: "easeOut" }}
      className="group relative mx-auto w-full max-w-[340px]"
    >
      <div className="relative rounded-t-xl border border-surface-border bg-accent-soft px-5 pb-3 pt-4">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-text-muted">
          {certs[0]?.category} — {certs.length} {lang === "id" ? "sertifikat" : "certificate(s)"}
        </p>
        <div className="absolute -top-3 left-5 h-4 w-20 rounded-t-lg border border-b-0 border-surface-border bg-accent-soft" aria-hidden="true" />
      </div>

      <div className="relative border border-t-0 border-surface-border bg-surface-card px-5 pb-6 pt-5">
        <div className="relative flex flex-wrap justify-center gap-4 pt-2">
          {certs.map((c, i) => {
            const img = certImage(c.image);
            const inner = (
              <>
                {img ? (
                  <img src={img} alt="" className="h-28 w-full rounded-lg border border-surface-border object-cover" loading="lazy" />
                ) : (
                  <span className="flex h-28 w-full items-center justify-center rounded-lg border border-dashed border-surface-border bg-bg-base text-primary">
                    <Award size={34} aria-hidden="true" />
                  </span>
                )}
                <span className="mt-3 block text-center">
                  <span className="block font-display text-base font-semibold leading-snug text-text-main">{c.title}</span>
                  <span className="mt-1 block font-mono text-[11px] uppercase tracking-[0.08em] text-text-muted">
                    {c.issuer} · {c.year}
                  </span>
                  <span className="mt-2 block text-xs leading-relaxed text-text-muted">{c.context[lang]}</span>
                  {c.link ? (
                    <span className="mt-3 inline-flex items-center gap-1 font-mono text-xs font-medium text-primary">
                      <BadgeCheck size={13} aria-hidden="true" />
                      {t("certs.verify")}
                      <ExternalLink size={12} aria-hidden="true" />
                    </span>
                  ) : null}
                </span>
              </>
            );
            const style = { "--r": `${rotations[i % rotations.length]}deg` } as React.CSSProperties;
            const cls =
              "cert-paper block w-44 rounded-xl border border-surface-border bg-bg-base p-3 shadow-[0_1px_2px_rgba(20,20,25,0.06)]";
            return c.link ? (
              <a key={c.title} href={c.link} target="_blank" rel="noreferrer noopener" style={style} className={cls} aria-label={`${c.title} — ${t("certs.verify")}`}>
                {inner}
              </a>
            ) : (
              <article key={c.title} style={style} className={cls} aria-label={`${c.title}, ${c.issuer}, ${c.year}`}>
                {inner}
              </article>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}

export default function Certifications() {
  const { t } = useI18n();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });

  const categories = [...new Set(certifications.map((c) => c.category))];

  return (
    <section ref={ref} id="certifications" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14 sm:px-6 sm:py-20">
      <SectionHeading
        overline="Certification & Training"
        title={<LangTitle k="certs.title" />}
        subtitle={t("certs.subtitle")}
      />

      <div className="relative mt-8 pl-4 sm:mt-10 sm:pl-6">
        <div className="absolute left-0 top-0 h-full w-px bg-surface-border" aria-hidden="true" />
        <motion.div style={{ scaleY: lineScale }} className="absolute left-0 top-0 h-full w-px origin-top bg-primary" aria-hidden="true" />

        <div className="flex flex-wrap items-start justify-center gap-x-10 gap-y-12 py-4 sm:py-6">
          {categories.map((cat, i) => (
            <FolderCard key={cat} certs={certifications.filter((c) => c.category === cat)} index={i} />
          ))}
        </div>

        <ol className="sr-only">
          {certifications.map((c) => (
            <li key={c.title}>
              {c.title} — {c.issuer} {c.year}
              {c.link ? (
                <>
                  {" "}
                  <a href={c.link} target="_blank" rel="noreferrer">
                    {t("certs.verify")}
                  </a>
                </>
              ) : null}
            </li>
          ))}
        </ol>
      </div>

      <Reveal className="mt-10">
        <h3 className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-text-muted">
          {t("certs.inProgress")}
        </h3>
        <p className="mt-2 max-w-2xl text-sm text-text-muted">{t("certs.inProgressNote")}</p>
        <ul className="mt-4 flex flex-wrap gap-2.5">
          {certificationTargets.map((c) => (
            <li
              key={`${c.issuer}-${c.title}`}
              className="inline-flex items-center gap-2 rounded-full border border-dashed border-surface-border bg-surface-card px-4 py-2 text-sm text-text-muted"
            >
              <Clock3 size={14} aria-hidden="true" className="text-primary" />
              <span>
                {c.title} <span className="text-text-muted">· {c.issuer}</span>
              </span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
