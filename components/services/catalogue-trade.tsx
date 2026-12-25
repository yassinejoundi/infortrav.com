import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { ProjectPhoto } from "@/components/site/project-photo";
import { serviceHref, type ServiceId } from "@/lib/services";

export function CatalogueTrade({ service, summary, label, photo, sizes }: {
  service: { id: ServiceId; name: string };
  summary: string;
  label: string;
  photo: { src: string; alt: string; caption?: string };
  sizes: string;
}) {
  const { id, name } = service;
  const dark = id === "renovation" ? " dark-section" : "";
  const shell = id === "electricite" || id === "climatisation" ? "" : " shell";

  return (
    <section className={`catalogue-trade catalogue-trade--${id}${dark}`} id={id} aria-labelledby={`${id}-title`} tabIndex={-1}>
      <div className={`catalogue-trade-inner${shell}`} data-service-reveal>
        <div className="catalogue-trade-copy">
          <h2 id={`${id}-title`}>{name}</h2>
          <p>{summary}</p>
          <Link className="text-action" href={serviceHref(id)}>
            {label} <ArrowUpRightIcon size={18} aria-hidden />
          </Link>
        </div>
        <figure>
          <ProjectPhoto photo={photo} sizes={sizes} />
          {photo.caption && <figcaption>{photo.caption}</figcaption>}
        </figure>
      </div>
    </section>
  );
}
