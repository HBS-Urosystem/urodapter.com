# UroDapter Design System

The binding reference for building anything on this site. It records the decisions actually
shipped in code, including the ones that reversed an earlier approach. **Read this before adding a
section, page, or component.**

> **2026-12-05 — the canvas is deleted.** The "UroDapter webdesign" canvas described below was
> deleted on the owner's request on 2026-12-05; its link no longer works. The code and this doc
> are now the only layout reference — "as on the canvas" notes below record where a choice came
> from, they cannot be checked against it any more.
>
> **2026-11-18 — building from the canvas.** The "UroDapter webdesign" Claude Design canvas
> (claude.ai artifact, boards: Home, Patient, Clinician, Partner, Support Center 1/2 + 2/2,
> Webshop) is now the layout reference for the pages; this doc stays the rulebook for tokens,
> dark mode, a11y and motion. Shipped so far: the canvas **header** (labels, current-page mark,
> "Contact us"), the site **footer**, the **ink tokens + display type**, **`/shop`**,
> **`/support`**, the **home page**, **`/patients`**, **`/clinicians`** and **`/partners`** — see
> §15. Every board of the canvas is now in code. (§2's home-page description below predates this rebuild.)
>
> **2026-10-05 — UroSystem Brand Guideline 1.0** (`Brand Identity Codes_UroSystem.pdf` in the
> client's `urodapter - UX/Képek, design ötletek/` folder). Owner decisions:
> **(1)** the whole site is set in **Source Sans 3** — the serif display face is retired (§3);
> **(2)** the palette is regrouped by the guideline: 60% UroSystem primary, 30% the UroDapter
> colours (pine, lagoon, `#09979d`, aqua, powder, steel) plus lilac / plum from the UroDapter
> brand book for the distributor, 10% the warm secondaries (sun, coral, blush). The brand teal
> moved to the guideline's values (`#09979d` light / `#6fc6ca` dark); spruce, graphite and
> silver are gone (§1); **(3)** the client's Canva-exported icons (bitmap masks, not
> recolourable) are replaced by heroicons; **(4)** the icon rule now admits the client's
> *vector* brand pictograms next to heroicons (§5). Later the same day: **(5)** the distributor's
> eyebrow pop is lilac, not sun — the colour of the Distributors nav underline (§1). On 2026-10-12 the patient pop moved from coral (it read as a warning)
> to powder `#99c7e0` (§1); aqua was rejected as it is the clinician's bright colour.
>
> **2026-09-29 — brand palette.** Every colour now comes from the client's brand guide (three
> palettes, used **60% primary / 30% complementary / 10% secondary**, §1). The three persona
> colours were remapped onto it (patient `#0b3b54`, clinician `#166b6a`, distributor `#8376a3`),
> navy became the guide's primary petrol, eyebrows became colour pills, and persona colours may
> now appear on each other's pages. Values quoted elsewhere in this doc from before that date
> (`#18438a`, `#2c8979`, `#8764b9`, `sky-300`, `emerald-300`, `#08111f`) are historical.
>
> **2026-09-08:** all three built pages now follow the client's 0831 plan — `/patients` and
> `/clinicians` restructured (§2 *"Where each journey step is answered"*), and the homepage rebuilt
> from `3. page_content.docx`. `/partners` is still the `AudienceStub`, and there is still no
> Support Center route. Canonical docx folder:
> `/Users/vhollo/Public/Google/_melo/Urosystem/urodapter - UX/0831/`.

- Page-specific plans & open items → [patient-journey-page-plan.md](patient-journey-page-plan.md),
  [clinician-journey-page-plan.md](clinician-journey-page-plan.md),
  [home-page-plan.md](home-page-plan.md)
- Tokens live in [src/routes/layout.css](../src/routes/layout.css) — that file is the source of
  truth; this doc explains *how to use them*.

---

## 1. Tokens

### The brand palette — 60 / 30 / 10 *(ratio: owner direction 2026-09-29; sets: UroSystem Brand Guideline 1.0, 2026-10-05)*

The colours come from two client documents: the **UroSystem Brand Guideline 1.0** (UroSystem
primary colours, the UroDapter colour scheme, the secondary colours) and the **UroDapter brand
book** (lilac and plum). The owner set the ratio: **60% primary, 30% complementary
("kiegészítő"), 10% secondary**. Every colour on the site is one of these, or a *measured* shade
of one where small text needs AA on a light surface. Don't add a colour from outside them.

| Set | Share | Colours → tokens | What it carries |
|---|---|---|---|
| **Primary** (UroSystem) | 60% | `#072c3f` `navy-950` · `#0b3b54` `navy-900` · `#52b2d6` `cerulean` · `#c7e1f0` `mist` | The structure on every page: text, the header, dark mode, the canvas and bridge base, the patient persona |
| **Complementary** (UroDapter) | 30% | `#166b6a` `pine` · `#23a0a3` `lagoon` · `#09979d` `brand` · `#6fc6ca` `aqua` (= `--brand-bright`) · `#99c7e0` `powder` · `#3e94b7` `steel` — from the guideline; `#caa8cf` `lilac` · `#8376a3` `plum` — from the UroDapter brand book | Persona tints (clinician pine + aqua, distributor plum + lilac), the brand highlight, the home canvas's second glow |
| **Secondary** | 10% | `#f9e497` `sun` · `#ef797a` `coral` · `#f4ded8` `blush` (+ white) | The warm pops — eyebrow pills (sun on the clinician; coral is now unused as a pill) and highlights. The distributor's pill is lilac (complementary) instead, 2026-10-05 |

In practice the 60% is automatic: navy text, the header, the mist canvas and every dark-mode
surface are primary on every page. The persona tint is the 30% layer over it, and the pops are
kept small — **pills and highlights, never a section background**.

**The guideline's gradients** (available, not yet tokens): `#0b3b54 → #072c3f` 45° and
`#c7e1f0 → #52b2d6` −45° (UroSystem); `#166b6a → #23a0a3` 45°, `#6fc6ca → #09979d` −45° and
`#99c7e0 → #3e94b7` 45° (UroDapter). Use these pairs, at these angles, when a surface needs a
brand gradient rather than inventing a stop.

*(Until 2026-10-05 the complementary set also listed `#005c5b` spruce, `#706f6f` graphite and
`#c6c6c6` silver, and the brand teal was `#02979d` / `#78c7c9`. None of those is in the
guideline; the three greys were never used outside their token declarations and were removed.
Pine, lagoon, aqua, powder and steel were listed as secondary; the guideline groups them with
the UroDapter colour scheme, so they count toward the 30%.)*

Defined in `@theme` (Tailwind v4) in `layout.css`:

| Token | Value | Use |
|---|---|---|
| `--color-navy-950` | `#072c3f` (primary) | Deepest petrol — header base, text on light, text on bright fills |
| `--color-navy-900` | `#0b3b54` (primary) | Dark bridge band base; the patient colour |
| `--color-navy-800` / `-700` | `#114a68` / `#18597b` | Lighter steps of the same hue — raised chips on dark, hovers |
| `--color-cerulean` / `--color-mist` | `#52b2d6` / `#c7e1f0` | Primary brights: patient tint + dark ink / the canvas and band base |
| `--color-patient` | `#0b3b54` | **Patient** persona (deep) |
| `--color-clinician` | `#166b6a` | **Clinician** persona (deep) |
| `--color-distributor` | `#8376a3` | **Distributor** persona (deep) |
| `--color-brand` | `#09979d` light / `#6fc6ca` dark | **Brand highlight** — the UroDapter teal. Constant on every page, scheme-aware (2026-09-28; guideline values since 2026-10-05) |
| `--font-sans` | `Source Sans 3 Variable` | The one typeface (UroSystem Brand Guideline 1.0, 2026-10-05) — body, UI, labels |
| `--font-display` | `Source Sans 3 Variable` | The same family, kept as the display-headline role token (§3) |

**Dark mode is deeper than navy-950 at the top.** The persona and home canvases run `#041c29 →
#062536 → navy-950`, and dark cards/panels mix their tint into **navy-950, not navy-900**: the
primary petrol is lighter than the old navy, and on a `navy-900` base slate-400 small print fell
to 3.7:1. Measured now: slate-400 ≥ 4.64:1 on every dark card and panel of all three personas
(panels are capped at the card's 10% tint for exactly this — at 12% clinician measured 4.44:1).

Derived single-purpose tints (in `:root`, not `@theme` — they're surfaces, not a scale):

- `--color-patient-soft` = 14% cerulean in white → light tinted chips
- `--color-patient-glow` = 30% cerulean, transparent → dark-mode radial glows
- `--chart-trying` / `--chart-continuing` → the **data-series duo** for charts. Brand-hue steps
  snapped to pass the dataviz six-checks validator (lightness band, chroma floor, CVD ΔE,
  contrast) — light `#2f66c4`/`#1e947e`, dark `#0284c7`/`#059669` (auto via media query).
  **Never chart with raw `--color-patient`/`--color-clinician`** — both fail the validator
  (too dark / chroma under the floor). Re-run the validator before adding any series colour.
- `.tint-band` (layout.css) = the full-bleed band surface used by every `SectionBridge` *and*
  the closing band. Its accent is the `--band-accent` custom property (defaults to patient).
- `.bg-persona-page`, `.surface-card`, `.surface-panel`, `.surface-solid` (layout.css) = the
  colourful page canvas and the card/CTA surfaces (see §4). All read `--surface-accent` (defaults
  to patient).

### The accent scopes — how retinting actually works

**One class retints everything below it.** Put `.accent-patient`, `.accent-clinician` or
`.accent-distributor` on a page wrapper *or a single section*, and every `.surface-*`, every
`.tint-band`, the `.nav-gradient` header and all the small accents inside the shared components
follow. The home page uses this per-section (blue → teal → purple as you scroll); persona pages
use it once, on the page wrapper.

**Each persona is a pair of palette colours** (2026-09-29): a **deep** one for fills under white
text, and a **bright** one for tints. Mixed into white, a deep colour turns grey; the bright one
keeps the surfaces colourful.

| Persona | Deep (fills, nav, ink base) | Bright (tints; dark-mode ink) | Pop (eyebrow pill) |
|---|---|---|---|
| Patient | `#0b3b54` navy-900 (primary) | `#52b2d6` cerulean (primary) | `#99c7e0` powder *(2026-10-12; was coral, briefly aqua)* |
| Clinician | `#166b6a` pine (complementary) | `#6fc6ca` aqua (complementary) | `#f9e497` sun |
| Distributor | `#8376a3` plum (complementary) | `#caa8cf` lilac (complementary) | `#caa8cf` lilac *(2026-10-05)* |

Each scope sets every token below; `:root` carries the patient set as the default:

| Token | Role |
|---|---|
| `--accent` | The raw persona colour (deep). |
| `--accent-ink` | The **readable** accent, for text/borders/icon strokes. Components write `text-(--accent-ink)`, never a `dark:` pair. Light / dark, measured (on white · on the deepest `.surface-panel` tint): **patient `#1d6788`** — cerulean darkened, since `#0b3b54` reads as the heading navy — 6.27 · 5.06; **clinician `#166b6a`** as is, 6.28 · 5.30; **distributor plum 80% + black** (`#695e82`; raw plum is 4.13:1) 5.94 · 4.98. In dark mode it is the bright partner: cerulean / aqua / lilac, 6.6 / 8.0 / 7.6:1 on the dark canvas, ≥ 5.05:1 on dark cards. Measure before changing any persona ink. |
| `--accent-soft` | Icon-chip fill (16–20% bright in white; 16% bright alpha in dark). |
| `--accent-solid` | Flat fill for compact solid CTAs — clears AA under white text in every persona: patient 11.9, clinician 6.3, distributor (plum 85% + black) 5.4 (see `.accent-pill`, §4). |
| `--accent-pop` | The persona's secondary **pop** — the `eyebrow` pill fill (§3). Navy text on it: powder 8.0:1, sun 11.5:1, lilac 6.95:1. The distributor's pop is its own bright colour, lilac — owner direction 2026-10-05 ("the colour of the Distributors nav underline"), replacing sun; it is the one pop from the 30% set. |
| `--surface-accent` / `--band-accent` | The **bright** colour — the tints of cards, panels, the canvas glows, bridge glows. |
| `--surface-deep` | The **deep** colour — `.surface-solid` bands and card shadows. |
| `--nav-accent` | The nav bar's end colour, set per scope to keep white text ≥ 5.4:1 (patient: 75% deep + cerulean, 7.7:1). |

Two rules that are easy to get wrong:

1. **Never declare `--surface-accent` / `--surface-deep` / `--band-accent` / `--nav-accent` on the
   styled element itself.** A declaration on the element beats the inherited value, so a
   self-declaring `.surface-card` could never be retinted from an ancestor. They read
   `var(--surface-accent, var(--color-cerulean))` at each use site instead — inherit, with a
   patient fallback. *(Fixed 2026-08-26; the bug was invisible while patient was the only persona.)*
2. **Never derive one accent token from another across a scope boundary.** A custom property
   inherits its *substituted* value, so `--accent-soft: color-mix(…var(--accent)…)` declared on
   `:root` would keep `:root`'s colour inside `.accent-clinician`. Every scope redeclares them all.
- `.nav-gradient` (layout.css) = the subpage nav bar's diagonal **navy→accent** gradient (logo
  stays on deep navy, the bar carries the persona colour). Accent via `--nav-accent`. Same in
  light & dark (the header is always dark with white text).

**Persona colour rule:** each audience page uses its own accent, set once on the page wrapper.
Shared components take the accent from the page — never hardcode one.

**Persona colours may appear on each other's pages** *(owner direction 2026-09-29)*. Where a page
shows another audience's content, that block wears the other audience's scope: the patient
page's clinician quotes are `.accent-clinician`; on the clinician page the patient quotes, the
"Want to hear more patient stories?" card and the "For Your Patients" benefits card are
`.accent-patient`. Put the scope on the smallest wrapper that holds that content —
`AutoAccordion` items take an `accentClass` for this (§7).

### The brand highlight — `--brand-*` *(2026-09-22)*

A second, **page-independent** accent: the UroDapter teal, **`#09979d` in light mode and `#6fc6ca`
in dark** — the guideline's UroDapter teal pair (2026-10-05; `#02979d` / `#78c7c9` from 2026-09-28,
and before that a single `#75c6c9`, the colour the logo SVG files still carry). Where `--accent-*` says *which audience you are reading*, the
brand teal says *this is UroDapter* — so it is declared once on `:root` and the `.accent-*` scopes
never touch it. Do not redeclare it inside a persona scope.

| Token | Light | Dark | Role |
|---|---|---|---|
| `--color-brand` | `#09979d` | `#6fc6ca` | The brand colour. Tailwind: `text-brand`, `bg-brand`. The header logo uses it. |
| `--brand-bright` | `#6fc6ca` | `#6fc6ca` | The bright teal (`var(--color-aqua)`), scheme-independent: dark mode's `--color-brand`, and the logo on surfaces that are dark in both schemes (the journey pages' `.nav-gradient` header). |
| `--brand-ink` | `#096b6e` | `#6fc6ca` | Readable text / icon / border colour. |
| `--brand-fill` | `#09979d` | `#6fc6ca` | Button & chip background (white text in light, navy in dark). |
| `--brand-soft` | 10% teal in white | 14% teal alpha | Chip tint. |
| `--brand-on-fill` | `#fff` | `--color-navy-950` | Text on `--brand-fill`. White in light mode by owner direction (2026-09-28) — **3.54:1, AA only for large text**; navy in dark, where white would be 1.98:1. |
| `.brand-pill` | `--brand-fill` + white text | `--brand-fill` + navy text | Brand button; the counterpart to `.accent-pill`. |

**Why the split by job.** Measured (WCAG 2, re-measured 2026-10-05 on the guideline values):
light `#09979d` is 3.54:1 on white — enough for the logo, a focus ring or a fill (≥ 3:1), not for
small text — and only 4.11:1 under navy-950 text, so the light fill carries white text (below).
Dark `#6fc6ca` is 6.00:1 as text on navy-900, 7.36:1 as a fill under navy-950 text and 8.81:1 on
the darkest canvas stop. *(The 5.33 / 8.95 / 9.74 figures this paragraph quoted before 2026-10-05
were measured against the pre-2026-09-29 navy and did not hold on the current one.)* So
light-mode *text* keeps its own,
darker ink, `oklch(0.48 0.08 198.3)` = `#096b6e` — the same hue, 6.29:1 on white and ≥4.85:1 on
every card / canvas / bridge tint of all three personas (re-measured on the 2026-09-29 palette:
4.85 on the band's mist base, 5.07–5.31 on the deepest panel tints). **Text on the fill is set per scheme by
`.brand-pill` itself** (`--brand-on-fill`): white in light mode at the owner's request
(2026-09-28), navy in dark. White on the light fill is **3.54:1 (4.11:1 on hover) — below AA's
4.5:1 for normal-size text**; the button's 16px semibold label counts as normal text. It would pass
if the label were large text (≥ 18.66px bold) or the fill darker; **the owner accepted the
3.55:1 of the earlier `#02979d` (2026-09-28)**, and the guideline's `#09979d` measures the same —
don't "fix" it without asking. White on the dark-mode fill would be 1.98:1, so never set it there.

**Where it is used** (2026-09-22): interaction affordances and highlight marks, on every journey
page. Persona CTAs are deliberately *not* included — `.accent-pill`, `.surface-solid` bands and the
`NextSteps` cards keep their audience colour.

| Brand teal | Still persona |
|---|---|
| `SectionBridge` arrow chip, rule | Bridge band tint (`--band-accent`) |
| `AutoAccordion` rail + fill, header icon chips (the open item's filled with `.brand-pill`), play/pause button, focus outlines | The accordion's group label |
| The `→` story/testimonial links + their focus rings | Section eyebrows (the persona's `--accent-pop`) |
| The hairline rules under display headlines (`WhyChoose`, `AudienceStub`) | `StatCard` / `BenefitCard` / `IndicationsStrip` chips, page canvas, cards, nav |
| Home hero: "See how it works" (`.brand-pill`), the regulatory pill's shield, the audience cards' ticks, the quote rotator's dot fill + focus rings, the webshop link | The audience cards' chips, eyebrows and borders |

**Known limit — the clinician page.** The clinician colours are teals from the same guide as the
logo, so on `/clinicians` the brand highlight and the persona accent nearly coincide: light
`#096b6e` brand ink vs `#166b6a` clinician ink, and in dark mode both are `#6fc6ca` (since
2026-10-05 — the guideline's aqua is the dark brand teal *and* the clinician ink). The highlight reads
as cohesion rather than emphasis there. If emphasis is wanted, separate by **lightness** — use
the fill forms (`.brand-pill`, `--brand-fill`, `--brand-soft`) rather than `--brand-ink` next to
clinician ink.

### Dark-mode accent swap (important)

The deep persona colours (`#0b3b54`, `#166b6a`, plum) **disappear against the dark canvas**. The
scopes swap `--accent-ink` / `--accent-soft` to the bright partner in dark mode, so components
never need a `dark:` colour pair for an accent:

```html
<!-- accent comes from the enclosing .accent-* scope, in both schemes -->
class="text-(--accent-ink)"
class="bg-(--accent-ink)/60"
class="border-(--accent-ink)/20 dark:border-(--accent-ink)/25"
```

The last hardcoded `text-patient dark:text-sky-300` pairs (patient `NextSteps`, `ClinicianQuotes`,
the section eyebrows) were converted on 2026-09-29. Don't reintroduce them.

Dark mode is driven by `prefers-color-scheme` (no theme toggle). Every component ships both.

---

## 2. Page architecture & rhythm

```
SiteHeader (solid)
Section 1  ← content directly on the page gradient
SectionBridge (full-bleed tinted band)
Section 2  ← content directly on the page gradient
SectionBridge
Section 3
…
```

**Sections are NOT cards.** Section content sits directly on `.bg-page-gradient`. The full-bleed
bridge bands are what separate sections — wrapping each section in a panel too stacks redundant
surfaces. *(This reversed the original plan's `rounded-3xl` section cards.)*

- **Container:** `max-w-7xl mx-auto px-5 sm:px-8` — every section, and the header.
- **Page shell:** `<div class="bg-page-gradient text-navy-950 dark:text-white min-h-screen">`
- **Bridges:** full-bleed (outside the container), `my-12 sm:my-16`, inner `py-10 sm:py-14`.
- Every section: `<section aria-labelledby="…">` with a real heading.

**Only these are cards:** product panel, benefit cards, video facade, Support Center box,
indications strip. If you're reaching for a 6th surface, question it.

### Where each journey step is answered *(0831 architecture, 2026-09-07)*

The client's `0831/2. website architecture.docx` assigns the first journey steps to the
**homepage** and the rest to the persona pages. This is load-bearing for page structure:

| Journey step | Answered on |
|---|---|
| "Is this relevant to me?" / "Why should I care?" | Homepage |
| "Is there a better way?" / "What is UroDapter?" | Homepage |
| "How does it work?" | Homepage |
| "Why is this better / can I trust it?" onward | The persona journey page |
| "I want more information" | Support Center (journey pages only point at it) |

So a journey page **opens at the "why choose it" step** — it does not re-explain the device.
`/patients` is four sections, `/clinicians` six. The components that answered the homepage
questions (`patients/HowItWorks`, `clinicians/WhatIsIt`, `clinicians/Mechanism`) are **parked**,
not deleted: they and their content objects are kept unrendered for the homepage rebuild. Don't
re-add them to a journey page without a docx change.

Journey pages carry **curated highlights only**; every deep resource (full publication list,
regulatory documents, all testimonials, IFU, training) belongs to the Support Center, and the page
links to it rather than reproducing it.

### The home page

Same rhythm, on the neutral `.bg-page-gradient` canvas. **Rebuilt 2026-09-08 from
`0831/3. page_content.docx`; the hero was redesigned on 2026-09-27 (owner direction —
[home-hero-redesign/plan.md](home-hero-redesign/plan.md))**. See [home-page-plan.md](home-page-plan.md):

```
SiteHeader (page)    ← in the route, before <main>: transparent on the page gradient
<main>
UroDapterHero        ← copy (pill, h1, body, CTAs) · framed photo + QuoteRotator ·
                       product chip · HeroAudienceCards · credibility strip ·
                       regulatory line
SectionBridge (bridge + problems)
                       "For patients" / "For clinicians" problem lines, a rule,
                       then "A simple idea can make a remarkable difference."
HowItWorks   #how-it-works   ← intro, ProductCallouts, caption → 30s animation, detail
SectionBridge (arrow)  "Choose Your Journey"
ChooseJourney #support ← sr-only h2, three journey cards + the Support Center shortcut
</main>
```

**Owner direction 2026-09-27 (D1–D8), reversing four earlier decisions.** Recorded here so
they are not "fixed" back:

- **The hero is no longer always dark** (D1). It has no background of its own; the route's
  `.bg-page-gradient` shows through, light in light mode and navy in dark. Every colour in it
  comes as a light/dark pair, and `SiteHeader` has a matching `page` variant.
- **No logo + product lockup** (D2). Both logo SVGs left the hero; the header carries the brand.
  In their place is a **product chip** (image + title + one line).
- **Not a single column any more.** From `lg` the hero is two columns: copy + chip left, the
  **framed photo** with the audience cards overlapping its bottom edge right.
- **No separate key-benefits section.** `KeyBenefits` is deleted: its two cards became
  `HeroAudienceCards` on the photo (whole card is the link), and its two docx problem sentences
  moved — verbatim — into the first bridge (D6).
- **The testimonials rotate** (D3) — the second bounded exception to "never auto-advance", §6.
- **The regulatory line stays** (D8), under the credibility strip at every width, next to the
  new regulatory pill above the headline and the strip's CE/FDA item.

Hero, card and header-CTA copy is owner-approved mockup copy, not docx copy (D5); see
home-page-plan.md for provenance and the claims flagged to the client.

**Fluid first** *(owner direction 2026-09-27, applied to the whole hero)*. Sizes are continuous,
not stepped: type and spacing are `clamp()`s, the headline scales with **its own column** via
container query units (`cqi`), and layout is intrinsic wherever a switch is only about room —
the CTA row is `flex-wrap w-fit` with `grow` items (side by side while both fit, full-width
stack when not), the audience cards are `repeat(auto-fit, minmax(min(100%, 16.5rem), 1fr))`,
the right-hand column is `calc(32% + 18.3rem)`, and the pill label and the strip's 2 → 4 columns
are **container** queries on the element that actually runs out of room. Media queries are left
only for the two structural moves no fluid value can express (48rem, 64rem — where blocks
change place). New components should follow the same order of preference: fluid value →
intrinsic layout → container query → media query.

**One DOM order, three placements.** The markup is in the phone reading order — copy → media
(photo + quote panel) → product chip → cards — and `grid-template-areas` moves blocks at the two
structural steps, so the chip and the quote panel each exist once:

| | Placement |
|---|---|
| < 48rem | DOM order. Photo 7:5; the quote panel overlaps its bottom edge in flow (`-mt-14 mx-3`); chip under the panel; "Choose your path" eyebrow; cards stacked (or paired, when each gets 16.5rem). |
| 48–64rem | `"copy" "chip" "media" "cards"`. Photo 16:9; panel glass over its top-left; cards paired, overlapping the photo's bottom. |
| ≥ 64rem | `"copy media" "copy cards" "chip cards"`, rows `auto auto 1fr`. |

The ≥ 64rem areas are deliberate. **Row 1 holds nothing but the photo**, so the cards (rows 2–3)
always start at the photo's bottom edge and their negative margin (`clamp(5rem, 2rem + 5vw,
6rem)`) overlaps it by the same amount at every width. The copy spans rows 1–2 so, when it is
taller than the photo (1024–1280px), row 2 takes the difference and the chip still starts right
under the copy. The first version pinned the cards to `max(copy, photo)` instead and they
overlapped the photo by only 18px at 1024. **The cards stay in flow** — only the negative margin
pulls them up — so taller cards push the credibility strip down (≥ 48px clear, measured) rather
than sliding under it.

**The photo is a framed media block**, not a full-bleed background: `rounded-3xl`, no overlay,
no mask, no text on it except the glass quote panel and cards. The full-bleed era's stepped crop
anchors, sub-`lg` cap and mask, overlay gradients and lockup-collision rules are all gone. The box
is narrower than the 16:9 source at every width, so the crop is horizontal and only
`object-position` X matters; it is `100%` (right-anchored) throughout. The aspect per placement is
**measured, not the plan's starting 4:3**: at 4:3 the quote panel ended 3–6px short of the
patient's left eye at 1024–1280, so the right-hand column uses 3:2.

Faces, measured against the source (patient's eyes at 67.6–73.5% of its width, mouth 69–73%;
clinician's face 82.6–89.6%), with the taller (doctor's) slide:

| viewport | photo box | panel → patient's eye | covered | clinician |
|---|---|---|---|---|
| 375 | 335×239 (7:5) | panel under the photo | nothing | face in frame |
| 560 | 520×371 (7:5) | panel under the photo | nothing | face in frame |
| 768 | 704×396 (16:9) | 76px clear | nothing | whole |
| 900 | 836×470 (16:9) | 88px clear | nothing | whole |
| 1024 | 600×400 (3:2) | 76px clear | nothing | whole |
| 1280 / 1440 | 682×455 (3:2) | 85px clear | nothing | whole |

**The quote panel is sized in cards.** A card is `(100% − 2 × 1.25rem inset − 1rem gap) / 2` of
the photo box, and the panel's left edge always lines up with the patient card's. At md (48–64rem)
it is **7/6 of a card** (D4, `calc((100% - 3.5rem) * 7 / 12)` — 455px vs 390px cards at 900). From
lg it is **exactly one card** (`calc((100% - 3.5rem) / 2)`), so it squares up with the patient card
below it (owner direction 2026-09-28: at 7/6 it read as slightly too wide). Measured: 272px at
1024, 313px at 1280/1440, both edges flush with the card; the narrower panel is taller (241px at
1024, 225px at 1280) but still clears the cards by 52px / 109px. The inset and gap are fixed for
exactly this reason — make them fluid and the calc has to follow.

**Glass contrast, measured on the worst 2% of the blurred photo behind each panel.** Plan values
failed twice in light mode, so the glass was made more opaque (the rule: raise the glass, never
lighten the text): the quote panel is `bg-white/80` (slate-600 sub-line 4.44 → ≥ 4.99:1) and
`dark:bg-navy-950/65`; the cards are `bg-white/85` (clinician eyebrow ≥ 4.95:1) and
`dark:bg-navy-900/75`. Re-measure if the photo is ever swapped — every number in this section
encodes where the two subjects stand in *this* frame.

**Heights** (2026-09-27, vs the pre-redesign baseline): at 1280 the hero is 949px and `/` is
2 940px (baseline: 705px hero + 373px `KeyBenefits`, 2 973px page); at 375 the hero is ~2 060px
and `/` ~4 820px (baseline 1 063 + 750px, 4 470px). The desktop page is slightly shorter; the
phone page is longer, because the problem sentences now open the first bridge instead of sharing
the cards, and the cards, chip and strip all stack.

**Per-section persona accents still apply**, but *within* a section: `HeroAudienceCards` and the
first bridge's problem row put `.accent-patient` / `.accent-clinician` on their two halves side
by side, and `ChooseJourney` scopes each journey card. The old blue → teal → purple *lane*
structure is retired.

**`#support` is load-bearing.** `SiteHeader`'s "Support Center" nav item and every pending
"learn more" link across the site resolve to it; it is the id on `ChooseJourney`'s Support Center
block. Until a real Support Center route exists, do not remove it — those links go nowhere without
it.

**Off-site links are a separate field.** A CTA that leaves the site carries `externalHref`
(an absolute URL) instead of `href`; `href` stays typed `ResolvedPathname` so eslint's
`no-navigation-without-resolve` still guards every internal link. The component renders those
anchors with `target="_blank" rel="external noopener noreferrer"` — `external` is what makes
SvelteKit's router hand the URL to the browser, and it is also the rule's own escape hatch — plus
an `sr-only` "(opens in a new tab)" after the label. Live off-site destinations (client, 2026-09-09):
the webshop `https://www.urosystem.com/shop` and the app `https://app.urodapter.com`.

**Cross-journey links go to the real page, not to `#support`.** A pending link resolves to
`#support` only when its destination does not exist yet. Where a journey page already holds the
content, link the page and its section: `/patients#stories` (the id lives on `PatientStories`) is
the clinician page's "Read all patient testimonials". Anchor targets carry `scroll-mt-24` so the
sticky header does not cover the heading.

---

## 3. Typography

| Role | Spec |
|---|---|
| Display headlines | `font-display font-semibold` + `text-balance` |
| Patient page `h1` | `text-[clamp(1.75rem,3.8vw,2.6rem)] leading-[1.15]` |
| Section `h2` | `text-[clamp(1.6rem,3.2vw,2.25rem)] leading-tight` |
| Bridge emphasis | `font-display font-semibold text-[clamp(1.35rem,2.6vw,1.9rem)]` |
| Home hero `h1` | `font-bold tracking-[-0.035em] leading-none text-balance text-[clamp(2.75rem,19.2cqi-1.27rem,4.75rem)]`. Sized by its **column** (`@container` on the copy block): 44px at 375, 73px in the 486px desktop column, 76px cap. One string; "Catheter‑free" uses U+2011 so it never breaks after the hyphen (5.45em wide in Source Sans 3 bold with the tracking, measured 2026-10-05 — 5.8em in the system sans it replaced; the cqi slope keeps it on one line with room for wider fallback fonts). |
| Body | `text-base leading-relaxed text-slate-600 dark:text-slate-300` + `text-pretty` |
| Home audience cards | display `h2` (`font-display font-semibold`) `text-[clamp(1.25rem,1.7vw,1.5rem)]`, ticks `text-[15px] leading-snug space-y-2` (tighter than body, client direction 2026-09-27) |
| Small print | `text-xs text-slate-500` |
| Eyebrow | `class="eyebrow"` — a Tailwind `@utility` in layout.css: a 26px pill, 12px semibold uppercase `tracking-[0.16em]`, **navy-950 text on the persona's `--accent-pop`** (powder on patient — 2026-10-12, was coral: it read as a warning; aqua was dropped because it is the clinician's bright colour —, sun on clinician, lilac on distributor — 2026-10-05), in both schemes. *(2026-09-29, owner: "colour the eyebrows"; was ink-coloured text.)* An icon may sit inside it (the home bridge's "For patients"). |

**One typeface: Source Sans 3** *(UroSystem Brand Guideline 1.0, owner direction 2026-10-05)*.
Self-hosted as `@fontsource-variable/source-sans-3` (upright + italic, weight axis 200–900) and
wired in as Tailwind's `--font-sans`, so every element gets it without a class. `--font-display`
points at the same family: keep writing `font-display` on display headlines — it is the *role*
token, so a later change of display weight or face is one line in `layout.css`, not 30 call sites.
The guideline shows Light, Regular, Bold and their italics; the site uses 400 for body, 600 for
display headlines and labels, 700 for the home hero `h1`. Don't add a second family.
*(Source Serif 4 was the display face from 2026-07-14 to 2026-10-05, and body text was the system
sans. The open item "back-port the serif to the home hero `h1`" is closed by this change.)*

**Headlines are one sentence in one element.** Don't split a sentence into an eyebrow + rest —
the patient `h1` renders the full sentence uninterrupted. Eyebrows are separate short labels
(e.g. "Patient benefits"), never a fragment of the heading. Never render "SECTION n" — the docx
numbering is internal-only.

**Accent rule** (the short bar under a headline): `h-0.5 w-12 rounded-full bg-(--accent-ink)/60`
(or `bg-(--brand-ink)/60` for the brand rules listed in §1), `aria-hidden`.

---

## 4. Surfaces, radius, borders

Two-tier radius:

- `rounded-3xl` — large media blocks (the hero photo).
- `rounded-2xl` — cards and panels (the default).
- `rounded-full` — icon chips, pills.

**Surfaces are colour, not chrome** *(2026-07-20 direction: the page is deliberately colourful,
built on the patient accent).* Do **not** reach for `bg-white`/`bg-slate-*` cards — use the two
utility classes in `layout.css`, which carry an accent-tinted gradient + accent border (+ a soft
accent shadow on cards in light). Both read the accent from `--surface-accent` (defaults to
patient), so the clinician page retints by setting that variable on the page wrapper.

| Surface | Class | Notes |
|---|---|---|
| Page canvas | `.bg-persona-page` | **Primary mist base on every page** (light: 15→55% mist in white; dark: `#041c29 → navy-950`) with three glows in the persona's bright colour — the 60 / 30 split made literal (2026-09-29). Pair with an `.accent-*` class — the patient page is `bg-persona-page accent-patient`. The home page's neutral `.bg-page-gradient` is the same mist base with a cerulean and a lilac glow. *(Renamed from `.bg-patient-page` 2026-08-26 — it was never patient-specific.)* |
| Content card | `.surface-card` | White warming to 12% of the bright colour, a **visible** 42% border (was 22% — more card/canvas contrast, 2026-09-29), a soft shadow in the deep colour. Benefit/testimonial/stat/chart/video/product cards. |
| Tinted panel | `.surface-panel` | Deeper bright tint (16→26%), 50% border. Callouts, indications strip, clinician-quote box, dive-deep band. In dark mode it is no deeper than a card (see §1) and stands out by its border. |
| Solid CTA band | `.surface-solid` | **Bold persona fill** + white text: `--surface-deep` → 22% of the bright partner toward the bottom-right (38% in dark). For strong "go here" invitations (Support Center bands) and the solid bridge. White text, measured at the bright end: patient 8.1, clinician 4.7, distributor 4.3 (a corner the text never reaches). |
| Full-bleed band | `.tint-band` | Section bridges + closing band: mist base, persona glows via `--band-accent` (§1). |
| Compact solid CTA | `.accent-pill` | **Flat** `--accent-solid` fill for buttons and small CTA panels. `.surface-solid` is a *band*: its gradient brightens toward a corner the text never reaches. A pill is small enough that its label sits across the whole sweep, so it stays flat. Use `.surface-solid` for bands, `.accent-pill` for buttons. |

**Use the primary accent at full strength where an element is a strong call-to-action**, not only
as a light tint — e.g. the "Read all patient testimonials" / "Go to Support Center" bands
(`SupportCenterCard variant="solid"`, the default) and the Section 6 primary "Order UroDapter"
CTA. Reserve `.surface-panel` (light tint) for secondary/informational callouts so the solid
bands stay the loudest thing in their section.

Only `rounded-2xl` + padding utilities stay inline on these elements; the class supplies bg +
border (+ shadow). Cards that aren't links get **no hover lift** — hover belongs to interactive
things. Icon chips inside cards stay `bg-(--color-patient-soft)` / white as before.

**Filled buttons and chips never get a fixed height** *(2026-11-24)*. A label can wrap (the
clinician page's "Request a Free Sample Kit" went to two lines around 900px and its fixed `h-11`
pressed both lines against the edges). Use `min-h-N` for the one-line size and the touch target,
plus vertical padding and `leading-snug`: `min-h-10 py-1.5` for chips, `min-h-11 py-2`,
`min-h-12 py-2.5`, `min-h-13`/`min-h-14 py-3` for buttons. Text-only links (no fill, no ring)
keep a bare `min-h-11`.

---

## 5. Icons

**Two sources, nothing else** *(owner direction 2026-10-05; until then "heroicons outline only")*:

1. **Heroicons outline** — the default for UI marks, benefits and features.
   - Inline the single path `d` string; draw with `currentColor`.
   - `viewBox="0 0 24 24"`, `fill="none"`, `stroke-width="1.5"` (2 for small/dense marks),
     `stroke-linecap="round" stroke-linejoin="round"`, `aria-hidden="true"`.
2. **The client's vector brand pictograms** — the line drawings from the brand guideline's icon
   page, for things heroicons cannot draw (conditions, the catheter, the bladder and urethra).
   Source folder: `urodapter - UX/Képek, design ötletek/Ikonok/`. Only the files that are real
   vectors qualify: `no catheter.svg`, `kateter.svg`, `urethral treatment 2.svg`,
   `chemo cystitis.svg`, `irradiation cystitis.svg`, `male-female.svg`. (`no pain 2.svg` is a
   vector but holds only the strike-through lines, not the lightning bolt.)
   - They are **filled outlines**, not strokes: merge the file's paths into one `d`, keep the
     file's own `viewBox`, draw with `fill="currentColor"` (drop the hard-coded `#4bb3d6`-style
     fills), `aria-hidden="true"`. Size by height; the viewBoxes are not square.
   - Don't mix the two sources inside one row or grid of equal items — one set per row.

**Never ship the Canva exports** in that folder — `bladder care.svg`, `bladder pain.svg`,
`bladder.svg`, `no pain.svg`, `pill.svg`, `save time.svg`, `urodapter.svg`. Each is a 400–950 KB
file whose drawing is an embedded bitmap mask, so `fill` cannot recolour it and dark mode cannot
retint it. Use the heroicon instead: *no pain* → `face-smile`, *save time* → `clock`, *pill* →
`beaker` (the home page's existing choice for post-cancer cystitis). The three bladder drawings and
the UroDapter device drawing have no heroicon equivalent — ask the client for a vector export
before using them.

No icon fonts, no third set.

- Icon `d` strings — both sources — live **next to the copy** in `src/lib/content/*.ts`, with a
  comment naming the icon (e.g. `// face-smile`, `// brand: no catheter.svg`).
- Chip: `w-10 h-10 rounded-full bg-(--accent-soft) border border-(--accent-ink)/20
  dark:border-(--accent-ink)/25 text-(--accent-ink)`. A chip that marks the *current* item (the
  open accordion item, the open Clinical value tab) is filled instead — `.brand-pill` or
  `bg-(--accent-solid) text-white`.

---

## 6. Motion

**One vocabulary. Nothing else moves.**

*Scrolling to an in-page anchor is smooth* (`html { scroll-behavior: smooth }` in `layout.css`,
2026-11-21, as on the canvas boards) — a response to the visitor's click, not a fourth verb;
`auto` under `prefers-reduced-motion`. Scripted corrections that must not animate pass
`behavior: 'instant'` (the fragment landing in `+layout.svelte`). **Moving to another page never
animates:** `+layout.svelte` switches smooth scrolling off in `beforeNavigate` when the path
changes (or on back/forward) and back on after `afterNavigate`, so the new page opens at its top
— or at its `#fragment`, or at the restored position — in one step.

1. **Scroll reveal** — `use:reveal` from [`$lib/actions/reveal.ts`](../src/lib/actions/reveal.ts).
   Adds `.reveal-init` → `.reveal-in` (fade + 12px rise, 0.6s) via IntersectionObserver.
   - Guards built in: skips under `prefers-reduced-motion`, skips elements already in view, and
     skips elements that could never cross the trigger line (so nothing is stranded invisible).
   - *Why not CSS `animation-timeline: view()`?* It was the original plan, but it produced blank
     compositor paints in Chromium. Don't reintroduce it.
   - Use sparingly: bridges, card grids, column blocks — not every element.
2. **Link arrow** — `group-hover:translate-x-1 transition-transform` on a `→`.
3. **Bridge arrow nudge** — gentle 4px loop, disabled under reduced motion.
4. **The accordion rail** — the progress fill in `AutoAccordion`, §6a. Drawn in
   `--brand-ink`, not the persona accent (see *The brand highlight*, §1).
5. **The quote rotator's dot** — the active dot's fill in the home hero's `QuoteRotator`, the same
   timer mechanism as the accordion rail (§6b), also in `--brand-ink`.

Anything new must justify itself against these five. No parallax, 3D, cursor effects, or
autoplaying video — wrong register for anxious patients on a regulated medical page.

**Sliders/carousels are a last resort**, and when content genuinely demands one
(`ClinicianQuotes`): **manual only, never auto-advance**; stack all slides in one grid cell so
the box height fits the longest slide (no layout jump); crossfade opacity only, disabled via
`motion-reduce:transition-none`; `aria-live="polite"`, labelled dot + prev/next buttons. A
content *grid* (Section 4 testimonials) beats a carousel — the Section 4 carousel mockup was
rejected exactly because it hides content behind interaction.

Two bounded exceptions auto-advance, each under the conditions listed with it: the
`AutoAccordion` (§6a) and the home hero's `QuoteRotator` (§6b).

---

## 6a. The autonomous accordion (`AutoAccordion`) *(2026-09-13)*

One item open at a time, its detail in the pane beside it, advancing on its own. Modelled on
Whoop's "Built to be worn 24/7" module. **This is a deliberate, bounded exception to §6's
"manual only, never auto-advance"** — read the conditions before reaching for it.

**Why the exception was granted.** The clinician page ran 7 105 px / 7.9 screens desktop and
12 726 px / 15.7 screens mobile, the patient page 5 479 / 10 256
([page-length-audit.md](page-length-audit.md)). The sections that were worst are all the same
shape — "several parallel blocks, each with its own visual" — which is the shape an accordion
is actually for. Stacking them cost thousands of pixels to say three things that are read one
at a time anyway.

**Where it is applied.** Both journey pages, seven sections: clinician Sections 2–4, patient
Sections 1–3. Patient `NextSteps` is deliberately **not** one — see below.

**Clinician Section 1 left the accordion** *(owner direction 2026-09-29)*. Its two boxes ("For Your
Practice" / "For Your Patients") are side by side and always visible from 48rem; only on a phone do
they share one cell, behind two **side tabs** — a 44px column of icon + vertical label + rail
beside the card, so the handle sits *next to* the card rather than above a list. It keeps every
§6a condition (one cell so nothing moves — measured: page height identical across tabs; the rail
is the timer; pause control; reduced motion is manual; inactive panel `inert`), but it is its own
markup in `ClinicalValue.svelte` (APG vertical tabs, roles applied only below 48rem), not an
`AutoAccordion`.

**Not for CTAs.** Patient/clinician `NextSteps` stays a visible grid. Its three tiers are the
conversion path and each card is itself an `<a>`; putting two of three behind an interaction
works directly against what the section is for. Length is not the thing to optimise there.

**Conditions. All of them, or use a grid instead:**

- **Nothing leaves the DOM.** Collapsed bodies are clipped (`grid-template-rows: 0fr`), hidden
  panes are `visibility: hidden` — both still rendered, so every claim, footnote and citation
  is in the HTML for crawlers and AEO. The section gets shorter, not lighter.
- **The page must not move — and it takes *two* mechanisms, not one.**
  1. **The pane column**: all panes stack in one grid cell, so the box is as tall as the tallest
     — the §6 slider rule.
  2. **The list column**: since 2026-11-21 (canvas list style) the list has **no bodies** — only
     headers — so it is the same height whichever item is open. Every text that used to be a
     list body (the clinician study descriptors, the indications lead, the patient chart intro)
     lives in its pane. Until then a spacer (`.ac-reserve`) held back whatever the open item's
     body did not use.

  Mechanism 2 was missing until 2026-09-30 and caused a real bug: clinician Section 2's Buford
  body is a 22-word sentence (88 px) against 36 px for the other two descriptors, so opening it
  made the list taller than the pane and pushed the page down 34 px at 1152 px. At 1280 px the
  pane happened to clear the list by **2 px**, which is why it looked fine at the width it was
  built at.

  > **Measuring this in the in-app preview needs care.** A hidden Browser pane freezes CSS
  > transitions, so `grid-template-rows` never animates from `0fr` and the bodies read as
  > collapsed — every item then measures the same height and the bug hides. Inject
  > `*{transition:none!important;animation:none!important}` before measuring, and after a
  > `resize_window` **reload** the page: the `ResizeObserver` that re-measures bodies on a width
  > change does not fire in a frozen pane either, so the reserve would be stale.

- **Prefer fixing the imbalance over reserving around it.** The spacer guarantees stability, but
  reserving the tallest body costs that height in *every* state. Where one item's body is the
  outlier, moving it into that item's pane is better — clinician Section 2 put Buford's sentence
  in its pane (the thinnest of the three at 168 px natural, against 343 and 316, so the pane
  column did not grow) and the section went back to its original 560 px instead of a permanent
  595 px.
- **Reduced motion is fully manual.** No exceptions, no separate branch — see below.
- **A pause control** (WCAG 2.2.2), and opening an item pauses it: the reader chose that item,
  so nothing should move under them. The control flips to "Play".
- **The pane must not repeat the header.** A pane component that renders its own title
  duplicates the accordion header — `OutcomesChart` and `ClinicianQuotes` both took a required
  `heading` and had to be made optional. Check this when putting an existing block in a pane.
- **Measure before assuming it shortens anything.** A header row is ~60 px with an icon chip and
  ~46 px without, plus ~56 px for the pause control. So a 4-item list is 296 px / 251 px before
  the pane is even considered, and against a 4-up card grid (208 px desktop) an accordion makes
  the section *longer*. It paid for itself twice by being measured, not predicted: clinician
  Section 1 was rebuilt from six items to two after the first shape saved 22 px, and patient
  `WhyChoose` only works because its headers drop the icon chip.

**On testimonials (§6's rejected carousel).** §6 records that a Section 4 carousel mockup was
rejected for hiding quotes behind interaction. Clinician Section 3 and patient Section 3 now do
put quotes in an accordion, **deliberately and with the client's call** (2026-09-13). What keeps
the original objection answered: the quote itself is the *pane*, which is on screen the whole
time — it is the short theme label that collapses, not the quote. The clinician/patient split
the docx and the 2026-09-02 client comment both care about survives as the accordion's two
labelled `role="group"` runs.

**How it advances — the one mechanism worth understanding.** The progress rail *is* the timer:
the fill animates `scaleY(0 → 1)` over `--ac-dwell`, and its `animationend` opens the next item.
Three things fall out of that for free rather than needing their own code:

| | |
|---|---|
| Pause / resume | one `animation-play-state` — the rail freezes where it is |
| Reduced motion | no animation → no `animationend` → **nothing auto-advances**, ever |
| Background tab | the browser stops the animation clock, so the page never advances unseen |

A `@media (prefers-reduced-motion: reduce)` block kills the animation in CSS *as well as* the
JS `matchMedia` check, because the CSS also covers the pre-hydration window.

**Other specifics:**

- `inView` **fails open** (starts `true`; the IntersectionObserver only ever *pauses*). If
  IntersectionObserver is missing or never delivers, the accordion still runs rather than
  sitting frozen on item 1.
- Headers are real `<button>`s in an `<h3>`, with `aria-expanded` / `aria-controls`; panels are
  `role="region"` + `aria-labelledby`, `inert` when closed. Arrow / Home / End move between
  headers (ARIA APG).
- **The canvas list style** (2026-11-21, every accordion on both journey pages): from 600px a
  titled list beside the pane at 1 : 2 (gap 28px); below 600px a 60px **icon rail** whose labels
  are visually hidden, so each pane shows its own title there (`min-[600px]:hidden` inside the
  panel snippet). Each header is 17px semibold (`caps`: 13px bold caps, the clinician quote list),
  a 22px icon with no chip, a hairline under it except after the last, and a 3px rail at its left
  edge whose fill is the timer. `tone`: hairline + track in mist or blush; `round`: the patient
  page's rounded rail ends and round mist-35 pause control (otherwise a square white one with a
  mist ring); `listClass`: the list's own box — a pine/navy top rule (clinician) or a white /
  blush-40 28px card (patient). The pause control sits under the list, right-aligned.
- **Inactive headers are `text-(--ink-mute)`, not dimmed opacity** (they were `text-slate-500
  dark:text-slate-400` before the canvas pass). Whoop uses
  `opacity: 0.4`; at our sizes that fails AA. The slate pair is the project's established
  secondary-text colour and passes.
- **Panes sharing one box share one shape.** Before the canvas they shared one surface
  (`surface-card`). The canvas gives the patient research panes different fills (white chart,
  blush consensus, white quotes) — they crossfade, so that reads as a change of card, not a
  glitch; keep their corner radius and padding the same.
- Dwell is the `seconds` prop (default 9 s; the canvas uses 7 for the patient benefits, 10 for
  the clinician evidence, 12 for the patient research) and `seconds` on an item overrides it. Dwell is presentation, so it lives in the content file's item list next to
  the ids, never as copy.

---

## 6b. The home hero's quote rotator (`QuoteRotator`) *(owner direction 2026-09-27)*

The two docx testimonials rotate in one glass panel on the hero photo. **The second bounded
exception to §6's "never auto-advance"** — granted by the owner (D3) for a two-quote panel that
would otherwise double the space the photo gives up to text. It meets the same conditions as
§6a, with the same mechanism:

- **The active dot is the timer.** Its fill animates `scaleX(0 → 1)` over `--qr-dwell` (the item's
  `seconds` — 7 s for Hannah's 17 words, 9 s for the doctor's 23 — kept in the content file next
  to the quote), and its `animationend` shows the next quote, wrapping.
- **Held** — `animation-play-state: paused`, the fill freezes where it is — on hover and on focus
  within the panel (pure CSS, `:hover` / `:focus-within`), when the panel is out of view (an
  IntersectionObserver that **fails open**), and when the tab is hidden (`visibilityState`; the
  document timeline keeps running in a background tab, so without this the fill would complete
  unseen and advance the moment the tab came back).
- **Paused by the reader** with a visible pause/play button (WCAG 2.2.2), or by clicking a dot:
  the reader chose that quote, so nothing moves under them.
- **Reduced motion is fully manual**: the button is not rendered, the fill has no animation, and
  a `@media (prefers-reduced-motion: reduce)` block kills it in CSS too (covers pre-hydration).
- **Nothing leaves the DOM and nothing moves.** Both quotes stack in one grid cell (the panel is
  as tall as the longer — measured identical on both slides), crossfade opacity + `visibility`
  over 0.4 s, inactive slides are `inert`. The footer is pushed to the bottom so both
  attributions sit on the controls' row.
- **APG carousel semantics**: `<section aria-roledescription="carousel" aria-label>`, slides
  `role="group" aria-roledescription="slide" aria-label="1 of 2"` holding `<blockquote>` +
  `<footer>`, `aria-live="off"` while it rotates and `"polite"` when it is paused or held. The
  controls come first in the DOM (focus order: CTAs → quote controls → cards) but are drawn on
  the attribution row. Dots are 5px / a 14px pill inside 24×24 hit areas (WCAG 2.5.8).

---

## 7. Components

Shared (`src/lib/components/`):

| Component | Notes |
|---|---|
| `SiteHeader.svelte` | `variant: 'page'` (transparent on the page gradient, scheme-aware text — the home page, rendered by the route before `<main>`) \| `'solid'` (subpages — a `.nav-gradient` navy→accent bar, white text). Owns nav + mobile menu. A **"Contact us"** pill closes the nav on every page (and the mobile menu); it points at `#support` until a contact route exists (`TODO(placeholder)`). The nav gap is fluid (`clamp(1rem, 2.5vw - 0.5rem, 2rem)`) so links + pill fit at 768px. **Brand = the logo, not a text wordmark** (2026-09-28): `UroDapterLogo` in a logo slot that takes the row's leftover width and is a size container — the horizontal logo shows while the slot is ≥ its width (8.875rem = 141.6px at the 56px md+ height), the stacked one where the horizontal would run into the menu. **The links collapse into the menu button by the same rule** (owner direction 2026-09-28): only when the link row no longer fits beside the *stacked* logo, not at a viewport width. CSS cannot query whether a row's own max-content width fits, so `fitLinks` (an attachment on the `<nav>`) measures it — the row's max-content width, read with one synchronous out-of-flow layout so it works in either state, + the nav gap + the stacked logo's width — before the first paint and again from a `ResizeObserver` on the nav and the row and on `document.fonts.ready`. The server render and the pre-hydration frame fall back to the md breakpoint. The result is three steps, each triggered by room, not width: horizontal logo + links → stacked logo + links → horizontal logo + menu button. Measured with Source Sans 3 (2026-10-05): links + horizontal logo from 729px (726px is already the stacked logo), links + stacked logo 618–726px, menu button at 615px and below — the narrower brand face moved both switches down from the system-font 772 / 687–771 / ≤ 686px; longer labels or text zoom move them back up. Logo height is fluid below md (44px at 375 → 56px at 768) and fixed from md. Colour: the brand colour, `text-brand` (`#02979d` light, `#78c7c9` dark), on the `page` variant (the light ring is 3.55:1 on white, clear of WCAG 2.4.11's 3:1); on the `solid` bar — dark in both schemes — always `--brand-bright` (`#78c7c9`), focus ring included (owner direction 2026-09-28). The header row is 56px tall from md (was 44px). |
| `UroDapterLogo.svelte` | The client's logo inlined (`variant: 'horizontal' \| 'stacked'`), `fill="currentColor"`, `aria-hidden` (the wrapping link carries the label). Paths are unchanged from `$lib/assets/hero/UroDapter_logo_horizontal.svg` / `_square.svg`; each viewBox is cropped to the artwork's ink (measured with `getBBox()`), because the source files carry 20–30% padding. Size it by `h-*` + `w-auto`. |
| `UroDapterHero.svelte` | Home hero (2026-09-27): regulatory pill, sans `h1`, body, brand-pill + outline CTAs, the framed photo with `QuoteRotator`, the product chip, `HeroAudienceCards`, the credibility strip (every item has a sub-line; the webshop link is off-site) and the regulatory line. Renders **no** header, **no** `<main>` and **no** page wrapper — the route owns all three. Placement rules and measurements: §2 *The home page*. |

`src/lib/components/shared/` — used by more than one page. **These take their accent from the
enclosing `.accent-*` scope; never hardcode patient blue in them.** *(Moved out of
`components/patients/` 2026-08-26, when the home page began using them.)*

| Component | Notes |
|---|---|
| `SectionBridge.svelte` | `variant: 'arrow' \| 'bridge'`, props `lead` (optional), `emphasis`, `problems` (optional, bridge variant only). Full-bleed tinted band. **The page's separator — always exactly one between sections.** Omit `lead` when the bridge copy is a single sentence — a sentence stays in one element. **No variant draws a quotation mark** (2026-09-30, owner: the bridge copy is the site's own line, not a quotation; the variant was called `'quote'` until then). **The rule is a divider, never an underline:** in the `bridge` variant it sits between `lead` and `emphasis`, and a bridge with only `emphasis` carries no rule at all. `problems` (`{id, label, text, icon, accentClass}[]`) adds a row of labelled audience statements above the emphasis — side by side when each gets 20rem, stacked below — and the rule then divides the problems from the answer. The problem labels are `eyebrow` pills in their own persona's pop. The arrow variant centres its row (`sm:justify-center`), which only moves bridges shorter than the row (home's "Choose Your Journey"). **`tone: 'tint' \| 'solid'`** (arrow variant, default `'tint'`): `'solid'` swaps the mist band for the persona's `.surface-solid` fill with white text and a glass arrow chip — the surface of the solid `SupportCenterCard`. Used once: the patient page's bridge into the stories, which matches the "Want to hear more patient stories?" card below it (owner direction 2026-09-29). Keep it rare — a solid bridge is louder than a solid CTA. |
| `BenefitCard.svelte` | Icon chip + title + body, optional `source` citation line (design system §9 — a card that carries a clinical claim carries its source). **Its chip+title treatment is the shared vocabulary** the testimonial theme labels rhyme with. |
| `TestimonialCard.svelte` | Theme chip+label (BenefitCard vocabulary), real `<blockquote>`/`<footer>`, optional story link (omit `linkLabel`/`href` when a grid shares one "read all" band, as the clinician page does). |
| `StatCard.svelte` | The patient page's evidence figures (canvas, 2026-11-21): a mist-35 card with 28px corners, a white 48px icon circle beside the `highlight` in the light weight (30px), the sentence at 17px and the `source` at 13px. The clinician page's figures are a band in `SocialProof`, not cards. |
| `ReadMoreCard.svelte` | *(2026-11-21)* The canvas "read more" card: text and one button side by side. `tone`: `'light'` (white card, pine button) \| `'pine'` (pine card with a lagoon decoration, white button). `round`: the patient page's shape (30px corners, pill button, blob) instead of the clinician page's square one (2px, corner triangle). Used for "Want to read more clinician experiences?" / "Want to hear more patient stories?". |
| `SupportCenterCard.svelte` | The pre-canvas "visit the Support Center" CTA, now only in parked components (`HowItWorks`, `ChooseJourney`). `variant`: `'solid'` (default — bold `.surface-solid` band, white text) \| `'tint'` (light `.surface-panel`). `href` typed `ResolvedPathname`. |
| `IndicationsStrip.svelte` | The indications sentence (17px) beside the conditions as white pills with a small dot (aqua, aqua, cerulean, steel), straight on the band — canvas, 2026-11-21. `items[].icon` is no longer drawn. |
| `OutcomesChart.svelte` | Two single-series labelled-bar lists on a shared 0–100% scale, as on the canvas (2026-11-21): a legend swatch on each column title — steel for "trying", pine (aqua in dark) for "continuing" — and per row the label over a 10px rounded bar on a mist-35 track with the value beside it; optional `intro`, then the source. Label and value are real text on every row (the bars are decoration over an accessible list). It draws no card — the pane around it does. |
| `DonutStat.svelte` | Single-value completion ring (the clinician docx's "large 74% continuation ring"). Canvas (2026-11-21): 148px, lagoon arc on a mist-55 track (butt ends), the figure light 40px inside, the caption at 17px **beside** the ring (under it when narrow). SVG `aria-hidden`, percentage + caption as real text. Props `value` (0–100) + `caption`. |
| `ProductCallouts.svelte` | The 3×3 device diagram — see §8. Callouts may carry an optional `description` (the client's technical figure notes); it is hidden below `sm`, where a corner cell is ~80px wide. |
| `VideoFacade.svelte` | Click-to-load video; **nothing is fetched until the viewer presses play**. `sources={{ webm?, mp4 }}` → a self-hosted native `<video>` (preferred: no third party is contacted at all); `videoId` → a `youtube-nocookie` embed. Neither → "Coming soon" placeholder. Also `poster`, `caption`, `duration`. **Never show a fake duration.** `captionPosition`: `'below'` (default) \| `'above'` — the caption becomes the video's lead-in, first child of the `<figure>` (home page only). `posterBar` (optional, 0–1): the height fraction of a caption bar burned into the bottom of a 16:9 poster — the duration pill is then centred in it (`bottom: posterBar × 50%` + `translate-y-1/2`) and scales with the video in `cqi` so it fits the bar even at phone width (~21px). A fixed `bottom-3` only lined up at one width (2026-09-28). The home poster's bar is 83/720, measured; re-measure if the poster is re-exported. Without it the pill keeps its fixed `bottom-3 right-3`. |
| `ImagePlaceholder.svelte` | Dashed accent frame + photo icon + a proposed image `description`. Marks where a real asset should go so the client knows what to supply; swap for `<enhanced:img>` on delivery. |
| `AutoAccordion.svelte` | The autonomous accordion — **see §6a for the conditions of use, which are binding.** Props: `items` (`{id, title, icon?, group?, accentClass?, seconds?}`), `controlLabel` (names the pause button), `autoplay`, `seconds` (default dwell, 9), and a `panel` snippet rendered once per item; the canvas look via `caps`, `tone`, `round`, `listClass` (§6a). Optional `group` on an item labels a run of consecutive items and wraps it in a `role="group"`. Takes its accent from the enclosing scope, **or per item from `accentClass`** (2026-09-29): an `.accent-*` class applied to that item's header and its pane, so another persona's content keeps its own colour (§1). |

Home page (`src/lib/components/home/`) — two sections below the hero since the 2026-09-27 redesign:

| Component | Notes |
|---|---|
| `HeroAudienceCards.svelte` | The two audience cards in the hero (replaced `KeyBenefits`, 2026-09-27). Each `<article>` in its own `.accent-*` scope: persona chip + eyebrow, display `h2` (ids `benefits-patients` / `benefits-clinicians`), brand-teal ticks, and a footer link whose `::after` stretches over the card — the **whole card is the link** and the focus ring surrounds it. **The arrow chip is inside the `<a>`** (a solid `.accent-pill` circle): as a sibling its hover `translate-x` lifted it into its own stacking layer above the `::after`, and a click on the arrow hit nothing (fixed 2026-09-29). Link labels: "Patient benefits" (owner direction 2026-09-29, was "What to expect") / "Clinical use & evidence". Intrinsic grid (`minmax(min(100%, 16.5rem), 1fr)`); wrapper `flex-col` + `article h-full` keep both cards one height with the footers level. No `use:reveal` (above the fold). |
| `QuoteRotator.svelte` | The hero's rotating testimonial panel — **see §6b for its conditions**. Props `items` (`{quote, author, subAuthor?, seconds?}`), `label`, `class` (placement only). |
| `HowItWorks.svelte` | **Section 2**, `id="how-it-works"` + `scroll-mt-24` (the hero's "See how it works" target): header + intro, the `ProductCallouts` diagram in a `.surface-card`, then a `[3fr_2fr]` row pairing the 30-second animation (caption **above** it) with the second-line explanation. |
| `ChooseJourney.svelte` | **Section 3**: three journey cards (`.accent-pill`, each in its own accent scope) + the Support Center shortcut. Its `h2` is `sr-only` — the bridge above reads "Choose Your Journey" (D14). **Carries `id="support"`** — see §2. |
| `WhatItIs.svelte`, `ProofStats.svelte`, `PersonaSection.svelte`, `Voices.svelte` | **Parked** — the pre-0831 home page. Not rendered; their CMS-approved copy is kept for the Support Center build. |
| `AudienceStub.svelte` | The `/partners` placeholder page: persona canvas + solid nav + "coming soon" roadmap + CTA panel. Replace with a real journey, don't extend. |

Patient page (`src/lib/components/patients/`) — four sections since the 0831 restructure:

| Component | Notes |
|---|---|
| `WhyChoose.svelte` | **Section 1**: the hero photo with the display `h1` in a frosted glass panel **on** the image (docx: "text on top/top-right"), the intro sentence below it, then the four benefits as an `AutoAccordion` (§6a) and the `IndicationsStrip`. Its headers carry **no icon chip** — with one the 4-item list is 296 px against a 208 px grid; without, 251 px, and the icon moves to the pane. All four benefit *titles* stay visible; only the bodies collapse. *Trades +43 px desktop for −223 px mobile — the only section here that costs desktop height, taken because mobile is the viewport that is too long.* LCP image → `fetchpriority="high"`. The panel is `self-end sm:self-start` — at 375px the crop puts the subject's face at the top, so the headline drops to the bottom. |
| `PatientStories.svelte` | **Section 2**: header + the four stories as an `AutoAccordion` (§6a) — theme label in the list; quote, attribution and that person's "read my story" link in the pane — then "more stories" (`ReadMoreCard tone="pine" round`). *729 → 731 px desktop (unchanged), 1 930 → 1 430 px mobile — this one is bought entirely for the phone.* |
| `OutcomesChart.svelte` | *(now in `shared/`)* See the shared table. |
| `EvidenceOutcomes.svelte` | **Section 3**: stat cards stay a visible row, then chart / expert consensus / clinician quotes become an `AutoAccordion` (§6a) — three parallel answers to "what does the research show?", each with its own visual. Canvas panes (2026-11-21): the chart on a white 28px card; the consensus on a blush-40 card with a blob and a globe circle; **all three clinician quotes at once** on a near-square white card, the first under a pine rule, the rest under mist hairlines, then the disclaimer. The manual `ClinicianQuotes` slider that used to sit in that pane is deleted. |
| `NextSteps.svelte` | **Not an accordion** (§6a — CTAs stay visible). Section 4 composition: CTA tiers (primary is the `.surface-solid` gradient language via scoped `.cta-primary`, read from the scope; others are `.surface-card` — were slate-50 until 2026-09-29), dive-deep band, and the full-bleed closing `tint-band` with the display-type callback — a takeaway, not a quote, so no quotation marks or italics (owner direction 2026-10-05). Since 2026-10-11 the band is left-aligned at every width: an `h2` heading (`font-display`, `clamp(1.75rem,3.8vw,2.75rem)`), `text-lg` body, the callback, and the open-armed meadow photo (`closing-meadow.jpg`) in an **arch crop** (`aspect-[4/5]`, `rounded-[999px_999px_2rem_2rem/60%_60%_2rem_2rem]` — percentages on the top corners, because a `999px` radius makes the browser scale the bottom corners down too). The sofa portrait `closing-hero.jpg` is kept for the patient stories. |
| `HowItWorks.svelte` | **Parked** — "how does it work?" is a homepage question now. Kept for the homepage rebuild; not rendered. |

Clinician page (`src/lib/components/clinicians/`) — six sections since the 0831 restructure; the
route is composition only. All of them take the accent from the page's `.accent-clinician` scope:

| Component | Notes |
|---|---|
| `ClinicalValue.svelte` | **Section 1**: display `h1` + accent rule + two intro paragraphs, `ImagePlaceholder` beside them (the hero photo is still a pending client asset), then the two benefit groups as **two boxes** — the docx's "1 box for the 3 patient benefit, 1 box for the clinician benefit". Each box is a `.surface-card` `<article>` with a solid `--accent-solid` header (icon + `h3`) and its three benefits, in its own persona scope: "For Your Practice" clinician, "For Your Patients" **patient** (§1, cross-persona colours). **From 48rem the two sit side by side, always visible; below it they share one cell behind two side tabs** (§6a, owner direction 2026-09-29 — it was an `AutoAccordion` at every width). Measured: 596px cards at 1280 (equal height); at 375 a 44px tab column beside a 279px card, page height identical across tabs, no horizontal scroll. |
| `ClinicalEvidence.svelte` | **Section 2**: the same three named studies, now an `AutoAccordion` (§6a) — each study's docx label is the header, and its descriptor and visual the pane (the label shows on the card from 960px, where all three are visible, and on a phone): a `<dl>` row of three display-type figures (Lovász), `DonutStat` + a two-row bar list (Pothoven), the recognition figure (Buford). All three panes are `surface-card`. Footnotes and citations stay in the panes. *967 → 533 px desktop, 1 931 → 1 134 px mobile.* |
| `SocialProof.svelte` | **Section 3**: the "Trusted Worldwide" figures as one band under a navy rule (light 48px figures, hairline dividers; stacked below lg), then all six quotes are one `AutoAccordion` (§6a, `caps`, under a pine rule) with the docx's two headings as `group` labels — theme label in the list, quote + attribution in the pane: the quote mark in a 44px sun circle, the quote at 17–19px, the name under a mist hairline; the patient run is `accentClass: 'accent-patient'`. Below, two `ReadMoreCard`s side by side — white with a pine button, pine with a white button (the audit's §4.4 merge still needs the client to say which copy survives). *1 375 → 1 058 px desktop, 3 019 → 2 083 px mobile.* |
| `Implementation.svelte` | **Section 4**: the docx's three blocks as an `AutoAccordion` (§6a) — each block title is already a claim, and the pane answers it. Canvas (2026-11-21): the panes are plain content, no card — the indications lead sentence over a ✓ list with hairlines, the six-item ✓ workflow checklist, and the three-step learning `<ol>` (square icon chips) over the resources as 2×2 mist tiles; the list sits under a navy rule. *820 → 532 px desktop, 1 723 → 998 px mobile.* |
| `NextSteps.svelte` | **Section 5**: three CTA tiers, one link each. Primary tier is `.accent-pill`, not the patient page's scoped gradient. |
| `SupportClosing.svelte` | **Section 6**: the Support Center box **and** the docx's closing statement in one full-bleed band — a bridge or a second band stacked here would put two tinted surfaces back to back. |
| `WhatIsIt.svelte`, `Mechanism.svelte` | **Parked** — "what is it?" / "how does it work?" are homepage questions now. Kept for the homepage rebuild; not rendered. |

*(`ImagePlaceholder` sits in the patient page's Section 2/3 headers: a two-column
`lg:grid-cols-[1fr_auto]`, image `lg:w-72`, stacking below the heading on mobile.)*

`ClinicianQuotes` (the patient page's manual quote slider) was deleted on 2026-11-21: the canvas
shows all three clinician quotes at once in the research pane.

---

## 8. The 3×3 product diagram (`ProductCallouts`)

Worth its own section — it took several iterations, and the constraints are easy to break.

```
[ label TL .....] [   ][ ] [label TR]
[      —       ] [ D E V I C E ..... ]
[ label BL ] [   ][ ] [label BR .....]
```

- **The column edges are the leader anchors.** Five columns, and each interior edge is where
  one leader meets the photo, chosen so every label points at the part it names. The widths
  are derived from `product_features.png` (1251×262) as fractions of the photo's width:

  | edge | fraction | device part | leader |
  |---|---|---|---|
  | 1\|2 | 0.000 | rounded tip | bottom-left |
  | 2\|3 | 0.088 | flange | top-left |
  | 3\|4 | 0.215 | sealing collar | bottom-right |
  | 4\|5 | 0.300 | luer ribs | top-right |

  The photo keeps 60% of the width and the label columns 40%, giving
  `grid-cols-[minmax(0,400fr)_minmax(0,53fr)_minmax(0,76fr)_minmax(0,51fr)_minmax(0,420fr)]`.
  Placement: TL `col-start-1 col-span-2`, BL `col-start-1`, BR `col-start-4 col-span-2`,
  TR `col-start-5`. The left pair is deliberately *not* nearest-first: the seal copy belongs
  on the flange and the "only the tip enters" copy on the tip, so the top-left leader reaches
  past the bottom-left one. **Re-derive the tracks if the photo is re-cropped** — measure the parts
  from the alpha silhouette, don't eyeball them.
- **No column gap.** A uniform `gap-x` also sits inside the photo's own span, which pushes
  every anchor to the right of its part; the 0.5rem breathing room the layout used to get
  from `gap-x-2` now comes from the leader lines themselves.
- Each leader's **dot is inset ~4px from its cell edge** (`cx` 4/44 of the 48-wide viewBox),
  so left-hand dots land a hair left of their anchor and right-hand dots a hair right. The
  flange edge is set to 0.088 rather than the flange's own 0.082 to absorb that.
- **`minmax(0, …)` is load-bearing.** A bare `fr` floors at the track's min-content width, so
  the labels and the 1251px-wide photo would blow the narrow anchor columns wide open.
- Device in the **middle row, spanning columns 2–5** (`col-start-2 col-span-4 row-start-2
  self-center`), image `block w-full h-auto`, `sizes="(min-width: 1024px) 31rem, 45vw"` —
  `sizes` describes the laid-out box (measured 488px on the clinician page, the widest), so
  re-check it whenever the column ratios change. The middle row carries no labels, so the
  span costs nothing; in a single column the device rendered barely 40px tall.
- **`product_features.png` is a cropped derivative, not the client's file.** The client's
  render is 2502×479 (kept beside it as `product_features-full.png`): its right half is only
  the syringe plunger, and that plunger is the *only* reason the canvas is 479 tall — within
  the left half, rows 0–109 and 372–478 are fully transparent and showed as dead space above
  and below the adapter. The shipped asset is the window **x 0–1251, y 110–372** = 1251×262
  (≈4.8:1), cropped tight to the device (`Image.getbbox()` returns the full frame).
  **When the client ships a new render, re-crop it the same way** — re-derive the box from
  the alpha bounding box of the left half — rather than compensating in CSS.
- **The image's cell must not be `flex`.** `<enhanced:img>` emits a `<picture>` wrapper; as a
  flex item the picture shrink-wraps to the `<img>`, whose `w-full` then resolves against the
  picture — a circular width that collapses to 0 until the image loads. A plain block cell
  resolves the percentage against the cell.
- **Same layout at every breakpoint** — there is deliberately no stacked mobile fallback. The
  image, leaders and label text scale down instead.
- **No icons on the labels.** The leader lines carry the label→device association.
- **Leader lines:** inline SVG, `viewBox="0 0 48 36"`, 1.25px line + 2.5r dot at the device end,
  `text-(--accent-ink)/45`, `w-8 h-6 sm:w-12 sm:h-9`. Four directions
  (side × pos) so every line converges on the device.
- **Vertical alignment inside a corner cell** — the subtle part:
  - Corner cells `self-stretch` to fill their grid row (otherwise there's no room to align in and
    short labels float centred).
  - **Text → outer edge:** top row `self-start`, bottom row `self-end` (labels frame the diagram).
  - **Leader → inner edge:** top row `self-end`, bottom row `self-start` (reaches toward device).
  - `gap-2 sm:gap-3` between text and leader.
  - Net effect: when two labels in a row wrap to different line counts, the shorter one still
    aligns to the same outer edge as its row-mate.
- Horizontal: `justify-self-end` (left column) / `justify-self-start` (right column) pulls labels
  toward the device; left-side callouts use `flex-row-reverse text-right`.

---

## 9. Content & copy

- **All copy lives in `src/lib/content/*.ts`** (typed objects), never inline in components. This
  keeps i18n open and makes the docx↔code diff reviewable.
- **The client docx is the source of truth** for wording. Don't paraphrase.
- **Never strengthen a claim.** Preserve the regulatory hedging verbatim: *"may make"*,
  *"designed to"*, *"many patients"*, *"most patients"*. This is a medical device.
- Where a mockup and the docx disagree, the docx wins **unless the client says otherwise**
  (they have; e.g. "repeatedly" and the mood-board quick-benefit labels).
- Any label/stat with no docx origin must be flagged to the client, not silently invented.
- Cite sources for clinical claims in a consistent `text-xs text-slate-500` line.

---

## 10. Links, routing, assets

- **Internal links must use `resolve()`** from `$app/paths` — `eslint-plugin-svelte`'s
  `no-navigation-without-resolve` is on and will fail the build otherwise.
  ```ts
  import { resolve } from '$app/paths';
  import type { ResolvedPathname } from '$app/types';
  const href = resolve('/patients');
  // cross-page fragment:
  const fragment = (hash: string) => (resolve('/') + hash) as ResolvedPathname;
  ```
  Props that carry a URL should be typed `ResolvedPathname`.
- **Redirects live in `_redirects` in the project root** (Netlify syntax). `@sveltejs/adapter-netlify`
  copies it into the publish directory (`build/`, the default — there is no `netlify.toml`) at
  build time; it must not be in `static/` (the adapter stops the build) and `build/` itself is
  wiped on every build. They work on Netlify only, not under `npm run dev`. First rule:
  `/contact` → `/support#contact` (301), the short address for printed material and old links —
  whether Netlify keeps the `#contact` fragment is to be confirmed on a deploy preview.
- **Fragment landing:** a full page load with a `#fragment` scrolls before Source Sans 3 has
  loaded, and the fallback font wraps the text above differently (the contact form landed 260px
  off). `src/routes/+layout.svelte` scrolls to the target once more after `document.fonts.ready`
  and the `load` event — unless the visitor has scrolled, tapped or typed meanwhile. Targets
  keep `scroll-mt-6`.
- **Images:** `src/lib/assets/**` → import + `enhanced:img` (hashed, AVIF/WebP). `static/**` →
  served at the **root** (`static/foo.webp` → `/foo.webp`) and **cannot be imported** (Vite
  forbids importing from the public dir); reference by URL and **URL-encode** spaces/`®`
  (e.g. `/Introducing%20the%20UroDapter%C2%AE.webp`).
- Only the above-the-fold hero image is eager (`fetchpriority="high"`); everything else
  `loading="lazy"`.
- **Video is self-hosted from `static/`, never embedded from a third party** where the client owns
  the file. Client masters are far too heavy to ship as-is (the 30-second animation arrived at
  38 MB); re-encode to a `.webm` (VP9) + `.mp4` (H.264, `+faststart`) pair around 2 MB each plus a
  WebP poster, and hand them to `VideoFacade`'s `sources` prop. Exact settings and the ffmpeg
  situation on this machine: [home-page-plan.md](home-page-plan.md).

---

## 11. Accessibility (WCAG 2.2 baseline)

- Semantic landmarks; `<section aria-labelledby>` + a real heading. Eyebrows are not headings.
- Decorative imagery `alt=""` + `aria-hidden` where appropriate; the message lives in the text.
- Visible focus: `focus-visible:ring-2 ring-(--accent-ink)` (or `outline-(--brand-ink)` on
  brand affordances).
- Targets ≥24px. Contrast-check accents — the measured persona inks and pops are in §1; a bright
  palette colour (cerulean, coral, sun, aqua, lilac) is never small text on a light surface,
  only a fill under navy text or ink on dark.
- Quotes are `<blockquote>`/`<footer>`, not styled divs.
- Any slider/carousel: pause on hover+focus, static under reduced motion.

---

## 12. Reusing this system for the clinician journey

**Built 2026-08-26, restructured to the 0831 client plan 2026-09-07.** The parameterisation rules
below are unchanged and still binding; only the page's *section list* changed (§2 and §7). See
[clinician-journey-page-plan.md](clinician-journey-page-plan.md) for its structure, copy
provenance and open items. The notes below are what the build actually followed.

The clinician page is the same system with different parameters — **do not fork patterns**:

- **Accent:** the clinician pair (`#166b6a` pine / `#6fc6ca` aqua, §1) wherever the patient page
  uses the patient pair — set by `.accent-clinician`, never written per component. *(Until
  2026-09-29: `#2c8979` with an `emerald-300` dark ink.)*
- **Colour, in one class:** `<div class="bg-persona-page accent-clinician">`. That is the whole
  retint — `.surface-card/panel/solid`, every `.tint-band`, the `.nav-gradient` header and every
  `--accent-ink` inside the shared components follow. See §1 and `AudienceStub.svelte`.
- **Same rhythm:** solid `SiteHeader` → open sections on the colourful persona canvas →
  alternating arrow/quote bridges → closing band. Sections are still not cards; cards use the
  `.surface-*` classes.
- **Same components, new content module** (`src/lib/content/clinicians.ts`): `SectionBridge`,
  `VideoFacade` (poster + nocookie embed), `SupportCenterCard`, `BenefitCard`,
  `TestimonialCard` (peer quotes), `OutcomesChart` (the evidence data is persona-neutral —
  chart series tokens stay as validated), `ClinicianQuotes`. If a component ever hardcodes a persona
  colour, parameterise it *at that moment* (accent prop or CSS variable) rather than duplicating
  the file.
- **Register shifts, rules don't:** clinician copy may be more technical (docx will provide),
  but claims stay verbatim-from-docx, sources stay cited, motion stays the three verbs, and the
  type stays the one family (Source Sans 3).
- **Audience-page checklist:** nav link retarget (done — `SiteHeader` points at `/clinicians` and
  `/partners`), JSON-LD `audience` → `MedicalAudience/Clinician` (done), and the same definition of
  done (§14). **`AudienceStub` now serves `/partners` only** — the distributor journey is the
  remaining one to build, the same way, and under the 0831 architecture it too starts at the
  "why choose it" step rather than re-explaining the device.

**Building the distributor journey?** Follow §2's journey-step table: don't reintroduce a
"what is it / how does it work" section. If the distributor docx asks for one, that is a
homepage-vs-journey-page conflict — raise it with the client rather than resolving it in code.

---

## 13. SEO / AEO

Every page: `<svelte:head>` with a real `<title>` + `meta description`, plus JSON-LD
(`MedicalWebPage` + `MedicalDevice`, `audience: Patient`). Build the JSON-LD as a local string and
`{@html}` it — see [patients/+page.svelte](../src/routes/patients/+page.svelte).

---

## 14. Definition of done

A component isn't finished until all of these hold:

1. **Dark variant** — check it, don't assume (deep blue vanishes on navy).
2. **Mobile layout** at 375px.
3. **Reduced-motion** behaviour.
4. `svelte-autofixer` clean (Svelte MCP — required by CLAUDE.md, run it on every `.svelte` edit).
5. `npm run check` → 0 errors, `npm run lint` → clean.
6. **Verified in the browser**, not just typechecked: light + dark, 375/768/1280, keyboard pass.

### Browser-verification gotchas (in-app preview)

These are **preview-pane artifacts, not bugs — don't "fix" the code for them:**

1. **Blank grey band on scrolled screenshots** (compositor paint). Workaround: set a **tall
   viewport** (`resize_window 1280×3100`) and shoot the whole page in one capture instead of
   scroll+capture.
2. **A washed-out capture right after HMR** is the reveal transition mid-flight — just re-shoot.
3. **`loading="lazy"` images intermittently never fetch**, even when scrolled into view at the
   right size (`currentSrc` stays empty, `naturalWidth` 0). Confirm the asset is actually fine
   before touching code: `fetch(url)` → 200, and `new Image()` with the same URL loads. Setting
   `loading="eager"` in devtools loads it instantly. Lazy is still correct in production.
4. **After `preview_start`, the viewport can be ~0px wide** — the whole layout collapses and
   every measurement is nonsense. Always `resize_window` before measuring or screenshotting.
5. The **network panel records nothing** for cross-origin iframes (and often at all) — verify with
   `fetch()`/`curl` instead.
6. At **extreme viewport heights** (≈10k px+, used to capture the full 6-section page in one
   shot) the capture may **duplicate tiles** — the page content appears twice in the image.
   Verify structure with JS measurements (`scrollWidth`, grid `gridTemplateColumns`, element
   rects) and trust the un-duplicated upper portion of the capture.

---

## 15. Pages built from the canvas *(2026-11-18)*

The canvas boards are light-mode HTML with inline styles; the code translates them onto the
tokens above and adds the dark variant. What they introduced:

**Header (`SiteHeader`).** Labels "Patients · Clinicians · Distributors · Support Center · Shop"
(Shop → `/shop`, added 2026-11-21) + "Contact us" (copy in `src/lib/content/site.ts`, `siteNav`), 16px semibold. The current page's
link gets `aria-current="page"`: on the light `page` variant a brand-teal dot before the label,
on the dark `solid` variant an inset underline in the persona's `--accent-pop`. "Contact us" is a
filled navy pill on `page` — in dark mode a 1.5px white/70 outline instead (2026-11-21: a solid
white pill read as a heavy frame on the dark bar) — and an outline in the persona's bright
colour (`--surface-accent`) on `solid` / `dark`. Every variant pads the row 20px top **and**
bottom, as on the canvas (until 2026-11-21 `page` had no bottom padding, so the logo touched the
hero band below and the bar looked off-centre). "Support Center" → `/support`, "Contact us" →
`/support#contact` (`supportHref` / `contactHref` in `site.ts`).

**Footer (`SiteFooter`, rendered once in `src/routes/+layout.svelte`).** Navy-950 in both schemes
(a white/10 hairline on top in dark mode, where the canvas ends in the same colour). Left: the
**UroSystem** company logo (`UroSystemLogo.svelte` — mist → cerulean gradient mark, mist
wordmark; client task list 2026-11-18, row 6) and "UroDapter® is a product of UroSystem Zrt."
below it. Row 6 also asked for a "Company" label beside the logo; it was removed on 2026-11-28
because the "product of" line already says what the logo stands for, and a lone uppercase word
after a divider read like a menu heading or a link to a page that does not exist. Right: Support Center, Shop ("Webshop" until 2026-11-21, now the menu's label), Contact us, and the IFU PDF
(`static/docs/UroDapter_Users_Manual.pdf`; until 2026-12-15 the file the old urosystem.com served,
since then the client's 2025 multilingual IFU — English, German, Spanish, French — at the same URL).
**Three bands since 2026-12-18**, each under a mist/15 hairline: (1) the logo and the links above;
(2) the three statements together, with no links between them (`text-pretty`, so no word is left alone on a line) — the
regulatory line, the medical review, the image disclosure; (3) "© {year} UroSystem Zrt."
(`siteFooter.copyright`, the year of the build or request) on the left and the legal documents on
the right — **launch-blocking until the client confirms they are current** (task list rows 10,
13–16). Until 2026-12-18 the legal links shared a row with the regulatory line; once that line
grew to the full ISO 13485 wording, the links wrapped under it and split the statements apart, so
they moved down to the copyright row. In band 2, a 14px powder line: the regulatory status; then a 14px powder line:
the **medical review** (`siteFooter.medicalReview`, 2026-12-15) — "Medically reviewed by Béla
Köves MD, PhD, urologist, Chief Medical Officer · Last reviewed 15 December 2026", the date in a
`<time>`; the same reviewer and date are every page's `reviewedBy` / `lastReviewed` in the
JSON-LD, so the line and the data change together. Under it, one 13px powder line:
the **image disclosure** (`siteFooter.imageNote`, 2026-11-30) — the people in the site's photos
are models or AI-generated, not the patients or clinicians quoted. "Unless stated otherwise"
exempts the real people: the named video thumbnails and the real-life instillation videos. The
wording awaits legal / regulatory approval. It does **not** replace a disclosure next to a quote
that sits on a model's photo: a footer line is not "clear and conspicuous" for that quote. Where
a quote card overlaps a model's photo, the photo carries its own corner label (the patient hero's
"AI-generated image", `hero.photoNote` in `patients.ts`).

**Legal pages (`/privacy-policy`, `/terms-of-service`, `/shipping-policy`, 2026-11-26).** Until
2026-11-26 the footer linked to the copies on urosystem.com; now the three documents are pages of
this site, ported **verbatim** on 2026-11-26 (English only, as the old UroDapter site was) from the old CMS,
`urosystem.kit1/cms/blocks/legal/*.en.md`, into typed blocks in `src/lib/content/legal.ts`
(paragraph, `h3`, ordered/unordered list, term list; the conversion notes are in its header).
One component renders all three: `components/legal/LegalPage.svelte` — canvas hero band with the
"Legal" eyebrow, the title (`display-light`) and pill links between the three documents
(`aria-current` on the open one), then the text on white at a 48rem reading width with
"On this page" (the `h2` anchors) beside it from `lg`, sticky; stacked above the text below `lg`.
"On this page" marks the section being read (2026-11-26, owner request): `aria-current="location"`,
the brand-teal rail, full ink, semibold. The section is the last one whose `h2` has passed a line
a quarter of the way down the window, recomputed on `scroll` / `resize` (no throttling: browsers
send `scroll` once per frame); none above the first heading. At the bottom of the page the short
last sections' headings never reach that line, so there the `#id` in the address (set by an
"On this page" link) wins if its heading is in view, otherwise the last section. Below `lg` the
list is not sticky, so the mark is only seen when scrolling back to it. Verification note: in a
hidden Browser pane `scroll` events and `requestAnimationFrame` don't fire — dispatch
`new Event('scroll')` after `scrollTo` to test it.
No `use:reveal`: reference text. Web and e-mail addresses break anywhere (`overflow-wrap:anywhere`)
so none can widen the page at 375px. The footer's legal links and the contact form's
"privacy policy" link use `legalDocs`; `_redirects` sends the old `/en/…` addresses here.
**Revised texts (2026-11-30).** The three documents now carry the accepted changes of the legal
evaluation sheet, `docs/jogi-dokumentumok-ertekeles.xlsx` (rows P01–P18, T01–T24, S01–S11; each
change is tagged with its row in `legal.ts`). The earlier mismatches (per-region shipping rates,
urosystem.com as "Webshop", "(EXW)" vs "DDU") are gone with them. Each document has an
`effective` line under the title ("Effective from …"): the day the changes go live. The Purposes
table of the Privacy Policy (row P05) is a list of purposes, each with a term list (Personal data /
Legal basis / Retention period) — no table, so nothing scrolls sideways at 375px. Outside
`legal.ts`: the contact form's consent checkbox reads as on app.urodapter.com (row P04); the Shop's
purchase card has a separate order-consent checkbox before the checkout (row P05: order data may
reveal health data, GDPR Art. 9(2)(a)) — not ticked by default; until it is ticked the checkout is
a disabled button with a hint under the checkbox; the cart permalink then carries the cart
attribute `Health data consent = yes`, which Shopify keeps on the cart (checked in `cart.js`,
2026-11-30); the Shop's withdrawal card links to the Terms' "Returns and Right of Withdrawal"
section (row R11). Pending: the Dawa transfer-safeguard sentence (row P10) goes in when the SCC
with Dawa is signed — wording in the `legal.ts` header.
**Confirmation e-mails and bank transfer (2026-12-16).** The Terms of Service carry the accepted
rows of `docs/visszaigazolo-emailek-teendok.xlsx` (V01–V06, tagged in `legal.ts`): the contract is
concluded with the payment (the Shopify e-mail only confirms the receipt of the order; the Billingo
invoice e-mail confirms the contract), bank transfer is a payment method (8 days, reminder, a
further 8 days). Under the Terms' date, "Download as PDF" links the dated copy
`static/legal/terms-of-service-<effectiveIso>.pdf` (row V08; `termsPdfHref` in `legal.ts`,
`download rel="external"` like the IFU). The PDF is printed from the page by
`scripts/terms-pdf.sh` (headless Chrome, dev server running): `LegalPage` is `print:hidden` on
the header, the eyebrow, the document pills, "On this page" and the PDF link, and `SiteFooter` is
`print:hidden`, so a print shows only the title, the date and the text. When the Terms' text or
`effectiveIso` changes, make a new PDF and keep the old ones (the Billingo e-mail links to the
version of the order's day). The `/shop` purchase card lists "Bank transfer" among the accepted
methods, and the hero facts say "Bank card or bank transfer" (row V16).

**Ink and display type (`layout.css`).** `--ink` / `--ink-soft` / `--ink-mute` are the canvas's
three petrol inks (navy-900 at 100 / 88 / 72% in white: 11.9 / 8.4 / 5.2:1 on white, 11.4 / 8.0 / 4.9:1 on the mist-15 band — measured 2026-11-18); dark mode
maps them to white / slate-300 / slate-400. Write `text-(--ink-soft)` etc. Two utilities:
`display-title` (the semibold "UroDapter®" page title, `clamp(2.75rem,6vw,5.25rem)`) and
`display-light` (the **light 300** display line: hero subtitle and every section heading,
`clamp(2rem,3.6vw,3.125rem)`). The light weight is the canvas's — Source Sans 3 Light from the
brand guideline — and applies to pages rebuilt from the canvas; older pages keep §3's semibold
headings until they are rebuilt.

**Canvas page rhythm.** Canvas pages alternate full-width **bands** (mist-35 → mist-15 hero,
white, mist-15) instead of §2's sections-on-one-canvas with `SectionBridge`s; cards are white
(or mist-15) with a 1px inset ring and a soft navy shadow. Dark: bands `#041c29 → navy-950` /
navy-950, cards navy-900 with a white/10 ring, no shadow.

**`/shop` (`src/lib/components/shop/`, copy in `src/lib/content/shop.ts`).** `ShopHero` — title,
display line, facts with brand-teal ticks, the first-pack offer card (blush, heading "Ordering for the first time?"), the "For Clinicians"
sample-kit card under it (`.accent-clinician`, aqua ring, `accent-pill` button → `contactAbout('sample')`;
2026-11-24), and the purchase
card: the product photo with the adapter at the frame's centre and the syringe cut off by the
right edge (2026-11-24), price + the VAT line — visitors from the EU see the pack price **and the shipping rates** (here and in `ShopInfo`'s shipping table) with 27% VAT included (€133.35, "incl. 27% VAT (€105 + VAT)" — pack price €105 since 2026-11-30, €99 before; shipping €12.70 / €31.75), everyone else the net prices with "+ 27% VAT in the EU" (2026-11-26; one helper, `shownPrice()` in `shop.ts`, computes every shown price; the country is Netlify's geolocation, read in `routes/shop/+page.server.ts` with the EU list in `lib/server/eu.ts`; the page is sent `cache-control: private, no-store`; in `vite dev`, `/shop?country=HU` simulates a country), pack stepper (1–5, `<output aria-live>`), subtotal
and the order's shipping (€10 for 1 pack, €25 for 2–5; for visitors from the USA €10 / €11, 2026-12-05, sent by UPS and labelled so since 2026-12-08 ("UPS shipping, …" in `ShopHero`, whose fact list says "Sent out by UPS" for them — `shop.factsUs`; "… by UPS" in `ShopInfo`'s row and note) — `routes/shop/+page.server.ts` returns `us`, `ShopHero` lists `buy.shippingRatesUs`; `ShopInfo`'s shipping table lists the USA row for everyone, without VAT; `/shop?country=US` simulates it in dev) **before** the checkout button, accepted cards (the blush nudge back to the offer was removed 2026-11-24). "Continue to secure checkout"
opens the Shopify cart permalink of the old shop's product (`ify.urosystem.com/cart/
39737392300192:<packs>`) in the same tab. `ShopInfo` — shipping cost, delivery time, and right of
withdrawal (30 days, including the EU's 14) **with** "Go to my orders" (`shop.urosystem.com`, whose "Withdraw from order" button withdraws an order) in one card, then two equal link
cards: the Support Center and "For distributors" (`/partners`, `.accent-distributor`), which
replaced the old B2B text (task list rows 4–5). Every fact is sourced in the header comment of
`shop.ts`, with the owner's decisions of 2026-11-18 (Shopify checkout stays, 27% VAT in the EU, shown included in product and shipping prices for EU visitors since 2026-11-26,
shipping €10 / €25, to the USA €10 / €11 since 2026-12-05, at most 5 packs).

**`/support` — the Support Center (`src/lib/components/support/`, copy in
`src/lib/content/support.ts`).** Both canvas boards on one page, as alternating bands:
`SupportHero` (seven topic cards linking to the sections) → `UsingSection` (`#use`: Web App,
real-life videos, IFU and Tips & Tricks PDFs with a "What's inside" summary) → `EvidenceSection`
(`#evidence`: three studies, two guideline cards in aqua) → `TestimonialsSection` (`#experience`:
patients / professionals tabs, arrow-key navigation, collapsed to 1000px with "Show all") →
`VideosSection` (`#videos`: YouTube *links*, not embeds) → `FaqSection` (`#faq`: `<details>`
with the short answer, the detailed answer one `<details>` deeper; FAQPage JSON-LD) →
`ContactSection` (`#contact`) → `PartnersSection` (`#partners`). The long texts were extracted
from the board HTML by script, unedited; inline links are `Rich` segments, never `{@html}`.

- **18+ gates** (`explicit-gate.svelte.ts` + `ExplicitGateDialog.svelte`): **two** `ExplicitGate`
  instances on `/support` (2026-12-12, reversing the earlier single shared gate) — one guards the
  four real-life videos, one the 45-minute instruction video. **Each asks separately; accepting
  one does not unlock the other.** Each has its own dialog and its own text
  (`explicitGates.realVideos` / `.instruction` in `content/support.ts`): the body says what the
  videos show, because the closed `<dialog>`s are in the server-rendered HTML and are the only
  place crawlers can read about the gated videos (no `VideoObject` for them — it would show them
  past the warning; `docs/ai-search-plan.md`, Phase 2 item 7). The two body texts are
  client-approved (task #36, 2026-12-15). A
  native modal `<dialog>` (focus trapped, Escape = decline); **focus starts on the heading, not
  on either answer**, so neither choice is pre-selected; the heading id comes from `$props.id()`
  because the page renders two dialogs. Accepting unlocks for this visit only —
  nothing is stored, so no cookie is involved. `gate.request(target, then)` runs `then` inside
  the accept click: the 45-minute instruction video (client-hosted MP4 on
  `www.holyagfajdalom.hu`) opens under its list item and starts playing with sound, with an
  "Open the video in a new tab" link below (2026-11-21; it used to turn into a new-tab link that
  needed a second click).
- **Contact form = Netlify Forms**, like the old urosystem.com form. The site is server-rendered,
  so `static/__forms.html` declares the form (name `contact`, same fields, honeypot) for Netlify's
  deploy-time scan, and the form posts there (`fetch` with JS, a plain POST without).
  `?subject=<key>` on the URL preselects a subject (`contact.presetSubjects`); links build it with
  `contactAbout(key)` from `site.ts`. Links whose context says what the message is about use it:
  the Shop's first-pack link → `first-pack` ("First-Pack Offer – 50% Discount", added
  2026-11-21), the distributor B2B invitation → `distribution` ("Bulk Purchase or Distribution"),
  the FAQ's "Contact the team" → `question` ("UroDapter – General Question"), the Global
  Consensus "Contact us for the full publication" → `medical` ("UroDapter – Medical Question").
  Generic links — header and footer "Contact us", the home page's "Talk to our team", `/contact`
  — keep `contactHref` and leave "Choose a subject". The clinician page's "Request a Free Sample
  Kit" → `sample` ("Free Sample Kit Request", added 2026-11-21) and "Request Expert Contact" →
  `medical`. Choosing "Free Sample Kit Request" (`contact.sampleSubject`), by hand or through
  `?subject=sample`, adds an optional "Practice / Hospital Name" field (`practice`) under the
  subject (2026-12-02); the subject is a writable `$derived` bound to the `<select>`. The
  Website field is `type="text"` with `inputmode="url"`, so no `https://` is needed: an
  address without a scheme is sent with `https://` in front (`withScheme()`; without
  JavaScript it is sent as typed). After a successful send the form card is replaced by a
  confirmation card (`contact.sent`, 2026-12-02): "Thank you for your message", "We'll reply
  by e-mail to <the address typed>", a line asking to resend if that address is wrong, and
  "Send another message", which brings back an empty form with focus on Name. The heading
  takes focus when the card appears, so screen readers announce it, and the page scrolls back
  so the card's top sits 24px below the viewport top (`scroll-mt-6`; smooth, instant with
  reduced motion; owner direction 2026-12-07) — the form is taller, so after a send the reader
  was left below the card. A failed send keeps
  the filled-in form and shows `contact.failed` under the button.
- **Hero product shot** (2026-12-02): `SupportHero` puts the product shot (flipped and tilted
  as on the other heroes) where the two bars of the faint plus sign in the top-right corner
  cross. The plus and the image share one box, so they stay aligned; at 375–1280px the product
  touches none of the hero's text. Width: see **Product shot size on the journey heroes** below;
  the plus is 2.5× the product (`size-[min(19.5rem,calc((100vw-2.5rem)*0.6))]`: 312px, ≈ 200px at
  375px). It was 480px with a 220px product hidden below 768px, then 320px with a 144px product.
- **Hero top spacing** (owner direction 2026-12-02): the Patients, Clinicians, Distributors,
  Support and Shop heroes all start with the `hero-top` utility (`src/routes/layout.css`,
  `padding-top: clamp(2.5rem, 5vw, 4rem)`): 40px from the header's bottom edge to the eyebrow up
  to 800px, 64px from 1280px, identical on every page. Before, each hero had its own value
  (24–112px at the same width). The Patients and Clinicians text columns are **top-aligned**
  (`items-start`, was `items-center`), because centring them against the photo added another
  16–48px that depended on the photo's height; the clinician photo stays `self-end` on the band's
  bottom edge. A new journey hero uses `hero-top` too — never a padding of its own.
  The **home hero** has no eyebrow, so it uses `hero-top` plus `pt-12.5` on its text column (the
  26px eyebrow + 24px gap it lacks): "UroDapter®" starts at the same height as on every other
  page (90px below the header at 375–768px, 114px from 1280px; it was 35–77px).
  Eyebrow → title is 24px and title → headline 16px on every journey hero: the Distributors
  hero column uses the same `gap-6` as the others (it was `gap-7`, which put its title and
  headline 4px lower each), and the Clinicians eyebrow — a rule + caps label without a pill — is
  `min-h-6.5`, as tall as the pill, so its text sits at the same distance from the header and
  from the title (header → label text centre 53–77px, label text centre → title 37px).
- **Product shot size on the journey heroes** (owner direction 2026-12-02): the patient, the
  Support and the Distributor heroes use the clinician hero's size — 124.8px (24% of its 520px photo column),
  shrinking in proportion below a 560px viewport, where the column is `100vw − 2.5rem`:
  `w-[min(7.8rem,calc((100vw-2.5rem)*0.24))]` (≈ 80px at 375px; `sizes="125px"`). On the
  patient hero this sets the product box, so the blob (sized in % of that box) follows. The
  clinician hero keeps its own `w-[24%]` of the photo column, so it is smaller (≈ 97px at
  1024px) where that column is squeezed beside the text.
- **Deep links into the Support Center** (2026-11-21): `supportAt(section, query?)` in `site.ts`.
  The patient page's story links → `#experience`; "Read all patient testimonials" →
  `?all=1#experience` (expanded); "Learn how to discuss UroDapter" → `#faq` (until a discussion
  guide exists); the clinician page's "Explore clinician experiences" →
  `?testimonials=professionals&all=1#experience`. `TestimonialsSection` reads `testimonials` and
  `all` as writable `$derived` values: the URL sets the starting tab, the visitor's clicks
  override it until the query changes. The two summary panels' "Visit the Support Center" stay on
  `/support` (its topic cards list everything). **Keep the
  field names of both files in sync.** It cannot be exercised locally; test it on a Netlify
  deploy preview. The country field is a `<datalist>` of every inhabited ISO 3166 region, named
  by `Intl.DisplayNames`.
- **Files:** PDFs in `static/docs/`, the four real-life videos in `static/videos/real-life/` —
  re-encoded from the client's masters (1280×720, no audio) on 2026-11-18: 960px wide,
  `<name>.webm` VP9 CRF 44 (served first; 0.4–1.9 MB, 5 MB for all four), `<name>.mp4` H.264 high
  CRF 30 `+faststart` (0.8–3.0 MB), `<name>-poster.jpg` (frame at 1 s); `preload="none"`, so
  nothing loads before play. Images and partner logos in
  `src/lib/assets/support/` and `src/lib/assets/partners/`. Partner logos sit in a full-width
  72px tile at the top of the card, as on the canvas (2026-11-21), each at its own height
  (`Partner.logoFit`): logos drawn on white use a light mist tile with `mix-blend-multiply` (the
  tile stays light in dark mode too); Apex, drawn on black (`logoOnDark`), uses a navy tile with
  `mix-blend-screen`, so its black ground disappears.
- **Distributor cards carry contact details** (owner direction 2026-11-21: Morulaa, Apex):
  contact person, email (`mailto:`) and phone (`tel:` in E.164, shown as the partner writes
  it), as a small `<dl>` pinned to the card's foot so the rows line up across the grid
  (`Partner.contact` in `support.ts`). Dawa Medical LLC's card was removed on 2026-12-05 (owner
  direction); the Dawa Medical podcast stays in "More videos", and the legal pages were not
  touched by that change.
- The Infuserve America card links to its website since 2026-12-07 (address from the owner);
  every partner card now has a "Visit website" link. Confirmed by the owner 2026-11-21 and kept
  verbatim:
  "completely painless" in the Global Consensus summary (the consensus paper's own wording) and
  "absolutely no leakage" in the FAQ — never strengthen either.

**Home page (`src/routes/+page.svelte`, canvas "Főoldal" board).** On white bands, not
`.bg-page-gradient`: `HomeHero` → `HomeWhyItMatters` → `HowItWorks` (restyled in place) →
`HomeJourney`. Copy stays in `home.ts` (new: `hero.title`, `hero.intro`, `hero.photoAlt`,
`hero.productAlt`, a `quote` on each `heroAudienceCards` item, an `icon` on each journey card).

- `HomeHero`: "UroDapter®" (`display-title`, brand ink) over the headline as the `display-light`
  line; intro; "See how it works" (filled) + "Talk to our team" (outline, → `/support#contact`);
  the consultation photo (`src/lib/assets/home/hero-consultation.jpg`) with the product shot
  (`src/lib/assets/product/urodapter-on-syringe.png`, flipped and tilted) over it from 1080px, or
  centred under the CTAs below that. The two audience cards overlap the photo by 104px from `md`.
  Each card is one link and carries **one static quote** — Hannah on the patient card,
  Dr. Parekattil on the clinician card — which replaced the rotating quotes on the photo.
  Then the credibility strip under a mist hairline; "Visit our webshop" now goes to `/shop`.
- **Two "temperatures", one per persona** (the canvas's colour-system board): patient = warm and
  round (blush card, blob decoration, rounded powder pill, round chips and arrows); clinician =
  cool and square (white card, mist corner triangle, square sun pill via `rounded-[2px]!`,
  square chips, pine arrow); distributor = lilac with 14px corners. Persona colours still come
  from the `.accent-*` scopes.
- `HomeWhyItMatters` replaces the home page's first `SectionBridge`; `HomeJourney` replaces the
  second bridge and `ChooseJourney`. Its arrow is the bridge-arrow motion verb (same keyframes as
  `SectionBridge`, off under reduced motion). The journey section's id is now `#journey`.
- **Parked:** `UroDapterHero` (+ `QuoteRotator`, `HeroAudienceCards`) and `ChooseJourney` — not
  rendered, kept compiling. §6b and the §7 rows for them describe the previous home page.
- Links that used to point at the home page's `#support` card (home, patient and clinician
  content) now go to `/support` (`supportHref` from `site.ts`).

**Patient page (`/patients`, canvas "Páciens oldal" board).** `accent-patient` on a white page
with the light header. `PatientHero` (eyebrow, "UroDapter®", the docx headline as the
`display-light` line, the docx intro; the sofa photo `patient-hero.jpg` with the product shot and
an Edit K. quote card overlapping it). The product shot sits on a **blob in the title's colour** — the
patient page's organic shape (`rounded-[52%_48%_44%_56%/56%_44%_56%_44%]`, as on the NextSteps
card and the closing band) — and has **no drop shadow** (owner direction 2026-11-30): the pale
product melted into the sofa, and the old shadow pointed upward anyway, because the
`-scale-y-100` flip also flips a `drop-shadow` on the same element. **The blob covers the whole
product** — a first, smaller powder blob left the product's ends hanging over the sofa, where
they melted in again. **Shape as on `ReadMoreCard`** (its 240 × 200px blob): unrotated,
1.2 : 1 (owner direction 2026-12-01; it was a 1.5 : 1 oval turned 26° along the product before).
Since 2026-11-30 the product sits higher (`left-[3%] top-[3%]`, was 4% / 12%) and the blob
**runs off the photo's top-left corner and is cut off at its rounded edge**. It is large, so
only part of its arc shows (owner direction 2026-12-01; ≈ 61% of the blob is inside the photo):
`w-[190%] h-[193.75%]` of the product box, centred at 24.5% / 44.25%. Reached by halving twice:
the first size was 152% × 155% at 38% / 58% (86% inside), a 2× trial 304% × 310% at −16% / 3%
(27%), then the midpoint 228% × 232.5% at 11% / 30.5% (44%), then the midpoint of that and the
first size. Then nudged right and up by 5% / 5% of the product box to **29.5% / 39.25%**, and
**squashed 25% along its bottom-left → top-right diagonal** with
`[transform:rotate(-45deg)_scaleX(0.75)_rotate(45deg)]` (owner direction 2026-12-01; it was 0.8
first) — the top-left → bottom-right diagonal is unchanged, and Tailwind's `-translate-1/2` (the
separate `translate` property) still centres it. Measured from the product PNG's alpha (as shown:
flipped, −6°), every product pixel is ≥ 10% inside it. Growing the blob from a fixed bottom-right corner alone leaves the product's far
end off it — a larger ellipse pulls its arc *away* from its box's corner — so check coverage
whenever the size changes. The photo's
frame (`relative overflow-hidden rounded-[28px]`, the photo's own radius) does the cutting; the
quote card is its sibling, so it still overlaps the photo. Re-measure if the product image
changes. **Colour: `bg-(--brand-ink)`, opaque** (owner direction 2026-12-01) — the
"UroDapter®" title's colour in both schemes: `#096b6e` light, aqua `#6fc6ca` dark. Unlike the
label, it follows the scheme, so it always matches the title beside it. It went opaque powder →
opaque navy-900 → navy-900/60 → powder/60 → powder/80 (half the transparency) → aqua/80 →
opaque aqua → `--brand-ink` on 2026-11-30/12-01; the owner chose a brand tint over the
higher-contrast navy. *The photo is AI-generated:* since
2026-11-30 it carries an "AI-generated image" pill turned 90° (`writing-mode: vertical-rl`,
reads top to bottom) in the bottom-right corner (`navy-950/45`, white 11px — fixed colours, it
sits on the photo). **45% is the minimum that keeps the text at 4.5:1:** measured on the lightest
blurred photo pixel behind the label at 375, 480, 640, 768, 1024, 1280 and 1600px; the worst case
is the sweater at 375/480px (43% needed); 640–1600px need 20–34%. Re-measure if the photo, its
crop or the label position changes. Below `sm` the quote card covers the photo's whole bottom 4.5rem, so the pill
sits at `bottom-[5rem]` there and at `bottom-4` from `sm` (measured: clear of the card at 375,
768 and 1280px). In vertical writing Tailwind v4's `px-*` / `py-*` are logical, so `px-2.5`
is the padding *along* the text. The Gemini sparkle watermark that showed bottom-right
at 768 and 1280px was removed from the file by reversing its alpha blend (only the
2328–2426 × 1230–1325 px box changed); a replacement photo must be checked for the same mark.
Then → `WhyChoose` (mist-35 band; the old photo + glass-panel
headline moved into the hero) → `WaveBridge` → `PatientStories` (arch-cropped
`closing-hero.jpg` with a blush ring beside the heading) → `WaveBridge` → `EvidenceOutcomes`
(arch-cropped `research-urologist.jpg`) → `WaveBridge` → `NextSteps` and the closing band (mist
with a powder and a blush blob; `closing-medical-team.jpg` in the arch crop replaced the meadow
photo, which is kept). The two image placeholders of the stories and evidence sections are gone.

- **`WaveBridge` (`components/shared/`)** replaces `SectionBridge` on the patient page: a blush
  band with wavy SVG edges, the lead line, the emphasis in the light display weight, and the
  bridge arrow (same `nudge` keyframes, off under reduced motion) pointing at the next section's
  id (`#stories`, `#evidence`, `#next-steps`). `above` / `below` take the neighbouring bands'
  fill classes so the waves cut in seamlessly; dark mode uses blush 12% in navy-950.
- **Inner cards (2026-11-18, second pass):** from **768px** the four benefits and the four
  stories are **card grids, all visible** (`md:grid-cols-2 xl:grid-cols-4`); below 768px the same
  cards sit in the `AutoAccordion` (rendered twice, one hidden by CSS). Benefit cards: white,
  30px corners, a 56px icon chip alternating blush / mist. Story cards: blush-40, 30px corners,
  the theme as a pine caps label, the quote italic light, the link outside the `<figure>`. The
  research section stays an accordion at every width, as on the canvas. Next-step CTA cards:
  32px corners — mist with a powder blob and a white pill (order), blush-40 (talk to your
  clinician), mist-35 (already using); the Support Center panel is mist-35 with the topics as
  white pills and a navy pill button. The scoped `.cta-primary` gradient is gone.

**Clinician page (`/clinicians`, canvas "Klinikus oldal" board) — the "cool" direction.**
`ClinicianHero` renders the header too: `SiteHeader variant="dark"` (new: the `solid` look
without its own band) on one **pine band** with the hero — a rule + caps eyebrow, "UroDapter®" in
aqua, the docx sub-title as the `display-light` line in white, the two intro paragraphs in mist,
and the urologist photo (`src/lib/assets/clinicians/hero-urologist.jpg`) with a cut top-left
corner (`clip-path`) and the product shot over its edge. **The eyebrow text is mist, not the
canvas's aqua** — aqua on pine is 3.2:1, below AA for 13px text; the aqua rule stays. The hero
replaced the image placeholder; `ClinicalValue` now starts at its own heading.

- Sections: `ClinicalValue` (white) → `ClinicalEvidence` on **`graph-paper`** (new utility in
  `layout.css`: mist-15 ruled every 48px with mist-55; dark: faint white lines) → `SocialProof`
  (mist-15) → `Implementation` (white) → `NextSteps` (white) → `SupportClosing` as a **pine band**
  (translucent pine → lagoon corner, square aqua button, outlined square topic chips, the
  closing statement under a hairline). Eyebrows are square here (`rounded-[2px]!`), headings
  `display-light`.
- **`DarkBridge` (`components/shared/`)** replaces `SectionBridge` on this page: navy-950 →
  navy-900 at 45° with a translucent pine → lagoon corner, left-aligned lead + light emphasis,
  and a square aqua bridge arrow (same `nudge` keyframes, off under reduced motion) pointing at
  `#c-evidence`, `#c-social`, `#c-impl`, `#c-next`. Dark in both schemes.
- **Inner cards (2026-11-18, second pass), all square (2px):** the clinical-value boxes are
  white with the group name as a pine caps label over a 2px pine rule and each benefit as a row
  with a square 28px chip; the evidence shows **all three blocks from 960px** (the series full
  width with three large light figures, then the real-world study and the expert review — the
  review as the solid pine card with a lagoon corner), an accordion below 960px; quotes and
  implementation stay accordions at every width, as on the canvas. Next-step cards: the primary
  one flat pine (`.accent-pill`, lagoon corner, white button look), the others white with a mist
  ring and square chips.
- **`--card-radius`** (new, per accent scope in `layout.css`): patient 30px, clinician 2px,
  distributor 14px. `SupportCenterCard` and `TestimonialCard` read it (`StatCard` did until 2026-11-21, now a fixed 28px) and now use
  white / mist-35 fills with a mist ring instead of `.surface-card` / `.surface-panel` (the
  solid variant keeps `.surface-solid`).

**Distributor page (`/partners`, canvas "Partner oldal" board).** Still a placeholder journey —
it says what is coming. `PartnerPage` (`src/lib/components/partners/`; copy in `home.ts`
`partnerPage`, plus `eyebrow`, `title`, `productAlt`) replaced `AudienceStub` (parked):
`SiteHeader variant="dark"` on a navy-950 → plum-ink band (100°), then one lilac-10 hero band with
the UroDapter plus as a lilac-20 decoration with the product shot where its bars cross — the
Support Center hero's box, sizes and position (owner direction 2026-12-02; see **Product shot
size on the journey heroes**), only the fill stays lilac; from `sm` the headline stops 11rem
short of the column's right edge so its lines never run under the product (it did at 768px) —
a lilac eyebrow with 8px corners, "UroDapter®" in the
distributor ink, the headline as the `display-light` line, a brand rule and the intro; then two
cards with 20px corners — the roadmap (white, lilac ring, 14px icon chips) and the B2B
invitation (`--accent-solid` plum, white 14px-cornered button, the product shot, hidden below
`sm` where it would cover the button). The invitation's link is "Contact us" →
`/support#contact` (owner direction 2026-11-18; it was "Back to the overview" → home).

**Second canvas pass (2026-11-21) — unintended differences fixed.** The owner spotted that the
clinician quote cards had lost the canvas's sun circle; a text-style comparison of every board
against its page (font size, weight, line height, colour and width of every text node, matched
by text) plus side-by-side screenshots found the rest. Home, `/partners` and `/shop` matched; these
were brought to the canvas:

- **Both journey pages:** `AutoAccordion` in the canvas list style (§6a); `ReadMoreCard` for the
  "read more" pairs; the external app links carry the arrow-top-right-on-square mark.
- **Clinician:** figures band, quote list + sun-circle quote cards, clinical value (one ✓ for every
  benefit, bold titles, a hairline under every row, 48px column gap, 44px caps side tabs on a
  phone), real-world card (`DonutStat` beside its caption, label · bar · value rows), plain
  implementation panes, 17px bridge lead and closing body, bold next-step links.
- **Patient:** `IndicationsStrip` pills, `StatCard` (mist-35, light 30px), research panes
  (`OutcomesChart`, consensus and quotes cards), benefit and story accordions (blush tone, round).
- **Support Center:** the UroDapter cross faint in the hero corner; the Web App and real-life
  video cards navy with a radial highlight and aqua pill buttons (the video preview hidden below
  600px); PDF cards with bold teal text links; group labels ("Published studies", "Guidelines and
  consensus", "More videos", "Clinical partners", "Distributors") as 13px teal caps; guideline
  cards navy with a corner disc and aqua links; testimonials on mist-45 / aqua-20 cards with the
  sun-circle quote mark, 17px quotes and a plain teal "Show all" link; the feature video on a
  navy-950 card with a play disc in its corner (2026-11-25: every play disc in the section is translucent
  navy-900/80 with a white icon and a white/50 ring, white/80 with a navy icon in dark mode — except the feature video's, which stays
  white (white/80) because a navy disc vanishes on its navy still; every play disc on the site, `VideoFacade`'s included, is at
  least 20% transparent), the webinar parts as rows, the other videos
  as a plain list under hairlines with 128px thumbnails (96px on phones) carrying the play disc, the whole
  row one button like the webinar parts (2026-11-25; the separate round button on the right is gone) (2026-11-24, client request: two columns
  (11:12) from 1100px — feature video + 1:13 overview card (128px still of Dr. Lovász with a play disc, 2026-11-25) on the left, the webinar card on the
  right with the presenter's round portrait (Béla Köves MD, PhD) and a 128px still with a play
  disc, title and summary per part — so the feature card no longer stretches to the webinar's height; 2026-11-25, owner
  direction: every video — the feature video, the overview, the webinar parts and "More videos" — plays in
  `support/VideoPlayerDialog`, rendered once by the Support page with its state in
  `support/video-player.svelte.ts` (`VideoPlayer`, shared like `ExplicitGate`; the real-life
  instillation videos in "Using UroDapter" open it too, from poster buttons once the 18+
  warning is accepted) — a native modal `<dialog>` (navy-950/90 backdrop — 2026-11-25, was /80: half as much page shows through —, navy-950 panel, title + close button,
  16:9 player, a "Watch on YouTube" / "Open the video in a new tab" link; closes on the button,
  Escape or a backdrop click, which removes the player and returns focus to the opener; YouTube as
  a youtube-nocookie embed loaded only on the click, the 45-minute instruction video as its MP4
  after the 18+ gate)); FAQ items white with a chevron disc and
  the short answer in a mist-35 box; the FAQ aside and the strategic partner (IBSA) navy, the
  latter with the product shot tipped over its corner; partner cards 4 across (240px minimum),
  19px names; the distributor invitation on lilac-20 with a plum pill.
- **Explicit-content pills are sun, not coral** (Using and Videos), as on the canvas.
- **Deliberately not changed:** the header stays one shared component (the boards each draw their
  own); `--ink` stays navy-900 (the clinician board sets its text in navy-950); the clinician hero
  eyebrow stays mist (aqua on pine is below AA, see above).
