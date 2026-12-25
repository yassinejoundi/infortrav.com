import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { ProjectPhoto } from "@/components/site/project-photo";
import { serviceHref, type ServiceId } from "@/lib/services";

export function TradeSection({ service, summary, action, photo, sizes }: {
  service: { id: ServiceId; name: string };
  summary: string;
  action: string;
  photo: { src: string; alt: string; caption: string };
  sizes: string;
}) {
  const { id, name } = service;
  const isFinishes = id === "finitions";

  return (
    <section className={`services-trade services-trade--${id}${isFinishes ? " dark-section" : ""}`} id={id} aria-labelledby={`${id}-title`} tabIndex={-1}>
      <div className={isFinishes ? "shell services-trade-inner" : "services-trade-inner"} data-service-reveal>
        <div className="services-trade-heading">
          <h2 id={`${id}-title`}>{name}</h2>
          <div className="services-trade-description">
            <p>{summary}</p>
            <Link className="text-action" href={serviceHref(id)}>
              {action} <ArrowUpRightIcon size={18} aria-hidden />
            </Link>
          </div>
        </div>
        <figure>
          <ProjectPhoto photo={photo} sizes={sizes} />
          <figcaption>{photo.caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
