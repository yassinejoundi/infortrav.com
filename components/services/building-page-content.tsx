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

export function BuildingPageContent({ title }: { title: string }) {
  return (
    <ScrollReveal>
      <section className="shell building-hero" aria-labelledby="building-title">
        <div className="building-intro">
          <h1 id="building-title">{title}</h1>
          <div className="building-summary">
            <p>INFOR TRAV réalise vos travaux de construction, de rénovation et de finition pour votre logement ou votre local professionnel.</p>
            <QuoteLink />
          </div>
        </div>
        <figure>
          <ProjectPhoto
            photo={photos.hero}
            className="building-hero-image"
            sizes="(min-width: 85rem) 1280px, (min-width: 48rem) calc(100vw - 5rem), calc(100vw - 2rem)"
            eager
          />
          <figcaption>{photos.hero.caption}</figcaption>
        </figure>
      </section>

      <nav className="shell building-index" aria-label="Dans cette page">
        <ul>
          {buildingServices.map(({ id, name }) => {
            const Icon = icons[id];
            return (
              <li key={id}>
                <a href={"#" + id}>
                  <Icon size={23} aria-hidden="true" />
                  <span>{name}</span>
                  <ArrowDownIcon size={17} weight="bold" aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="building-services">
        {buildingServices.map(({ id, name, description }) => {
          const example = examples[id];

          return (
            <section
              className="building-service"
              key={id}
              id={id}
              tabIndex={-1}
              aria-labelledby={id + "-titre"}
            >
              <div className="shell building-service-inner">
                <div className="building-service-copy" data-reveal>
                  <h2 id={id + "-titre"}>{name}</h2>
                  <p>{description}</p>
                  <div className="building-service-actions">
                    <QuoteLink service={id} />
                    {example && (
                      <Link
                        className="text-action"
                        href={routes.work + "#" + example.id}
                        aria-label={"Voir la réalisation – " + example.photo.caption}
                      >
                        Voir la réalisation <ArrowUpRightIcon size={17} aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </div>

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
