import { ArrowLeftIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { routes } from "@/lib/site";

export function ConstructionScope() {
  return (
    <section className="shell construction-scope" id="intervention" aria-labelledby="construction-scope-title" tabIndex={-1}>
      <div data-service-reveal>
        <h2 id="construction-scope-title">Votre futur bâtiment</h2>
        <Link className="text-action construction-back" href={`${routes.services}#construction`}>
          <ArrowLeftIcon size={18} aria-hidden /> Tous les services
        </Link>
      </div>
      <dl data-service-reveal>
        <div>
          <dt>Un logement</dt>
          <dd>Indiquez la surface habitable envisagée, le nombre de niveaux et les accès que vous prévoyez.</dd>
        </div>
        <div>
          <dt>Un local professionnel</dt>
          <dd>Précisez l’activité prévue et les espaces dont vous aurez besoin, par exemple un atelier ou une zone d’accueil.</dd>
        </div>
      </dl>
    </section>
  );
}
