import { Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import { useI18n } from "../i18n";
import { profile } from "../data/profile";
import { Reveal, SectionHeading } from "./motion/Reveal";

export default function Contact() {
  const { t } = useI18n();

  const channels = [
    { label: "Email", method: "MAILTO", value: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
    { label: "LinkedIn", method: "HTTPS", value: "Adi Setio Nugroho", href: profile.linkedin, Icon: Linkedin },
    { label: "GitHub", method: "HTTPS", value: `@${profile.username}`, href: profile.github, Icon: Github },
    ...(profile.whatsapp
      ? [
          {
            label: "WhatsApp",
            method: "HTTPS",
            value: profile.whatsappDisplay,
            href: profile.whatsapp,
            Icon: MessageCircle,
          },
        ]
      : []),
  ];

  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14 sm:px-6 sm:py-20">
      <SectionHeading method="POST" path="/contact" subtitle={t("contact.subtitle")} />

      <Reveal className="mt-8 sm:mt-10">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {channels.map(({ label, method, value, href, Icon }) => (
            <a
              key={label}
              href={href}
              {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer noopener" } : {})}
              className="group flex min-h-[76px] min-w-0 items-center gap-4 rounded-lg border border-surface-border bg-surface-card p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-accent-soft text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-contrast">
                <Icon size={19} aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-mono text-[11px] uppercase tracking-[0.08em] text-text-muted">
                  <span className={method === "POST" ? "text-success" : "text-primary"}>{method}</span> /{label.toLowerCase()}
                </span>
                <span className="block truncate text-sm font-medium text-text-main">
                  <span className="sr-only">{label}: </span>
                  {value}
                </span>
              </span>
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
