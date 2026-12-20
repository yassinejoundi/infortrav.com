import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { ProjectPhoto } from "@/components/site/project-photo";
import { routes } from "@/lib/site";
import { photos } from "@/lib/work";

export function About() {
  return (
    <section className="shell home-about" aria-labelledby="about-title">
      <div data-reveal data-reveal-image>
        <ProjectPhoto photo={photos.storefront} sizes="(min-width: 85rem) 675px, (min-width: 48rem) 48vw, calc(100vw - 2rem)" />
      </div>
      <div className="section-intro" data-reveal>
        <h2 id="about-title">Les métiers d’INFOR TRAV</h2>
        <p>Vous transformez un local en bureau ? Les cloisons, les prises et la climatisation dépendent du futur plan de la pièce.</p>
        <p>Chez INFOR TRAV, vous pouvez nous confier une seule intervention ou réunir plusieurs métiers dans la même demande.</p>
        <Link className="text-action" href={routes.about}>
          Découvrir l’entreprise <ArrowUpRightIcon size={17} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
