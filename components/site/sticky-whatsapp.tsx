"use client";

import { ArrowUpRightIcon, WhatsappLogoIcon } from "@phosphor-icons/react/ssr";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { contact } from "@/lib/site";
import "./sticky-whatsapp.css";

export function StickyWhatsApp() {
  const button = useRef<HTMLAnchorElement>(null);
  const [bottom, setBottom] = useState(20);
  const [hidden, setHidden] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const reduceMotion = useReducedMotion();
  const expanded = hovered || focused;

  useEffect(() => {
    const footer = document.querySelector(".site-footer");
    if (!footer) return;

    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const footerTop = footer.getBoundingClientRect().top;
        const buttonHeight = button.current?.offsetHeight ?? 52;
        const maxBottom = Math.max(16, window.innerHeight - buttonHeight - 16);
        setBottom(Math.min(maxBottom, Math.max(20, window.innerHeight - footerTop + 20)));
        setHidden(footerTop < buttonHeight + 36);
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <motion.a
      ref={button}
      className="sticky-whatsapp"
      href={contact.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      style={{ insetBlockEnd: bottom }}
      data-hidden={hidden}
      data-expanded={expanded}
      aria-label="Écrire sur WhatsApp"
      layout={!reduceMotion}
      transition={reduceMotion ? undefined : { type: "spring", duration: 0.3, bounce: 0 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    >
      <WhatsappLogoIcon size={30} aria-hidden />
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.span
            className="sticky-whatsapp-label"
            aria-hidden="true"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, width: 0 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, width: "auto" }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, width: 0 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
          >
            Écrire sur WhatsApp <ArrowUpRightIcon size={18} aria-hidden />
          </motion.span>
        )}
      </AnimatePresence>
    </motion.a>
  );
}
