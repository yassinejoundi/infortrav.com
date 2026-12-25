import { PlusIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { routes } from "@/lib/site";

export function ConstructionQuestions() {
  return (
    <section className="construction-questions" aria-labelledby="construction-questions-title">
      <div className="shell construction-questions-inner" data-service-reveal>
        <h2 id="construction-questions-title">Questions sur votre chantier</h2>
        <div>
          <details>
            <summary>Le chantier a déjà commencé. Que faut-il préciser&nbsp;? <PlusIcon size={20} aria-hidden /></summary>
            <p>Indiquez les travaux déjà réalisés, ceux qui restent à faire et les documents dont vous disposez.</p>
          </details>
          <details>
            <summary>Comment signaler les finitions et les installations&nbsp;? <PlusIcon size={20} aria-hidden /></summary>
            <p>Listez-les dans la même demande que la construction.</p>
            <Link className="text-action" href={routes.services}>Voir les autres métiers</Link>
          </details>
        </div>
      </div>
    </section>
  );
}
