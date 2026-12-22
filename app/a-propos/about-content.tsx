"use client";

import { ArrowUpRightIcon, EnvelopeSimpleIcon, MapPinIcon, PhoneIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { motion } from "motion/react";
import { HeroVideo } from "@/components/home/hero-video";
import { ProjectPhoto } from "@/components/site/project-photo";
import { QuoteBand } from "@/components/site/quote-band";
import { QuoteLink } from "@/components/site/quote-link";
import { scrollReveal } from "@/lib/scroll-motion";
import { serviceGroups } from "@/lib/services";
import { contact, routes } from "@/lib/site";
import { photos, projects } from "@/lib/work";

const identifiers = [
  ["Registre de commerce (RC)", "27215"],
  ["Identifiant fiscal (IF)", "18783679"],
  ["Identifiant commun de l’entreprise (ICE)", "002152634000021"],
  ["Affiliation à la CNSS", "4868660"],
  ["Taxe professionnelle (PAT)", "22480167"],
];

export function AboutContent() {
  return (
    <article className="about">
      <header className="shell about-hero">
        <div>
          <motion.p className="trade-label" {...scrollReveal("left")}>Entreprise du bâtiment</motion.p>
          <motion.h1 {...scrollReveal("left", "text", 0.1)}>À propos <span>d’INFOR TRAV</span></motion.h1>
          <motion.p className="about-lead" {...scrollReveal("left", "text", 0.2)}>Basée à {contact.city}, INFOR TRAV intervient sur des chantiers de construction, de rénovation et d’installation, pour l’habitat comme pour les locaux professionnels.</motion.p>
          <div className="about-actions">
            <motion.div {...scrollReveal("left", "text", 0.3)}><QuoteLink /></motion.div>
            <motion.div {...scrollReveal("right", "text", 0.35)}>
              <Link className="text-action" href={routes.work}>
                Nos réalisations <ArrowUpRightIcon size={18} aria-hidden />
              </Link>
            </motion.div>
          </div>
        </div>
        <motion.div {...scrollReveal("right", "media")}>
          <ProjectPhoto
            photo={photos.storefront}
            sizes="(min-width: 85rem) 700px, (min-width: 56rem) 50vw, 100vw"
            eager
          />
        </motion.div>
      </header>

      <section className="about-contact" aria-labelledby="contact-title">
        <h2 className="sr-only" id="contact-title">Coordonnées d’INFOR TRAV</h2>
        <address className="shell">
          <motion.div {...scrollReveal("left", "text")}>
            <MapPinIcon size={30} aria-hidden />
            <p><strong>{contact.street}</strong>{contact.city}, {contact.province}, Maroc</p>
          </motion.div>
          <motion.a href={contact.phoneHref} {...scrollReveal("right", "text", 0.1)}>
            <PhoneIcon size={30} aria-hidden />
            <span><strong>Appeler INFOR TRAV</strong>{contact.phone}</span>
          </motion.a>
          <motion.a href={"mailto:" + contact.email} {...scrollReveal("left", "text", 0.2)}>
            <EnvelopeSimpleIcon size={30} aria-hidden />
            <span><strong>Écrire par e-mail</strong>{contact.email}</span>
          </motion.a>
        </address>
      </section>

      <section className="shell about-section about-team" aria-labelledby="team-title">
        <div className="about-copy">
          <motion.h2 id="team-title" {...scrollReveal("left")}>Notre équipe sur le terrain</motion.h2>
          <motion.p {...scrollReveal("left", "text", 0.1)}>Sur un chantier, une partie de notre travail disparaît sous les finitions. Avant la dernière couche de peinture, il y a les murs à préparer et les câbles à raccorder.</motion.p>
          <motion.p {...scrollReveal("left", "text", 0.2)}>En 12 secondes, le film présente trois scènes de chantier : une intervention en façade, la préparation des murs et un raccordement électrique.</motion.p>
        </div>
        <motion.div className="about-team-player" {...scrollReveal("right", "media")}>
          <HeroVideo
            src="/medias/equipe.mp4"
            poster="/medias/equipe.webp"
            width={720}
            height={960}
            label="Film muet d’INFOR TRAV sur le terrain"
            description="Douze secondes d’interventions sur une façade, de préparation d’un mur et de raccordement électrique."
          />
        </motion.div>
      </section>

      <section className="about-section about-trades" aria-labelledby="trades-title">
        <div className="shell">
          <div className="about-copy">
            <motion.h2 id="trades-title" {...scrollReveal("left")}>Cinq métiers du bâtiment</motion.h2>
            <motion.p {...scrollReveal("left", "text", 0.1)}>Vous pouvez nous confier une seule intervention ou réunir plusieurs travaux dans la même demande.</motion.p>
            <motion.p {...scrollReveal("left", "text", 0.2)}>Pour aménager un plateau de bureaux, le plan des cloisons aide à positionner les prises et à prévoir la climatisation.</motion.p>
          </div>
          <ul>
            {serviceGroups.flatMap(({ href, services }) =>
              services.map(({ id, name }, index) => (
                <motion.li key={id} {...scrollReveal(index % 2 ? "right" : "left", "text", index * 0.08)}>
                  <Link href={href + "#" + id}>
                    {name} <ArrowUpRightIcon size={24} aria-hidden />
                  </Link>
                </motion.li>
              )),
            )}
          </ul>
        </div>
      </section>

      <section className="shell about-section about-places" aria-labelledby="places-title">
        <motion.h2 id="places-title" {...scrollReveal("left")}>À la maison et en atelier</motion.h2>
        <div className="places-pair">
          <motion.figure {...scrollReveal("left", "media")}>
            <ProjectPhoto photo={photos.terrace} sizes="(min-width: 85rem) 690px, (min-width: 48rem) 52vw, 100vw" />
            <figcaption>Sur cette terrasse, les stores couvrent le coin repas et le salon de jardin.</figcaption>
          </motion.figure>
          <motion.figure {...scrollReveal("right", "media")}>
            <ProjectPhoto photo={photos.atelier} sizes="(min-width: 85rem) 550px, (min-width: 48rem) 40vw, 100vw" />
            <figcaption>Dans cet atelier, les gaines passent sous la charpente, au-dessus des postes de travail.</figcaption>
          </motion.figure>
        </div>
      </section>

      <section className="about-section about-projects dark-section" aria-labelledby="projects-title">
        <div className="shell">
          <div className="projects-heading">
            <motion.h2 id="projects-title" {...scrollReveal("left")}>Nos chantiers en détail</motion.h2>
            <motion.div {...scrollReveal("right", "text", 0.1)}>
              <Link href={routes.work} className="text-action">
                Toutes les réalisations <ArrowUpRightIcon size={18} aria-hidden />
              </Link>
            </motion.div>
          </div>
          <ul>
            {projects.map(({ photo, id }, index) => (
              <motion.li key={id} {...scrollReveal(index % 2 ? "right" : "left", "media", index * 0.08)}>
                <Link href={routes.work + "#" + id}>
                  <ProjectPhoto photo={photo} sizes="(min-width: 85rem) 302px, (min-width: 55rem) 23vw, 48vw" />
                  <span>{photo.caption} <ArrowUpRightIcon size={18} aria-hidden /></span>
                </Link>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      <section className="shell about-section about-identity" aria-labelledby="identity-title">
        <motion.h2 id="identity-title" {...scrollReveal("left")}>Identifiants de l’entreprise</motion.h2>
        <dl>
          {identifiers.map(([label, value], index) => (
            <motion.div key={label} {...scrollReveal(index % 2 ? "right" : "left", "text", index * 0.06)}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </motion.div>
          ))}
        </dl>
      </section>

      <QuoteBand
        title="Contacter INFOR TRAV"
        summary="Indiquez où se trouve votre chantier et ce que vous souhaitez construire, rénover ou installer."
        image={photos.storefront.src}
      />
    </article>
  );
}
