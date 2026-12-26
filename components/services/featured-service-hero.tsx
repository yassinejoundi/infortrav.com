import { ArrowDownIcon } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import { QuoteLink } from "@/components/site/quote-link";
import { ProjectPhoto } from "@/components/site/project-photo";
import type { ServiceId } from "@/lib/services";
import "./featured-service-hero.css";

export function FeaturedServiceHero({ id, tradeLabel, title, summary, photo, service, sectionLink, localImage = false }: {
  id: string;
  tradeLabel?: string;
  title: string;
  summary: string;
  photo: { src: string; alt: string };
  service?: ServiceId;
  sectionLink: { href: string; label: string };
  localImage?: boolean;
}) {
  return (
    <section className="services-hero dark-section" aria-labelledby={id}>
      <div className="shell services-hero-copy">
        {tradeLabel && <p className="trade-label">{tradeLabel}</p>}
        <h1 className="services-hero-title" id={id}>{title}</h1>
        <p className="services-hero-summary">{summary}</p>
        <div className="portfolio-actions">
          <QuoteLink service={service} />
          <a className="text-action" href={sectionLink.href}>{sectionLink.label} <ArrowDownIcon size={18} aria-hidden /></a>
        </div>
      </div>
      {localImage ? (
        <figure className="project-photo services-hero-image">
          <Image src={photo.src} alt={photo.alt} fill sizes="100vw" preload />
          <figcaption>Image d’illustration</figcaption>
        </figure>
      ) : (
        <ProjectPhoto photo={photo} className="services-hero-image" sizes="100vw" eager />
      )}
    </section>
  );
}
