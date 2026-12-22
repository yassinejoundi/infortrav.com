"use client";

import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { motion } from "motion/react";
import { HeroVideo } from "@/components/home/hero-video";
import { FaqDisclosure } from "@/components/site/faq-disclosure";
import { ProjectPhoto } from "@/components/site/project-photo";
import { QuoteLink } from "@/components/site/quote-link";
import { QuoteBand } from "@/components/site/quote-band";
import { ServiceHero, ServiceIndex } from "@/components/site/service-page";
import { scrollReveal } from "@/lib/scroll-motion";
import { serviceGroups, technicalServices } from "@/lib/services";
import { routes } from "@/lib/site";
import { cabinetWork, coolingWork, photos } from "@/lib/work";

const [power, cooling] = technicalServices;

export function TechnicalPageContent() {
  return (
    <article className="technical">
      <ServiceHero
        title={serviceGroups[1].title}
        label="Installations techniques"
        summary="INFOR TRAV équipe votre maison ou votre local professionnel, en neuf comme en rénovation."
        photo={photos.technicalHero}
        film="installations"
      />
      <ServiceIndex services={technicalServices} />

      <section className="shell tech-section tech-split" id={power.id} tabIndex={-1} aria-labelledby="power-title">
        <div className="tech-copy">
          <motion.h2 id="power-title" {...scrollReveal("left")}>{power.name}</motion.h2>
          <motion.p {...scrollReveal("left", "text", 0.1)}>{power.description}</motion.p>
          <div className="service-actions">
            <motion.div {...scrollReveal("left", "text", 0.2)}><QuoteLink service={power.id} /></motion.div>
            <motion.div {...scrollReveal("right", "text", 0.25)}>
              <Link href={routes.work + "#" + cabinetWork.id} className="text-action">
                Voir les raccordements <ArrowUpRightIcon size={18} aria-hidden />
              </Link>
            </motion.div>
          </div>
        </div>
        <motion.figure {...scrollReveal("right", "media")}>
          <div className="cabinet-views">
            <ProjectPhoto photo={photos.cables} sizes="(min-width: 85rem) 385px, (min-width: 48rem) 29vw, 54vw" />
            <ProjectPhoto photo={cabinetWork.photo} sizes="(min-width: 85rem) 305px, (min-width: 48rem) 23vw, 39vw" />
          </div>
          <figcaption>Arrivée des câbles au-dessus de l’armoire et détail des raccordements en cuivre.</figcaption>
        </motion.figure>
      </section>

      <section className="tech-section climate" id={cooling.id} tabIndex={-1} aria-labelledby="climate-title">
        <div className="shell">
          <div className="tech-copy tech-split">
            <motion.h2 id="climate-title" {...scrollReveal("left")}>{cooling.name}</motion.h2>
            <div>
              <motion.p {...scrollReveal("right", "text", 0.1)}>{cooling.description}</motion.p>
              <div className="service-actions">
                <motion.div {...scrollReveal("right", "text", 0.2)}><QuoteLink service={cooling.id} /></motion.div>
                <motion.div {...scrollReveal("left", "text", 0.25)}>
                  <Link href={routes.work + "#" + coolingWork.id} className="text-action">
                    Voir les unités en toiture <ArrowUpRightIcon size={18} aria-hidden />
                  </Link>
                </motion.div>
              </div>
            </div>
          </div>
          <div className="climate-views">
            {[photos.indoor, coolingWork.photo].map((photo, index) => (
              <motion.figure key={photo.src} {...scrollReveal(index ? "right" : "left", "media", index * 0.1)}>
                <ProjectPhoto photo={photo} sizes="(min-width: 85rem) 640px, (min-width: 48rem) 48vw, 100vw" />
                <figcaption>{photo.caption}</figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      <section className="shell tech-section workshop-views" aria-labelledby="workshop-title">
        <div className="tech-copy">
          <motion.h2 id="workshop-title" {...scrollReveal("left")}>Les gaines en atelier et en façade</motion.h2>
          <motion.p {...scrollReveal("left", "text", 0.1)}>À l’intérieur, la gaine descend de la charpente jusqu’à la grille. En façade, le conduit métallique suit le mur et passe au-dessus de l’entrée.</motion.p>
          <motion.div {...scrollReveal("left", "text", 0.2)}>
            <Link className="text-action" href={routes.work}>
              Voir les réalisations <ArrowUpRightIcon size={18} aria-hidden />
            </Link>
          </motion.div>
        </div>
        {[photos.duct, photos.exteriorDuct].map((photo, index) => (
          <motion.figure key={photo.src} {...scrollReveal(index ? "right" : "left", "media", index * 0.1)}>
            <ProjectPhoto photo={photo} sizes="(min-width: 85rem) 340px, (min-width: 48rem) 27vw, 45vw" />
            <figcaption>{photo.caption}</figcaption>
          </motion.figure>
        ))}
      </section>

      <section className="tech-section technical-film" aria-labelledby="technical-film-title">
        <div className="shell technical-film-layout">
          <div className="tech-copy">
            <motion.h2 id="technical-film-title" {...scrollReveal("left")}>Du tableau au confort thermique</motion.h2>
            <motion.p {...scrollReveal("left", "text", 0.1)}>L’emplacement des unités, les liaisons et les circuits électriques se prévoient selon les pièces et les équipements à alimenter.</motion.p>
            <div className="service-actions">
              <motion.div {...scrollReveal("left", "text", 0.2)}><QuoteLink /></motion.div>
              <motion.div {...scrollReveal("right", "text", 0.25)}>
                <Link href={routes.work} className="text-action">
                  Voir les réalisations <ArrowUpRightIcon size={18} aria-hidden />
                </Link>
              </motion.div>
            </div>
          </div>
          <motion.figure className="technical-film-figure" {...scrollReveal("right", "media")}>
            <div className="technical-film-player">
              <HeroVideo
                src="/medias/installations-techniques.mp4"
                poster="/medias/installations-techniques-poster.webp"
                label="Film muet sur les installations électriques et de climatisation"
                description="Le film montre des interventions électriques et des équipements de climatisation."
                width={720}
                height={960}
              />
            </div>
          </motion.figure>
        </div>
      </section>

      <section className="shell tech-section tech-split tech-renovation" aria-labelledby="renovation-plan-title">
        <div className="tech-copy">
          <motion.h2 id="renovation-plan-title" {...scrollReveal("left")}>Vous rénovez votre maison ?</motion.h2>
          <motion.p {...scrollReveal("left", "text", 0.1)}>Si vos travaux s’étendent du séjour à la terrasse, précisez où vous voulez des prises et des éclairages. Indiquez aussi les murs et les plafonds à reprendre.</motion.p>
          <motion.div {...scrollReveal("left", "text", 0.2)}>
            <Link className="text-action" href={routes.building + "#renovation"}>
              Voir les travaux de rénovation <ArrowUpRightIcon size={18} aria-hidden />
            </Link>
          </motion.div>
        </div>
        <motion.div {...scrollReveal("right", "media")}>
          <ProjectPhoto photo={photos.terrace} sizes="(min-width: 85rem) 705px, (min-width: 48rem) 54vw, 100vw" />
        </motion.div>
      </section>

      <section className="tech-section tech-faq" aria-labelledby="technical-faq-title">
        <div className="shell quote-faq">
          <motion.h2 id="technical-faq-title" {...scrollReveal("left")}>Préparer votre demande de devis</motion.h2>
          <div>
            <FaqDisclosure
              question="Que préciser pour une installation électrique ?"
              answer="Indiquez les pièces concernées et les appareils que vous allez y utiliser. Pour un atelier, précisez aussi où se trouveront les machines."
            />
            <FaqDisclosure
              question="Comment décrire les pièces à climatiser ?"
              answer="Pour chaque pièce, donnez sa surface approximative, sa hauteur sous plafond et les heures où le soleil entre par les fenêtres."
            />
            <FaqDisclosure
              question="Puis-je regrouper les deux types de travaux ?"
              answer="Oui. Indiquez dans le même message ce qui relève de l’électricité et de la climatisation. Précisez si les lieux sont occupés pendant les travaux."
            />
          </div>
        </div>
      </section>

      <QuoteBand
        title="Décrivez votre installation"
        summary="Indiquez les pièces à équiper et les travaux d’électricité ou de climatisation prévus."
        image={photos.workshop.src}
      />
    </article>
  );
}
