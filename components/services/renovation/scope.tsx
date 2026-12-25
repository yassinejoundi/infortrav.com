import { ArrowLeftIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { routes } from "@/lib/site";

export function RenovationScope() {
  return (
    <section className="shell renovation-scope" id="intervention" aria-labelledby="renovation-scope-title" tabIndex={-1}>
      <header className="renovation-scope-header">
        <h2 id="renovation-scope-title">Les espaces à repenser</h2>
        <Link className="text-action renovation-back" href={`${routes.services}#renovation`}>
          <ArrowLeftIcon size={18} aria-hidden /> Tous les services
        </Link>
      </header>
      <dl className="renovation-choices" data-service-reveal>
        <div>
          <dt>À conserver</dt>
          <dd>Repérez les sols, cloisons et équipements qui doivent rester en place.</dd>
        </div>
        <div>
          <dt>À transformer</dt>
          <dd>Indiquez les pièces à rénover, leur état actuel et l’usage que vous souhaitez en faire.</dd>
        </div>
      </dl>
    </section>
  );
}
