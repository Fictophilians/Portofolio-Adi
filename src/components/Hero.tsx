import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { profile } from "../data/profile";
import { useI18n } from "../i18n";
import { prefersReducedMotion, useTypewriter } from "../hooks";
import IdentityCard from "./ui/IdentityCard";
import LangFade from "./ui/LangFade";

const enter = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.45, ease: "easeOut" as const },
});

export default function Hero() {
  const { t } = useI18n();
  const typed = useTypewriter(profile.roles);
  const sectionRef = useRef<HTMLElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  // Cursor spotlight over the static blueprint grid: lerped follow,
  // fine pointers only, disabled under reduced motion.
  useEffect(() => {
    const section = sectionRef.current;
    const spot = spotlightRef.current;
    if (!section || !spot) return;
    if (prefersReducedMotion() || window.matchMedia("(pointer: coarse)").matches) return;

    const target = { x: -9999, y: -9999 };
    const current = { x: -9999, y: -9999 };
    let raf = 0;

    const loop = () => {
      current.x += (target.x - current.x) * 0.16;
      current.y += (target.y - current.y) * 0.16;
      spot.style.background =
        current.x < 0
          ? "transparent"
          : `radial-gradient(520px circle at ${current.x}px ${current.y}px, rgba(37,99,235,0.13), transparent 65%)`;
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      target.x = e.clientX - rect.left;
      target.y = e.clientY - rect.top;
      if (current.x < 0) {
        current.x = target.x;
        current.y = target.y;
      }
    };
    const onLeave = () => {
      target.x = -9999;
      target.y = -9999;
      current.x = -9999;
      current.y = -9999;
      spot.style.background = "transparent";
    };

    raf = requestAnimationFrame(loop);
    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <section ref={sectionRef} id="home" className="blueprint-bg relative scroll-mt-16 overflow-hidden border-b border-surface-border">
      <div ref={spotlightRef} aria-hidden="true" className="pointer-events-none absolute inset-0" />
      <div className="relative mx-auto flex min-h-[calc(100vh-64px)] max-w-6xl items-center px-4 py-14 sm:px-6 sm:py-20">
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div className="text-left">
            <motion.p {...enter(0.05)} className="font-mono text-sm text-text-muted">
              <span className="text-success" aria-hidden="true">$</span>{" "}
              <span className="text-primary">{t("hero.prompt")}</span>
              <span className="ml-1 inline-block h-4 w-[7px] animate-pulse bg-text-main align-middle" aria-hidden="true" />
            </motion.p>

            <motion.h1
              {...enter(0.12)}
              className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight text-text-main sm:text-6xl"
            >
              {profile.name}
            </motion.h1>

            <motion.p
              {...enter(0.2)}
              className="mt-4 h-7 font-mono text-base text-primary"
            >
              <span className="sr-only">{profile.roles.join(", ")}</span>
              <span aria-hidden="true">
                <span className="text-text-muted">&gt; </span>
                {typed}
              </span>
              <span className="ml-0.5 inline-block h-4 w-[7px] animate-pulse bg-primary align-middle" aria-hidden="true" />
            </motion.p>

            <motion.p {...enter(0.28)} className="mt-6 max-w-xl text-base leading-relaxed text-text-muted sm:text-lg">
              <LangFade text={t("hero.tagline")} />
            </motion.p>

            <motion.div {...enter(0.36)} className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex min-h-11 items-center rounded-md bg-primary px-5 py-3 font-mono text-sm font-medium text-primary-contrast transition-all duration-200 hover:-translate-y-px active:scale-[0.98]"
              >
                <span aria-hidden="true" className="mr-1.5 opacity-70">[</span>
                <LangFade text={t("hero.viewProjects")} />
                <span aria-hidden="true" className="ml-1.5 opacity-70">]</span>
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-11 items-center rounded-md border border-surface-border bg-surface-card px-5 py-3 font-mono text-sm font-medium text-text-main transition-all duration-200 hover:border-primary/50 hover:text-primary active:scale-[0.98]"
              >
                <span aria-hidden="true" className="mr-1.5 opacity-70">[</span>
                <LangFade text={t("hero.contactMe")} />
                <span aria-hidden="true" className="ml-1.5 opacity-70">]</span>
              </a>
            </motion.div>

            <motion.p {...enter(0.44)} className="mt-8 font-mono text-xs uppercase tracking-[0.08em] text-text-muted">
              {profile.location} · <LangFade text={t("hero.statusFull")} />
            </motion.p>
          </div>

          <motion.div {...enter(0.2)} className="mx-auto w-full max-w-[380px] lg:mx-0">
            <IdentityCard status={t("hero.statusShort")} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
