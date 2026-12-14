import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import { profile } from "../../data/profile";

/**
 * Minimal identity card: avatar, status pill, name, role, handle,
 * location, and social icon links. No tilt/holo — deliberately plain.
 */
export default function IdentityCard({ status }: { status: string }) {
  const socials = [
    { label: "GitHub", href: profile.github, Icon: Github },
    { label: "LinkedIn", href: profile.linkedin, Icon: Linkedin },
    { label: "Email", href: `mailto:${profile.email}`, Icon: Mail },
  ];

  return (
    <article className="rounded-lg border border-surface-border bg-surface-card p-6 transition-colors duration-200 hover:border-primary/40 sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <img
          src={profile.avatarUrl}
          alt=""
          width={64}
          height={64}
          className="h-16 w-16 rounded-md border border-surface-border object-cover"
          loading="eager"
        />
        <span className="inline-flex items-center gap-1.5 rounded-sm border border-surface-border bg-accent-soft px-2.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-text-main">
          <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
          {status}
        </span>
      </div>

      <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-text-main">{profile.name}</h3>
      <p className="mt-1 text-sm text-text-muted">
        {profile.roles[0]} · <span className="font-mono">@{profile.username}</span>
      </p>
      <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-text-muted">
        <MapPin size={15} aria-hidden="true" className="text-primary" />
        {profile.location}
      </p>

      <div className="mt-6 flex items-center gap-2 border-t border-surface-border pt-5">
        {socials.map(({ label, href, Icon }) => (
          <a
            key={label}
            href={href}
            {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer noopener" } : {})}
            aria-label={label}
            className="flex min-h-10 min-w-10 items-center justify-center rounded-md border border-surface-border text-text-muted transition-all duration-200 hover:-translate-y-px hover:border-primary/50 hover:text-primary"
          >
            <Icon size={17} aria-hidden="true" />
          </a>
        ))}
        <span className="ml-auto font-mono text-[11px] uppercase tracking-[0.08em] text-text-muted">
          node · react · postgres
        </span>
      </div>
    </article>
  );
}
