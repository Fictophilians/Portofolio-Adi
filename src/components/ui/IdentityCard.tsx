import { useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import { profile } from "../../data/profile";
import { prefersReducedMotion } from "../../hooks";

/**
 * Identity card: cover photo on top, identity text below.
 * Restrained cursor tilt + glare, capped ~6deg, off for touch/reduced motion.
 */
export default function IdentityCard({ status }: { status: string }) {
  const ref = useRef<HTMLElement>(null);
  const [transform, setTransform] = useState("perspective(900px)");
  const [glare, setGlare] = useState({ x: 50, y: 50, o: 0 });
  const [tilting, setTilting] = useState(false);

  const onMove = (e: ReactPointerEvent<HTMLElement>) => {
    if (prefersReducedMotion() || e.pointerType === "touch") return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * 8;
    const ry = (px - 0.5) * 10;
    setTilting(true);
    setTransform(`perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`);
    setGlare({ x: px * 100, y: py * 100, o: 1 });
  };

  const onLeave = () => {
    setTilting(false);
    setTransform("perspective(900px)");
    setGlare((g) => ({ ...g, o: 0 }));
  };

  const socials = [
    { label: "GitHub", href: profile.github, Icon: Github },
    { label: "LinkedIn", href: profile.linkedin, Icon: Linkedin },
    { label: "Email", href: `mailto:${profile.email}`, Icon: Mail },
  ];

  return (
    <article
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ transform }}
      className={`relative overflow-hidden rounded-lg border-[1.5px] border-card-border bg-surface-card shadow-[0_6px_22px_rgba(20,22,26,0.08)] hover:border-primary/50 ${
        tilting ? "transition-transform duration-100 ease-out" : "transition-all duration-300 ease-out"
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
        style={{
          opacity: glare.o,
          background: `radial-gradient(380px circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.18), transparent 55%)`,
        }}
      />

      <div className="relative">
        <img
          src={profile.avatarUrl}
          alt=""
          width={2304}
          height={1728}
          className="aspect-[16/10] w-full object-cover object-[center_38%]"
          loading="eager"
        />
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-sm border border-surface-border bg-surface-card px-2.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-text-main shadow-[0_2px_8px_rgba(20,22,26,0.18)]">
          <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
          {status}
        </span>
      </div>

      <div className="border-t border-surface-border p-6 pt-5 sm:p-7 sm:pt-6">
      <p className="relative font-display text-2xl font-semibold tracking-tight text-text-main">{profile.name}</p>
      <p className="relative mt-1 text-sm text-text-muted">
        {profile.roles[0]} · <span className="font-mono">@{profile.username}</span>
      </p>
      <p className="relative mt-3 inline-flex items-center gap-1.5 text-sm text-text-muted">
        <MapPin size={15} aria-hidden="true" className="text-primary" />
        {profile.location}
      </p>

      <div className="relative mt-6 flex flex-wrap items-center gap-2 border-t border-surface-border pt-5">
        {socials.map(({ label, href, Icon }) => (
          <a
            key={label}
            href={href}
            {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer noopener" } : {})}
            aria-label={label}
            className="flex min-h-11 min-w-11 items-center justify-center rounded-md border border-surface-border text-text-muted transition-all duration-200 hover:-translate-y-px hover:border-primary/50 hover:text-primary"
          >
            <Icon size={17} aria-hidden="true" />
          </a>
        ))}
        <span className="ml-auto font-mono text-[11px] uppercase tracking-[0.08em] text-text-muted">
          node · react · postgres
        </span>
      </div>
      </div>
    </article>
  );
}
