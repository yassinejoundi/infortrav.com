import type { Metadata } from "next";
import { Suspense } from "react";
import { ArrowUpRightIcon, EnvelopeSimpleIcon, PhoneCallIcon } from "@phosphor-icons/react/ssr";
import { redirect } from "next/navigation";
import { isGoogleSheetsConfigured, listQuoteRequests } from "@/lib/quote-request-store";
import { getAdminSession } from "@/lib/admin-auth";
import { AdminLogout } from "./logout";
import "./dashboard.css";

export const metadata: Metadata = {
  title: "Demandes de devis",
  robots: { index: false, follow: false },
};

function displayDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Date inconnue";
  return new Intl.DateTimeFormat("fr-MA", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Africa/Casablanca",
  }).format(date);
}

async function QuoteRequestsContent() {
  if (!await getAdminSession()) redirect("/admin/connexion");

  const connectedToSheets = isGoogleSheetsConfigured();
  const requests = await listQuoteRequests().catch(() => null);
  const sheetUrl = process.env.GOOGLE_SHEETS_ID
    ? `https://docs.google.com/spreadsheets/d/${process.env.GOOGLE_SHEETS_ID}/edit`
    : null;

  return (
    <section className="shell admin-page" aria-labelledby="requests-title">
      <div className="admin-page-heading">
        <div>
          <p className="admin-kicker">Espace privé</p>
          <h1 id="requests-title">Demandes de devis</h1>
          <p className="admin-intro">
            {requests === null
              ? "Les demandes ne sont pas disponibles pour le moment."
              : `${requests.length} demande${requests.length === 1 ? "" : "s"} enregistrée${requests.length === 1 ? "" : "s"}.`}
          </p>
        </div>
        <div className="admin-page-actions">
          {sheetUrl && <a className="admin-sheet-link" href={sheetUrl} target="_blank" rel="noopener noreferrer">
            Ouvrir la feuille <ArrowUpRightIcon size={18} aria-hidden />
          </a>}
          <AdminLogout />
        </div>
      </div>

      {!connectedToSheets && (
        <p className="admin-storage-note" role="status">
          Google Sheets n’est pas encore connecté. En développement, les demandes restent enregistrées sur ce serveur.
        </p>
      )}

      {requests === null ? (
        <p className="admin-load-error" role="alert">Impossible de charger les demandes. Vérifiez la connexion à Google Sheets.</p>
      ) : requests.length === 0 ? (
        <div className="admin-empty-state">
          <h2>Aucune demande pour le moment</h2>
          <p>Les nouvelles demandes du formulaire apparaîtront ici.</p>
        </div>
      ) : (
        <ol className="admin-request-list" aria-label="Demandes enregistrées">
          {requests.map((request) => (
            <li key={request.id}>
              <article className="admin-request">
                <div className="admin-request-heading">
                  <div>
                    <p className="admin-request-service">{request.service}</p>
                    <p className="admin-request-name">{request.name} <span>· {request.city}</span></p>
                  </div>
                  <time dateTime={request.submittedAt}>{displayDate(request.submittedAt)}</time>
                </div>
                <div className="admin-request-body">
                  <p className="admin-request-project">{request.project}</p>
                  <div className="admin-request-actions">
                    {request.phone && (
                      <a className="admin-contact-action admin-call-action" href={`tel:${request.phone.replace(/[^\d+]/g, "")}`} aria-label={`Appeler ${request.name} au ${request.phone}`}>
                        <PhoneCallIcon size={19} aria-hidden /> Appeler
                      </a>
                    )}
                    {request.email && (
                      <a className="admin-contact-action admin-email-action" href={`mailto:${request.email}`} aria-label={`Écrire à ${request.name} à ${request.email}`}>
                        <EnvelopeSimpleIcon size={19} aria-hidden /> E-mail
                      </a>
                    )}
                  </div>
                  {!request.phone && !request.email && <p className="admin-no-contact">Aucun moyen de contact n’est disponible.</p>}
                </div>
              </article>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

export default function QuoteRequestsPage() {
  return <Suspense fallback={<section className="shell admin-page"><h1>Demandes de devis</h1><p className="admin-loading" role="status">Chargement des demandes…</p></section>}><QuoteRequestsContent /></Suspense>;
}
