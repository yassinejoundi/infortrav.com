import type { Metadata } from "next";
import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { ProjectPhoto } from "@/components/site/project-photo";
import { QuoteLink } from "@/components/site/quote-link";
import { ScrollReveal } from "@/components/site/scroll-reveal";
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
          summary="INFOR TRAV réalise vos installations électriques et de climatisation, en construction neuve comme en rénovation."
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
      </article>
    </ScrollReveal>
  );
}
