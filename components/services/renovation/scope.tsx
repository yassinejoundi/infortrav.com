import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { SectionReveal } from "@/components/services/section-reveal";
import { routes } from "@/lib/site";

const renovationChoices = [
  {
    number: "01",
    title: "À préserver",
    description: "Repérez les éléments qui doivent rester en place et les zones à protéger.",
  },
  {
    number: "02",
    title: "À réorganiser",
    description: "Décrivez les pièces et les usages que vous souhaitez faire évoluer.",
  },
  {
    number: "03",
    title: "À reprendre",
    description: "Signalez les surfaces concernées et leur état tel que vous le constatez.",
  },
];

export function RenovationScope() {
  return (
    <section className="shell renovation-scope" id="intervention" aria-labelledby="renovation-scope-title" tabIndex={-1}>
      <SectionReveal className="renovation-scope-intro" direction="left">
        <p className="trade-label">Définir le périmètre</p>
        <h2 id="renovation-scope-title">Que souhaitez-vous garder, transformer ou reprendre&nbsp;?</h2>
        <p>Un premier regard sur l’existant aide à préciser votre demande de rénovation.</p>
        <Link className="text-action renovation-back" href={`${routes.services}#renovation`}>
          Explorer les services <ArrowUpRightIcon size={18} aria-hidden />
        </Link>
      </SectionReveal>
      <ol className="renovation-choices">
        {renovationChoices.map(({ number, title, description }, index) => (
          <li className="renovation-choice" key={number}>
            <SectionReveal className="renovation-choice-content" direction="right" delay={index * 0.08}>
              <span className="renovation-choice-number" aria-hidden="true">{number}</span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </SectionReveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
