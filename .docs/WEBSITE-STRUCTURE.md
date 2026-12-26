# INFOR TRAV website structure

Launch with four French-language pages. The main journey is to identify the right trade, inspect relevant work, then request a quote. Homeowners and project leads for professional premises are the initial audience assumption. The visual and interaction rules live in [DESIGN.md](DESIGN.md).

## Sitemap and navigation

| Route | Page | Visitor goal | Main action |
| --- | --- | --- | --- |
| `/` | Accueil | Understand the offer and see evidence of the work | Demander un devis |
| `/services` | Services | Find the relevant trade and prepare a clear project request | Demander un devis |
| `/realisations` | Réalisations | Review documented work by trade | Demander un devis |
| `/a-propos` | À propos | Verify who the company is and where it is based | Contacter INFOR TRAV |
| `/contact` | Contact | Describe a project and open a verified contact channel | Ouvrir WhatsApp |

The wordmark links to Accueil. Desktop navigation shows Services, Réalisations and À propos, followed by the **Demander un devis** button to `/contact`. Keep the same order in the mobile menu. Use `aria-current="page"` for the current route. The footer repeats the page links and confirmed business contact details. The former `/construction-renovation` and `/electricite-climatisation` URLs permanently redirect to the corresponding trade anchors on `/services`.

## Page sequence

### Accueil

1. **Offer and quote action.** One photograph and a literal headline. Draft H1: « Construction et rénovation ». Supporting line: « INFOR TRAV réalise aussi vos travaux de finition, d’électricité et de climatisation. » Primary action **Demander un devis** and secondary link **Voir les réalisations**.
2. **Find your trade.** Link to `/services` and spell out all five trades on the first scroll.
3. **Construction in context.** Pair a wide site photograph with a label describing the visible stage of work.
4. **Finishing up close.** Use a tight crop and one verified caption to show a detail a wide shot cannot.
5. **Technical installations.** Use a confirmed example of electrical or climate work and link to that trade on `/services`.
6. **Selected work.** Show a short selection from different trades and link to their entries in Réalisations.
7. **Company and location.** Introduce INFOR TRAV and its confirmed base. Link to À propos.
8. **Start a project.** Invite the visitor to describe the work and city. Link to Contact.

The photography in sections 3–5 explains the work at different scales. Section 6 helps visitors find more documented examples. Each proof section needs a distinct approved asset or documented detail.

### Services

1. Lead with a clear overview of construction, renovation, finishing, electrical and air-conditioning work.
2. Present **Construction**, **Rénovation**, **Travaux de finition**, **Électricité** and **Climatisation** as separately anchored sections. Give each a plain-language description, a confirmed example and an easy path to a quote. Verify exact scope before naming techniques or materials as services.
3. Show relevant chantier footage, explain what information helps scope work across trades and close with a shared quote action. Link to corresponding entries in Réalisations where proof is approved.

### Réalisations

1. Introduce the selected work and use simple anchor links to jump to trade groups with approved entries.
2. Lead with the strongest documented project. Follow with a short gallery grouped by trade, using stable anchors for direct links from service pages.
3. Each entry needs an approved image, descriptive title, trade, visible work stage and confirmed INFOR TRAV role. Add a city, client, date or result when documented and cleared for publication. Label chantier photos as work in progress where appropriate. Use before-and-after pairs only when they depict the same project and the sequence is confirmed.
4. Close with **Demander un devis**. Use in-page project entries for launch so all work fits within the four page routes.

### À propos

1. Introduce INFOR TRAV and its base in Sidi Ameur El Hadi, Sidi Kacem, subject to contact verification.
2. Explain the relationship between its building trades and technical trades. Use the storefront or approved team imagery and link to relevant work.
3. Show confirmed company identifiers approved for public display. Include a short working process once the owner confirms how enquiries, estimates and site visits are handled.
4. Close with **Contacter INFOR TRAV**.

### Contact

1. Explain what to prepare. Ask for the trade, city and a short description. Keep phone and email visible beside the main action on desktop and directly below it on mobile.
2. Let the visitor prepare a WhatsApp message with **Type de travaux**, **Ville** and **Votre projet**. Service links may preselect a trade through `?service=construction`, `renovation`, `finitions`, `electricite` or `climatisation`. Keep **Autre / à préciser** available and use it for unrecognised values.
3. Use **Ouvrir WhatsApp** for the handoff and explain that the visitor sends the message in WhatsApp. Keep **Appeler INFOR TRAV** and **Écrire par e-mail** available as direct links. Keep the contact links usable when the message builder is unavailable.
4. Show the confirmed address in text. Add a directions link only after checking the map pin. Confirm the WhatsApp destination before enabling the form. Lead with phone or email if those are the first verified channels.

## Source material and publication checks

Files below are in the local `.docs/infortrav assets/` folder. Photo subjects are observations. Confirm the company’s role and permission before presenting them as work by INFOR TRAV.

| Material | Local candidate | Proposed use |
| --- | --- | --- |
| Commercial artwork | `WhatsApp Image 2026-12-18 at 8.23.41 PM (1).jpeg` | Source for the five named trades, brand identity, contact and company identifiers |
| Circular logo and storefront | `WhatsApp Image 2026-12-17 at 8.02.30 PM.jpeg`, `WhatsApp Image 2026-12-18 at 8.23.41 PM.jpeg` | Existing mark and company image. Use the commercial artwork as the reference for the horizontal logo |
| Building exterior and foundations | `WhatsApp Image 2026-12-17 at 8.08.20 PM.jpeg`, `WhatsApp Image 2026-12-17 at 8.10.28 PM.jpeg` | Home hero and construction evidence |
| Finishing in progress | `WhatsApp Image 2026-12-17 at 8.10.30 PM (3).jpeg`, `WhatsApp Video 2026-12-19 at 12.18.13 PM.mp4` | Finishing work detail. Verify the exact activity and review footage before use |
| Electrical equipment | `WhatsApp Image 2026-12-17 at 8.10.30 PM (2).jpeg` | Technical services and project evidence |
| Indoor and outdoor climate equipment | `WhatsApp Image 2026-12-17 at 8.10.29 PM (4).jpeg`, `WhatsApp Image 2026-12-18 at 8.35.50 PM (4).jpeg` | Climate service imagery and project evidence |

The commercial artwork lists `06 61 78 50 89`, `taouilahmed@libero.it` and `N°30 Lot El Amal, Sidi Ameur El Hadi, Sidi Kacem, Maroc`. The normalized phone candidate is `+212661785089`. WhatsApp appears on the artwork without a dedicated destination. Confirm the active channels, address spelling, WhatsApp number and identifiers with the owner before publishing.

Approve captions, usage rights, identifiable people and client marks before releasing photos or video. Keep categories visible through service copy while awaiting suitable project proof. Confirm operating area, exact service scope and enquiry handling with the owner.

## Implementation sequence

1. Build the shared layout, navigation, footer and Contact with verified channels. Give each route a unique French title, description and H1. Use readable routes and stable service anchors.
2. Build the home page and service catalogue. Link each trade to relevant proof and Contact. Keep the five service names and identifiers consistent.
3. Populate Réalisations and À propos with approved material. Confirm every link and remove placeholder material before launch. See [design verification](DESIGN.md#verification).
