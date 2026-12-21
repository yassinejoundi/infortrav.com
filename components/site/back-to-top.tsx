"use client";

import { ArrowUpIcon } from "@phosphor-icons/react/ssr";
import { animate, motion, useReducedMotion } from "motion/react";
import { useRef } from "react";

export function BackToTop() {
  const reduceMotion = useReducedMotion();
  const scroll = useRef<{ stop: () => void } | null>(null);

  return (
    <motion.a
      className="footer-top-link"
      href="#haut"
      whileTap={reduceMotion ? undefined : { scale: 0.96 }}
      transition={{ duration: 0.15, ease: "easeOut" }}
      onClick={(event) => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        scroll.current?.stop();
        if (reduceMotion || window.scrollY < 1) {
          window.scrollTo(0, 0);
          window.history.replaceState(window.history.state, "", "#haut");
          document.getElementById("haut")?.focus({ preventScroll: true });
          return;
        }

        scroll.current = animate(window.scrollY, 0, {
          duration: 0.65,
          ease: "easeOut",
          onUpdate: (value) => window.scrollTo(0, value),
          onComplete: () => {
            scroll.current = null;
            window.history.replaceState(window.history.state, "", "#haut");
            document.getElementById("haut")?.focus({ preventScroll: true });
          },
        });
      }}
    >
      Haut de page <ArrowUpIcon size={18} aria-hidden />
    </motion.a>
  );
}
