import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { SectionReveal } from "@/components/services/section-reveal";
import { routes } from "@/lib/site";

const planningDetails = [
  {
    title: "La zone à traiter",
    description: "Précisez s’il s’agit d’un mur, d’un plafond ou d’une façade, avec les dimensions si vous les avez.",
  },
  {
    title: "Le support et le rendu",
    description: "Signalez les fissures, marques ou anciens revêtements. Une photo peut aider à préciser la teinte et la texture souhaitées.",
  },
  {
    title: "Les accès à préserver",
    description: "Repérez les prises, raccords et trappes à garder accessibles avant de fermer un plafond ou d’habiller un mur.",
  },
];

export function FinishesPlanning() {
  return (
    <section className="finishes-planning" aria-labelledby="finishes-planning-title">
      <div className="shell finishes-planning-inner">
        <SectionReveal className="finishes-planning-copy" direction="left">
          <p className="trade-label">Préparer le chantier</p>
          <h2 id="finishes-planning-title">Les bons détails, dès le devis.</h2>
          <p>Quelques précisions sur la surface et les accès à conserver aident à cadrer les travaux de finition.</p>
          <Link className="text-action" href={`${routes.services}#electricite`}>
            Électricité et climatisation <ArrowUpRightIcon size={18} aria-hidden />
          </Link>
        </SectionReveal>
        <dl className="finishes-planning-list">
          {planningDetails.map(({ title, description }, index) => (
            <SectionReveal className="finishes-planning-item" direction="right" delay={index * 0.07} key={title}>
              <dt>{title}</dt>
              <dd>{description}</dd>
            </SectionReveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
