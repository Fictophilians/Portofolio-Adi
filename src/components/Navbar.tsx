import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Code2, Menu, Moon, Sun, X } from "lucide-react";
import { useI18n, type DictKey } from "../i18n";
import { useTheme } from "../theme";
import { profile } from "../data/profile";

const LINKS: { href: string; key: DictKey }[] = [
  { href: "#about", key: "nav.about" },
  { href: "#projects", key: "nav.projects" },
  { href: "#skills", key: "nav.skills" },
  { href: "#certifications", key: "nav.certifications" },
  { href: "#contact", key: "nav.contact" },
];

export default function Navbar() {
  const { t, lang, setLang } = useI18n();
  const { theme, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-surface-border bg-bg-base/85 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6"
      >
        <a href="#home" className="flex min-h-10 items-center gap-2 font-display text-lg font-semibold tracking-tight text-text-main">
          <Code2 size={22} className="text-primary" aria-hidden="true" />
          {profile.shortName}
          <span className="text-primary">.</span>
          <span className="hidden font-mono text-xs font-normal text-text-muted sm:inline">@{profile.username}</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="inline-flex min-h-10 items-center rounded-full px-3.5 text-sm font-medium text-text-muted transition-colors duration-200 hover:bg-accent-soft hover:text-text-main"
            >
              {t(l.key)}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label="Language"
            className="flex items-center rounded-full border border-surface-border bg-surface-card p-1"
          >
            {(["id", "en"] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={`min-h-8 rounded-full px-3 font-mono text-xs font-medium uppercase transition-colors duration-200 ${
                  lang === l ? "bg-primary text-primary-contrast" : "text-text-muted hover:text-text-main"
                }`}
              >
                {l}
              </button>
            ))}
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={theme === "dark"}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            onClick={(e) => toggle({ x: e.clientX, y: e.clientY })}
            className="flex min-h-10 min-w-10 items-center justify-center rounded-full border border-surface-border bg-surface-card text-text-main transition-all duration-200 hover:-translate-y-px active:scale-[0.96]"
          >
            {theme === "dark" ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
          </button>

          <button
            type="button"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="flex min-h-10 min-w-10 items-center justify-center rounded-full border border-surface-border bg-surface-card text-text-main md:hidden"
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden border-b border-surface-border bg-bg-base/95 backdrop-blur-md md:hidden"
          >
            <ul className="space-y-1 px-4 py-3">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-11 items-center rounded-lg px-3 text-base font-medium text-text-main transition-colors hover:bg-accent-soft"
                  >
                    {t(l.key)}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
