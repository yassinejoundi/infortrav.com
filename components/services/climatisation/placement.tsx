import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { serviceHref } from "@/lib/services";

export function CoolingPlacement() {
  return (
    <section className="shell grid gap-(--portfolio-gap) py-(--section-space) md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]" aria-labelledby="cooling-placement-title">
      <div className="grid content-start gap-4" data-service-reveal>
        <h2 id="cooling-placement-title" className="max-w-[14ch]">Où placer les unités&nbsp;?</h2>
        <p>Si le chantier prévoit une nouvelle alimentation, signalez-la dans la même demande.</p>
        <Link className="text-action" href={serviceHref("electricite")}>
          Voir les travaux d’électricité <ArrowUpRightIcon size={18} aria-hidden />
        </Link>
      </div>
      <dl className="grid content-start gap-6 border-s-2 border-(--orange) ps-4 sm:ps-6" data-service-reveal>
        <div className="grid gap-1">
          <dt className="text-xl leading-snug font-semibold">À l’intérieur</dt>
          <dd>Repérez les zones où vous passez le plus de temps et les murs ou plafonds disponibles.</dd>
        </div>
        <div className="grid gap-1">
          <dt className="text-xl leading-snug font-semibold">À l’extérieur</dt>
          <dd>Indiquez les emplacements possibles, comme une terrasse ou une toiture, et les contraintes d’accès.</dd>
        </div>
      </dl>
    </section>
  );
}
