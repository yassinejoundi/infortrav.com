import {
  ArrowDownIcon,
  HammerIcon,
  HouseLineIcon,
  LightningIcon,
  PaintRollerIcon,
  SnowflakeIcon,
} from "@phosphor-icons/react/ssr";
import { services } from "@/lib/services";
import type { ServiceId } from "@/lib/services";
import { SectionReveal } from "@/components/services/section-reveal";

const tradeIcons: Record<ServiceId, typeof HammerIcon> = {
  construction: HammerIcon,
  renovation: HouseLineIcon,
  finitions: PaintRollerIcon,
  electricite: LightningIcon,
  climatisation: SnowflakeIcon,
};

export function TradeIndex() {
  return (
    <SectionReveal direction="right">
      <nav className="services-index" id="metiers" aria-label="Les cinq métiers" tabIndex={-1}>
        <ul className="shell" role="list">
          {services.map(({ id, name }) => {
            const TradeIcon = tradeIcons[id];

            return (
              <li key={id}>
                <a href={`#${id}`}>
                  <span className="services-index-icon"><TradeIcon size={26} aria-hidden /></span>
                  <span className="services-index-name">{name}</span>
                  <ArrowDownIcon className="services-index-arrow" size={18} aria-hidden />
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </SectionReveal>
  );
}
