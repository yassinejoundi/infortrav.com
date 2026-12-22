"use client";

import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { motion } from "motion/react";
import { ProjectPhoto } from "@/components/site/project-photo";
import { scrollReveal } from "@/lib/scroll-motion";
import { routes } from "@/lib/site";
import { photos } from "@/lib/work";

export function About() {
  return (
    <section className="shell home-about" aria-labelledby="about-title">
      <motion.div {...scrollReveal("left", "media")}>
        <ProjectPhoto photo={photos.storefront} sizes="(min-width: 85rem) 675px, (min-width: 48rem) 48vw, calc(100vw - 2rem)" />
      </motion.div>
      <div className="section-intro">
        <motion.h2 id="about-title" {...scrollReveal("right")}>Les métiers d’INFOR TRAV</motion.h2>
        <motion.p {...scrollReveal("right", "text", 0.1)}>Pour aménager un plateau de bureaux, indiquez les cloisons à créer, l’emplacement des prises et les espaces à climatiser.</motion.p>
        <motion.p {...scrollReveal("right", "text", 0.2)}>Chez <span className="brand-inline"><span>INFOR</span> <span>TRAV</span></span>, vous pouvez nous confier une seule intervention ou réunir plusieurs métiers dans la même demande.</motion.p>
        <motion.div {...scrollReveal("right", "text", 0.3)}>
          <Link className="text-action" href={routes.about}>
            Découvrir l’entreprise <ArrowUpRightIcon size={17} aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
