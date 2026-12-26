import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { routes } from "@/lib/site";

export function FinishesCoordination() {
  return (
    <section className="shell finishes-coordination" aria-labelledby="finishes-coordination-title" data-service-reveal>
      <h2 id="finishes-coordination-title">Ce qui doit rester accessible</h2>
      <div>
        <p>Avant de fermer un plafond ou d’habiller un mur, repérez les raccords, les prises et les trappes qui doivent rester accessibles.</p>
        <Link className="text-action" href={routes.services + "#electricite"}>
          Électricité et climatisation <ArrowUpRightIcon size={18} aria-hidden />
        </Link>
      </div>
    </section>
  );
}
