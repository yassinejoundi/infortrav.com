"use client";

import { PlusIcon } from "@phosphor-icons/react/ssr";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";
import { scrollReveal } from "@/lib/scroll-motion";

export function FaqDisclosure({ question, answer }: { question: string; answer: string }) {
  const id = useId();
  const content = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [height, setHeight] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const node = content.current;
    if (!node) return;

    const observer = new ResizeObserver(() => setHeight(node.offsetHeight));
    observer.observe(node);
    setHeight(node.offsetHeight);
    return () => observer.disconnect();
  }, []);

  const duration = open ? 0.25 : 0.15;

  return (
    <motion.div className="faq-disclosure" {...scrollReveal("left", "text")}>
      <button
        className="faq-trigger"
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((value) => !value)}
      >
        <span>{question}</span>
        <motion.span
          className="faq-icon"
          aria-hidden="true"
          animate={{ rotate: open ? 45 : 0 }}
          transition={reduceMotion ? { duration: 0 } : { type: "spring", duration: 0.3, bounce: 0 }}
        >
          <PlusIcon size={22} aria-hidden />
        </motion.span>
      </button>
      <motion.div
        id={id}
        className="faq-panel"
        aria-hidden={!open}
        inert={!open}
        initial={false}
        animate={{ height: open ? height : 0, opacity: open ? 1 : 0 }}
        transition={
          reduceMotion
            ? { height: { duration: 0 }, opacity: { duration: 0.15, ease: "easeOut" } }
            : {
                height: { duration, ease: "easeOut" },
                opacity: { duration, ease: "easeOut" },
              }
        }
      >
        <div className="faq-answer" ref={content}>
          <p>{answer}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
