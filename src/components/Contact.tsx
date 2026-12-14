import { useState } from "react";
import { Check, Copy, Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import { useI18n } from "../i18n";
import { profile } from "../data/profile";
import LangTitle from "./ui/LangTitle";
import { Reveal, SectionHeading } from "./motion/Reveal";

export default function Contact() {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };

  const channels = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
    { label: "LinkedIn", value: "Adi Setio Nugroho", href: profile.linkedin, Icon: Linkedin },
    { label: "GitHub", value: `@${profile.username}`, href: profile.github, Icon: Github },
    ...(profile.whatsapp
      ? [{ label: "WhatsApp", value: "Chat langsung", href: profile.whatsapp, Icon: MessageCircle }]
      : []),
  ];

  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14 sm:px-6 sm:py-20">
      <SectionHeading
        overline="Contact"
        title={<LangTitle k="contact.title" />}
        subtitle={t("contact.subtitle")}
      />

      <Reveal className="mt-8 sm:mt-10">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {channels.map(({ label, value, href, Icon }) => (
            <a
              key={label}
              href={href}
              {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer noopener" } : {})}
              className="group flex min-h-[72px] items-center gap-4 rounded-2xl border border-surface-border bg-surface-card p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_8px_24px_rgba(20,20,25,0.08)]"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent-soft text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-contrast">
                <Icon size={19} aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block font-mono text-[11px] uppercase tracking-[0.08em] text-text-muted">{label}</span>
                <span className="block truncate text-sm font-medium text-text-main">{value}</span>
              </span>
            </a>
          ))}

          <button
            type="button"
            onClick={copyEmail}
            aria-label={t("contact.copyEmail")}
            className="group flex min-h-[72px] items-center gap-4 rounded-2xl border border-dashed border-surface-border bg-surface-card p-5 text-left transition-all duration-200 hover:border-primary/40"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent-soft text-primary">
              {copied ? <Check size={19} aria-hidden="true" /> : <Copy size={19} aria-hidden="true" />}
            </span>
            <span>
              <span className="block font-mono text-[11px] uppercase tracking-[0.08em] text-text-muted">
                {t("contact.copyEmail")}
              </span>
              <span className="block text-sm font-medium text-text-main" role="status">
                {copied ? t("contact.copied") : profile.email}
              </span>
            </span>
          </button>
        </div>
      </Reveal>
    </section>
  );
}
