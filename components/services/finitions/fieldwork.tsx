import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { SectionReveal } from "@/components/services/section-reveal";
import { ProjectPhoto } from "@/components/site/project-photo";
import { routes } from "@/lib/site";
import { facadeWork } from "@/lib/work";

export function FinishesFieldwork() {
  return (
    <section className="finishes-fieldwork" aria-labelledby="finishes-fieldwork-title">
      <div className="shell finishes-fieldwork-inner">
        <SectionReveal className="finishes-fieldwork-copy" direction="left">
          <h2 id="finishes-fieldwork-title">L’habillage en cours de pose</h2>
          <p>
            Sur cette façade, les panneaux rouges et gris avancent au-dessus des vitrines et autour de l’angle.
          </p>
          <Link className="text-action" href={`${routes.work}#${facadeWork.id}`}>
            Voir cette réalisation <ArrowUpRightIcon size={18} aria-hidden />
          </Link>
        </SectionReveal>
        <SectionReveal className="finishes-fieldwork-media" direction="right" kind="media">
          <figure>
            <ProjectPhoto photo={facadeWork.photo} sizes="(min-width: 85rem) 760px, (min-width: 48rem) 58vw, 100vw" />
            <figcaption>{facadeWork.photo.caption}</figcaption>
          </figure>
        </SectionReveal>
      </div>
    </section>
  );
}
