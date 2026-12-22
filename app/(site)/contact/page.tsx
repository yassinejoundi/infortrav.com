import { ArrowUpRightIcon, EnvelopeSimpleIcon } from "@phosphor-icons/react/ssr";
import { CldImage } from "next-cloudinary";
import type { Metadata } from "next";
import { Suspense } from "react";
import { buildingServices, technicalServices } from "@/lib/services";
import { contact, quoteLabel, routes, siteName } from "@/lib/site";
import { ProjectPhoto } from "@/components/site/project-photo";
import { QuoteBand } from "@/components/site/quote-band";
import { ContactDetails, ContactGuide, ContactLead, ContactQuestions } from "./contact-content";
import { photos } from "@/lib/work";
import { cloudinaryConfig, cloudinaryImageUrl, cloudinaryPublicId } from "@/lib/cloudinary";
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
    images: [{ url: cloudinaryImageUrl(photos.contactHero.src, 1200, "jpg"), alt: photos.contactHero.alt }],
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
          <ContactLead />
          <div id="quote-request">
            <Suspense fallback={<p role="status">Préparation du formulaire…</p>}>
              <ServiceRequest searchParams={searchParams} />
            </Suspense>
          </div>
          <noscript>Pour demander un devis, appelez-nous ou écrivez-nous par e-mail.</noscript>
        </div>
        <aside className="contact-direct" aria-label="Coordonnées">
          <ContactDetails
            emailLink={
              <Suspense fallback={<EmailLink />}>
                <ServiceRequest searchParams={searchParams} emailOnly />
              </Suspense>
            }
          />
          <div className="contact-hero">
            <ProjectPhoto photo={photos.contactHero} sizes="(min-width: 60rem) 38vw, 100vw" eager />
            <div className="contact-brand-mark">
              <CldImage
                config={cloudinaryConfig}
                src={cloudinaryPublicId("/marque/infor-trav.png")}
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
      <ContactGuide />
      <ContactQuestions />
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
