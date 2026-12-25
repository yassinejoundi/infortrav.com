import { ArrowDownIcon } from "@phosphor-icons/react/ssr";
import { ProjectPhoto } from "@/components/site/project-photo";
import { QuoteLink } from "@/components/site/quote-link";
import { services } from "@/lib/services";
import { photos } from "@/lib/work";

export function CatalogueHero() {
  return (
    <section className="catalogue-opening" aria-labelledby="catalogue-title">
      <div className="shell portfolio-hero catalogue-hero">
        <div className="portfolio-hero-copy">
          <h1 id="catalogue-title">Construction et travaux du bâtiment</h1>
          <p>INFOR TRAV construit, rénove et équipe votre logement ou votre local professionnel.</p>
          <div className="portfolio-actions">
            <QuoteLink />
            <a className="text-action" href="#metiers">Explorer les métiers <ArrowDownIcon size={18} aria-hidden /></a>
          </div>
        </div>
        <figure className="portfolio-hero-photo">
          <ProjectPhoto photo={photos.hero} sizes="(min-width: 85rem) 700px, (min-width: 56rem) 53vw, 100vw" eager />
          <figcaption>{photos.hero.caption}</figcaption>
        </figure>
      </div>
      <nav className="shell catalogue-index" id="metiers" aria-label="Métiers sur cette page" tabIndex={-1}>
        <ul>
          {services.map(({ id, name }) => (
            <li key={id}><a href={`#${id}`}>{name} <ArrowDownIcon size={16} aria-hidden /></a></li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
