import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { ProjectPhoto } from "@/components/site/project-photo";
import { routes } from "@/lib/site";
import { selectedWork } from "@/lib/work";

export function Work() {
  return (
    <section className="home-work dark-section" aria-labelledby="work-title">
      <div className="shell">
        <div className="section-heading" data-reveal>
          <h2 id="work-title">Réalisations</h2>
          <Link className="text-action" href={routes.work}>
            Voir les réalisations <ArrowUpRightIcon size={17} aria-hidden="true" />
          </Link>
        </div>
        <ul className="work-grid">
          {selectedWork.map(({ id, photo, trade }, index) => (
            <li key={id} data-reveal={index / 10} data-reveal-image>
              <Link className="work-link" href={routes.work + "#" + id}>
                <ProjectPhoto
                  photo={photo}
                  sizes={index === 0
                    ? "(min-width: 85rem) 745px, (min-width: 48rem) 55vw, calc(100vw - 2rem)"
                    : "(min-width: 85rem) 505px, (min-width: 48rem) 38vw, calc(100vw - 2rem)"}
                />
                <div className="work-caption">
                  <div>
                    <p>{trade}</p>
                    <h3>{photo.caption}</h3>
                  </div>
                  <ArrowUpRightIcon size={22} aria-hidden="true" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
