"use client";

import { ArrowDownIcon } from "@phosphor-icons/react/ssr";
import { motion } from "motion/react";
import { QuoteBand } from "@/components/site/quote-band";
import { QuoteLink } from "@/components/site/quote-link";
import { SiteFilm } from "@/components/site/site-film";
import { scrollReveal } from "@/lib/scroll-motion";
import { cabinetWork, coolingWork, facadeWork, foundationsWork, photos } from "@/lib/work";
import { PhotoPair } from "./photo-pair";

const portfolio = [
  {
    ...facadeWork,
    detail: photos.corner,
    text: "La pose se poursuit au-dessus des vitrines. À l’angle du bâtiment, les panneaux rouges et gris encadrent la fenêtre de l’étage.",
  },
  {
    ...foundationsWork,
    detail: photos.building,
    text: "Dans la tranchée, les armatures sont en place avant le coulage du béton. Sur l’immeuble en construction, les murs de brique prennent forme entre les dalles.",
    film: "chantiers" as const,
  },
  {
    ...cabinetWork,
    detail: photos.cables,
    text: "Les câbles arrivent par le haut de l’armoire. À l’intérieur, on distingue les cosses qui relient chaque câble aux barres de cuivre.",
    film: "installations" as const,
  },
  {
    ...coolingWork,
    detail: photos.indoor,
    text: "En toiture, les groupes extérieurs sont alignés derrière le muret. La vue intérieure montre une unité fixée au plafond, avec ses raccordements encore apparents.",
  },
];

const title = "Réalisations";

export function WorkContent() {
  return (
    <article>
      <header className="shell work-intro">
        <div>
          <motion.p className="trade-label" {...scrollReveal("left")}>Chantiers INFOR TRAV</motion.p>
          <motion.h1 {...scrollReveal("left", "text", 0.1)}>{title}</motion.h1>
        </div>
        <div>
          <motion.p {...scrollReveal("right")}>Découvrez nos travaux en images, des fondations aux équipements de toiture.</motion.p>
          <motion.div {...scrollReveal("right", "text", 0.1)}><QuoteLink /></motion.div>
        </div>
      </header>
      <nav className="shell work-index" aria-label="Réalisations par métier">
        {portfolio.map(({ id, trade }, index) => (
          <motion.a key={id} href={"#" + id} {...scrollReveal(index % 2 ? "right" : "left", "text", index * 0.08)}>
            {trade} <ArrowDownIcon size={20} aria-hidden />
          </motion.a>
        ))}
      </nav>
      {portfolio.map((entry) => (
        <section
          key={entry.id}
          id={entry.id}
          aria-labelledby={entry.id + "-title"}
          className={entry.id === cabinetWork.id ? "work-entry dark-section" : "work-entry"}
        >
          <div className="shell">
            <PhotoPair
              photos={[entry.photo, entry.detail]}
              trade={entry.trade}
              lead={entry.id === facadeWork.id}
            />
            <div className="work-copy">
              <div>
                <motion.p className="trade-label" {...scrollReveal("left")}>{entry.trade}</motion.p>
                <motion.h2 id={entry.id + "-title"} {...scrollReveal("left", "text", 0.1)}>{entry.photo.caption}</motion.h2>
              </div>
              <div className="work-notes">
                <motion.p {...scrollReveal("right")}>{entry.text}</motion.p>
                {"film" in entry && (
                  <motion.div {...scrollReveal("right", "text", 0.1)}><SiteFilm name={entry.film} /></motion.div>
                )}
              </div>
            </div>
          </div>
        </section>
      ))}
      <QuoteBand
        title="Décrivez le résultat souhaité"
        summary="Si une réalisation vous intéresse, indiquez laquelle et ce que vous aimeriez reprendre pour votre chantier."
        image={photos.facade.src}
      />
    </article>
  );
}
