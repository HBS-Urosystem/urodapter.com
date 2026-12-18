## Project Configuration

- **Language**: TypeScript
- **Package Manager**: npm
- **Add-ons**: eslint, tailwindcss, sveltekit-adapter, mcp

---

## Read these before building UI

To avoid drift, the rules live in one place each — this file only points at them:

| Doc | What it holds |
|---|---|
| **[CLAUDE.md](CLAUDE.md)** | The non-negotiable rules + definition of done. Start here. |
| **[docs/design-system.md](docs/design-system.md)** | Binding design reference: tokens, page rhythm, typography, surfaces, icons, motion, component inventory, copy rules, a11y. |
| **[docs/patient-journey-page-plan.md](docs/patient-journey-page-plan.md)** | Patient page plan, client decisions, Sections 4–6 guidance, open items. |
| **[docs/home-page-plan.md](docs/home-page-plan.md)** | Home page plan: the six sections below the hero, CMS copy provenance, claims flagged to the client, missing assets. |
| **[docs/clinician-journey-page-plan.md](docs/clinician-journey-page-plan.md)** | Clinician page plan: section-by-section structure, what each client docx comment turned into, copy provenance, open items. |
| **[docs/ai-search-plan.md](docs/ai-search-plan.md)** | AI search plan (GEO / AEO / LLMO / AIO), written in Hungarian: current SEO and structured-data audit, decisions for the client, phased work, measurement. |
| **[src/routes/layout.css](src/routes/layout.css)** | Source of truth for design tokens. |

Several decisions **reversed** an earlier approach (section cards removed, serif adopted and
then retired for the brand guideline's Source Sans 3, CSS scroll-timeline replaced by a JS action). Reading the code alone will reintroduce discarded
patterns — read the design system doc first.

**Page head (2026-12-12):** every page's `<head>` is `shared/PageMeta.svelte` — title, meta
description, canonical URL, Open Graph tags and one JSON-LD `@graph`. The words and the shared
organization / website / device / medical-reviewer nodes live in `src/lib/content/seo.ts` (canonical origin
`siteUrl`; the device's one approved `deviceDescription` and its regulatory status, which is the
footer's `siteFooter.regulatory` line; every page's `reviewedBy` / `lastReviewed`, which are the
footer's `siteFooter.medicalReview` line; the shop offer's stock, shipping and returns come from `shopOfferDetails`, built from
`content/shop.ts`, the Terms' returns section and the shipping countries of the Shopify markets (listed in
`seo.ts`; update them when the Shopify markets change); the Support Center's YouTube videos are
`youtubeVideo` nodes — upload date and length from `videos.youtubeFacts` in `content/support.ts`,
name and description from the page's own card text, never the YouTube description); `/sitemap.xml` (`routes/sitemap.xml/+server.ts`, prerendered) lists the public
routes — add a new page there. Plan and open items: `docs/ai-search-plan.md`, Phase 1.

**Layout note:** shared components live in `src/lib/components/shared/` and take their accent from
an enclosing `.accent-patient` / `.accent-clinician` / `.accent-distributor` scope. Never hardcode
patient blue in them, and never declare `--surface-accent` / `--band-accent` / `--nav-accent` on a
styled element — that breaks retinting (design system §1).

**Palette (2026-10-05):** every colour comes from the UroSystem Brand Guideline 1.0 (plus lilac /
plum from the UroDapter brand book) — 60% primary UroSystem (`#072c3f` `#0b3b54` `#52b2d6`
`#c7e1f0`), 30% complementary UroDapter (pine, lagoon, `#09979d`, aqua, powder, steel; lilac /
plum), 10% secondary (sun, blush as pops; the `eyebrow` pills are powder on patient, sun on clinician, lilac on distributor).

**Type (2026-10-05):** Source Sans 3 only (`@fontsource-variable/source-sans-3`, Tailwind's
`--font-sans`); `--font-display` is the same family, kept as the display-headline role token.

**Icons (2026-10-05):** heroicons outline, plus the client's *vector* brand pictograms where
heroicons can't draw it; never the Canva-export SVGs (bitmap masks). Design system §5. Personas are deep + bright pairs; persona
colours may appear on each other's pages via a scoped `.accent-*` class. Design system §1.

**Brand highlight:** `--brand-ink` / `--brand-fill` / `--brand-soft` / `.brand-pill` are the logo
teal (`--color-brand`: `#09979d` light, `#6fc6ca` dark). They are *page-independent* — declared once on `:root`, never
inside an `.accent-*` scope — and carry the interaction affordances and highlight marks
(accordion rail and chips, bridge icons, story links, headline rules). Persona CTAs keep their
audience colour. Full rationale, measurements and the clinician-page caveat: design system §1.

**Canvas (2026-11-18):** pages were rebuilt from the "UroDapter webdesign" Claude Design
canvas — design system §15. The canvas was deleted on 2026-12-05 (owner request), so the code
and the design system doc are now the only layout reference. Site chrome copy lives in `src/lib/content/site.ts` (header nav,
footer, including the footer's image disclosure `siteFooter.imageNote` and copyright line `siteFooter.copyright`; footer layout: design system, "Footer"); the footer is rendered once in `src/routes/+layout.svelte`. Routes: `/`, `/patients`,
`/clinicians`, `/partners`, `/shop` (`components/shop/`, `content/shop.ts`; rendered per request: `routes/shop/+page.server.ts` reads the visitor's country from Netlify geolocation and EU visitors see the pack price and shipping with 27% VAT via `shownPrice()` in `content/shop.ts`, EU list in `lib/server/eu.ts`; US visitors get the US shipping rates, `buy.shippingRatesUs`, flag `us` from the same load function),
`/privacy-policy`, `/terms-of-service`, `/shipping-policy` (one `components/legal/LegalPage`,
text in `content/legal.ts`, revised 2026-11-30 from `docs/jogi-dokumentumok-ertekeles.xlsx` and 2026-12-16 from `docs/visszaigazolo-emailek-teendok.xlsx` (Terms only: contract with the payment, bank transfer) — row numbers in its comments;
the Terms' dated PDF is `static/legal/terms-of-service-<effectiveIso>.pdf`, printed from the page by `scripts/terms-pdf.sh` — rerun it when the Terms change, keep old PDFs;
the Shop's order-consent checkbox and the contact form's consent text belong to it; design system §15), `/support` (`components/support/`, `content/support.ts`; contact form = Netlify Forms via
`static/__forms.html`; `/contact` redirects there via the root `_redirects` file, Netlify only;
`/support#tips-inside` opens and scrolls to the Tips & Tricks "What's inside" panel — an `$effect`
on `page.url.hash` in `support/UsingSection.svelte`, since the hidden panel can't be scrolled to). Home (`/`) is rebuilt too: `components/home/HomeHero`, `HomeWhyItMatters`,
`HowItWorks`, `HomeJourney`; the old `UroDapterHero` and `ChooseJourney` are parked. `/patients` too: `PatientHero` + the
shared `WaveBridge` between its four sections. `/clinicians` too: `ClinicianHero` (renders the
header, `variant="dark"`) + the shared `DarkBridge`; `graph-paper` utility in `layout.css`. `/partners`: `components/partners/PartnerPage` (the old
`AudienceStub` is parked). Second canvas pass 2026-11-21 (design system §15, last block):
`shared/AutoAccordion` is in the canvas list style (§6a — no bodies in the list, pane titles on
phones), `shared/ReadMoreCard` is the "read more" card pair, `patients/ClinicianQuotes` was
deleted.

When a structural or design decision changes, update `docs/design-system.md` (and the page plan)
in the same change so the docs don't drift from the code.

---

You are able to use the Svelte MCP server, where you have access to comprehensive Svelte 5 and SvelteKit documentation. Here's how to use the available tools effectively:

## Available Svelte MCP Tools:

### 1. list-sections

Use this FIRST to discover all available documentation sections. Returns a structured list with titles, use_cases, and paths.
When asked about Svelte or SvelteKit topics, ALWAYS use this tool at the start of the chat to find relevant sections.

### 2. get-documentation

Retrieves full documentation content for specific sections. Accepts single or multiple sections.
After calling the list-sections tool, you MUST analyze the returned documentation sections (especially the use_cases field) and then use the get-documentation tool to fetch ALL documentation sections that are relevant for the user's task.

### 3. svelte-autofixer

Analyzes Svelte code and returns issues and suggestions.
You MUST use this tool whenever writing Svelte code before sending it to the user. Keep calling it until no issues or suggestions are returned.

### 4. playground-link

Generates a Svelte Playground link with the provided code.
After completing the code, ask the user if they want a playground link. Only call this tool after user confirmation and NEVER if code was written to files in their project.
