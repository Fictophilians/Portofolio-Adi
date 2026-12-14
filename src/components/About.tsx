import { GraduationCap } from "lucide-react";
import { useI18n } from "../i18n";
import LangTitle from "./ui/LangTitle";
import { RevealStagger, RevealItem, SectionHeading } from "./motion/Reveal";
import { profile } from "../data/profile";

export default function About() {
  const { t } = useI18n();
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14 sm:px-6 sm:py-20">
      <SectionHeading overline="About" title={<LangTitle k="about.title" />} />

      <RevealStagger className="mt-8 grid gap-8 sm:mt-10 lg:grid-cols-[1fr_320px] lg:gap-12">
        <RevealItem>
          <div className="space-y-5 text-base leading-relaxed text-text-muted sm:text-lg">
            <p>{t("about.p1")}</p>
            <p>{t("about.p2")}</p>
          </div>
        </RevealItem>
        <RevealItem>
          <div className="rounded-2xl border border-surface-border bg-surface-card p-6">
            <GraduationCap size={22} className="text-primary" aria-hidden="true" />
            <p className="mt-4 text-base font-medium leading-relaxed text-text-main">{t("about.school")}</p>
            <p className="mt-2 font-mono text-xs uppercase tracking-[0.08em] text-text-muted">
              {profile.location}
            </p>
            <div className="mt-5 flex flex-wrap gap-2 border-t border-surface-border pt-5">
              {["Node.js", "TypeScript", "Flutter"].map((s) => (
                <span
                  key={s}
                  className="rounded-full bg-accent-soft px-3 py-1.5 text-sm font-medium text-text-main"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </RevealItem>
      </RevealStagger>
    </section>
  );
}
