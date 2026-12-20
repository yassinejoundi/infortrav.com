import { ArrowRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { ProjectPhoto } from "@/components/site/project-photo";
import { QuoteLink } from "@/components/site/quote-link";
import { routes } from "@/lib/site";
import { photos } from "@/lib/work";
import { SiteFilm } from "@/components/site/site-film";

export function Hero() {
  return (
    <section className="shell home-hero" aria-labelledby="hero-title">
      <div>
        <p className="trade-label">Entreprise du bâtiment</p>
        <h1 id="hero-title">Construction <span>et rénovation</span></h1>
        <p className="hero-summary">INFOR TRAV construit et rénove vos maisons et locaux professionnels, des fondations aux finitions.</p>
        <div className="hero-actions">
          <QuoteLink />
          <Link className="text-action" href={routes.work}>
            Voir les réalisations <ArrowRightIcon size={18} aria-hidden />
          </Link>
        </div>
      </div>
      <figure>
        <ProjectPhoto
          className="hero-image"
          photo={photos.illustration}
          sizes="(min-width: 85rem) 716px, (min-width: 58rem) 53vw, 100vw"
          eager
        />
        <SiteFilm />
        <figcaption>Illustration créée par IA</figcaption>
      </figure>
    </section>
  );
}
