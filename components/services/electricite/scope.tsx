import { LightningIcon, LightbulbIcon, PlugIcon } from "@phosphor-icons/react/ssr";
import { SectionReveal } from "@/components/services/section-reveal";

const scope = [
  { Icon: PlugIcon, label: "Prises et interrupteurs", detail: "Prévoyez leur emplacement en fonction des meubles et des accès." },
  { Icon: LightbulbIcon, label: "Éclairage", detail: "Repérez les points lumineux et les endroits d’où vous souhaitez les commander." },
  { Icon: LightningIcon, label: "Équipements fixes", detail: "Listez les appareils à alimenter, du four aux machines d’atelier." },
];

export function ElectricityScope() {
  return (
    <section id="intervention" className="shell grid scroll-mt-3 gap-(--portfolio-gap) py-(--section-space) md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]" aria-labelledby="electricity-scope-title" tabIndex={-1}>
      <SectionReveal className="grid content-start gap-4" direction="left">
        <header>
          <h2 id="electricity-scope-title" className="max-w-[16ch]">Vos besoins, pièce par pièce</h2>
          <p className="max-w-[43ch]">L’emplacement des prises, des commandes et des éclairages dépend de l’usage de chaque espace.</p>
        </header>
      </SectionReveal>
      <SectionReveal direction="right" delay={0.08}>
        <dl className="divide-y divide-(--divider) border-y border-(--divider)">
          {scope.map(({ Icon, label, detail }) => (
            <div key={label} className="grid items-baseline gap-2 py-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-4">
              <dt className="flex items-center gap-3 text-lg leading-snug font-semibold">
                <Icon className="shrink-0 text-(--orange-ink)" size={24} aria-hidden /> {label}
              </dt>
              <dd className="ps-9 text-muted lg:ps-0">{detail}</dd>
            </div>
          ))}
        </dl>
      </SectionReveal>
    </section>
  );
}
