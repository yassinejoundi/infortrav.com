import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { routes } from "@/lib/site";
import type { serviceGroups } from "@/lib/services";
import { ProjectPhoto } from "./project-photo";
import { QuoteLink } from "./quote-link";

export function ServicePage({
  group,
  description,
  examples,
}: {
  group: (typeof serviceGroups)[number];
  description: string;
  examples: Record<string, { id: string; photo: { src: string; alt: string; caption: string } }>;
}) {
  return (
    <article className="shell destination">
      <header className="destination-intro">
        <h1>{group.title}</h1>
        <p>{description}</p>
        <QuoteLink />
      </header>
      {group.services.map(({ id, name, description }) => {
        const example = examples[id];
        return (
          <section key={id} id={id} className="destination-row">
            <div>
              <h2>{name}</h2>
              <p>{description}</p>
              {example && (
                <Link href={routes.work + "#" + example.id} className="text-action">
                  Voir cette réalisation <ArrowUpRightIcon size={17} aria-hidden="true" />
                </Link>
              )}
            </div>
            {example && (
              <figure>
                <ProjectPhoto photo={example.photo} sizes="(min-width: 85rem) 685px, (min-width: 48rem) 50vw, calc(100vw - 2rem)" />
                <figcaption className="destination-caption">{example.photo.caption}</figcaption>
              </figure>
            )}
          </section>
        );
      })}
    </article>
  );
}
