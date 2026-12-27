import { contact } from "@/lib/site";

export function CollectedDataSection() {
  return (
    <section className="legal-section" id="donnees-collectees">
      <h2>Données recueillies</h2>
      <p>Le formulaire de demande de devis recueille votre nom, votre type de travaux, votre ville et la description de votre projet. Vous devez aussi fournir un numéro de téléphone ou une adresse e-mail pour recevoir une réponse. L’adresse e-mail est facultative si vous indiquez un numéro de téléphone, et inversement.</p>
      <p>Ne transmettez pas de données sensibles ou de documents personnels qui ne sont pas nécessaires à votre demande.</p>
    </section>
  );
}

export function PurposeSection() {
  return (
    <section className="legal-section" id="utilisation">
      <h2>Utilisation des données</h2>
      <p>INFOR TRAV utilise les informations pour lire votre demande, vous recontacter et préparer les échanges liés au projet. Le formulaire n’est pas une inscription à une lettre d’information.</p>
    </section>
  );
}

export function RecipientsSection() {
  return (
    <section className="legal-section" id="destinataires">
      <h2>Destinataires et prestataires</h2>
      <p>Les demandes sont accessibles aux personnes autorisées par INFOR TRAV et aux prestataires techniques nécessaires au fonctionnement du site.</p>
      <p>Cloudinary fournit les médias du site et reçoit les données techniques nécessaires à leur chargement. WhatsApp n’est ouvert qu’à la suite de votre action. Les informations que vous lui transmettez sont alors traitées selon les règles de ce service.</p>
      <p className="legal-pending"><strong>À confirmer :</strong> destinataires et prestataires réellement utilisés, ainsi que les formalités applicables aux traitements de données personnelles.</p>
    </section>
  );
}

export function RetentionSection() {
  return (
    <section className="legal-section" id="conservation">
      <h2>Conservation et sécurité</h2>
      <p>Les demandes doivent être conservées pendant la durée nécessaire à leur traitement et au suivi du projet. Le site ne prévoit pas de suppression automatique des demandes. INFOR TRAV doit définir et appliquer une durée de conservation adaptée avant la mise en service.</p>
      <p>L’accès aux demandes est réservé à l’administration du site. Les protections et conditions de stockage en production doivent être vérifiées avec l’hébergeur et les prestataires utilisés.</p>
    </section>
  );
}

export function RightsSection() {
  return (
    <section className="legal-section" id="vos-droits">
      <h2>Vos droits</h2>
      <p>Dans les conditions prévues par la loi marocaine n° 09-08, vous pouvez demander l’accès aux données vous concernant, leur rectification ou vous opposer à leur traitement pour un motif légitime. Écrivez à <a href={`mailto:${contact.email}`}>{contact.email}</a> ou contactez INFOR TRAV à l’adresse postale publiée sur la page des <a href="/mentions-legales">mentions légales</a>.</p>
      <p>Vous pouvez consulter les informations de la <a href="https://www.cndp.ma/vos-droits-en-matiere-de-protection-des-donnees-a-caractere-personnel/">CNDP sur vos droits</a>.</p>
      <p className="legal-pending"><strong>À compléter :</strong> référence du récépissé de déclaration ou de l’autorisation CNDP applicable au traitement.</p>
    </section>
  );
}

export function CookiesSection() {
  return (
    <section className="legal-section" id="cookies">
      <h2>Cookies et navigation</h2>
      <p>Les pages publiques du site n’utilisent pas de cookie publicitaire ou de mesure d’audience dans l’implémentation actuelle. L’espace d’administration utilise un cookie de session pour reconnaître les personnes autorisées.</p>
      <p>Les liens vers WhatsApp, les appels téléphoniques et les liens e-mail ouvrent les applications choisies par votre appareil. Les règles de ces services s’appliquent à partir de leur ouverture.</p>
    </section>
  );
}
