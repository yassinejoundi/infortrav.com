# INFOR TRAV design direction

Give the site the clarity of an architectural portfolio and the specificity of a contractor’s work record. Use decisive typography, large genuine chantier photographs and the supplied black-and-orange identity. The visitor should recognise the offer and find the quote action within the opening screen. Follow the [six-page structure and asset shortlist](WEBSITE-STRUCTURE.md).

## Art direction

- Start with a warm white field, near-black type and a single building photograph. Align the header, headline and photograph to strong edges. On wide screens, step the headline’s second line inward by one grid column when it meets the image edge naturally. Keep the supporting sentence and actions grouped. Remove the indent on small screens.
- Use the building exterior as the opening subject after approval. The first scroll names all five trades. Then move between wide chantier views and tight installation or finishing details. Use a short caption to tell the visitor what to look for. Keep an in-progress site visibly in progress.
- Use the horizontal INFOR TRAV lockup in the header and footer. Preserve the roof mark, spacing, proportions and original logo colours. Request a clean master or an approved clean export. Reserve the circular version for compact brand applications where it remains legible.
- Keep Réalisations image-led, Services text-led and Contact quiet. Give one image or heading priority per section. Use a flat background, dividers where content needs grouping, and orange for key actions and active states. Keep text in HTML.

## Colour and type

These are proposed web tokens derived from the supplied artwork. The logo retains its original colours.

| Token | Value | Use |
| --- | --- | --- |
| Canvas | `#F7F6F3` | Default page background |
| Surface | `#FFFFFF` | Header, form and selected panels |
| Ink | `#171717` | Headings, body text, dark footer and labels on orange |
| Muted ink | `#57534E` | Captions and supporting text on light surfaces |
| Brand orange | `#FF7900` | Primary button and marks on dark surfaces |
| Brand pressed | `#EF6D00` | Primary button interaction fill with ink label |
| Orange ink | `#A43E00` | Links and focus indicators on light surfaces |
| Divider | `#DEDBD4` | Decorative section and row boundaries |
| Control border | `#78716C` | Form boundaries |
| Error | `#A52521` | Error text on light surfaces, paired with a message |

Measured contrast on the proposed pairs is 16.59:1 for ink on canvas, 7.06:1 for muted ink on canvas, 6.82:1 for ink on orange, 5.85:1 for ink on pressed orange, 5.95:1 for orange ink on canvas and 4.44:1 for control borders on canvas. Use orange for focus on the dark footer and orange ink on light surfaces. On orange buttons, use an ink focus ring with a light offset. Verify contrast in final components, including links, errors and focus.

Use **Instrument Sans** for display and body. Start at weight 550 with `-0.02em` tracking on display text, 600 for labels and 400 for reading. Load the font through the installed Next.js font API and use a system sans fallback. Keep French accents and line breaks intact.

| Role | Size | Line height |
| --- | --- | --- |
| Hero H1 | `clamp(2.5rem, 5.5vw, 5.25rem)` | 1.02 |
| Section H2 | `clamp(1.875rem, 3.4vw, 3.5rem)` | 1.12 |
| Subheading | `1.25rem–1.5rem` | 1.25 |
| Body and form text | `1rem–1.125rem` | 1.55 |
| Caption | `0.875rem` | 1.45 |

Keep body lines around 60–68 characters. Use sentence case in navigation and headings and preserve **INFOR TRAV** as the brand spelling. Use plain French and `vous`. Save technical abbreviations for the relevant service detail and explain them there. Write descriptive actions such as **Voir les réalisations** and **Demander un devis**.

## Layout and components

- Cap the content container at `80rem`. Use four columns on small screens, eight from `48rem` and twelve from `64rem`. Start with `1rem` mobile gutters and `2.5rem` wide-screen gutters. Use spacing steps of `4, 8, 12, 16, 24, 32, 48, 64, 96px`, with `48–64px` between mobile sections and `64–96px` on desktop.
- Use a 5/7 column text-to-image split in the home hero on wide screens. On mobile, order headline, support, actions and picture in a single flow. Keep the roofline, facade or equipment visible when cropping. Use a starting crop of 4:3 for the hero and 3:2 for landscape project images, with portrait images shown at a suitable native ratio.
- Let long French navigation labels determine when the mobile menu takes over. The menu button has a visible label, exposes its expanded state and returns focus on dismissal. Keep active states visible without relying on colour alone.
- Use `4px` for control corners and `6px` for image corners. For visibly nested surfaces with equal padding up to `24px`, derive the outer radius from the inner radius plus padding and border width. Use 1px inset image outlines at `oklch(0 0 0 / 0.1)` on light surfaces and `oklch(1 0 0 / 0.1)` on dark surfaces. Skip the image outline for transparent logo artwork.
- Use one icon family and `currentColor`. Start with a 1.5px stroke for regular text and 2px for semibold controls. Pair icons with labels for important actions. Use `overscroll-behavior: contain` where a menu or overlay has its own scroll.
- Keep controls at least 44×44 CSS pixels with visible focus and pressed states. Put hover effects behind `(hover: hover)`. Use 150–180ms transitions for colour and opacity and render the static state under reduced motion. Keep the launch hero static.
- Give inputs persistent labels, a contrasting boundary and an error beside the affected field. Preserve entered values on validation errors. On a failed attempt, focus the first invalid field and announce the error. Show any WhatsApp handoff as an external action with the draft retained for the visitor.

## Photography and proof

Use only approved originals or exports from the local source pack for work presented as INFOR TRAV’s. Preserve the scene when straightening, cropping and colour-correcting. Prefer wide shots to establish context, then tightly crop a meaningful detail. Before publishing, check mobile crops, captions, visible client marks, faces and vehicle plates.

Move only approved optimized derivatives into the app. Use responsive dimensions and `sizes`, reserve media space, prioritize the visible hero image where appropriate and lazy-load below-fold imagery. Raw WhatsApp uploads stay in the local source folder. If a video adds evidence beyond the stills, use an approved poster, native controls and captions or a transcript when there is meaningful audio. Review the full clip before publication.

## Verification

- At 320px, 390px, 768px, 1024px and 1440px, check the headline, the first service links, picture crops and lead actions. Check reflow at 200% zoom, especially long French labels, forms and captions.
- Walk home → service → project evidence → contact. Test navigation, focus order and return, skip link, direct anchors, reduced motion, touch targets and equivalent states without hover.
- Check one meaningful H1 per route, landmarks, link names, alt text, live feedback and contrast. Keep the language set to French. Test the WhatsApp draft from each trade, an unrecognised service selection, validation errors and the phone and email alternatives.
- Confirm title, description, canonical URL and sharing preview per route. Verify the approved contact details and project captions against their sources. Check responsive image requests and layout stability before launch.

## Reference review

TGCC’s projects page demonstrates browsing by work type. Ventec’s service page shows the value of plain trade names. Libre Énergie Maroc pairs project photography with the scope of an intervention. Apply those relationships to the approved INFOR TRAV material. [TGCC — Réalisations](https://tgcc.ma/realisations/) · [Ventec — Pôle Service](https://www.ventec.ma/fr/poles-activites/pole-service/) · [Libre Énergie Maroc — Expertises et réalisations](https://libreenergiemaroc.com/)
