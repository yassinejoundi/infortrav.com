"use client";

import { ArrowUpRightIcon, WhatsappLogoIcon } from "@phosphor-icons/react/ssr";
import { useEffect, useRef, useState } from "react";
import { contact } from "@/lib/site";

export function StickyWhatsApp() {
  const button = useRef<HTMLAnchorElement>(null);
  const [bottom, setBottom] = useState(20);
  const [hidden, setHidden] = useState(false);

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
    <a
      ref={button}
      className="sticky-whatsapp"
      href={contact.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      style={{ insetBlockEnd: bottom }}
      data-hidden={hidden}
    >
      <WhatsappLogoIcon size={22} aria-hidden />
      Écrire sur WhatsApp
      <ArrowUpRightIcon size={18} aria-hidden />
    </a>
  );
}
