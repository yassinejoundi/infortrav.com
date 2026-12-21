"use client";

import {
  ArrowUpRightIcon,
  BuildingsIcon,
  HammerIcon,
  LightningIcon,
  PaintRollerIcon,
  SnowflakeIcon,
} from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { motion } from "motion/react";
import { scrollReveal } from "@/lib/scroll-motion";
import { serviceGroups } from "@/lib/services";

const tradeIcons = {
  construction: BuildingsIcon,
  renovation: HammerIcon,
  finitions: PaintRollerIcon,
  electricite: LightningIcon,
  climatisation: SnowflakeIcon,
};

export function Services() {
  return (
    <section className="home-services" id="metiers" aria-labelledby="services-title">
      <h2 className="sr-only" id="services-title">Nos métiers</h2>
      <ul className="shell trade-list">
        {serviceGroups.map(({ href, services }) =>
          services.map(({ id, name }, index) => {
            const Icon = tradeIcons[id];
            return (
              <motion.li key={id} {...scrollReveal(index % 2 ? "right" : "left", "text", index * 0.08)}>
                <Link href={href + "#" + id}>
                  <Icon size={36} weight="regular" aria-hidden />
                  <span>{name}</span>
                  <ArrowUpRightIcon size={18} aria-hidden />
                </Link>
              </motion.li>
            );
          }),
        )}
      </ul>
    </section>
  );
}
