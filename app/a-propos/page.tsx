import type { Metadata } from "next";
import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { ProjectPhoto } from "@/components/site/project-photo";
import { QuoteLink } from "@/components/site/quote-link";
import { ScrollReveal } from "@/components/site/scroll-reveal";
import { contact, routes, siteName } from "@/lib/site";
import { photos } from "@/lib/work";
import "./about.css";

const title = "À propos";
const description = `Basée à ${contact.city}, INFOR TRAV réunit cinq métiers du bâtiment, de la construction à la climatisation. Découvrez notre équipe et nos chantiers.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: routes.about },
  openGraph: {
    title: title + " | " + siteName,
    description,
    locale: "fr_MA",
    type: "website",
    url: routes.about,
    images: [{ url: photos.storefront.src, alt: photos.storefront.alt }],
  },
};

export default function AboutPage() {
  return (
    <ScrollReveal>
      <article className="about">
        <header className="shell about-hero">
          <div>
            <p className="trade-label">Entreprise du bâtiment</p>
            <h1>À propos <span>d’INFOR TRAV</span></h1>
            <p className="about-lead">Basés à {contact.city}, nous construisons, rénovons et équipons vos maisons et vos locaux professionnels.</p>
            <div className="about-actions">
              <QuoteLink />
              <Link className="text-action" href={routes.work}>
                Nos réalisations <ArrowUpRightIcon size={18} aria-hidden />
              </Link>
            </div>
          </div>
          <ProjectPhoto
            photo={photos.storefront}
            sizes="(min-width: 85rem) 700px, (min-width: 56rem) 50vw, 100vw"
            eager
          />
        </header>
      </article>
    </ScrollReveal>
  );
}
