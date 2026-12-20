# Project – Design Guidelines for Claude Code

## Tech stack
- **HTML + Vanilla JS**
- **Tailwind CSS** for all styling

---

## Precedence over other design skills

The ECO Design System (this file, `tokens.json` via `eco-tokens`, and the `eco-*` component skills) always wins over any other installed design or styling skill (e.g. `design-taste-frontend`, `redesign-existing-projects`, `impeccable`, `frontend-design`, `ui-ux-pro-max`). Such skills may inform *composition* (layout, hierarchy, flow) but never replace ECO's stack, tokens, breakpoints, typography, or motion — for example a default of React/Next.js, a `768px` mobile breakpoint, off-black/off-white instead of the ECO colors, or fonts and easing outside the tokens. If a skill's rule conflicts with an ECO rule, follow ECO and mention the conflict instead of blending the two. See also `eco-prototype-guide` (core principle).

Two design skills are installed globally for other projects (see "Why this section exists" below). Their rules here:

- **`design-taste-frontend`: do not invoke in this repo on your own initiative — only when the user asks for it by name.** It is written for landing pages and portfolios, and its own scope section excludes dashboards and data tables, which much of this repo is. Even when named, use it for suggestions only (composition and content, presented as proposals, see below), never for styling.
- **`redesign-existing-projects`: may be used without being asked, but only as a quality checklist**, never as a restyling tool. Use only these parts: *Interactivity and States* (hover/active/focus/loading/empty/error states, dead links, current-page indication), *Strategic Omissions* (skip link, back navigation, form validation, 404), *Code Quality* (semantic HTML, alt text, z-index scale, dead code), and the *alignment* points under *Layout* (buttons bottom-aligned in card groups, shared elements aligned across columns, consistent vertical rhythm, optical alignment). **Ignore** *Typography*, *Color and Surfaces*, *Component Patterns*, *Iconography*, *Upgrade Techniques*, the remaining *Layout* points (symmetry, three-column cards, doubling whitespace, sidebar), and the "Font swap first" step in *Fix Priority*. Fix gaps only with ECO components and tokens.
- **`modern-web-guidance` (installed 2026-11-30, Google Chrome, `.agents/skills/modern-web-guidance/`): advice on modern HTML/CSS/JS platform features (dialog, popover, anchor positioning, view transitions, forms, accessibility, performance).** May be used without being asked for *how* something is built (native platform feature over a script, accessibility, performance), never for *what it looks like*. ECO wins on stack, tokens, breakpoints (`md` = 769px), components and motion (`eco-motion` tokens); where the skill's advice conflicts (e.g. a new library, a different breakpoint, a hard-coded value), follow ECO and mention the conflict. A new platform feature is checked against the browsers the site supports before use. It sends anonymous usage data to Google; opt out with `DISABLE_TELEMETRY=1` in the shell profile.

A vague request like "make the page nicer" is handled with `eco-prototype-guide` and the `eco-*` skills; the `redesign-existing-projects` checklist above may be added on top. Everything in the list below still applies to both skills.

**Design-skill suggestions are proposals: the person writing the prompt chooses which ones are applied.** Both skills are welcome to suggest improvements, including content and structure ones (shortening text, merging or removing duplicate CTAs, trimming a section, reordering blocks, copy fixes). Present them as a numbered list with a short reason each, and mark the ones that change content or remove something, so the user can answer e.g. "do 1, 3 and 4". Apply nothing from such a list until the user has picked; "yes" or "go ahead" on the whole list counts as picking all of it. Never apply a suggestion on your own just because a skill recommends it. Suggestions that are void here (list below) are not proposed at all.

**Suggestions from other design skills that are void here** (each one has an ECO counterpart that wins):
- Font swaps (Inter → Geist, Outfit, etc.) → `eco-typography`
- Replacing pill badges, accordion/FAQ or modals with "more modern" patterns → `eco-badge`, `eco-collapsible`, `eco-modal-ecom`
- No pure black/white, a single accent, tinted shadows, varied border-radius → `eco-colors`, `eco-elevation`, tokens
- Glassmorphism (frosted cards, panels, headers or buttons over content) → `eco-colors`, `eco-elevation` (still void; motion effects, grain, smooth scroll and the edge blur of the premium extras below are not)
- Swapping the icon library or simplifying the shared footer/header partials
- React/Next.js, Tailwind v4, or a `768px` mobile breakpoint → this file (HTML + vanilla JS + Tailwind, `md` = 769px)

**Motion effects (scroll-reveal, text fill on scroll, count-up numbers, timers and countdowns to a campaign start/end, dark/light section transitions, parallax, smooth scroll with Lenis, grain) are not void; they are proposals, by page type:**

| Page | Does Claude propose the effect? |
|---|---|
| Campaign / landing page | Yes, actively, as a numbered proposal with a short reason (e.g. focus on the CTA, conversion). Claude also suggests other fitting modern campaign techniques here, not only the ones listed |
| Regular public page | Only if the user asks |
| Logged-in page (My Pages), forms, tables | No. Effects disturb the workflow |

Proposals follow the rule above: nothing is applied until the user picks. Once picked, the effect is built under the conditions in `eco-motion` ("Campaign motion"): ECO easing/duration tokens only, `prefers-reduced-motion` turns it off, xs/sm checked separately, nothing hides content or blocks CTAs and forms. A campaign page is still a public page (copy of `template.html`); campaign motion is an add-on, not a new page type. 3D scenes, pinned scenes and extra libraries are out of scope until a concrete project needs them (ask first).

If a suggestion from any design skill has no matching token or `eco-*` skill, ask before implementing it (same as rule 7 in Quality control).

**Premium extras (2026-10-27, layer 2, approved by the user):** where there is room and it fits the context (docs start page, campaign/landing heroes; never My Pages, forms or tables), these may be proposed like the motion effects above: a continuous loop on `--duration-loop-slow`, a scrim on `--color-surface-opacity-black-80`, an **edge blur** (`.fx-edge-blur`: soft bands at the top and bottom of a decorative moving background, `--blur-edge`, desktop only; not glassmorphism, which stays void), **grain** (`.fx-grain`, `--opacity-grain`), a **hero scroll-out** (content fades and lifts as the hero leaves, md+) and **pointer parallax** (background follows the cursor by at most `space-16`, md+, fine pointer, off when paused). All off or static under `prefers-reduced-motion`. CSS and the four **provisional tokens** are in `components/css/premium.css`; reference: `eco-design-system/index.html` hero. The tokens are not in Figma or `alligo-design-tokens` yet: `eco-design-system/figma-sync.md` lists what must be added in Figma so both sides match. Never add a new premium value without adding it to that list. **Not allowed:** rounded tiles or cards (ECO is sharp-cornered; decided 2026-10-27), and any headline size other than the text styles. **`display-xl`** (Figma 2026-10-27: 84/76 desktop, 48/44 mobile, letter-spacing 0.48px) is the hero headline style, class `.display-xl` in `premium.css` until `tokens.json` has it (`eco-typography`).

### Identity is fixed, solutions are open

Two layers, so ECO protects the brands without blocking good ideas:

1. **Identity: always ECO, no exceptions without asking.** Colors, typefaces, foundations (spacing, elevation, breakpoints, motion tokens) and components. They are how the brands **Swedol** and **Tools** are shown correctly (Tools has its own brand primitives, see `eco-colors` and `foundations/colors.html`). Never replace or tint them. **Brand separation (2026-10-28):** colour is, besides the logos, what tells the two brands apart. A Tools product uses only the accent and colours designated for Tools; a Swedol product uses only Swedol's. Never mix the two in a product, and never use the ECO docs accent orange (`--ds-accent`) in a product. Showing both brands together (and the orange) is only for the design system documentation itself.
2. **Solutions: open to proposals.** Layout, composition, flow, effects, campaign techniques, new patterns, copy structure and improvements nobody has thought of yet are welcome. Claude should speak up when it sees a better way, even if no rule mentions it.

How to read a rule here: a rule that says "never" protects identity (layer 1). A rule about *how* something is built (layer 2) is a default, not a ban. If an idea fits neither a token nor a skill, it is not refused: Claude proposes it as a numbered item with a short reason and what it would need (a new token, a new pattern in a skill), and the user picks (same as the proposals rule above and rule 7 in Quality control). If a rule seems to block a good idea, say so and propose changing the rule, instead of silently following or breaking it. A picked idea that proves itself is added to the matching skill and to this file.

### Why this section exists

Background and the "test first" check: `docs/design-skill-precedence-notes.md`.

---

## Before you build a new page

**Never start from an existing, finished page as the starting point** for a new prototype page — always copy the right template:

| Page type | Starting point | Characteristics |
|---|---|---|
| **Logged-out/public page** | Copy of `template.html` (repo root) | No login required. `body` background: `background-primary` (white). |
| **Logged-in page ("My Pages")** | Copy of `mypages/mypages-template.html` | Requires login, shows the account-nav tabs. `body` background: `background-secondary` (grey) — this is intentional, see rule 7 in the Badge section about `body` background. |

Both templates carry only the page frame (header, footer, menu, drawers, breadcrumb) plus links to the shared component CSS; page-specific content CSS (user cards, stat cards, upload, tooltips, pagination, collapsibles …) was removed in 2026-10 and lives in each page or in the component's skill. Both templates already have the header/footer/main menu wired up via shared partials (`mypages/partials/`) and every design token in place — never start from scratch, and never copy another page's finished content wholesale, since page-specific CSS/JS hacks that don't belong on the new page will come along with it.

See `index.html` (repo root) for the full sitemap — it's a page overview that links to every page in the prototype and tags each one as "new"/"updated"/"in progress"/"archive" per page type.

**Component CSS and JS (shared, one source):** every component's CSS lives in `components/css/<name>.css` (button, input, select, textarea, checkbox, radio, switch, list-item, divider, menu, collapsible, tooltip, pagination, inline-link, action-link, tile-link, breadcrumb, pill-segment-control, role-tier, table, section, badge, tag, range, button-group, tabs, chip, icon, rating-stars, picker-stepper, drawer-link) and its behaviour JS in `components/js/` (`select-menu.js`, `chip.js`, `icon-library.js`, `collapsible.js`, `tag.js`, `pagination.js`, `range.js`, `pill-segment-control.js`, `tooltip.js`, `tabs.js`, `picker-stepper.js`; the icon picker in `components/icon-picker/`). The Specifications measurement figure (blueprint style) is `components/css/measure.css` + `components/js/measure.js` (skill `eco-doc-page`, section Measurements). Layout spacing `space-md` / `space-lg` (breakpoint-adaptive) is `components/css/spacing.css`, used as `var(--dimension-spacing-space-md)`; never hand-write its per-breakpoint pixel values (skill `eco-spacing`). Notifications use `eco-design-system/notifications.css` + `notifications.js` (a button inside a notification is always 32px, scoped in that file; exception: a Modal button is 40px from 769px and its confirm button fills the footer row, never left-aligned, Figma 13377:48335, 2026-11-10). The templates already link them. In a new page: `<link rel="stylesheet" href="/components/css/<name>.css">` for each component used, root-absolute, never a copy of the rules in the page. The ECO docs pages in `eco-design-system/` link the same files, so docs and product cannot drift. Changing a component means editing that file.

**Template changes (rule, 2026-12-20):** a change to a template is applied to every page built on it, without asking. Template-level CSS is one shared file, never a copy per page: My Pages account nav = `components/css/account-nav.css` (tabs left, right after the profile), linked by all pages with `.account-nav`. Tables: `components/css/users-table.css` (white rows, `border-secondary` dividers, `surface-02` row hover, no zebra stripes; linked after the page `<style>`).

**Drawers (rule, 2026-10-23):** every drawer is built like the ones on `mypages/users.html`, at once and with these values. Desktop (769px+): header `24px 32px`, content `0 32px 32px` with `24px` gap, footer `24px 32px`; title `display-sm` 26/26 uppercase, close button 40px (`btn--sm btn--icon` Blank), footer button full width `btn--sm` (40px) primary, header has no shadow, also when the content scrolls (2026-12-13, user decision), footer has `elevation-t-60`. Mobile/tablet (below 769px): header `16px 24px`, content `0 24px 24px` with `16px` gap, footer `16px 24px`; title 22/22, close `btn--md`, footer button `btn--lg` (48px). **Two-button footer (2026-12-13, Figma `528:14591`, overrides the single-button sizes above):** Button size is 40px at every width (`btn--md` below 769px, `btn--sm` from 769px). Panel 500px wide (max 100%), `--shadow-elevation-drawer-right`, sharp corners, `drawer-right` slides in with `ease-decelerate-emphasized` / `duration-medium-3`. On the docs site only, a drawer may float with 16px of air around it on desktop (reference: `tokens.html`). Lists inside use `eco-list-item`. While a drawer is open the page cannot scroll (2026-12-13, all drawers): the rule `html:has(…) { overflow: hidden }` is in `components/css/header.css` (docs: `docs.css`); a drawer with a new class is added there. A search field in a drawer is part of the header (2026-12-13): it stays put and the list scrolls under it.

**Images:** all images live in one folder, `images/` in the repo root. Reference them as `/images/<file>` (root-absolute) in `mypages/` pages and all partials, since partials are injected into both root and `mypages/` pages. Never create a per-folder `images/` copy (no `mypages/images/`, `tokens/images/`). Exception: `email/images/`, separate on purpose for email HTML. Requires the server to run from the repo root (`npx serve .`).

---

## Breakpoints (ECO Design System)

The ECO Design System has **5 breakpoints** covering Mobile, Tablet, and Desktop.

| Token | Device | Width | Columns | Gutter | Margin |
|---|---|---|---|---|---|
| `breakpoint-xs` | Mobile | 0–639px *(min 375px)* | 4 | 8px | 16px |
| `breakpoint-sm` | Tablet | 640–768px | 8 | 16px | 32px |
| `breakpoint-md` | Desktop Small | 769–1023px | 12 | 24px | 32px |
| `breakpoint-lg` | Desktop | 1024–1280px | 12 | 24px | 40px |
| `breakpoint-xl` | Desktop XL | 1281px+ | 12 | 24px | ∞ |

> Mobile (`xs`) and Tablet (`sm`) use *Mobile Base Styling*.
> Desktop Small, Desktop, and Desktop XL use *Desktop Base Styling*.

### Tailwind config
```js
module.exports = {
  theme: {
    screens: {
      sm:  '640px',   // Tablet
      md:  '769px',   // Desktop Small
      lg:  '1024px',  // Desktop
      xl:  '1281px',  // Desktop XL
    },
  },
}
```

Live docs for the grid, the five breakpoints and the layout tokens: `eco-design-system/foundations/layout.html` and `layout-breakpoints.html` (skill `eco-doc-page`, section Layout).

### Approach: Mobile-first

**Always** write the mobile style first (no prefix), then build up with `sm:`, `md:`, `lg:`, `xl:`.

```html
<!-- Margin per breakpoint -->
<section class="px-[16px] sm:px-[32px] lg:px-[40px]">...</section>

<!-- Grid columns per breakpoint -->
<div class="grid grid-cols-4 sm:grid-cols-8 md:grid-cols-12 gap-[8px] sm:gap-[16px] md:gap-[24px]">...</div>

<!-- Visibility -->
<nav class="hidden md:block">...</nav>
<button class="block md:hidden">☰</button>
```

### Rules

1. **Mobile-first** – mobile style with no prefix, then `sm:` → `md:` → `lg:` → `xl:`.
2. **Inline in HTML** – all styling with Tailwind classes directly in markup.
3. **Components** – buttons, typography, etc. change size at `md:` (Desktop Small). See the component sections below.

### Working routine (every task)

1. **Ask first** when a request can mean two things (for example Pill Segment Control vs button group).
2. **Verify before saying done:** mobile (~375px) and desktop (1200px), real mouse hover/click and keyboard (Tab), not only scripts. Check neighbours that share the file (other variants, other pages). State what was not tested.
3. **Sweep afterwards:** grep `.claude/skills/` and this file for old names or behaviour, update every affected skill and index row in the same turn, and name which ones changed.

### Quality control — before delivery

**IMPORTANT:** Go through this list before reporting a new or changed page/component as done. Applies to every page in the project, not just individual features.

1. **Breakpoint check (most important)** — Verify that every new/changed component actually switches at `769px` (`md`), not at `640px` (`sm`) or some other guessed threshold. `sm` (640–768px) must **always** look like mobile (Mobile Base Styling) — never Desktop Base Styling. Never assume the CSS is correct just because it looks reasonable in the code: read the actual `getComputedStyle(...)` values (e.g. via `javascript_tool` in the Browser panel) at at least three widths — an `xs` (~375px), an `sm` (~700px), and an `md`/`lg` (~1024px+) — before calling it done.
2. **Reuse existing tokens/patterns** — Check `components/css/` and `components/js/` first (link the shared file, do not rewrite it), then search the file for a component that already solves the same thing (button sizes, drawer chrome, collapsible, checkbox, etc.) before creating a new CSS class. Extend an existing class rather than building a parallel variant.
3. **CSS specificity when nesting** — When a new component is nested inside an existing one (e.g. an icon in a `.form-checkbox-item` label), check that no broader rule (e.g. `.form-checkbox-item span`) leaks through and disturbs the font/color of the nested element.
4. **Spacing duplication** — If several elements that already have their own margin/padding/border are stacked in a flex/grid container with `gap`, check that the gap isn't added on top of the elements' own spacing.
5. **Interaction at every breakpoint** — Test open/close, hover, checkbox/radio selection, etc. at both mobile and desktop width at minimum, not just one window size, before delivery.
6. **Never hardcode design tokens** — Color, spacing (fixed scale values), shadow, and border shorthand must always be written as `var(--...)` against `tokens.json` (see the `eco-tokens` skill), never as a literal hex/px. Every component skill under `.claude/skills/eco-*/SKILL.md` already follows this — keep the pattern when editing a skill. Exceptions require a visible comment explaining why (see e.g. `eco-checkbox`'s flagged non-standard focus color).
7. **Ask before inventing a value** — If a color, size, spacing, or pattern isn't covered by an existing token or skill under `.claude/skills/eco-*/SKILL.md`, ask before choosing a value yourself rather than guessing.
8. **Button label in a span** — every `.btn` label sits in `<span class="btn__label">` (also for buttons built in JS: `innerHTML`, change the text on the span, never `button.textContent`). Without it the 8px label inset is missing and the text sits too tight against the edge. See `eco-button`.
9. **Button beside a field = same height** — a button in the same row as an input/select uses the matching size: Input Large → `btn--md`, Small → `btn--sm`, XSmall → `btn--xs` (never `btn--lg` next to a Large input). Verify with `offsetHeight`. See `eco-button` rule 8 and `eco-input` rule 5.

---


## Component library — skills index

> **Missing component?** If you (or Claude) come across a Figma component or pattern that is NOT in the table below: flag it and ask before creating a new skill under `.claude/skills/` — never add a new skill without checking first. Applies equally to new components and to larger changes to an existing one.

Every component in the ECO Design System is its own skill under `.claude/skills/<name>/SKILL.md`. They load automatically when needed — e.g. the button spec (`.claude/skills/eco-button/`) only loads when you're actually building a button — so keep this file thin and never put component-specific CSS templates back in here.

**Before you build anything new**

| Skill | Used when |
|---|---|
| `eco-prototype-guide` | The starting point for ALL creative work — a new prototype, page, product/service page, UI/UX flow, or feature for Swedol, whether the assignment … |

**Adding to the design system**

| Skill | Used when |
|---|---|
| `eco-add-component` | Use when adding a NEW component (a new `eco-*` skill from a Figma component) or substantially changing an existing one — Figma extraction → token … |
| `eco-card-animation` | Use when making an animated Hairline illustration (isometric line figure answering the pointer) for a component and putting it on its card on the ECO … |
| `eco-doc-page` | Use when building or changing a documentation/showcase page for the ECO Design System (foundations like colors, components like button/radio) in … |

**Reviewing what developers built**

| Skill | Used when |
|---|---|
| `design-review` | Comparing a developer-built page/component (UAT/staging URL or code) against the Figma design (one frame per breakpoint) and the ECO rules, and … |

**Foundational tokens**

| Skill | Used when |
|---|---|
| `eco-tokens` | **Read FIRST, before writing any CSS, color, spacing, shadow, or border value** — whether it's a new prototype or a change to an existing page. |
| `eco-typography` | Use when choosing or reviewing typography/text styles (Body, Alt-Label, Label, Title, Headline, Display) on Desktop vs. |
| `eco-colors` | Use when choosing or reviewing colors/design tokens — text, icon, background, surface, border, and status colors per the ECO Design System. |
| `eco-spacing` | Use when setting margin, padding, or gap — the fixed Spacing Scale (space-0…space-120) and the breakpoint-adaptive space-md/space-lg tokens … |
| `eco-elevation` | Use when choosing shadow/elevation for cards, modals, drawers, tooltips, or other raised surfaces — Shadow Bottom/Top, Designated Level (drawers) … |
| `eco-motion` | Use when animating or transitioning something — easing curves (decelerate/accelerate/standard) and duration tokens (fast/medium/slow) per the ECO … |
| `eco-motion-scout` | Use when asked to find or suggest animation opportunities in a page or flow, or after building a page where state changes jump (swap, appear … |

**Actions**

| Skill | Used when |
|---|---|
| `eco-button` | Use when building, changing, or reviewing buttons (`<button>`, CTAs) and icon buttons in swedol-ui-prototype — all variants … |

**Form components**

| Skill | Used when |
|---|---|
| `selection-guide` | Use BEFORE building anything where the user chooses (form question, filter, setting): picks Radio button (one choice, 2–7 options), Select (one … |
| `eco-input` | Use when building or reviewing text input fields — sizes (Large/Small/XSmall), all states (enabled/hover/active/focus/error/success/disabled), and … |
| `eco-icon-picker` | Use when a field must hold a Material Symbols icon name (icon for a banner, notification, menu item, tile or category) — click/Tab into it and a … |
| `eco-textarea` | Use when building or reviewing a multi-line text area (comments, feedback, long free text) — label with optional word count, all states … |
| `eco-select` | Use when building or reviewing select fields/dropdowns — sizes, states, and the dropdown arrow per the ECO Design System. |
| `eco-pill-segment-control` | Use when building or reviewing a segmented control (pill toggle) for switching between two related views/filters in the same surface — sizes, the … |
| `eco-checkbox` | Use when building or reviewing checkboxes — light mode (standard and the detailed table icon variant) and dark mode, including all states … |
| `eco-chip` | Use when building or reviewing a chip — a small interactive element for an input, attribute or action, most often a filter chip the user selects and … |
| `eco-switch` | Use when building or reviewing a switch (toggle switch) — an immediate on/off control for a single binary setting. |
| `eco-radio` | Use when building or reviewing radio buttons — a list of two or more mutually exclusive options where exactly one can be chosen. |
| `eco-picker-stepper` | Use when the user sets a small whole number by stepping it up or down, most often the quantity beside "Lägg i varukorgen" (product page, product … |
| `eco-range` | Use when the user picks one value from an ordered series of steps (easing, duration, size, a number between a minimum and a maximum) by dragging a … |

**Layout**

| Skill | Used when |
|---|---|
| `eco-section` | Use when building a new section/full-width block in a page layout, including My Pages page-title spacing (main-content/page-preamble) — padding per … |

**Notifications**

| Skill | Used when |
|---|---|
| `notifications-guide` | Use BEFORE building a notification, to decide which status (Informational/Success/Warning/Error/Promotion/E-Com), component type … |
| `eco-toast-system` | Use when building a system-generated Toast notification — short-lived, time-based feedback on a user action (save/send/delete) that slides in/out and … |
| `eco-inline-notification` | Use when building an inline notification that should stay in page context until the user acts or the state changes — not short-lived feedback (use … |
| `eco-banner-notification` | Use when building a page-wide banner notification at the top of the page (maintenance/outage/campaign) or a rich My Pages dashboard banner — Size … |
| `eco-modal-ecom` | Use when building a modal (E-Com Modal) that requires confirmation or an active choice before the user can continue — not for short-lived feedback or … |
| `eco-toast-ecom` | Use when building an e-commerce toast — e.g. |

**Links**

| Skill | Used when |
|---|---|
| `links-guide` | Use BEFORE building a link, to decide whether it should be an Inline Link (in body text), Action Link (standalone), or Tile Link … |
| `eco-action-link` | Use when building a standalone clickable link with an optional left/right icon that is NOT in body text — e.g. |
| `eco-inline-link` | Use when building a link inside a sentence or text block — always underlined in the enabled state, never with an icon. |
| `eco-tile-link` | Use when building a graphical/prominent link presented as a card or button — brand logos, icon+label tiles. |

**Other components**

| Skill | Used when |
|---|---|
| `eco-menu` | Use when building or reviewing a menu surface — the dropdown list that opens from a button/action (Dropdown menu) or from a Select field (Exposed … |
| `eco-list-item` | Use when building or reviewing the content of one row in a list surface (List Item) — optional leading element (icon, check box, radio, color swatch … |
| `eco-divider` | Use when separating content groups with a thin line (Divider) — horizontal between sections/list items, vertical between side-by-side items. |
| `eco-tooltip` | Use when adding a tooltip to an icon button or other element with no visible text — shown on hover and on keyboard focus (`:focus-visible`), Esc … |
| `eco-collapsible` | Use when building a row-based expandable component/accordion, e.g. |
| `eco-icon` | Use when showing an icon (Material Symbols Outlined or Fill, or a custom SVG icon: customized symbol, brand, social, logo), choosing an icon size or … |
| `eco-role-tier-card` | **Draft / experiment, not an official component** (Drafts group in the docs, three pages like every component). |
| `eco-badge` | Use when building a non-interactive status, label, count or marker (Badge): Basic, Dot, Number, and the e-commerce Product & Discount and Purchase … |
| `eco-docs-table` | **The table of the documentation pages, not a product component** (renamed from `eco-table` 2026-10-15; page `Docs table`, one page, internal: linked … |
| `eco-breadcrumb` | Use when building breadcrumbs for page-hierarchy navigation — placed directly under the header as the first element in `.page`. |
| `eco-tag` | Use when labelling what content belongs to (category, group, assortment: Default tag, no ×) or showing the active filters above a product list … |
| `eco-tabs` | Use when building or reviewing tabs — a tab bar of Primary or Secondary tab items that switches content in the same context, or serves as … |
| `eco-drawer-link` | Use when a row on the page opens a drawer: Boxed (label, optional Action link, white framed row with the chosen value, 40px / 48px from 769px; hover … |
| `eco-price` | Use when showing a price (product page, product card, small accessory card, mini cart, variant table, table card): value with "exkl.moms", optional … |
| `eco-rating-stars` | Use when showing a product's or a review's rating as five stars, optionally with the score ("4.4 / 5"), a link with the number of reviews and an info … |
| `eco-icon-button-compact` | Use when an icon-only action sits where a regular icon button is too big — product card (compare, favourite), table row, input field, list row (edit … |
| `eco-pagination` | Use when building a "load more" pattern for progressively loading more results into a list (reviews, products, order history) — not numbered page … |

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- For codebase questions, first run `graphify query "<question>"` when graphify-out/graph.json exists. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).

**Arrow icons (2026-11-03, rule):** with a text label the direction icon is a chevron (`chevron_right` forward, `chevron_left` back), without text an arrow (`arrow_right_alt` / `arrow_left_alt`), never `arrow_forward` / `arrow_back`, in every component (Action Link, Button, menu rows, cards). A link with a text label always has the quieter `chevron_right` as trailing icon. An arrow alone (no text) is the mark on a clickable card (article card, whole card is one link, named from the headline with `aria-labelledby`) or, as a sparing exception, a single closing link or campaign link; it sits in an `.action-link`, not an icon button, so the left edge stays even. The docs start page cards (`eco-design-system/index.html`) have text, so they use `chevron_right` (decided 2026-11-03, no exception). The `docnav.js` menu rows and back row have text, so `chevron_right` / `chevron_left`. Chevron and arrow are never mixed in one set of cards or links. Rule text in `eco-icon` ("Forward and back arrows"), pointers in `eco-action-link` and `eco-button`; docs on `components/icon.html` (Usage), `action-link.html` (Usage, "Chevron or arrow"), `action-link-code.html`, `button.html` ("Arrow icon") and `cards.html` ("Link on a card"). `arrow_left_alt` was added to `gen/icons-material.txt` and the data rebuilt. The generators `gen_action_link.py` / `gen_icon.py` are behind these hand edits (the pages are the real files).

**Swipe on any sideways row (2026-11-05):** give the row the class `swipe-row` (`components/css/tabs.css`; `tabs.js` swipes it on load, glide + rubber band, the tab-bar physics; later-added rows: `ECO_TABS.init(root)` or `ECO_TABS.swipe(el)`). `.tab-bar` has it built in; `search.html` uses it on the suggestion tile links. Never write a second swipe script or copy the rules (`eco-motion` "Swipe physics", `eco-tile-link`, `eco-tabs`). **Search data and category row (2026-11-05):** `search.html` mock data is generated for a simulated search (41 products, 26 categories, 32 stores, 30 brands, 20 guides); suggestion tile links come from that data and fall back to popular terms, so they are never empty. The category result row follows Figma 22467:8510 (`.sp__row--cat`: 18px title, `/` after each crumb, current crumb on its own line, white at rest and `--color-surface-02` on hover like every row).

**Search panel is part of the header (2026-11-05; the mini cart drawer is loaded the same way, 2026-11-25):** the live search (panel, scrim, suggestion tile links, tabs, result rows, mock data) lives in `mypages/partials/search-panel.html` and is loaded by the end of `mypages/partials/header.html` (root-absolute path), so every page that includes the header has the search; nothing is added per page or per template. The partial links its own component CSS (`button`, `input`, `tabs`, `badge`, `tile-link`) and `tabs.js`. Rule: functionality that belongs to the header or footer goes in their partials, never in a template or a page. `search.html` is only the demo page (green placeholder).

**Page end is a partial (2026-12-11, rule):** "Besök din hembutik" + "Hur man kontaktar oss" are ONE section, `.page-end`, in `mypages/partials/page-end.html` (markup + contact CSS; links `fav-store.css`, `collapsible.css`, button/badge itself). Every My Pages page loads it with a sync XHR after `</div><!-- /.page -->`, before the footer (`mypages-template.html`, `users.html`, `addressbook.html`, `addressbook_V1.html`, `startsida.html`, `users-dashboard.html`, `users_V1.html`). Edit ONLY the partial and `components/css/fav-store.css`, never a page. White `background-primary` full width (outside `.page`, content kept to 1280px via side padding), section padding of eco-section "other sections" (top 32 / 48 / 56 / 72, bottom 40 / 48 / 64 / 80), 48px (`space-48`) between the two blocks, both cards `surface-raised-secondary` (trial, 2026-12-11).

**Header CSS is shared (2026-11-05, rule):** the header styling (desktop bar, mobile bars `.sh-sm__*`, main navigation, account info, store button) lives in `components/css/header.css`, linked by `mypages/partials/header.html`; pages no longer carry copies. Edit header styling ONLY there. 97 rules were moved out of 18 pages; computed styles of the header were compared before and after on 8 pages at 375/700/1024/1200px with no difference. Not moved: the base `.icon-btn` and counter `.badge` (also used outside the header, still in each page) and the search fields (`input.css`). The desktop header icon buttons get their 48px from `.site-header__right > .icon-btn` in `header.css` (2026-12-14, Figma 648:17702), because `button.css` / `notifications.css` give `.icon-btn` 24px. Never add header rules to a page's `<style>`; a new page (copy of a template) gets them from the partial. The earlier bulk edits that patched every page copy (44 to 48px icon buttons at sm) are now unnecessary.

**Custom icons per size (2026-11-06, rule):** Google symbols need no XSmall/XXSmall drawings (the font uses `opsz` 20 there); a custom icon without a 12/14px drawing is scaled down from its 20px drawing, never from 24px. a custom icon (`*_custom`) at 12 or 14px uses Figma's drawing for that size (XXSmall 12, XSmall 14, own `viewBox`), never the 24px library path scaled down (too thin). The Product badges use the XSmall (14px) drawings of `verified_500_custom`, `assignment_turned_in_500_custom` and `history_500_custom`, inline SVG, on all breakpoints. `gen/icons-custom.txt` now also holds Figma's per-size drawings (`name@12|14|20|40|48` lines, 47 drawings for 14 of the 25 custom icons; the library page uses the 40px one). Icons whose Figma export has strokes, clip paths, masks or white/grey parts (compare_added, sell_percent, return_shipment, invoice and a few sizes of person_disabled and folder_shared_favourites_disabled) are not stored yet and still fall back to the scaled 24px path; details in `eco-icon`. Rule text in `eco-icon` and `eco-badge`.

**Font rendering (2026-11-13, rule):** text looked heavier than Figma and swedol.se because our `body` lacked what the live site has: `-webkit-font-smoothing: antialiased` (and `-moz-osx-font-smoothing: grayscale`). It is now on `body` in `pdp.html`, `template.html` and `mypages/mypages-template.html`; other finished pages copied from the templates earlier do not have it yet. The font files are byte-identical to the live site's (checked 2026-11-13) and the live weights are Regular 400, Medium 500 and Bold 700 (the face has no 600: CSS 600 draws the Bold file). On `pdp.html` the brand link above the title is 500 like live (it was 600).

**Snowflakes (2026-11-11, rule):** `SNOWFLAKES.md` (repo root) is the register of confirmed snowflakes: one-off values or patterns that are in Figma or a prototype but are not a token, component or ECO rule and should not become one. Look there before flagging a value as "not a token". Add an entry only after the user has confirmed it as a snowflake (date, where it is used, Figma node), and point to the file from the CSS comment. A snowflake applies only where its entry says; ask before reusing it. Something that is only missing from tokens or skills is a flag, not a snowflake.

**Motion scout (2026-11-26, rule):** after building or changing a page, flow or component (not docs text, token-only or copy edits), Claude runs `eco-motion-scout` on its own at the end of the task and adds 3–5 sober micro-animation proposals (numbered, reason each) to the closing message. Proposals only: nothing is built until the user picks. The user should never have to ask for it. Reference: the Radmärkning swap on `cart.html`.

**Model choice (2026-11-25, user decision):** the user does not choose models; Claude decides and says so in one line ("Sent to sweep (Haiku): …") so token use stays visible. Default is the session model (Sonnet). Plain searches, lists and mechanical renames may go to the `sweep` agent (Haiku, `.claude/agents/sweep.md`). A hard bug that survived one attempt, or a large review against Figma and ECO, may go to `deep` (Opus, `.claude/agents/deep.md`). Everything else, including every design and CSS decision, Claude does itself. These are defaults, not limits: Claude may do any job itself or deviate when that serves the user better, and never holds back help because of this rule.

**Pagination is the default show-more (2026-11-26, user decision):** the component of Figma `11614:537671` (`components/css/pagination.css`, skill `eco-pagination`) is the default for every show-more pattern (tables, PLP, lists); it normally sits last above the footer and uses the section's bottom padding. Pages may adapt spacing, button size and label at the smaller breakpoints only from their own Figma frames. `cart.html` does (Figma Cart - Checkout Large `1789:10765`, Medium `1789:10867`, Small `1789:6294`, XSmall `1786:54349`): margin-top 24, padding-bottom 32 (40 on XSmall), button `btn--sm` xs / `btn--md` sm / `btn--sm` md-lg / `btn--md` XL (page script), label "Visa fler" except Small and XL ("Visa fler resultat"). Measured at 375/700/900/1150/1440px. Open: `reviews.html` (and backups) still use the old `.pagination__btn`.

**No hover on aria-disabled (2026-12-02):** a disabled button has no hover state but keeps `cursor: not-allowed`. The global `.btn:hover::before` rule in `eco-design-system/notifications.css` now excludes `[aria-disabled="true"]` too (it overrode `button.css`; also affected the blocked checkout button on `cart.html`).

**Arrow rests on the card button (2026-12-03, rule):** on a clickable card with its own button (replacement card on `pdp.html`, suggestion cards on `cart.html`) the arrow glides back while the pointer or keyboard focus is on the button, since the button does not lead to the product page (`:has(.btn:hover)`, `:has(.btn:focus-visible)`). The card border also returns to `border-primary` while the pointer is on the button, so border and arrow say the same thing.

## Page and docs history (moved out 2026-12-10)

Decisions, Figma node ids, measurements and open flags per page live in `docs/pages/`. Read the matching file BEFORE changing that page; add new notes THERE, not here. Only general rules go in this file.

| File | Covers |
|---|---|
| `docs/pages/pdp.md` | pdp.html: gallery, carousels, variant table, drawers, price, favourites |
| `docs/pages/pdp-sticky.md` | PDP sticky add-to-cart bar, xs to xl |
| `docs/pages/pdp-stock-replacement.md` | PDP stock scenarios, store stock, Köp & Hämta, replacement product |
| `docs/pages/cart.md` | cart.html: rows, Radmärkning, delivery method, blocker, summary, discount |
| `docs/pages/menu-minicart.md` | mini cart drawer, impersonation banner, main menu levels, Välj butik drawers |
| `docs/pages/search-header.md` | search prototype, search panel, header input |
| `docs/pages/mypages.md` | BankID signing, sortimentsroller/Littera, Littera session |
| `docs/pages/components-misc.md` | Compact Icon Button, Badge Small modifier |
| `docs/pages/docs-site.md` | ECO docs site (`eco-design-system/`): rail, tabs, cards, Colors/Layout, Icon, Storyblok widgets, start page |

Full original file before the split: `docs/CLAUDE.full-backup.md` (do not load it).

## On-Site Delivery (OSD) PRD

PRD och krav per feature: `docs/osd/prd.md` (översikt, kravindex, öppna frågor) och `docs/osd/features/NN-*.md` (en fil per feature med startprompt). En session per feature: läs prd.md + EN featurefil. Uppdatera status i kravindexet när en feature är klar. Källdokument: `docs/on-site-delivery-sammanfattning.md` (läses bara vid behov).
