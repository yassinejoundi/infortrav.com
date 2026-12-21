import { ArrowUpRightIcon, EnvelopeSimpleIcon, MapPinIcon, PhoneIcon } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import type { Metadata } from "next";
import { Suspense } from "react";
import { FaqDisclosure } from "@/components/site/faq-disclosure";
import { buildingServices, technicalServices } from "@/lib/services";
import { contact, quoteLabel, routes, siteName } from "@/lib/site";
import { SiteFilm } from "@/components/site/site-film";
import { ProjectPhoto } from "@/components/site/project-photo";
import { QuoteBand } from "@/components/site/quote-band";
import { photos } from "@/lib/work";
import { QuoteRequest } from "./quote-request";
import "./contact-brand.css";
import "./contact.css";

const description = "Préparez votre demande de devis pour vos travaux de construction, de rénovation, de finition, d’électricité ou de climatisation. Contactez INFOR TRAV à Sidi Kacem.";

export const metadata: Metadata = {
  title: quoteLabel,
  description,
  alternates: { canonical: routes.contact },
  openGraph: {
    title: quoteLabel + " | " + siteName,
    description,
    locale: "fr_MA",
    type: "website",
    url: routes.contact,
    images: [{ url: photos.contactHero.src, alt: photos.contactHero.alt }],
  },
};

function EmailLink({ serviceName }: { serviceName?: string }) {
  const subject = serviceName ? quoteLabel + " – " + serviceName : quoteLabel;
  return (
    <a href={"mailto:" + contact.email + "?subject=" + encodeURIComponent(subject)}>
      <EnvelopeSimpleIcon size={24} aria-hidden />
      <span>Écrire par e-mail<strong>{contact.email}</strong></span>
      <ArrowUpRightIcon size={18} aria-hidden />
    </a>
  );
}

async function ServiceRequest({ searchParams, emailOnly }: {
  searchParams: PageProps<"/contact">["searchParams"];
  emailOnly?: boolean;
}) {
  const { service } = await searchParams;
  const selected = [...buildingServices, ...technicalServices].find(({ id }) => id === service);
  if (emailOnly) return <EmailLink serviceName={selected?.name} />;
  return <QuoteRequest key={selected?.id} initialService={selected?.id} />;
}

export default function ContactPage({ searchParams }: PageProps<"/contact">) {
  return (
    <article className="contact-page">
      <div className="shell contact-grid">
        <div>
          <header>
            <p className="trade-label">Contact</p>
            <h1>{quoteLabel}</h1>
            <p>Où se trouve votre chantier et quels travaux envisagez-vous ?</p>
          </header>
          <Suspense fallback={<p role="status">Préparation du formulaire…</p>}>
            <ServiceRequest searchParams={searchParams} />
          </Suspense>
          <noscript>Pour demander un devis, appelez-nous ou écrivez-nous par e-mail.</noscript>
        </div>
        <aside className="contact-direct" aria-label="Coordonnées">
          <address>
            <a href={contact.phoneHref}>
              <PhoneIcon size={24} aria-hidden />
              <span>Appeler INFOR TRAV<strong>{contact.phone}</strong></span>
              <ArrowUpRightIcon size={18} aria-hidden />
            </a>
            <Suspense fallback={<EmailLink />}>
              <ServiceRequest searchParams={searchParams} emailOnly />
            </Suspense>
            <p>
              <MapPinIcon size={24} aria-hidden />
              <span>Adresse<strong>{contact.street}<br />{contact.city}<br />{contact.province}, Maroc</strong></span>
            </p>
          </address>
          <div className="contact-hero">
            <ProjectPhoto photo={photos.contactHero} sizes="(min-width: 60rem) 38vw, 100vw" eager />
            <div className="contact-brand-mark">
              <Image
                src="/marque/infor-trav.png"
                alt="INFOR TRAV"
                fill
                sizes="(min-width: 60rem) 24vw, 60vw"
                loading="eager"
              />
            </div>
            <span className="contact-hero-label" aria-hidden="true">Illustration</span>
          </div>
        </aside>
      </div>
      <section className="contact-guide">
        <div className="shell">
          <div>
            <p className="trade-label">Photos du chantier</p>
            <h2>Quelles photos joindre ?</h2>
            <p>Si vous avez des photos, ajoutez-les dans WhatsApp ou à votre e-mail avant l’envoi. Voici deux exemples tirés de nos chantiers.</p>
            <SiteFilm />
          </div>
          <figure>
            <ProjectPhoto photo={photos.facade} sizes="(min-width: 60rem) 34vw, (min-width: 34rem) 55vw, 100vw" />
            <figcaption><strong>Vue d’ensemble</strong>Montrez la pièce ou la façade entière.</figcaption>
          </figure>
          <figure>
            <ProjectPhoto photo={photos.corner} sizes="(min-width: 60rem) 23vw, (min-width: 34rem) 40vw, 100vw" />
            <figcaption><strong>Vue de détail</strong>Cadrez la zone à reprendre.</figcaption>
          </figure>
        </div>
      </section>
      <section className="shell quote-faq contact-questions">
        <h2>Avant l’envoi</h2>
        <div>
          <FaqDisclosure
            question="Comment regrouper plusieurs travaux ?"
            answer="Choisissez le type de travaux principal, puis listez les autres interventions dans « Votre projet ». Par exemple, pour rénover une cuisine, précisez si vous souhaitez aussi déplacer des prises."
          />
          <FaqDisclosure
            question="Faut-il connaître les dimensions exactes ?"
            answer="Une estimation suffit pour décrire votre projet. Si vous ne connaissez pas la surface, indiquez les pièces concernées et ce que vous voulez y changer."
          />
          <FaqDisclosure
            question="Quand ma demande est-elle envoyée ?"
            answer="Après validation du formulaire, votre demande est enregistrée pour permettre à INFOR TRAV de vous répondre."
          />
        </div>
      </section>
      <QuoteBand
        title="Échangez directement avec nous"
        summary="Si vous avez déjà préparé un descriptif ou des photos, joignez-les à votre e-mail."
        image={photos.atelier.src}
      >
        <a className="action" href={"mailto:" + contact.email + "?subject=" + encodeURIComponent(quoteLabel)}>
          <EnvelopeSimpleIcon size={20} aria-hidden="true" /> Écrire par e-mail
        </a>
      </QuoteBand>
    </article>
  );
}
