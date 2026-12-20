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
        <h2 id="about-title">L’entreprise INFOR TRAV</h2>
        <p>INFOR TRAV réunit les métiers du bâtiment et des installations techniques. Vous pouvez nous présenter un seul type de travaux ou un projet qui en combine plusieurs.</p>
        <Link className="text-action" href={routes.about}>
          À propos d’INFOR TRAV <ArrowUpRightIcon size={17} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
