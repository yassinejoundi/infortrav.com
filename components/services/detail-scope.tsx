import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { ProjectPhoto } from "@/components/site/project-photo";
import { routes } from "@/lib/site";

export function DetailScope({ title, items, photo, example }: {
  title: string;
  items: readonly { label: string; text: string }[];
  photo?: { src: string; alt: string; caption?: string };
  example?: { id: string; label: string };
}) {
  return (
    <section className="detail-scope" id="intervention" aria-labelledby="detail-scope-title" tabIndex={-1}>
      <div className="shell detail-scope-inner">
        <div className="detail-scope-copy" data-service-reveal>
          <h2 id="detail-scope-title">{title}</h2>
          <dl>
            {items.map(({ label, text }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
        {photo && (
          <div className="detail-scope-media" data-service-reveal>
            <figure>
              <ProjectPhoto photo={photo} sizes="(min-width: 85rem) 650px, (min-width: 56rem) 51vw, 100vw" />
              {photo.caption && <figcaption>{photo.caption}</figcaption>}
            </figure>
            {example && (
              <Link className="text-action" href={`${routes.work}#${example.id}`}>
                {example.label} <ArrowUpRightIcon size={18} aria-hidden />
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
