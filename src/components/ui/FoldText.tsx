import { motion } from "framer-motion";
import { prefersReducedMotion } from "../../hooks";

/**
 * Tagline reveal: words unfold like paper (rotateX from the top hinge),
 * staggered left to right. Falls back to plain text under reduced motion.
 */
export default function FoldText({ text }: { text: string }) {
  if (prefersReducedMotion()) return <>{text}</>;
  const words = text.split(" ");
  return (
    <span style={{ perspective: 900 }}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-visible align-bottom">
          <motion.span
            className="inline-block"
            style={{ transformOrigin: "top center" }}
            initial={{ rotateX: 80, opacity: 0, y: 6 }}
            animate={{ rotateX: 0, opacity: 1, y: 0 }}
            transition={{ delay: 0.55 + i * 0.045, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
