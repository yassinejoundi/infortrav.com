import { ArrowRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { QuoteLink } from "@/components/site/quote-link";
import { routes } from "@/lib/site";
import { SiteFilm } from "@/components/site/site-film";
import { HeroVideo } from "./hero-video";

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
        <HeroVideo />
        <SiteFilm />
        <figcaption>Images de chantier INFOR TRAV et plan de stock Pexels.</figcaption>
      </figure>
    </section>
  );
}
