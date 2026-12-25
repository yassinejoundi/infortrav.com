import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { ProjectPhoto } from "@/components/site/project-photo";
import { routes } from "@/lib/site";
import { facadeWork } from "@/lib/work";

export function FinishesFieldwork() {
  return (
    <section className="finishes-fieldwork" aria-labelledby="finishes-fieldwork-title">
      <div className="shell">
        <header className="finishes-fieldwork-header">
          <h2 id="finishes-fieldwork-title">Un habillage de façade</h2>
          <p>Sur ce chantier, les panneaux sont en cours de pose. L’ossature reste visible au-dessus des vitrines et les premiers panneaux marquent l’angle du bâtiment.</p>
        </header>
        <div data-service-reveal>
          <figure>
            <ProjectPhoto photo={facadeWork.photo} sizes="(min-width: 85rem) 1280px, 100vw" />
            <figcaption>{facadeWork.photo.caption}</figcaption>
          </figure>
          <Link className="text-action" href={`${routes.work}#${facadeWork.id}`}>
            Voir la réalisation <ArrowUpRightIcon size={18} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
