import { ArrowDownIcon, ArrowLeftIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { ProjectPhoto } from "@/components/site/project-photo";
import { QuoteLink } from "@/components/site/quote-link";
import type { ServiceId } from "@/lib/services";
import { routes } from "@/lib/site";

export function DetailHero({ service, title, summary, photo, caption }: {
  service: ServiceId;
  title: string;
  summary: string;
  photo: { src: string; alt: string };
  caption: string;
}) {
  const dark = service === "electricite" ? " dark-section" : "";

  return (
    <section className={`detail-opening detail-opening--${service}${dark}`} aria-labelledby="detail-title">
      <div className="shell detail-return">
        <Link className="text-action" href={`${routes.services}#${service}`}>
          <ArrowLeftIcon size={18} aria-hidden /> Tous les services
        </Link>
      </div>
      <div className="shell portfolio-hero detail-hero">
        <div className="portfolio-hero-copy">
          <h1 id="detail-title">{title}</h1>
          <p>{summary}</p>
          <div className="portfolio-actions">
            <QuoteLink service={service} />
            <a className="text-action" href="#intervention">Préparer les travaux <ArrowDownIcon size={18} aria-hidden /></a>
          </div>
        </div>
        <figure className="portfolio-hero-photo">
          <ProjectPhoto photo={photo} sizes="(min-width: 85rem) 700px, (min-width: 56rem) 53vw, 100vw" eager />
          <figcaption>{caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
