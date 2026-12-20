import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  BuildingsIcon,
  HammerIcon,
  PaintRollerIcon,
  PlusIcon,
  PhoneIcon,
} from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { ProjectPhoto } from "@/components/site/project-photo";
import { QuoteLink } from "@/components/site/quote-link";
import { SiteFilm } from "@/components/site/site-film";
import { ScrollReveal } from "@/components/site/scroll-reveal";
import { buildingServices, technicalServices } from "@/lib/services";
import { contact, routes } from "@/lib/site";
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

        <section className="building-service renovation" id={renovation.id} tabIndex={-1} aria-labelledby="renovation-titre">
          <div className="shell building-service-inner">
            <figure data-reveal data-reveal-image>
              <ProjectPhoto photo={photos.staircase} sizes="(min-width: 64rem) 430px, (min-width: 48rem) 40vw, 100vw" />
              <figcaption>{photos.staircase.caption}</figcaption>
            </figure>
            <div>
              <ServiceCopy service={renovation} />
              <div className="renovation-note">
                <h3>Un exemple de demande</h3>
                <p>« Je souhaite transformer deux chambres en bureau, garder le sol et refaire les murs. »</p>
              </div>
            </div>
          </div>
        </section>

        <section className="building-service finishes" id={finish.id} tabIndex={-1} aria-labelledby="finitions-titre">
          <div className="shell building-service-inner">
            <ServiceCopy service={finish} />
            <figure data-reveal data-reveal-image>
              <div className="facade-pair">
                <ProjectPhoto photo={photos.facade} sizes="(min-width: 48rem) 32vw, 55vw" />
                <ProjectPhoto photo={photos.corner} sizes="(min-width: 48rem) 22vw, 40vw" />
              </div>
              <figcaption>Pose des panneaux de façade, de la vitrine au retour d’angle.</figcaption>
            </figure>
          </div>
        </section>
      </div>

      <section className="shell building-service premises" aria-labelledby="premises-title">
        <div className="premises-heading">
          <h2 id="premises-title">Locaux professionnels</h2>
          <Link className="text-action" href={routes.work}>
            Voir les réalisations <ArrowUpRightIcon size={18} aria-hidden />
          </Link>
        </div>
        <div className="premises-views">
          {[photos.frame, photos.workshop].map((photo) => (
            <figure key={photo.src} data-reveal data-reveal-image>
              <ProjectPhoto photo={photo} sizes="(min-width: 85rem) 624px, (min-width: 48rem) 46vw, 100vw" />
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="shell building-service room-plan" aria-labelledby="room-title">
        <div className="building-service-copy">
          <h2 id="room-title">Prises et climatisation</h2>
          <p>Un bureau change de place ? Une pièce se divise en deux ? Pensez à l’emplacement des prises et des unités de climatisation avant les finitions.</p>
        </div>
        <div>
          {technicalServices.map(({ id, name }) => (
            <Link key={id} href={routes.technical + "#" + id}>
              {name} <ArrowUpRightIcon size={22} aria-hidden />
            </Link>
          ))}
        </div>
      </section>

      <section className="building-service building-faq" aria-labelledby="faq-title">
        <div className="shell quote-faq">
          <h2 id="faq-title">Avant de demander un devis</h2>
          <div>
            <details>
              <summary>Je n’ai pas encore de plan. Que préciser ? <PlusIcon size={22} aria-hidden /></summary>
              <p>Décrivez les pièces souhaitées et leur usage. Une surface approximative suffit pour présenter votre idée. Signalez les dimensions qui restent à vérifier.</p>
            </details>
            <details>
              <summary>Le local restera occupé. Faut-il le signaler ? <PlusIcon size={22} aria-hidden /></summary>
              <p>Oui. Indiquez les espaces qui doivent rester accessibles, vos horaires et les contraintes d’accès au bâtiment.</p>
            </details>
            <details>
              <summary>Quelles photos préparer pour une rénovation ? <PlusIcon size={22} aria-hidden /></summary>
              <p>Prévoyez une vue d’ensemble de chaque pièce et une photo de près des surfaces à reprendre. Évitez les visages et les documents personnels.</p>
            </details>
          </div>
        </div>
      </section>

      <section className="building-quote" aria-labelledby="building-quote-title">
        <div className="shell building-quote-inner">
          <div data-reveal>
            <h2 id="building-quote-title">Votre projet de travaux</h2>
            <p>Précisez la ville, le type de bâtiment et les travaux à prévoir.</p>
          </div>
          <div className="building-actions">
            <QuoteLink inverted />
            <a className="text-action" href={contact.phoneHref}>
              <PhoneIcon size={20} aria-hidden /> Appeler le {contact.phone}
            </a>
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
}
