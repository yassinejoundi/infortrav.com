"use client";

import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { motion } from "motion/react";
import { ProjectPhoto } from "@/components/site/project-photo";
import { scrollReveal } from "@/lib/scroll-motion";
import { routes } from "@/lib/site";
import { selectedWork } from "@/lib/work";

export function Work() {
  return (
    <section className="home-work dark-section" aria-labelledby="work-title">
      <div className="shell">
        <div className="section-heading">
          <motion.h2 id="work-title" {...scrollReveal("left")}>Chantiers en images</motion.h2>
          <motion.div {...scrollReveal("right", "text", 0.1)}>
            <Link className="text-action" href={routes.work}>
              Toutes les réalisations <ArrowUpRightIcon size={17} aria-hidden="true" />
            </Link>
          </motion.div>
        </div>
        <ul className="work-grid">
          {selectedWork.map(({ id, photo, trade }, index) => (
            <motion.li key={id} {...scrollReveal(index % 2 ? "right" : "left", "media", index * 0.08)}>
              <Link className="work-link" href={routes.work + "#" + id}>
                <ProjectPhoto
                  photo={photo}
                  sizes="(min-width: 85rem) 624px, (min-width: 48rem) 46vw, 100vw"
                />
                <div className="work-caption">
                  <div>
                    <p>{trade}</p>
                    <h3>{photo.caption}</h3>
                  </div>
                  <ArrowUpRightIcon size={22} aria-hidden="true" />
                </div>
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
