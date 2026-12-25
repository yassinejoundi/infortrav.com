import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { ProjectPhoto } from "@/components/site/project-photo";
import { routes } from "@/lib/site";
import { foundationsWork, photos } from "@/lib/work";

export function ConstructionFieldwork() {
  return (
    <section className="construction-fieldwork" aria-labelledby="construction-fieldwork-title">
      <div className="shell">
        <header data-service-reveal>
          <h2 id="construction-fieldwork-title">Des fondations à la structure</h2>
          <p>Deux vues de chantier montrent les armatures dans une tranchée et les poutres avant la pose d’une couverture.</p>
        </header>
        <div className="construction-views" data-service-reveal>
          <figure>
            <ProjectPhoto photo={photos.foundations} sizes="(min-width: 85rem) 725px, (min-width: 48rem) 57vw, 100vw" />
            <figcaption>{photos.foundations.caption}</figcaption>
          </figure>
          <figure>
            <ProjectPhoto photo={photos.frame} sizes="(min-width: 85rem) 500px, (min-width: 48rem) 40vw, 100vw" />
            <figcaption>{photos.frame.caption}</figcaption>
          </figure>
        </div>
        <Link className="text-action" href={`${routes.work}#${foundationsWork.id}`}>
          Voir le chantier des fondations <ArrowUpRightIcon size={18} aria-hidden />
        </Link>
      </div>
    </section>
  );
}
