<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# INFOR TRAV

Build a French-language website for INFOR TRAV’s construction, renovation, finishing, electrical and air-conditioning services. Make the offer easy to understand, show credible work and give visitors a short path to a quote.

## Before changing the site

- Read [.docs/WEBSITE-STRUCTURE.md](.docs/WEBSITE-STRUCTURE.md) for routes, service scope, contact flow, assets and content to verify.
- Read [.docs/DESIGN.md](.docs/DESIGN.md) for the brand, tokens, typography, page composition, interaction and verification rules.
- Use `.docs/infortrav assets/` as the local source pack when available. Keep raw files local and keep public media to approved derivatives. Confirm attribution, ownership and publication permission for work examples.

## Product and design

- Follow the six-page sitemap. Give every page a single clear H1, a distinct purpose and an obvious next action. Use **Demander un devis** for links to Contact and make external contact actions explicit. Keep all five trades easy to find.
- Preserve the supplied mark and the black, warm white and orange palette defined in the design document. Lead with actual chantier and installation imagery. Use simple compositions with a clear reading order and apply the shared tokens to every page.
- Write plain French with `vous` and keep **INFOR TRAV** as the brand spelling. Confirm business details, service scope and project captions before publication. Publish numbers, testimonials, client names, guarantees, certifications and outcomes only with approval and supporting evidence.
- Preserve keyboard, touch and zoom access. Keep focus visible, respect reduced motion and give fields visible labels and actionable errors. Verify that phone and email alternatives remain usable alongside the WhatsApp handoff.

## Implementation and verification

- Read the relevant installed Next.js guides before coding and preserve the managed blocks above. Use the existing App Router, TypeScript and Tailwind CSS stack. Use a shared layout and keep pages as Server Components by default. Add client code where interaction needs it.
- Keep semantic tokens in the shared stylesheet. Reuse navigation, quote links, service content and contact data across pages. Use responsive optimized images and supply route-specific French metadata.
- Keep changes scoped to the requested outcome and follow the design document’s verification checklist for affected routes. For implementation changes, run `npm run lint` and `npm run build` and check the affected user journey on phone and desktop. Record any checks that could not run.
