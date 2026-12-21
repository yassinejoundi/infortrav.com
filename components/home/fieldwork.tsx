"use client";

import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { motion } from "motion/react";
import { ProjectPhoto } from "@/components/site/project-photo";
import { scrollReveal } from "@/lib/scroll-motion";
import { routes } from "@/lib/site";
import { photos } from "@/lib/work";

const halfWidth = "(min-width: 85rem) 625px, (min-width: 48rem) 45vw, calc(100vw - 2rem)";

export function Fieldwork() {
  return (
    <div className="shell fieldwork">
      <section className="foundation-section" aria-labelledby="foundation-title">
        <div className="section-heading">
          <motion.h2 id="foundation-title" {...scrollReveal("left")}>Des fondations aux étages</motion.h2>
          <motion.div {...scrollReveal("right", "text", 0.1)}>
            <Link className="text-action" href={routes.building + "#construction"}>
            Découvrir la construction <ArrowUpRightIcon size={17} aria-hidden="true" />
            </Link>
          </motion.div>
        </div>
        <div className="structure-views">
          {[photos.foundations, photos.hero].map((photo) => (
            <motion.figure key={photo.src} {...scrollReveal(photo === photos.foundations ? "left" : "right", "media")}>
              <ProjectPhoto photo={photo} sizes="(min-width: 85rem) 750px, (min-width: 48rem) 55vw, 100vw" />
              <figcaption>{photo.caption}</figcaption>
            </motion.figure>
          ))}
        </div>
      </section>

      <section className="finish-study" aria-labelledby="finish-title">
        <motion.div {...scrollReveal("left", "media")}>
          <ProjectPhoto photo={photos.terrace} sizes={halfWidth} />
        </motion.div>
        <div className="section-intro">
          <motion.h2 id="finish-title" {...scrollReveal("right")}>À l’ombre du store</motion.h2>
          <motion.p {...scrollReveal("right", "text", 0.1)}>Sur la terrasse, les bras articulés soutiennent la toile sans poteau devant les baies vitrées.</motion.p>
          <motion.div {...scrollReveal("right", "text", 0.2)}>
            <Link className="text-action" href={routes.building + "#finitions"}>
              Voir les travaux de finition <ArrowUpRightIcon size={17} aria-hidden />
            </Link>
          </motion.div>
        </div>
        <motion.div className="finish-detail" {...scrollReveal("left", "media", 0.1)}>
          <ProjectPhoto photo={photos.finish} sizes="(min-width: 48rem) 30vw, 100vw" />
        </motion.div>
      </section>

      <section className="installations" aria-labelledby="installation-title">
        <div className="section-intro">
          <motion.h2 id="installation-title" {...scrollReveal("left")}>Électricité et climatisation</motion.h2>
          <motion.p {...scrollReveal("left", "text", 0.1)}>Vous rénovez une pièce ? Indiquez où vous prévoyez de placer vos appareils et quelles pièces vous souhaitez climatiser.</motion.p>
          <motion.div {...scrollReveal("left", "text", 0.2)}>
            <Link className="text-action" href={routes.technical}>
              Voir les installations techniques <ArrowUpRightIcon size={17} aria-hidden />
            </Link>
          </motion.div>
        </div>
        {[photos.cabinet, photos.indoor].map((photo, index) => (
          <motion.figure key={photo.src} {...scrollReveal(index ? "right" : "left", "media", index * 0.1)}>
            <ProjectPhoto photo={photo} sizes={halfWidth} />
            <figcaption>{photo.caption}</figcaption>
          </motion.figure>
        ))}
      </section>
    </div>
  );
}
