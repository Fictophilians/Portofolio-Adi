import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { profile } from "../data/profile";
import { useI18n } from "../i18n";
import { useIsMobile, useTypewriter } from "../hooks";
import FoldText from "./ui/FoldText";
import InteractiveGrid from "./ui/InteractiveGrid";
import ProfileCard from "./ui/ProfileCard";

export default function Hero() {
  const { t, lang } = useI18n();
  const typed = useTypewriter(profile.roles);
  const ref = useRef<HTMLElement>(null);
  const isMobile = useIsMobile();

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, isMobile ? 0 : 110]);
  const orbY = useTransform(scrollYProgress, [0, 1], [0, isMobile ? 0 : -70]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, isMobile ? 1 : 0]);

  return (
    <section
      ref={ref}
      id="home"
      className="relative mx-auto flex min-h-[calc(100vh-64px)] max-w-6xl items-center overflow-hidden px-4 py-10 sm:px-6 sm:py-20"
    >
      <InteractiveGrid cellSize={isMobile ? 60 : 44} className="opacity-80 [mask-image:radial-gradient(80%_70%_at_50%_45%,white,transparent)]" />

      <motion.div
        style={{ y: orbY }}
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl sm:h-96 sm:w-96"
      />

      <motion.div
        style={{ y, opacity }}
        className="relative grid w-full grid-cols-1 items-center gap-10 text-center sm:gap-16 lg:grid-cols-2 lg:gap-24 lg:text-left"
      >
        <div>
          <motion.h1
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="font-display text-5xl font-semibold tracking-tight text-text-main sm:text-6xl"
          >
            {profile.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-3 h-7 font-mono text-base text-primary"
            aria-label={profile.roles.join(", ")}
          >
            <span aria-hidden="true">{typed}</span>
            <span className="ml-0.5 inline-block h-4 w-[2px] animate-pulse bg-text-main align-middle" aria-hidden="true" />
          </motion.p>

          <motion.p
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.5 }}
            className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-text-muted sm:mt-6 sm:text-lg lg:mx-0"
          >
            <FoldText key={lang} text={t("hero.tagline")} />
          </motion.p>

          <motion.div
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.65, duration: 0.5 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:mt-10 sm:gap-4 lg:justify-start"
          >
            <a
              href="#projects"
              className="inline-flex min-h-11 touch-manipulation items-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-contrast transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(21,96,189,0.28)] active:scale-[0.98]"
            >
              {t("hero.viewProjects")}
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-11 touch-manipulation items-center rounded-full border border-surface-border bg-surface-card px-6 py-3 text-sm font-medium text-text-main transition-all duration-200 hover:bg-accent-soft active:scale-[0.98]"
            >
              {t("hero.contactMe")}
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.85 }}
            className="mt-8 font-mono text-xs uppercase tracking-[0.08em] text-text-muted sm:mt-12"
          >
            {profile.location} · {t("hero.statusFull")}
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.25, duration: 0.65, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-[340px] sm:max-w-md"
        >
          <ProfileCard
            avatarUrl={profile.avatarUrl}
            name={profile.name}
            title={profile.roles[1]}
            handle={profile.username}
            status={t("hero.statusShort")}
            location={profile.location}
            contactText={t("profile.contact")}
          />
        </motion.div>
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-text-muted sm:block"
        title={t("hero.scroll")}
      >
        <ArrowDown size={20} />
      </motion.div>
    </section>
  );
}
