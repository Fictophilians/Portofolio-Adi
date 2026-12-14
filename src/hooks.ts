import { useEffect, useRef, useState } from "react";

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Typewriter that cycles through phrases. Static first phrase under reduced motion. */
export function useTypewriter(phrases: string[], typeMs = 78, pauseMs = 1600) {
  const [text, setText] = useState(phrases[0] ?? "");

  useEffect(() => {
    if (prefersReducedMotion()) {
      setText(phrases[0] ?? "");
      return;
    }
    let phrase = 0;
    let char = 0;
    let deleting = false;
    let timer: number;

    const tick = () => {
      const current = phrases[phrase % phrases.length];
      if (!deleting) {
        char += 1;
        setText(current.slice(0, char));
        if (char >= current.length) {
          deleting = true;
          timer = window.setTimeout(tick, pauseMs);
          return;
        }
        timer = window.setTimeout(tick, typeMs);
      } else {
        char -= 1;
        setText(current.slice(0, Math.max(char, 0)));
        if (char <= 0) {
          deleting = false;
          phrase += 1;
          timer = window.setTimeout(tick, 300);
          return;
        }
        timer = window.setTimeout(tick, 38);
      }
    };

    timer = window.setTimeout(tick, 500);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phrases.join("|")]);

  return text;
}

export function useIsMobile(breakpoint = 768) {
  const ref = useRef(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < breakpoint : ref.current,
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < breakpoint);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [breakpoint]);

  return isMobile;
}
