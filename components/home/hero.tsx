import { ArrowDownRightIcon, ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { ProjectPhoto } from "@/components/site/project-photo";
import { QuoteLink } from "@/components/site/quote-link";
import { routes } from "@/lib/site";
import { photos } from "@/lib/work";

export function Hero() {
  return (
    <section className="shell home-hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <div className="hero-kicker" data-reveal>Travaux du bâtiment</div>
        <h1 id="hero-title" data-reveal="0.1">Construction <span>et rénovation</span></h1>
        <p data-reveal="0.2">INFOR TRAV réalise aussi vos travaux de finition, d’électricité et de climatisation.</p>
        <div className="hero-actions" data-reveal="0.3">
          <QuoteLink />
          <Link className="text-action" href={routes.work}>
            Voir les réalisations <ArrowUpRightIcon size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
      <figure className="hero-figure">
        <ProjectPhoto
          className="hero-image"
          photo={photos.hero}
          sizes="(min-width: 85rem) 720px, (min-width: 64rem) 55vw, (min-width: 48rem) calc(100vw - 5rem), calc(100vw - 2rem)"
          eager
        />
        <figcaption data-reveal><ArrowDownRightIcon size={19} aria-hidden="true" />{photos.hero.caption}</figcaption>
      </figure>
    </section>
  );
}
