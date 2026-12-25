import { ArrowLeftIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { routes } from "@/lib/site";

export function FinishesScope() {
  return (
    <section className="shell finishes-scope" id="intervention" aria-labelledby="finishes-scope-title" tabIndex={-1}>
      <div>
        <h2 id="finishes-scope-title">Murs, plafonds et façades</h2>
        <Link className="text-action finishes-back" href={`${routes.services}#finitions`}>
          <ArrowLeftIcon size={18} aria-hidden /> Tous les services
        </Link>
      </div>
      <dl data-service-reveal>
        <div>
          <dt>À l’intérieur</dt>
          <dd>Reprise des murs et des plafonds selon leur état et le rendu souhaité dans chaque pièce.</dd>
        </div>
        <div>
          <dt>En façade</dt>
          <dd>Habillage des surfaces visibles et soin des raccords autour des portes, vitrines et fenêtres.</dd>
        </div>
      </dl>
    </section>
  );
}
