import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { ProjectPhoto } from "@/components/site/project-photo";
import { routes } from "@/lib/site";
import { facadeWork } from "@/lib/work";

export function RenovationFieldwork() {
  return (
    <section className="renovation-fieldwork" aria-labelledby="renovation-fieldwork-title">
      <div className="shell renovation-fieldwork-inner" data-service-reveal>
        <div className="renovation-fieldwork-copy">
          <h2 id="renovation-fieldwork-title">Reprendre une façade</h2>
          <p>Sur ce chantier, les panneaux habillent la partie au-dessus des vitrines. Si votre projet touche l’extérieur, indiquez les surfaces à reprendre et l’état du support.</p>
          <Link className="text-action" href={`${routes.work}#${facadeWork.id}`}>
            Voir l’habillage de façade <ArrowUpRightIcon size={18} aria-hidden />
          </Link>
        </div>
        <figure>
          <ProjectPhoto photo={facadeWork.photo} sizes="(min-width: 85rem) 770px, (min-width: 56rem) 60vw, 100vw" />
          <figcaption>{facadeWork.photo.caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
