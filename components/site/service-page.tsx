import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  BuildingsIcon,
  HammerIcon,
  LightningIcon,
  PaintRollerIcon,
  PhoneIcon,
  SnowflakeIcon,
} from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { routes, contact } from "@/lib/site";
import type { serviceGroups } from "@/lib/services";
import { ProjectPhoto } from "./project-photo";
import { QuoteLink } from "./quote-link";
import { SiteFilm } from "./site-film";
import "../services/service.css";

const icons = {
  construction: BuildingsIcon,
  renovation: HammerIcon,
  finitions: PaintRollerIcon,
  electricite: LightningIcon,
  climatisation: SnowflakeIcon,
};

export function ServiceHero({ title, label, summary, photo, film }: {
  title: string;
  label: string;
  summary: string;
  photo: { src: string; alt: string };
  film?: "chantiers" | "installations";
}) {
  return (
    <section className="service-hero" aria-labelledby="service-title">
      <figure>
        <ProjectPhoto photo={photo} className="service-image" sizes="100vw" eager />
        <figcaption>Illustration créée par IA</figcaption>
      </figure>
      <div className="shell service-intro">
        <p className="trade-label">{label}</p>
        <h1 id="service-title">{title}</h1>
        <p>{summary}</p>
        <div className="service-actions">
          <QuoteLink />
          <SiteFilm name={film} />
        </div>
      </div>
    </section>
  );
}

export function ServiceIndex({ services }: {
  services: (typeof serviceGroups)[number]["services"];
}) {
  return (
    <nav className="service-index" aria-label="Dans cette page">
      <ul className="shell">
        {services.map(({ id, name }) => {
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
  );
}

export function ServiceQuote({ title, summary }: { title: string; summary: string }) {
  return (
    <section className="service-quote" aria-labelledby="service-quote-title">
      <div className="shell service-quote-inner">
        <div data-reveal>
          <h2 id="service-quote-title">{title}</h2>
          <p>{summary}</p>
        </div>
        <div className="service-actions">
          <QuoteLink inverted />
          <a className="text-action" href={contact.phoneHref}>
            <PhoneIcon size={20} aria-hidden /> Appeler le {contact.phone}
          </a>
        </div>
      </div>
    </section>
  );
}

export function ServicePage({
  group,
  description,
  examples,
}: {
  group: (typeof serviceGroups)[number];
  description: string;
  examples: Record<string, { id: string; photo: { src: string; alt: string; caption: string } }>;
}) {
  return (
    <article className="shell destination">
      <header className="destination-intro">
        <h1>{group.title}</h1>
        <p>{description}</p>
        <QuoteLink />
      </header>
      {group.services.map(({ id, name, description }) => {
        const example = examples[id];
        return (
          <section key={id} id={id} className="destination-row">
            <div>
              <h2>{name}</h2>
              <p>{description}</p>
              {example && (
                <Link href={routes.work + "#" + example.id} className="text-action">
                  Voir cette réalisation <ArrowUpRightIcon size={17} aria-hidden="true" />
                </Link>
              )}
            </div>
            {example && (
              <figure>
                <ProjectPhoto photo={example.photo} sizes="(min-width: 85rem) 685px, (min-width: 48rem) 50vw, calc(100vw - 2rem)" />
                <figcaption className="destination-caption">{example.photo.caption}</figcaption>
              </figure>
            )}
          </section>
        );
      })}
    </article>
  );
}
