import { ArrowDownIcon } from "@phosphor-icons/react/ssr";
import { ProjectPhoto } from "@/components/site/project-photo";
import { QuoteLink } from "@/components/site/quote-link";
import { photos } from "@/lib/work";

export function ServicesHero() {
  return (
    <section className="services-hero dark-section" aria-labelledby="services-title">
      <div className="shell services-hero-copy">
        <h1 className="services-hero-title" id="services-title">Travaux du bâtiment</h1>
        <p className="services-hero-summary">
          Construction, rénovation, finitions, électricité et climatisation pour votre logement ou votre local professionnel.
        </p>
        <div className="portfolio-actions">
          <QuoteLink />
          <a className="text-action" href="#metiers">Explorer les métiers <ArrowDownIcon size={18} aria-hidden /></a>
        </div>
      </div>
      <ProjectPhoto photo={photos.hero} className="services-hero-image" sizes="100vw" eager />
    </section>
  );
}
