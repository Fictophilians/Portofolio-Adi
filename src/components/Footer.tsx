import { useI18n } from "../i18n";
import { profile } from "../data/profile";
import LangFade from "./ui/LangFade";

export default function Footer() {
  const { t } = useI18n();
  const year = new Date().getFullYear();

  const workLinks = [
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Certifications", href: "#certifications" },
  ];

  const socialLinks = [
    { label: "GitHub", href: profile.github },
    { label: "LinkedIn", href: profile.linkedin },
    ...(profile.whatsapp ? [{ label: "WhatsApp", href: profile.whatsapp }] : []),
  ];

  const headingCls = "font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-text-muted";
  const linkCls =
    "inline-flex min-h-10 items-center font-mono text-[13px] uppercase tracking-[0.08em] text-text-main transition-colors duration-200 hover:text-primary";

  return (
    <footer className="border-t border-surface-border">
      <div className="mx-auto max-w-6xl px-4 pb-8 pt-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
          <div>
            <p className="font-mono text-sm font-semibold uppercase tracking-[0.14em] text-text-main">
              {profile.shortName} — Portofolio
            </p>
            <p className="mt-2 font-mono text-xs uppercase tracking-[0.08em] text-text-muted">
              ©{year} · {profile.location}
            </p>
          </div>

          <nav aria-label={t("footer.work")}>
            <h2 className={headingCls}>
              <LangFade text={t("footer.work")} />
            </h2>
            <ul className="mt-3 space-y-1">
              {workLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className={linkCls}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={t("footer.social")}>
            <h2 className={headingCls}>
              <LangFade text={t("footer.social")} />
            </h2>
            <ul className="mt-3 space-y-1">
              {socialLinks.map((l) => (
                <li key={l.label}>
                  <a href={l.href} target="_blank" rel="noreferrer noopener" className={linkCls}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={headingCls}>
              <LangFade text={t("footer.contactCol")} />
            </h2>
            <a
              href={`mailto:${profile.email}`}
              className="mt-3 inline-flex min-h-10 items-center break-all font-mono text-[13px] uppercase tracking-[0.08em] text-text-main transition-colors duration-200 hover:text-primary"
            >
              {profile.email}
            </a>
          </div>
        </div>

        <div className="mt-12 flex items-center justify-end border-t border-surface-border pt-5">
          <a
            href="#home"
            className="inline-flex min-h-10 items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-text-main transition-colors duration-200 hover:text-primary"
          >
            <LangFade text={t("footer.backToTop")} />
            <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
