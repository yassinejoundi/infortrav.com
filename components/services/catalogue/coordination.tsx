import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { routes } from "@/lib/site";

export function Coordination() {
  return (
    <section className="shell services-coordination" aria-labelledby="services-coordination-title" data-service-reveal>
      <h2 id="services-coordination-title">Quand plusieurs métiers se croisent</h2>
      <div>
        <p>Si vous réaménagez une pièce, repérez les nouvelles prises et les passages de climatisation avant de reprendre les murs et les finitions.</p>
        <div className="portfolio-actions">
          <Link className="text-action" href={routes.building}>Construction et rénovation <ArrowUpRightIcon size={18} aria-hidden /></Link>
          <Link className="text-action" href={routes.technical}>Électricité et climatisation <ArrowUpRightIcon size={18} aria-hidden /></Link>
        </div>
      </div>
    </section>
  );
}
