import type { ReactNode } from "react";
import "./legal.css";

type SectionLink = { id: string; label: string };

export function LegalDocument({
  title,
  introduction,
  sections,
  children,
}: {
  title: string;
  introduction: string;
  sections: SectionLink[];
  children: ReactNode;
}) {
  return (
    <article className="legal-document">
      <header className="shell legal-intro">
        <h1>{title}</h1>
        <p>{introduction}</p>
        <p className="legal-notice">
          <strong>À confirmer avant publication.</strong> Les informations signalées dans cette page doivent être validées par INFOR TRAV.
        </p>
      </header>
      <div className="shell legal-body">
        <nav className="legal-contents" aria-label="Sommaire de cette page">
          <h2>Sommaire</h2>
          <ul>
            {sections.map(({ id, label }) => (
              <li key={id}><a href={`#${id}`}>{label}</a></li>
            ))}
          </ul>
        </nav>
        <div className="legal-sections">{children}</div>
      </div>
    </article>
  );
}
