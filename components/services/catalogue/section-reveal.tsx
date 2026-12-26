"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { scrollReveal } from "@/lib/scroll-motion";

export function SectionReveal({
  children,
  direction = "left",
  kind = "text",
  delay = 0,
  className,
}: {
  children: ReactNode;
  direction?: "left" | "right";
  kind?: "text" | "media";
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div className={className} {...scrollReveal(direction, kind, delay)}>
      {children}
    </motion.div>
  );
}
