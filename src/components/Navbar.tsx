import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useI18n, type DictKey } from "../i18n";
import { useTheme } from "../theme";
import LangFade from "./ui/LangFade";

const LINKS: { href: string; path: string; key: DictKey }[] = [
  { href: "#about", path: "/about", key: "nav.about" },
  { href: "#projects", path: "/projects", key: "nav.projects" },
  { href: "#skills", path: "/skills", key: "nav.skills" },
  { href: "#certifications", path: "/certifications", key: "nav.certifications" },
  { href: "#contact", path: "/contact", key: "nav.contact" },
];

export default function Navbar() {
  const { t, lang, setLang } = useI18n();
  const { theme, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }

      // Active section = the last linked section whose top has passed the
      // header. Deterministic at any scroll stop, unlike a narrow
      // intersection band that can leave a stale section highlighted.
      const probe = 96;
      let current: string | null = null;
      for (const link of LINKS) {
        const el = document.getElementById(link.href.slice(1));
        if (el && el.getBoundingClientRect().top <= probe) current = el.id;
      }
      // Near the page bottom the last section may never reach the probe
      // line on short viewports; treat the end of the page as its section.
      const doc = document.documentElement;
      if (window.scrollY + window.innerHeight >= doc.scrollHeight - 4) {
        current = LINKS[LINKS.length - 1].href.slice(1);
      }
      setActiveId(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Close the mobile panel first, then scroll explicitly. Native anchor jumps
  // racing the exit animation can be cancelled by scroll anchoring on mobile.
  const goToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setOpen(false);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(() => {
      document.getElementById(href.slice(1))?.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "start",
      });
      window.history.pushState(null, "", href);
    }, 210);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${
        scrolled ? "border-surface-border bg-bg-base/90 backdrop-blur-md" : "border-surface-border/60 bg-bg-base/70 backdrop-blur-sm"
      }`}
    >
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:gap-3 sm:px-6">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            setOpen(false);
            const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
            window.history.replaceState(null, "", window.location.pathname);
          }}
          className="flex min-h-10 min-w-0 items-center gap-2 font-mono text-sm font-medium text-text-main"
        >
          <span className="shrink-0 text-success" aria-hidden="true">●</span>
          <span className="truncate">
            Adi Setio<span aria-hidden="true" className="hidden text-text-muted sm:inline">:~$</span>
          </span>
          <span className="hidden text-text-muted sm:inline">/portfolio</span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={activeId === l.href.slice(1) ? "location" : undefined}
              className={`relative inline-flex min-h-10 items-center rounded-md px-3 font-mono text-[13px] transition-colors duration-300 hover:bg-accent-soft hover:text-primary after:absolute after:inset-x-3 after:bottom-2 after:h-px after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100 focus-visible:after:scale-x-100 ${
                activeId === l.href.slice(1) ? "text-primary after:scale-x-100" : "text-text-muted"
              }`}
            >
              <span aria-hidden="true" className="text-primary/70">/</span>
              {l.path.slice(1)}
              <span className="sr-only"> — {t(l.key)}</span>
            </a>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <div
            role="group"
            aria-label="Language"
            className="flex items-center rounded-full border border-surface-border bg-surface-card p-1 font-mono text-xs font-medium"
          >
            {(["id", "en"] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={`relative min-h-10 min-w-10 rounded-full px-3 uppercase transition-colors duration-200 active:scale-[0.96] ${
                  lang === l ? "text-primary-contrast" : "text-text-muted hover:text-text-main"
                }`}
              >
                {lang === l && (
                  <motion.span
                    layoutId="lang-pill"
                    className="absolute inset-0 rounded-full bg-primary"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative z-10">{l}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={theme === "dark"}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            onClick={toggle}
            className="flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-md border border-surface-border bg-surface-card text-text-main transition-colors duration-200 hover:border-primary/50 hover:text-primary active:scale-[0.96]"
          >
            {theme === "dark" ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
          </button>

          <button
            ref={menuBtnRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-md border border-surface-border bg-surface-card text-text-main lg:hidden"
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <div
        ref={progressRef}
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-primary"
      />

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="overflow-hidden border-t border-surface-border bg-bg-base lg:hidden"
          >
            <div id="mobile-nav" className="max-h-[calc(100dvh-4rem)] overflow-y-auto pb-[env(safe-area-inset-bottom)]">
            <ul className="space-y-1 px-4 py-3">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    aria-current={activeId === l.href.slice(1) ? "location" : undefined}
                    onClick={(e) => goToSection(e, l.href)}
                    className={`group flex min-h-11 items-center gap-3 rounded-md px-3 font-mono text-base transition-colors duration-200 hover:bg-accent-soft ${
                      activeId === l.href.slice(1) ? "text-primary" : "text-text-main"
                    }`}
                  >
                    <span className="text-primary transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span>
                    {l.path}
                    <span className="text-sm text-text-muted">
                      — <LangFade text={t(l.key)} />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
