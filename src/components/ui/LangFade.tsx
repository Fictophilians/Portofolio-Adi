import { motion, useReducedMotion } from "framer-motion";
import { useI18n } from "../../i18n";

/**
 * Fades translated text in whenever the language changes.
 * Remounts only itself (keyed by lang), so surrounding layout and
 * scroll position are untouched. Instant swap under reduced motion.
 */
export default function LangFade({ text, className }: { text: string; className?: string }) {
  const { lang } = useI18n();
  const reduce = useReducedMotion();

  return (
    <motion.span
      key={lang}
      initial={reduce ? false : { opacity: 0, y: 4, filter: "blur(2px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className={className}
    >
      {text}
    </motion.span>
  );
}
