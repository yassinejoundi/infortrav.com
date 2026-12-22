"use client";

import {
  ArrowDownIcon,
  BuildingsIcon,
  HammerIcon,
  LightningIcon,
  PaintRollerIcon,
  SnowflakeIcon,
} from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { motion } from "motion/react";
import type { serviceGroups } from "@/lib/services";
import { scrollReveal } from "@/lib/scroll-motion";
import { ProjectPhoto } from "./project-photo";
import { QuoteLink } from "./quote-link";
import "../services/service.css";

const icons = {
  construction: BuildingsIcon,
  renovation: HammerIcon,
  finitions: PaintRollerIcon,
  electricite: LightningIcon,
  climatisation: SnowflakeIcon,
};

export function ServiceHero({ title, label, summary, photo }: {
  title: string;
  label: string;
  summary: string;
  photo: { src: string; alt: string };
}) {
  return (
    <section className="service-hero" aria-labelledby="service-title">
      <figure>
        <ProjectPhoto photo={photo} className="service-image" sizes="100vw" eager />
      </figure>
      <div className="shell service-intro">
        <p className="trade-label">{label}</p>
        <h1 id="service-title">{title}</h1>
        <p>{summary}</p>
        <div className="service-actions">
          <QuoteLink />
          <Link href="#service-index" className="text-action">
            Explorer les services <ArrowDownIcon size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function ServiceIndex({ services }: {
  services: (typeof serviceGroups)[number]["services"];
}) {
  return (
    <nav className="service-index" id="service-index" aria-label="Dans cette page">
      <ul className="shell">
        {services.map(({ id, name }, index) => {
          const Icon = icons[id];
          return (
            <motion.li key={id} {...scrollReveal(index % 2 ? "right" : "left", "text", index * 0.08)}>
              <a href={"#" + id}>
                <Icon size={32} aria-hidden="true" />
                <span>{name}</span>
                <ArrowDownIcon size={20} aria-hidden="true" />
              </a>
            </motion.li>
          );
        })}
      </ul>
    </nav>
  );
}
