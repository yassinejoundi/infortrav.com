import type { Metadata } from "next";
import { ArrowUpRightIcon, PlusIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { ProjectPhoto } from "@/components/site/project-photo";
import { QuoteLink } from "@/components/site/quote-link";
import { ScrollReveal } from "@/components/site/scroll-reveal";
import { QuoteBand } from "@/components/site/quote-band";
import { ServiceHero, ServiceIndex } from "@/components/site/service-page";
import { serviceGroups, technicalServices } from "@/lib/services";
import { routes, siteName } from "@/lib/site";
import { cabinetWork, coolingWork, photos } from "@/lib/work";
import "./technical.css";

const title = serviceGroups[1].title;
const description = "INFOR TRAV réalise vos installations électriques et de climatisation dans les logements et les locaux professionnels. Découvrez les chantiers et demandez un devis.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: routes.technical },
  openGraph: {
    title: title + " | " + siteName,
    description,
    locale: "fr_MA",
    type: "website",
    url: routes.technical,
    images: [{ url: photos.rooftop.src, alt: photos.rooftop.alt }],
  },
};

const [power, cooling] = technicalServices;

export default function TechnicalPage() {
  return (
    <ScrollReveal>
      <article className="technical">
        <ServiceHero
          title={title}
          label="Installations techniques"
          summary="INFOR TRAV équipe votre maison ou votre local professionnel, en neuf comme en rénovation."
          photo={photos.rooftop}
          film="installations"
        />
        <ServiceIndex services={technicalServices} />

        <section className="shell tech-section tech-split" id={power.id} tabIndex={-1} aria-labelledby="power-title">
          <div className="tech-copy" data-reveal>
            <h2 id="power-title">{power.name}</h2>
            <p>{power.description}</p>
            <div className="service-actions">
              <QuoteLink service={power.id} />
              <Link href={routes.work + "#" + cabinetWork.id} className="text-action">
                Voir les raccordements <ArrowUpRightIcon size={18} aria-hidden />
              </Link>
            </div>
          </div>
          <figure data-reveal data-reveal-image>
            <div className="cabinet-views">
              <ProjectPhoto photo={photos.cables} sizes="(min-width: 85rem) 385px, (min-width: 48rem) 29vw, 54vw" />
              <ProjectPhoto photo={cabinetWork.photo} sizes="(min-width: 85rem) 305px, (min-width: 48rem) 23vw, 39vw" />
            </div>
            <figcaption>Arrivée des câbles au-dessus de l’armoire et détail des raccordements en cuivre.</figcaption>
          </figure>
        </section>

        <section className="tech-section climate" id={cooling.id} tabIndex={-1} aria-labelledby="climate-title">
          <div className="shell">
            <div className="tech-copy tech-split" data-reveal>
              <h2 id="climate-title">{cooling.name}</h2>
              <div>
                <p>{cooling.description}</p>
                <div className="service-actions">
                  <QuoteLink service={cooling.id} />
                  <Link href={routes.work + "#" + coolingWork.id} className="text-action">
                    Voir les unités en toiture <ArrowUpRightIcon size={18} aria-hidden />
                  </Link>
                </div>
              </div>
            </div>
            <div className="climate-views">
              {[photos.indoor, coolingWork.photo].map((photo) => (
                <figure key={photo.src} data-reveal data-reveal-image>
                  <ProjectPhoto photo={photo} sizes="(min-width: 85rem) 640px, (min-width: 48rem) 48vw, 100vw" />
                  <figcaption>{photo.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="shell tech-section workshop-views" aria-labelledby="workshop-title">
          <div className="tech-copy" data-reveal>
            <h2 id="workshop-title">Les gaines en atelier et en façade</h2>
            <p>À l’intérieur, la gaine descend de la charpente jusqu’à la grille. En façade, le conduit métallique suit le mur et passe au-dessus de l’entrée.</p>
            <Link className="text-action" href={routes.work}>
              Voir les réalisations <ArrowUpRightIcon size={18} aria-hidden />
            </Link>
          </div>
          {[photos.duct, photos.exteriorDuct].map((photo) => (
            <figure key={photo.src} data-reveal data-reveal-image>
              <ProjectPhoto photo={photo} sizes="(min-width: 85rem) 340px, (min-width: 48rem) 27vw, 45vw" />
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </section>

        <section className="tech-section awning-study" aria-labelledby="awning-title">
          <div className="shell tech-split">
            <video
              width="540"
              height="962"
              controls
              playsInline
              preload="none"
              poster="/medias/store-terrasse.webp"
              src="/medias/store-terrasse.mp4"
              aria-label="La toile du store se replie le long des rails au-dessus de la terrasse. Vidéo sans son."
            />
            <div className="tech-copy" data-reveal>
              <h2 id="awning-title">Un store en mouvement</h2>
              <p>Sur cette terrasse, la toile se replie le long des rails pour laisser entrer la lumière.</p>
              <p>Vous prévoyez un store ou un volet motorisé ? Indiquez où vous souhaitez placer la commande et si une alimentation électrique existe déjà à proximité.</p>
            </div>
          </div>
        </section>

        <section className="shell tech-section tech-split tech-renovation" aria-labelledby="renovation-plan-title">
          <div className="tech-copy" data-reveal>
            <h2 id="renovation-plan-title">Vous rénovez votre maison ?</h2>
            <p>Si vos travaux s’étendent du séjour à la terrasse, précisez où vous voulez des prises et des éclairages. Indiquez aussi les murs et les plafonds à reprendre.</p>
            <Link className="text-action" href={routes.building + "#renovation"}>
              Voir les travaux de rénovation <ArrowUpRightIcon size={18} aria-hidden />
            </Link>
          </div>
          <ProjectPhoto photo={photos.terrace} sizes="(min-width: 85rem) 705px, (min-width: 48rem) 54vw, 100vw" />
        </section>

        <section className="tech-section tech-faq" aria-labelledby="technical-faq-title">
          <div className="shell quote-faq">
            <h2 id="technical-faq-title">Préparer votre demande de devis</h2>
            <div>
              <details>
                <summary>Que préciser pour une installation électrique ? <PlusIcon size={22} aria-hidden /></summary>
                <p>Indiquez les pièces concernées et les appareils que vous allez y utiliser. Pour un atelier, précisez aussi où se trouveront les machines.</p>
              </details>
              <details>
                <summary>Comment décrire les pièces à climatiser ? <PlusIcon size={22} aria-hidden /></summary>
                <p>Pour chaque pièce, donnez sa surface approximative, sa hauteur sous plafond et les heures où le soleil entre par les fenêtres.</p>
              </details>
              <details>
                <summary>Puis-je regrouper les deux types de travaux ? <PlusIcon size={22} aria-hidden /></summary>
                <p>Oui. Indiquez dans le même message ce qui relève de l’électricité et de la climatisation. Précisez si les lieux sont occupés pendant les travaux.</p>
              </details>
            </div>
          </div>
        </section>

        <QuoteBand
          title="Décrivez votre installation"
          summary="Indiquez les pièces à équiper et les travaux d’électricité ou de climatisation prévus."
          image={photos.workshop.src}
        />
      </article>
    </ScrollReveal>
  );
}
