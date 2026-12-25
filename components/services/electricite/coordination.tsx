import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { serviceHref } from "@/lib/services";

export function ElectricityCoordination() {
  return (
    <section className="shell grid gap-(--portfolio-gap) py-(--section-space) md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]" aria-labelledby="electricity-coordination-title">
      <div className="grid content-start gap-4" data-service-reveal>
        <h2 id="electricity-coordination-title" className="max-w-[15ch]">Avant de fermer les murs et les plafonds</h2>
        <Link className="text-action" href={serviceHref("finitions")}>
          Voir les travaux de finition <ArrowUpRightIcon size={18} aria-hidden />
        </Link>
      </div>
      <div className="grid content-start gap-6 border-s-2 border-(--orange) ps-4 sm:ps-6" data-service-reveal>
        <div className="grid gap-1">
          <h3 className="text-xl leading-snug font-semibold">En construction neuve</h3>
          <p>Utilisez le plan des pièces pour situer les prises et les éclairages avant la pose des revêtements.</p>
        </div>
        <div className="grid gap-1">
          <h3 className="text-xl leading-snug font-semibold">En rénovation</h3>
          <p>Repérez les cloisons et plafonds à reprendre, ainsi que les commandes et les accès au tableau à conserver.</p>
        </div>
      </div>
    </section>
  );
}
