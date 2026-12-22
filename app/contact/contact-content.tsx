"use client";

import { ArrowUpRightIcon, MapPinIcon, PhoneIcon } from "@phosphor-icons/react/ssr";
import type { ReactNode } from "react";
import { motion } from "motion/react";
import Link from "next/link";
import { FaqDisclosure } from "@/components/site/faq-disclosure";
import { ProjectPhoto } from "@/components/site/project-photo";
import { scrollReveal } from "@/lib/scroll-motion";
import { contact, quoteLabel, routes } from "@/lib/site";
import { photos } from "@/lib/work";

export function ContactLead() {
  return (
    <header>
      <motion.p className="trade-label" {...scrollReveal("left")}>Contact</motion.p>
      <motion.h1 {...scrollReveal("left", "text", 0.1)}>{quoteLabel}</motion.h1>
      <motion.p {...scrollReveal("left", "text", 0.2)}>Où se trouve votre chantier et quels travaux envisagez-vous ?</motion.p>
    </header>
  );
}

export function ContactDetails({ emailLink }: { emailLink: ReactNode }) {
  return (
    <address>
      <motion.a href={contact.phoneHref} {...scrollReveal("right")}>
        <PhoneIcon size={24} aria-hidden />
        <span>Appeler INFOR TRAV<strong>{contact.phone}</strong></span>
      </motion.a>
      <motion.div {...scrollReveal("left", "text", 0.1)}>{emailLink}</motion.div>
      <motion.p {...scrollReveal("right", "text", 0.2)}>
        <MapPinIcon size={24} aria-hidden />
        <span>Adresse<strong>{contact.street}<br />{contact.city}<br />{contact.province}, Maroc</strong></span>
      </motion.p>
    </address>
  );
}

export function ContactGuide() {
  return (
    <section className="contact-guide">
      <div className="shell">
        <div>
          <motion.p className="trade-label" {...scrollReveal("left")}>Photos du chantier</motion.p>
          <motion.h2 {...scrollReveal("left", "text", 0.1)}>Quelles photos joindre ?</motion.h2>
          <motion.p {...scrollReveal("left", "text", 0.2)}>Si vous avez des photos, ajoutez-les dans WhatsApp ou à votre e-mail avant l’envoi. Voici deux exemples tirés de nos chantiers.</motion.p>
          <motion.div {...scrollReveal("left", "text", 0.3)}>
            <Link className="action" href={routes.contact + "#quote-request"}>
              Décrire mon projet <ArrowUpRightIcon size={18} aria-hidden />
            </Link>
          </motion.div>
        </div>
        <motion.figure {...scrollReveal("right", "media")}>
          <ProjectPhoto photo={photos.facade} sizes="(min-width: 60rem) 34vw, (min-width: 34rem) 55vw, 100vw" />
          <figcaption><strong>Vue d’ensemble</strong>Montrez le bâtiment ou la zone concernée.</figcaption>
        </motion.figure>
        <motion.figure {...scrollReveal("left", "media", 0.1)}>
          <ProjectPhoto photo={photos.corner} sizes="(min-width: 60rem) 23vw, (min-width: 34rem) 40vw, 100vw" />
          <figcaption><strong>Vue de détail</strong>Cadrez la zone à reprendre.</figcaption>
        </motion.figure>
      </div>
    </section>
  );
}

export function ContactQuestions() {
  return (
    <section className="shell quote-faq contact-questions">
      <motion.h2 {...scrollReveal("left")}>Avant l’envoi</motion.h2>
      <div>
        <FaqDisclosure
          question="Comment regrouper plusieurs travaux ?"
          answer="Choisissez le type de travaux principal, puis listez les autres interventions dans « Votre projet ». Pour un plateau de bureaux, indiquez par exemple les cloisons à déplacer et les prises à prévoir."
        />
        <FaqDisclosure
          question="Faut-il connaître les dimensions exactes ?"
          answer="Une estimation suffit pour décrire votre projet. Si vous ne connaissez pas la surface, indiquez les zones concernées et les changements prévus."
        />
        <FaqDisclosure
          question="Quand ma demande est-elle envoyée ?"
          answer="Après validation du formulaire, votre demande est enregistrée pour permettre à INFOR TRAV de vous répondre."
        />
      </div>
    </section>
  );
}
