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
      <div className="shell home-services-inner">
        <div className="section-intro" data-reveal>
          <h2 id="services-title">Nos métiers</h2>
          <p>Trouvez les travaux qui correspondent à votre projet.</p>
        </div>
        <div className="service-groups">
          {serviceGroups.map(({ title, href, services }) => (
            <div key={href}>
              <h3 data-reveal><Link className="text-action" href={href}>{title} <ArrowUpRightIcon size={17} aria-hidden="true" /></Link></h3>
              <ul className="service-list">
                {services.map(({ id, name }, index) => {
                  const Icon = tradeIcons[id];
                  return (
                    <li key={id} data-reveal={index / 10}>
                      <Link href={href + "#" + id}>
                        <Icon className="service-icon" size={25} aria-hidden="true" />
                        <span>{name}</span>
                        <ArrowUpRightIcon className="service-arrow" size={17} aria-hidden="true" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
