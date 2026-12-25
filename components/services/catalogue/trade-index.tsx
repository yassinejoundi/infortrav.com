import { ArrowDownIcon } from "@phosphor-icons/react/ssr";
import { services } from "@/lib/services";

export function TradeIndex() {
  return (
    <nav className="services-index" id="metiers" aria-label="Les cinq métiers" tabIndex={-1}>
      <ul className="shell" role="list">
        {services.map(({ id, name }) => (
          <li key={id}><a href={`#${id}`}>{name} <ArrowDownIcon size={16} aria-hidden /></a></li>
        ))}
      </ul>
    </nav>
  );
}
