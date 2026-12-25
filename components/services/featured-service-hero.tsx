import { ArrowDownIcon } from "@phosphor-icons/react/ssr";
import { ProjectPhoto } from "@/components/site/project-photo";
import { QuoteLink } from "@/components/site/quote-link";
import type { ServiceId } from "@/lib/services";
import "./featured-service-hero.css";

export function FeaturedServiceHero({ id, title, summary, photo, service, sectionLink }: {
  id: string;
  title: string;
  summary: string;
  photo: { src: string; alt: string };
  service?: ServiceId;
  sectionLink: { href: string; label: string };
}) {
  return (
    <section className="services-hero dark-section" aria-labelledby={id}>
      <div className="shell services-hero-copy">
        <h1 className="services-hero-title" id={id}>{title}</h1>
        <p className="services-hero-summary">{summary}</p>
        <div className="portfolio-actions">
          <QuoteLink service={service} />
          <a className="text-action" href={sectionLink.href}>{sectionLink.label} <ArrowDownIcon size={18} aria-hidden /></a>
        </div>
      </div>
      <ProjectPhoto photo={photo} className="services-hero-image" sizes="100vw" eager />
    </section>
  );
}
