import { PlusIcon } from "@phosphor-icons/react/ssr";
import { SectionReveal } from "@/components/services/section-reveal";

export function ConstructionQuestions() {
  return (
    <section className="construction-questions" aria-labelledby="construction-questions-title">
      <div className="shell construction-questions-inner">
        <SectionReveal className="construction-questions-copy" direction="left">
          <p className="trade-label">Avant de demander un devis</p>
          <h2 id="construction-questions-title">Questions sur votre chantier</h2>
        </SectionReveal>
        <SectionReveal className="construction-questions-list" direction="right">
          <details>
            <summary><span>Les plans sont-ils indispensables&nbsp;?</span><PlusIcon size={20} aria-hidden="true" /></summary>
            <p>Si vous n’en avez pas, indiquez une surface approximative, le nombre de niveaux et l’usage prévu.</p>
          </details>
          <details>
            <summary><span>Que préciser si le chantier a déjà commencé&nbsp;?</span><PlusIcon size={20} aria-hidden="true" /></summary>
            <p>Situez l’avancement, puis listez les travaux déjà réalisés et ceux qui restent à prévoir.</p>
          </details>
          <details>
            <summary><span>Puis-je réunir plusieurs travaux dans la même demande&nbsp;?</span><PlusIcon size={20} aria-hidden="true" /></summary>
            <p>Oui. Mentionnez les métiers concernés, comme la finition, l’électricité ou la climatisation, et l’ordre envisagé.</p>
          </details>
        </SectionReveal>
      </div>
    </section>
  );
}
