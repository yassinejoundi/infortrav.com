import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { routes } from "@/lib/site";

export function CatalogueCoordination() {
  return (
    <section className="shell portfolio-coordination" aria-labelledby="coordination-title" data-service-reveal>
      <h2 id="coordination-title">Votre projet combine plusieurs métiers&nbsp;?</h2>
      <ul>
        <li>
          <p>Vous réaménagez un local&nbsp;? Repérez les sols, les cloisons et les façades à reprendre dans la même demande.</p>
          <Link className="text-action" href={routes.building}>Construction et rénovation <ArrowUpRightIcon size={18} aria-hidden /></Link>
        </li>
        <li>
          <p>Si le plan des pièces change, pensez à l’emplacement des prises et des unités de climatisation avant les finitions.</p>
          <Link className="text-action" href={routes.technical}>Électricité et climatisation <ArrowUpRightIcon size={18} aria-hidden /></Link>
        </li>
      </ul>
    </section>
  );
}
