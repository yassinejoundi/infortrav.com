import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  BuildingsIcon,
  HammerIcon,
  PaintRollerIcon,
} from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { ProjectPhoto } from "@/components/site/project-photo";
import { QuoteLink } from "@/components/site/quote-link";
import { SiteFilm } from "@/components/site/site-film";
import { ScrollReveal } from "@/components/site/scroll-reveal";
import { buildingServices } from "@/lib/services";
import { routes } from "@/lib/site";
import { facadeWork, foundationsWork, photos } from "@/lib/work";

const icons = {
  construction: BuildingsIcon,
  renovation: HammerIcon,
  finitions: PaintRollerIcon,
};

const examples = {
  construction: foundationsWork,
  renovation: null,
  finitions: facadeWork,
} as const;

const [construction, renovation, finish] = buildingServices;

function ServiceCopy({ service }: { service: (typeof buildingServices)[number] }) {
  const { id, name, description } = service;
  const example = examples[id];

  return (
    <div className="building-service-copy" data-reveal>
      <h2 id={id + "-titre"}>{name}</h2>
      <p>{description}</p>
      <div className="building-actions">
        <QuoteLink service={id} />
        {example && (
          <Link className="text-action" href={routes.work + "#" + example.id}>
            {id === "construction" ? "Voir les fondations" : "Voir la façade"}
            <ArrowUpRightIcon size={18} aria-hidden />
          </Link>
        )}
      </div>
    </div>
  );
}

export function BuildingPageContent({ title }: { title: string }) {
  return (
    <ScrollReveal>
      <section className="building-hero" aria-labelledby="building-title">
        <figure>
          <ProjectPhoto photo={photos.villa} className="villa-image" sizes="100vw" eager />
          <figcaption>Illustration créée par IA</figcaption>
        </figure>
        <div className="shell building-intro">
          <p className="trade-label">Travaux du bâtiment</p>
          <h1 id="building-title">{title}</h1>
          <p>INFOR TRAV construit votre maison, rénove vos locaux et réalise vos finitions intérieures et extérieures.</p>
          <div className="building-actions">
            <QuoteLink />
            <SiteFilm />
          </div>
        </div>
      </section>

      <nav className="building-index" aria-label="Dans cette page">
        <ul className="shell">
          {buildingServices.map(({ id, name }) => {
            const Icon = icons[id];
            return (
              <li key={id}>
                <a href={"#" + id}>
                  <Icon size={32} aria-hidden="true" />
                  <span>{name}</span>
                  <ArrowDownIcon size={20} aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="building-services">
        <section className="shell building-service new-build" id={construction.id} tabIndex={-1} aria-labelledby="construction-titre">
          <ServiceCopy service={construction} />
          <div className="new-build-photos">
            {[photos.foundations, photos.building].map((photo) => (
              <figure key={photo.src} data-reveal data-reveal-image>
                <ProjectPhoto photo={photo} sizes="(min-width: 85rem) 640px, (min-width: 48rem) 45vw, 100vw" />
                <figcaption>{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        {[renovation, finish].map((service) => {
          const { id } = service;
          const example = examples[id];
          return (
            <section className="building-service" key={id} id={id} tabIndex={-1} aria-labelledby={id + "-titre"}>
              <div className="shell building-service-inner">
                <ServiceCopy service={service} />
                {example ? (
                  <figure data-reveal data-reveal-image>
                    <ProjectPhoto
                      className={"building-example-image building-example-image--" + id}
                      photo={example.photo}
                      sizes="(min-width: 85rem) 718px, (min-width: 48rem) 54vw, calc(100vw - 2rem)"
                    />
                    <figcaption>{example.photo.caption}</figcaption>
                  </figure>
                ) : (
                  <div className="building-brief" data-reveal="0.1">
                    <h3>Pour décrire votre rénovation</h3>
                    <ul>
                      <li>Le bâtiment et les pièces concernés</li>
                      <li>L’état actuel des espaces</li>
                      <li>L’usage prévu après les travaux</li>
                    </ul>
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>

      <section className="building-quote" aria-labelledby="building-quote-title">
        <div className="shell building-quote-inner">
          <div data-reveal>
            <h2 id="building-quote-title">Parlons de votre projet</h2>
            <p>Indiquez la ville et les travaux que vous prévoyez.</p>
          </div>
          <div data-reveal="0.1"><QuoteLink inverted /></div>
        </div>
      </section>
    </ScrollReveal>
  );
}
