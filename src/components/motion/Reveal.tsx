import { motion } from "framer-motion";
import type { ReactNode } from "react";
import LangFade from "../ui/LangFade";

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.42, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Section header styled as an API route:
 * `GET /projects` on the left, a muted status code on the right.
 */
export function SectionHeading({
  method,
  path,
  subtitle,
}: {
  method: string;
  path: string;
  subtitle?: string;
}) {
  return (
    <Reveal>
      <div className="flex items-end justify-between gap-4 border-b border-surface-border pb-4">
        <div>
          <h2 className="font-mono text-xl font-medium tracking-tight text-text-main sm:text-2xl">
            <span className={method === "GET" ? "text-primary" : "text-success"}>{method}</span>{" "}
            <span className="text-text-main">{path}</span>
            <span className="text-primary" aria-hidden="true">
              {" "}
              →
            </span>
          </h2>
          {subtitle ? (
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-text-muted">
              <LangFade text={subtitle} />
            </p>
          ) : null}
        </div>
        <span className="hidden shrink-0 font-mono text-xs tabular-nums text-text-muted sm:block" aria-hidden="true">
          200 OK
        </span>
      </div>
    </Reveal>
  );
}
