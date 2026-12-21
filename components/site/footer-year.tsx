"use client";

import { useEffect, useState } from "react";

export function FooterYear() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setYear(new Date().getFullYear()));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return year === 2026 ? "2026" : `2026 – ${year}`;
}
