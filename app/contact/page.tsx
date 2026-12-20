import { ArrowUpRightIcon, EnvelopeSimpleIcon, MapPinIcon, PhoneIcon } from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import { Suspense } from "react";
import { buildingServices, technicalServices } from "@/lib/services";
import { contact, quoteLabel, routes, siteName } from "@/lib/site";
import { SiteFilm } from "@/components/site/site-film";
import { ProjectPhoto } from "@/components/site/project-photo";
import { photos } from "@/lib/work";
import { QuoteRequest } from "./quote-request";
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
    images: [{ url: photos.storefront.src, alt: photos.storefront.alt }],
  },
};

function EmailLink() {
  return (
    <a href={"mailto:" + contact.email + "?subject=" + encodeURIComponent(quoteLabel)}>
      <EnvelopeSimpleIcon size={24} aria-hidden />
      <span>Écrire par e-mail<strong>{contact.email}</strong></span>
      <ArrowUpRightIcon size={18} aria-hidden />
    </a>
  );
}

async function ServiceRequest({ searchParams }: Pick<PageProps<"/contact">, "searchParams">) {
  const { service } = await searchParams;
  const selected = [...buildingServices, ...technicalServices].find(({ id }) => id === service);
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
            <p>Où se trouve votre chantier et quels travaux envisagez-vous ?</p>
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
            <EmailLink />
            <p>
              <MapPinIcon size={24} aria-hidden />
              <span>Adresse<strong>{contact.street}, {contact.city}<br />{contact.province}, Maroc</strong></span>
            </p>
          </address>
          <ProjectPhoto photo={photos.storefront} sizes="(min-width: 60rem) 38vw, 100vw" eager />
        </aside>
      </div>
      <section className="contact-guide">
        <div className="shell">
          <div>
            <p className="trade-label">Photos du chantier</p>
            <h2>Quelles photos joindre ?</h2>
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
    </article>
  );
}
