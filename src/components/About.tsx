import { GraduationCap } from "lucide-react";
import { useI18n } from "../i18n";
import { Reveal, SectionHeading } from "./motion/Reveal";
import LangFade from "./ui/LangFade";
import { profile } from "../data/profile";

export default function About() {
  const { t } = useI18n();

  const rows = [
    { label: t("about.fieldName"), value: profile.name, fadeValue: false },
    { label: t("about.fieldLocation"), value: profile.location, fadeValue: false },
    { label: t("about.fieldStatus"), value: t("about.statusValue"), fadeValue: true },
    { label: t("about.fieldFocus"), value: profile.focus, fadeValue: false },
  ];

  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14 sm:px-6 sm:py-20">
      <SectionHeading method="GET" path="/about" />

      <div className="mt-8 grid gap-8 sm:mt-10 lg:grid-cols-[1fr_340px] lg:gap-12">
        <Reveal>
          <div className="space-y-5 text-base leading-relaxed text-text-muted sm:text-lg">
            <p>
              <LangFade text={t("about.p1")} />
            </p>
            <p>
              <LangFade text={t("about.p2")} />
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-lg border border-surface-border bg-surface-card">
            <dl>
              {rows.map((row, i) => (
                <div
                  key={row.label}
                  className={`px-6 py-4 ${i > 0 ? "border-t border-surface-border" : ""}`}
                >
                  <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-text-muted">
                    <LangFade text={row.label} />
                  </dt>
                  <dd className="mt-1.5 text-base font-medium leading-snug text-text-main">
                    {row.fadeValue ? <LangFade text={row.value} /> : row.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="flex items-start gap-2 border-t border-surface-border px-6 py-4 text-sm text-text-muted">
              <GraduationCap size={17} aria-hidden="true" className="mt-0.5 shrink-0 text-primary" />
              <LangFade text={t("about.school")} />
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
