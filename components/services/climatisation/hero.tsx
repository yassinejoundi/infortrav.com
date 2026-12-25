import { ArrowDownIcon } from "@phosphor-icons/react/ssr";
import { ProjectPhoto } from "@/components/site/project-photo";
import { QuoteLink } from "@/components/site/quote-link";
import { technicalServices } from "@/lib/services";
import { photos } from "@/lib/work";
import "../service.css";
import styles from "./hero.module.css";

const service = technicalServices[1];

export const heroTitle = service.name;
export const heroPhoto = photos.outdoor;

export function CoolingHero() {
  return (
    <section className={`service-hero dark-section ${styles.hero}`} aria-labelledby="cooling-title">
      <div className="shell service-intro">
        <p className="trade-label">Installations techniques</p>
        <h1 id="cooling-title">{heroTitle}</h1>
        <p>INFOR TRAV installe la climatisation dans les logements et les locaux professionnels, en neuf comme en rénovation.</p>
        <div className="service-actions">
          <QuoteLink service={service.id} />
          <a className="text-action" href="#intervention">
            Découvrir les installations <ArrowDownIcon size={18} aria-hidden />
          </a>
        </div>
      </div>
      <div className={styles.media}>
        <ProjectPhoto photo={heroPhoto} className="service-image" sizes="(min-width: 50rem) 73vw, 100vw" eager />
      </div>
    </section>
  );
}
