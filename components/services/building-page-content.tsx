"use client";

import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { motion } from "motion/react";
import { FaqDisclosure } from "@/components/site/faq-disclosure";
import { ProjectPhoto } from "@/components/site/project-photo";
import { QuoteLink } from "@/components/site/quote-link";
import { QuoteBand } from "@/components/site/quote-band";
import { ServiceHero, ServiceIndex } from "@/components/site/service-page";
import { scrollReveal } from "@/lib/scroll-motion";
import { buildingServices, technicalServices } from "@/lib/services";
import { routes } from "@/lib/site";
import { facadeWork, foundationsWork, photos } from "@/lib/work";

const examples = {
  construction: foundationsWork,
  renovation: null,
  finitions: facadeWork,
} as const;

const [construction, renovation, finish] = buildingServices;

function ServiceCopy({ service }: { service: (typeof buildingServices)[number] }) {
  const { id, name, description } = service;
  const example = examples[id];
  const direction = id === "renovation" ? "right" : "left";

  return (
    <div className="building-service-copy">
      <motion.h2 id={id + "-titre"} {...scrollReveal(direction)}>{name}</motion.h2>
      <motion.p {...scrollReveal(direction, "text", 0.1)}>{description}</motion.p>
      <div className="service-actions">
        <motion.div {...scrollReveal(direction, "text", 0.2)}><QuoteLink service={id} /></motion.div>
        {example && (
          <motion.div {...scrollReveal(direction === "left" ? "right" : "left", "text", 0.25)}>
            <Link className="text-action" href={routes.work + "#" + example.id}>
              {id === "construction" ? "Voir les fondations" : "Voir la façade"}
              <ArrowUpRightIcon size={18} aria-hidden />
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export function BuildingPageContent({ title }: { title: string }) {
  return (
    <>
      <ServiceHero
        title={title}
        label="Travaux du bâtiment"
        summary="INFOR TRAV intervient de la construction aux finitions, sur des bâtiments d’habitation et des locaux professionnels."
        photo={photos.villa}
      />

      <ServiceIndex services={buildingServices} />

      <div className="building-services">
        <section className="shell building-service new-build" id={construction.id} tabIndex={-1} aria-labelledby="construction-titre">
          <ServiceCopy service={construction} />
          <div className="new-build-photos">
            {[photos.foundations, photos.building].map((photo) => (
              <motion.figure key={photo.src} {...scrollReveal(photo === photos.foundations ? "left" : "right", "media")}>
                <ProjectPhoto photo={photo} sizes="(min-width: 85rem) 640px, (min-width: 48rem) 45vw, 100vw" />
                <figcaption>{photo.caption}</figcaption>
              </motion.figure>
            ))}
          </div>
        </section>

        <section className="building-service renovation" id={renovation.id} tabIndex={-1} aria-labelledby="renovation-titre">
          <div className="shell building-service-inner">
            <motion.figure {...scrollReveal("left", "media")}>
              <ProjectPhoto photo={photos.staircase} sizes="(min-width: 64rem) 430px, (min-width: 48rem) 40vw, 100vw" />
              <figcaption>{photos.staircase.caption}</figcaption>
            </motion.figure>
            <div>
              <ServiceCopy service={renovation} />
              <div className="renovation-note">
                <motion.h3 {...scrollReveal("right")}>Un exemple de demande</motion.h3>
                <motion.p {...scrollReveal("right", "text", 0.1)}>« Je souhaite réaménager un plateau de bureaux, déplacer des cloisons et reprendre les sols. »</motion.p>
              </div>
            </div>
          </div>
        </section>

        <section className="building-service finishes" id={finish.id} tabIndex={-1} aria-labelledby="finitions-titre">
          <div className="shell building-service-inner">
            <ServiceCopy service={finish} />
            <motion.figure {...scrollReveal("right", "media")}>
              <div className="facade-pair">
                <ProjectPhoto photo={photos.facade} sizes="(min-width: 48rem) 32vw, 55vw" />
                <ProjectPhoto photo={photos.corner} sizes="(min-width: 48rem) 22vw, 40vw" />
              </div>
              <figcaption>Pose des panneaux de façade, de la vitrine au retour d’angle.</figcaption>
            </motion.figure>
          </div>
        </section>
      </div>

      <section className="shell building-service premises" aria-labelledby="premises-title">
        <div className="premises-heading">
          <motion.h2 id="premises-title" {...scrollReveal("left")}>Locaux professionnels</motion.h2>
          <motion.div {...scrollReveal("right", "text", 0.1)}>
            <Link className="text-action" href={routes.work}>
              Voir les réalisations <ArrowUpRightIcon size={18} aria-hidden />
            </Link>
          </motion.div>
        </div>
        <div className="premises-views">
          {[photos.frame, photos.workshop].map((photo, index) => (
            <motion.figure key={photo.src} {...scrollReveal(index ? "right" : "left", "media", index * 0.1)}>
              <ProjectPhoto photo={photo} sizes="(min-width: 85rem) 624px, (min-width: 48rem) 46vw, 100vw" />
              <figcaption>{photo.caption}</figcaption>
            </motion.figure>
          ))}
        </div>
      </section>

      <section className="shell building-service room-plan" aria-labelledby="room-title">
        <div className="building-service-copy">
          <motion.h2 id="room-title" {...scrollReveal("left")}>Prises et climatisation</motion.h2>
          <motion.p {...scrollReveal("left", "text", 0.1)}>Le plan du bâtiment évolue ? Anticipez l’emplacement des prises et des unités de climatisation avant les finitions.</motion.p>
        </div>
        <div>
          {technicalServices.map(({ id, name }) => (
            <motion.div key={id} {...scrollReveal(id === "electricite" ? "right" : "left", "text")}>
              <Link href={routes.technical + "#" + id}>
                {name} <ArrowUpRightIcon size={22} aria-hidden />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="building-service building-faq" aria-labelledby="faq-title">
        <div className="shell quote-faq">
          <motion.h2 id="faq-title" {...scrollReveal("left")}>Avant de demander un devis</motion.h2>
          <div>
            <FaqDisclosure
              question="Je n’ai pas encore de plan. Que préciser ?"
              answer="Décrivez les espaces souhaités et leur usage. Une surface approximative suffit pour présenter votre idée. Signalez les dimensions qui restent à vérifier."
            />
            <FaqDisclosure
              question="Le local restera occupé. Faut-il le signaler ?"
              answer="Oui. Indiquez les espaces qui doivent rester accessibles, vos horaires et les contraintes d’accès au bâtiment."
            />
            <FaqDisclosure
              question="Quelles photos préparer pour une rénovation ?"
              answer="Prévoyez une vue d’ensemble du bâtiment ou de la zone concernée, puis une photo rapprochée des surfaces à reprendre. Évitez les visages et les documents personnels."
            />
          </div>
        </div>
      </section>

      <QuoteBand
        title="Préparez vos travaux"
        summary="Précisez le type de bâtiment et les travaux à réaliser, de la construction aux finitions."
        image={photos.foundations.src}
      />
    </>
  );
}
