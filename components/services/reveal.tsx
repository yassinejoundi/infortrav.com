"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function ServiceReveal({ children }: { children: ReactNode }) {
  const page = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.IntersectionObserver) return;

    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.setAttribute("data-service-entered", "");
        observer.unobserve(target);
      }
    }, { rootMargin: "0px 0px -24px" });

    for (const group of page.current?.querySelectorAll("[data-service-reveal]") ?? []) {
      if (group.getBoundingClientRect().top >= window.innerHeight) observer.observe(group);
    }

    return () => observer.disconnect();
  }, []);

  return <div ref={page} className="service-portfolio">{children}</div>;
}
