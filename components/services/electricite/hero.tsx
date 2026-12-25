import { ArrowDownIcon } from "@phosphor-icons/react/ssr";
import { ProjectPhoto } from "@/components/site/project-photo";
import { QuoteLink } from "@/components/site/quote-link";
import { technicalServices } from "@/lib/services";
import { photos } from "@/lib/work";
import "./electricite.css";

const service = technicalServices[0];

export const heroTitle = "Installations électriques";
export const heroPhoto = photos.cabinet;

export function ElectricityHero() {
  return (
    <section className="electricity-hero dark-section" aria-labelledby="electricity-title">
      <div className="shell electricity-hero-copy">
        <p className="trade-label">Logements et locaux professionnels</p>
        <h1 id="electricity-title">{heroTitle}</h1>
        <p className="electricity-hero-summary">
          INFOR TRAV réalise vos travaux d’électricité, des prises aux éclairages, en neuf comme en rénovation.
        </p>
        <div className="portfolio-actions">
          <QuoteLink service={service.id} />
          <a className="text-action" href="#intervention">
            Voir les travaux <ArrowDownIcon size={18} aria-hidden />
          </a>
        </div>
      </div>
      <ProjectPhoto photo={heroPhoto} className="electricity-hero-photo" sizes="(min-width: 50rem) 68vw, 100vw" eager />
    </section>
  );
}
