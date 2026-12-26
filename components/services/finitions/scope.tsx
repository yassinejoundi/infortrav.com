import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { SectionReveal } from "@/components/services/section-reveal";
import { routes } from "@/lib/site";

const finishScopes = [
  {
    title: "À l’intérieur",
    description: "Murs et plafonds à reprendre selon l’état du support et l’aspect recherché.",
  },
  {
    title: "En façade",
    description: "Surfaces visibles à habiller, avec une attention aux portes, vitrines et fenêtres.",
  },
];

export function FinishesScope() {
  return (
    <section className="shell finishes-scope" id="intervention" aria-labelledby="finishes-scope-title" tabIndex={-1}>
      <SectionReveal className="finishes-scope-copy" direction="left">
        <p className="trade-label">Périmètre des finitions</p>
        <h2 id="finishes-scope-title">Murs, plafonds ou façade.</h2>
        <p>Précisez où se trouvent les surfaces à finir et le résultat que vous souhaitez obtenir.</p>
        <Link className="text-action finishes-back" href={`${routes.services}#finitions`}>
          Explorer tous les services <ArrowUpRightIcon size={18} aria-hidden />
        </Link>
      </SectionReveal>
      <dl className="finishes-scope-list">
        {finishScopes.map(({ title, description }, index) => (
          <SectionReveal className="finishes-scope-item" direction="right" delay={index * 0.08} key={title}>
            <dt>{title}</dt>
            <dd>{description}</dd>
          </SectionReveal>
        ))}
      </dl>
    </section>
  );
}
