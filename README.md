# INFOR TRAV

Site vitrine en français pour les services de construction, rénovation, finition, électricité et climatisation d’INFOR TRAV. Le parcours relie chaque métier aux réalisations et à une demande de devis.

## Démarrer

### Prérequis

- Node.js 20.9 ou version ultérieure
- npm

### Installation locale

1. Installez les dépendances avec `npm install`.
2. Copiez `.env.example` vers `.env.local` et renseignez les variables nécessaires.
3. Lancez le serveur avec `npm run dev`.
4. Ouvrez [http://localhost:3000](http://localhost:3000).

### Commandes

| Commande | Usage |
| --- | --- |
| `npm run dev` | Démarrer le serveur local |
| `npm run lint` | Vérifier le code avec ESLint |
| `npm run build` | Générer une version de production |
| `npm run start` | Servir la version compilée |

## Pages

| Route | Contenu |
| --- | --- |
| `/` | Présentation d’INFOR TRAV et accès aux métiers |
| `/services` | Catalogue des cinq métiers |
| `/services/construction` | Construction |
| `/services/renovation` | Rénovation |
| `/services/finitions` | Travaux de finition |
| `/services/electricite` | Électricité |
| `/services/climatisation` | Climatisation |
| `/realisations` | Travaux présentés par métier |
| `/a-propos` | Présentation de l’entreprise |
| `/contact` | Formulaire de demande de devis et coordonnées |
| `/mentions-legales` | Mentions légales |
| `/politique-de-confidentialite` | Données du formulaire, prestataires et droits |
| `/robots.txt` | Directives d’exploration |
| `/sitemap.xml` | Routes publiques canoniques |

L’espace `/admin` permet aux personnes autorisées de consulter les demandes. Les anciennes routes `/construction-renovation` et `/electricite-climatisation` redirigent vers les métiers correspondants.

## Configuration

### Administration

Renseignez `ADMIN_EMAIL`, `ADMIN_PASSWORD` et `SESSION_SECRET` dans l’environnement du serveur. Utilisez un mot de passe fort et une valeur aléatoire de 32 caractères ou plus pour `SESSION_SECRET`.

### Demandes de devis

En développement, les demandes sont écrites dans `.local-data/quote-requests.ndjson`. En production, configurez ensemble `GOOGLE_SHEETS_ID`, `GOOGLE_APPS_SCRIPT_URL` et `GOOGLE_APPS_SCRIPT_TOKEN`. Sans ces trois variables, l’API ne stocke pas les demandes en production.

Ne publiez jamais `.env.local`, les mots de passe, les jetons ou les secrets dans Git. Les images du site sont servies via Cloudinary.

## Organisation

- `app/(site)` contient les pages publiques et leurs métadonnées.
- `components/home`, `components/services`, `components/a-propos`, `components/legal` et `components/site` regroupent les sections et éléments réutilisés.
- `app/admin` et `app/api` contiennent l’administration et les routes serveur.
- `lib` centralise les routes, coordonnées, métiers, médias et traitements partagés.
- `public` contient les fichiers publics locaux.

## Avant publication

- Confirmez les coordonnées et l’identité juridique d’INFOR TRAV.
- Complétez l’hébergeur, les informations de publication et la durée de conservation des demandes.
- Vérifiez les formalités CNDP applicables, dont les transferts éventuels hors du Maroc.
- Confirmez les droits et légendes des photographies de chantier.
- Configurez le stockage de production et les accès d’administration.

Les pages légales signalent ces éléments à confirmer. Elles constituent une base de rédaction et ne remplacent pas une validation juridique ou CNDP.
