import { ArrowUp } from "lucide-react";
import { useI18n } from "../i18n";
import { profile } from "../data/profile";

export default function Footer() {
  const { t } = useI18n();
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-surface-border">
      <div className="mx-auto max-w-6xl px-4 pb-10 pt-14 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-lg font-semibold tracking-tight text-text-main">
              {profile.name}
              <span className="text-primary">.</span>
            </p>
            <p className="mt-1 text-sm text-text-muted">{t("footer.builtWith")}</p>
          </div>
          <a
            href="#home"
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-surface-border bg-surface-card px-4 py-2 font-mono text-xs uppercase tracking-[0.08em] text-text-main transition-all duration-200 hover:-translate-y-px hover:bg-accent-soft"
          >
            {t("footer.backToTop")}
            <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>

        <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.08em] text-text-muted">
          © {year} {profile.name} · {t("footer.rights")}
        </p>
      </div>

      <div aria-hidden="true" className="pointer-events-none select-none px-2 pb-2">
        <p className="halftone-word whitespace-nowrap text-center font-display text-[11.5vw] font-bold leading-[0.95] tracking-tight">
          ADI SETIO
        </p>
      </div>
    </footer>
  );
}
