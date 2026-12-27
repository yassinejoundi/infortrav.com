import { contact, siteName } from "@/lib/site";

export function PublisherSection() {
  return (
    <section className="legal-section" id="editeur">
      <h2>Éditeur du site</h2>
      <dl className="legal-facts">
        <div><dt>Nom présenté sur le site</dt><dd>{siteName}</dd></div>
        <div>
          <dt>Adresse publiée</dt>
          <dd>{contact.street}<br />{contact.city}, {contact.province}, Maroc</dd>
        </div>
        <div><dt>Téléphone publié</dt><dd><a href={contact.phoneHref}>{contact.phone}</a></dd></div>
        <div><dt>Adresse e-mail publiée</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd></div>
      </dl>
      <p className="legal-pending">
        <strong>À confirmer :</strong> dénomination juridique, forme juridique, adresse officielle, registre de commerce, ICE, identifiant fiscal et qualité du responsable de publication.
      </p>
    </section>
  );
}

export function HostSection() {
  return (
    <section className="legal-section" id="hebergement">
      <h2>Hébergement</h2>
      <p className="legal-pending">
        <strong>À compléter :</strong> raison sociale de l’hébergeur, adresse postale et moyen de contact de l’hébergement de production.
      </p>
    </section>
  );
}

export function RightsSection() {
  return (
    <section className="legal-section" id="droits">
      <h2>Droits sur les contenus</h2>
      <p>Les textes, photographies, vidéos, signes et éléments graphiques du site restent soumis aux droits de leurs titulaires. Leur copie ou leur réutilisation nécessite l’autorisation des ayants droit, sauf exception prévue par la loi.</p>
    </section>
  );
}

export function ExternalServicesSection() {
  return (
    <section className="legal-section" id="services-externes">
      <h2>Services et liens externes</h2>
      <p>Le site peut ouvrir WhatsApp et charger des médias depuis Cloudinary. Ces services sont exploités par des tiers et appliquent leurs propres conditions et politiques de confidentialité.</p>
      <p>Des prestataires techniques peuvent intervenir pour assurer le fonctionnement du site. Leurs rôles doivent être confirmés avant publication.</p>
    </section>
  );
}

export function QuoteSection() {
  return (
    <section className="legal-section" id="demandes-de-devis">
      <h2>Demandes de devis</h2>
      <p>Les descriptions de services sur ce site présentent l’offre de manière générale. Le périmètre, le prix et les conditions d’une intervention sont précisés dans les échanges et documents établis pour le projet concerné.</p>
    </section>
  );
}
