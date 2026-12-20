import type { Metadata } from "next";
import { ArrowUpRightIcon, EnvelopeSimpleIcon, MapPinIcon, PhoneIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { ProjectPhoto } from "@/components/site/project-photo";
import { QuoteLink } from "@/components/site/quote-link";
import { QuoteBand } from "@/components/site/quote-band";
import { ScrollReveal } from "@/components/site/scroll-reveal";
import { serviceGroups } from "@/lib/services";
import { contact, routes, siteName } from "@/lib/site";
import { photos, projects } from "@/lib/work";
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

const identifiers = [
  ["Registre de commerce (RC)", "27215"],
  ["Identifiant fiscal (IF)", "18783679"],
  ["Identifiant commun de l’entreprise (ICE)", "002152634000021"],
  ["Affiliation à la CNSS", "4868660"],
  ["Taxe professionnelle (PAT)", "22480167"],
];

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

        <section className="about-contact" aria-labelledby="contact-title">
          <h2 className="sr-only" id="contact-title">Coordonnées d’INFOR TRAV</h2>
          <address className="shell">
            <div>
              <MapPinIcon size={30} aria-hidden />
              <p><strong>{contact.street}</strong>{contact.city}, {contact.province}, Maroc</p>
            </div>
            <a href={contact.phoneHref}>
              <PhoneIcon size={30} aria-hidden />
              <span><strong>Appeler INFOR TRAV</strong>{contact.phone}</span>
            </a>
            <a href={"mailto:" + contact.email}>
              <EnvelopeSimpleIcon size={30} aria-hidden />
              <span><strong>Écrire par e-mail</strong>{contact.email}</span>
            </a>
          </address>
        </section>

        <section className="shell about-section about-team" aria-labelledby="team-title">
          <div className="about-copy" data-reveal>
            <h2 id="team-title">Notre équipe sur le terrain</h2>
            <p>Sur un chantier, une partie de notre travail disparaît sous les finitions. Avant la dernière couche de peinture, il y a les murs à préparer et les câbles à raccorder.</p>
            <p>Ce film de 12 secondes montre notre équipe à l’œuvre, en façade, à l’intérieur et devant une armoire électrique.</p>
          </div>
          <video
            controls
            playsInline
            preload="none"
            width="1080"
            height="640"
            poster="/medias/equipe.webp"
            src="/medias/equipe.mp4"
            aria-label="L’équipe prépare des murs et intervient sur une armoire électrique. Vues d’une façade, d’un plafond et d’une terrasse. Film sans son de 12 secondes."
          />
        </section>

        <section className="about-section about-trades" aria-labelledby="trades-title">
          <div className="shell">
            <div className="about-copy" data-reveal>
              <h2 id="trades-title">Cinq métiers du bâtiment</h2>
              <p>Vous pouvez nous confier une seule intervention ou réunir plusieurs travaux dans la même demande.</p>
              <p>Pour transformer un local en bureau, par exemple, le plan des cloisons aide à prévoir les prises et les pièces à climatiser.</p>
            </div>
            <ul>
              {serviceGroups.map(({ href, services }) =>
                services.map(({ id, name }) => (
                  <li key={id}>
                    <Link href={href + "#" + id}>
                      {name} <ArrowUpRightIcon size={24} aria-hidden />
                    </Link>
                  </li>
                )),
              )}
            </ul>
          </div>
        </section>

        <section className="shell about-section about-places" aria-labelledby="places-title">
          <h2 id="places-title">À la maison et en atelier</h2>
          <div className="places-pair">
            <figure data-reveal data-reveal-image>
              <ProjectPhoto photo={photos.terrace} sizes="(min-width: 85rem) 690px, (min-width: 48rem) 52vw, 100vw" />
              <figcaption>Sur cette terrasse, les stores couvrent le coin repas et le salon de jardin.</figcaption>
            </figure>
            <figure data-reveal data-reveal-image>
              <ProjectPhoto photo={photos.atelier} sizes="(min-width: 85rem) 550px, (min-width: 48rem) 40vw, 100vw" />
              <figcaption>Dans cet atelier, les gaines passent sous la charpente, au-dessus des postes de travail.</figcaption>
            </figure>
          </div>
        </section>

        <section className="about-section about-projects dark-section" aria-labelledby="projects-title">
          <div className="shell">
            <div className="projects-heading">
              <h2 id="projects-title">Nos chantiers en détail</h2>
              <Link href={routes.work} className="text-action">
                Toutes les réalisations <ArrowUpRightIcon size={18} aria-hidden />
              </Link>
            </div>
            <ul>
              {projects.map(({ photo, id }) => (
                <li key={id} data-reveal data-reveal-image>
                  <Link href={routes.work + "#" + id}>
                    <ProjectPhoto photo={photo} sizes="(min-width: 85rem) 302px, (min-width: 55rem) 23vw, 48vw" />
                    <span>{photo.caption} <ArrowUpRightIcon size={18} aria-hidden /></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="shell about-section about-identity" aria-labelledby="identity-title">
          <h2 id="identity-title">Identifiants de l’entreprise</h2>
          <dl>
            {identifiers.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <QuoteBand
          title="Contacter INFOR TRAV"
          summary="Indiquez où se trouve votre chantier et ce que vous souhaitez construire, rénover ou installer."
          image={photos.storefront.src}
        />
      </article>
    </ScrollReveal>
  );
}
