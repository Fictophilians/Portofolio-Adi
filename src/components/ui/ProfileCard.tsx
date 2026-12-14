import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { prefersReducedMotion } from "../../hooks";

/**
 * Identity card with a restrained 3D tilt + pointer glare.
 * Tilt is capped low on purpose: professional, not a trading-card gimmick.
 */
export default function ProfileCard({
  avatarUrl,
  name,
  title,
  handle,
  status,
  location,
  contactText,
}: {
  avatarUrl: string;
  name: string;
  title: string;
  handle: string;
  status: string;
  location: string;
  contactText: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState("perspective(900px)");
  const [glare, setGlare] = useState({ x: 50, y: 50, o: 0 });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion() || e.pointerType === "touch") return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * 10;
    const ry = (px - 0.5) * 12;
    setTransform(`perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`);
    setGlare({ x: px * 100, y: py * 100, o: 1 });
  };

  const onLeave = () => {
    setTransform("perspective(900px)");
    setGlare((g) => ({ ...g, o: 0 }));
  };

  const goContact = () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ transform, transformStyle: "preserve-3d" }}
      className="relative overflow-hidden rounded-2xl border border-surface-border bg-surface-card shadow-[0_1px_2px_rgba(20,20,25,0.05)] transition-transform duration-200 ease-out"
      role="group"
      aria-label={`${name}, ${title}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
        style={{
          opacity: glare.o,
          background: `radial-gradient(420px circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.16), transparent 55%)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-primary/60"
      />

      <div className="relative p-6 sm:p-7" style={{ transform: "translateZ(24px)" }}>
        <div className="flex items-start justify-between gap-4">
          <img
            src={avatarUrl}
            alt=""
            width={88}
            height={88}
            className="h-[88px] w-[88px] rounded-xl border border-surface-border object-cover"
            loading="eager"
          />
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-text-main">
            <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
            {status}
          </span>
        </div>

        <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-text-main">{name}</h3>
        <p className="mt-1 text-sm text-text-muted">
          {title} · <span className="font-mono">@{handle}</span>
        </p>
        <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-text-muted">
          <MapPin size={15} aria-hidden="true" className="text-primary" />
          {location}
        </p>

        <div className="mt-6 flex items-center justify-between border-t border-surface-border pt-5">
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-text-muted">stack — node · react · flutter</p>
          <button
            type="button"
            onClick={goContact}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-contrast transition-all duration-200 hover:-translate-y-px active:scale-[0.98]"
          >
            {contactText}
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
