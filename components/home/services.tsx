import {
  ArrowUpRightIcon,
  BuildingsIcon,
  HammerIcon,
  LightningIcon,
  PaintRollerIcon,
  SnowflakeIcon,
} from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { serviceGroups } from "@/lib/services";

const tradeIcons = {
  construction: BuildingsIcon,
  renovation: HammerIcon,
  finitions: PaintRollerIcon,
  electricite: LightningIcon,
  climatisation: SnowflakeIcon,
};

export function Services() {
  return (
    <section className="home-services" id="metiers" aria-labelledby="services-title">
      <h2 className="sr-only" id="services-title">Nos métiers</h2>
      <ul className="shell trade-list">
        {serviceGroups.map(({ href, services }) =>
          services.map(({ id, name }) => {
            const Icon = tradeIcons[id];
            return (
              <li key={id}>
                <Link href={href + "#" + id}>
                  <Icon size={36} weight="regular" aria-hidden />
                  <span>{name}</span>
                  <ArrowUpRightIcon size={18} aria-hidden />
                </Link>
              </li>
            );
          }),
        )}
      </ul>
    </section>
  );
}
