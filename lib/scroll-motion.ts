import type { MotionProps } from "motion/react";

type Direction = "left" | "right";
type RevealKind = "text" | "media";

export function scrollReveal(
  direction: Direction,
  kind: RevealKind = "text",
  delay = 0,
): MotionProps & { "data-scroll-reveal": Direction } {
  return {
    initial: false,
    whileInView: {
      opacity: 1,
      x: 0,
      transition: {
        duration: kind === "media" ? 0.62 : 0.48,
        delay,
        ease: [0.2, 0, 0, 1],
      },
    },
    viewport: { once: true, amount: 0.18, margin: "0px 0px -48px 0px" },
    "data-scroll-reveal": direction,
  };
}
