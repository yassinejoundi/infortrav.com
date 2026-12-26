import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { ProjectPhoto } from "@/components/site/project-photo";
import { routes } from "@/lib/site";
import { foundationsWork, photos } from "@/lib/work";
import { SectionReveal } from "@/components/services/section-reveal";

export function ConstructionFieldwork() {
  return (
    <section className="construction-fieldwork" aria-labelledby="construction-fieldwork-title">
      <div className="shell">
        <SectionReveal className="construction-fieldwork-heading" direction="left">
          <header>
            <h2 id="construction-fieldwork-title">Des fondations à la structure</h2>
            <p>Deux vues de chantier montrent les armatures dans une tranchée et les poutres avant la pose d’une couverture.</p>
          </header>
        </SectionReveal>
        <div className="construction-views">
          <SectionReveal className="construction-view" direction="left" kind="media">
            <figure>
              <ProjectPhoto photo={photos.foundations} sizes="(min-width: 85rem) 725px, (min-width: 48rem) 57vw, 100vw" />
              <figcaption>{photos.foundations.caption}</figcaption>
            </figure>
          </SectionReveal>
          <SectionReveal className="construction-view" direction="right" kind="media" delay={0.08}>
            <figure>
              <ProjectPhoto photo={photos.frame} sizes="(min-width: 85rem) 500px, (min-width: 48rem) 40vw, 100vw" />
              <figcaption>{photos.frame.caption}</figcaption>
            </figure>
          </SectionReveal>
        </div>
        <SectionReveal className="construction-fieldwork-action" direction="left">
          <Link className="text-action" href={`${routes.work}#${foundationsWork.id}`}>
            Voir le chantier des fondations <ArrowUpRightIcon size={18} aria-hidden />
          </Link>
        </SectionReveal>
      </div>
    </section>
  );
}
