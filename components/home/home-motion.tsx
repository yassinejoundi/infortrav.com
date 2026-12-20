"use client";

import { inView } from "motion";
import { animate } from "motion/mini";
import { useEffect, useRef, type ReactNode } from "react";

export function HomeMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = scope.current;
    if (!root || !("IntersectionObserver" in window)) return;

    const preference = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const animations = new Set<ReturnType<typeof animate>>();
    const revealed = new WeakSet<Element>();
    let disconnect: (() => void) | undefined;

    function reset() {
      disconnect?.();
      for (const animation of animations) animation.cancel();
      animations.clear();
    }

    function observe() {
      reset();
      if (!preference.matches || !root) return;

      const targets = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"))
        .filter((element) => !revealed.has(element));

      disconnect = inView(targets, (element) => {
        revealed.add(element);
        if (element.matches(":focus-within")) return;

        const image = element.hasAttribute("data-reveal-image");
        const hero = element.closest(".home-hero") !== null;
        const animation = animate(
          element,
          {
            opacity: [image ? 0.9 : hero ? 0 : 0.82, 1],
            transform: ["translateY(" + (image ? 16 : 12) + "px)", "none"],
            ...(hero && !image ? { filter: ["blur(4px)", "blur(0px)"] } : {}),
            ...(image
              ? {
                  clipPath: [
                    "inset(8% 8% 8% 8% round var(--radius-image))",
                    "inset(0 round var(--radius-image))",
                  ],
                }
              : {}),
          },
          {
            duration: image ? 0.65 : hero ? 0.42 : 0.3,
            delay: Number(element.getAttribute("data-reveal")) || 0,
            ease: [0.2, 0, 0, 1],
          },
        );
        animations.add(animation);
        void animation.finished.then(
          () => animations.delete(animation),
          () => animations.delete(animation),
        );
      }, { margin: "0px 0px 32px 0px" });
    }

    observe();
    preference.addEventListener("change", observe);
    return () => {
      preference.removeEventListener("change", observe);
      reset();
    };
  }, []);

  return <div ref={scope}>{children}</div>;
}
