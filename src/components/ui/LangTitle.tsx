import { useEffect, useRef, useState } from "react";
import { useI18n, type DictKey } from "../../i18n";
import { prefersReducedMotion } from "../../hooks";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@/\\<>";

/** Title letters cycle through random glyphs and settle, staggered per character. */
export default function LangTitle({ k, className }: { k: DictKey; className?: string }) {
  const { t, lang } = useI18n();
  const text = t(k);
  const [display, setDisplay] = useState(text);
  const timer = useRef<number>(0);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setDisplay(text);
      return;
    }
    const start = performance.now();
    const duration = 650;
    const tick = () => {
      const elapsed = performance.now() - start;
      const settled = Math.floor((elapsed / duration) * text.length);
      let out = "";
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (ch === " " || i < settled) out += ch;
        else out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
      setDisplay(out);
      if (elapsed < duration) timer.current = window.setTimeout(tick, 45);
      else setDisplay(text);
    };
    tick();
    return () => window.clearTimeout(timer.current);
  }, [text, lang]);

  return (
    <span className={className} aria-label={text}>
      <span aria-hidden="true">{display}</span>
    </span>
  );
}
