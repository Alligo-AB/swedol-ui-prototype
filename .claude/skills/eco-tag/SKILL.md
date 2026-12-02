---
name: eco-tag
description: Use when labelling what content belongs to (category, group, assortment; Default tag, no ×) or showing the active filters above a product list or search result (one Remove tag per value, clicking it removes the filter). Usually not interactive. Grey or White, Medium or Small, focus ring around the tag. Not for a status, count or marker (use eco-badge), not for choosing filter values (use eco-checkbox), not for actions (use eco-button / links-guide).
---

> Part of the design system in swedol-ui-prototype. See `CLAUDE.md` for tech stack, breakpoints, and the quality checklist.

## Tag (ECO Design System)

Figma: component set `326:7714` (Version Desktop/Mobile × Variant Grey/White × State Default/Remove × Size Medium/Small), info frame `17345:28457`. Read 2026-10-28.

Docs: `eco-design-system/components/tag.html` (+ `-specifications`, `-code`), built by `eco-design-system/gen/gen_tag.py`. Status **In progress** (flags below) — the eyebrow badge and the overview card badge change together.

## When to use / not to use

- **Definition (Figma info frame `17345:28457`, user decision 2026-12-02, replaces the earlier "only for active filters"):** a label that categorises or groups content, usually not interactive.
- **Categories and groups:** what something *belongs to* (assortments a product variant is in, a user role's assortments, article category). Default state, no ×.
- **Active filters:** one filter value the user has chosen, above the product list or search result. Remove state: clicking anywhere on the tag removes that filter and the list updates at once. Default only for a filter that cannot be removed.
- **Tag / Badge / Chip:** Tag = belongs to, Badge = what state it is in (status, count, marker), Chip = something the user selects.
- Row directly above the results, in the order chosen; label = the value name as in the filter ("Gloves", not "Category: Gloves"); a **Clear filters** link at the end from two active filters. Medium by default, Small in dense places (filter drawer). Grey on white, White on grey.
- **Not** for a status/count/marker (`eco-badge`), **not** for choosing filter values (`eco-checkbox`, incl. tiles), **not** for actions (`eco-button` / `links-guide`).

## Size model

| Size | State | Height | Padding (t r b l) | Gap label–× | × icon |
|---|---|---|---|---|---|
| Medium | Default | 32px | 9 12 9 12 | – | – |
| Medium | Remove | 32px fixed (`--dimension-spacing-space-32`, Figma updated 2026-10-28) | 8 8 8 12 | 6px below 769px, 8px from 769px | 16px |
| Small | Default | 24px | 5 8 5 8 | – | – |
| Small | Remove | 24px | 4 6 4 8 | 4px | 16px |

Only the Medium Remove gap changes per breakpoint (at `md` 769px, never `sm`).

## Typography

Label: Breuer Condensed 14/14, weight **600** (Figma Bold), letter-spacing **0.28px**, normal case, `ss02 ss03 ss06`, never wraps. Same on every breakpoint. No `eco-typography` style matches (see Flags).

## States

| State | Container | Label | Icon | Notes |
|---|---|---|---|---|
| Default, Grey | `--color-surface-opacity-black-10` | `--color-text-primary` | – | not interactive |
| Default, White | `--color-surface-action-2` | `--color-text-primary` | – | on grey surfaces |
| Remove, Grey | as Default | `--color-text-primary` | `close`, `--color-icon-primary` | whole tag is a `<button>` |
| Remove, White | as Default | `--color-text-primary` | `close`, `--color-icon-primary` | whole tag is a `<button>` |
| Hover, Grey Remove | `--color-surface-opacity-black-20` | `--color-text-primary` | `close` | `button.tag:hover`, pointer devices |
| Hover, White Remove | `--color-surface-opacity-black-10` on `--color-surface-action-2` | `--color-text-primary` | `close` | as above |
| Focus (Remove tag, `:focus-visible`) | 2px `--color-border-focus` outline around the tag, offset 2px | `--color-text-primary` | same as at rest | `button.tag:focus-visible`; `[data-state="focus"]` forces it on docs pages. Not on mouse click |

Hover and focus exist only on Remove (a Default tag is not interactive). Both are in Figma as `State=Remove Hover` / `Remove Focus` (added 2026-12-02 to component set 326:7714). `[data-state="hover|focus"]` forces them on docs pages.

## HTML structure

```html
<link rel="stylesheet" href="/components/css/tag.css">  <!-- both templates already link it -->

<span class="tag">Gloves</span>
<span class="tag tag--sm tag--white">Gloves</span>
<button type="button" class="tag tag--remove" aria-label="Remove Gloves">Gloves
  <span class="material-symbols-outlined tag__remove" aria-hidden="true">close</span>
</button>
```

Classes: `tag` (Medium Grey), `tag--white`, `tag--sm`, `tag--remove`, `tag__remove`. A group: flex row, `flex-wrap: wrap`, `gap: var(--dimension-spacing-space-8)`. Removing is page logic; move focus to the next tag, else the previous one. For the motion, link `/components/js/tag.js` and call `ECO_TAG.remove(tag, done)`, where `done` removes or re-renders and sets focus: the tag fades and shrinks (`duration-fast-3`), then the rest glide into the gap (`duration-fast-4`, `ease-standard`). Hover fades (`duration-fast-3`). All off under `prefers-reduced-motion`.

## CSS

All rules live in `components/css/tag.css`; never copy them into a page. A status on a docs page or card is a Badge (`eco-badge`), not this component.

## Rules

1. Always link `components/css/tag.css`; tokens only (`var(--…)`), literal px only where commented in the file.
2. A Remove tag is one native `<button type="button">`: the whole tag removes the filter (as in production, user decision 2026-12-02). The × is only its icon. A Default tag is not interactive.
3. Always give a Remove tag `aria-label="Remove <label>"` and keep its focus ring; the icon is `aria-hidden`.
4. Grey on white surfaces, White on grey surfaces. One size per row.
5. Never use a tag for status (badge) or actions (button/link).
6. Verify at ~375, ~700 and ~1024px: the Medium Remove gap is 6px up to 768px and 8px from 769px.

## Flags (for design)

- **Typography:** 14/14 with 0.28px letter-spacing, normal case, matches no text style in `tokens.json` (Label Large mobile / Alt-Label Small are 14/14 with 0.56px, uppercase).
- **No spacing token** for 9px, 6px and 5px.
- Resolved 2026-10-28: Medium Remove now 32px (was 30px), White Remove no longer 80% opacity, × icon 16px in both sizes (was 14px in Medium).
- **Border:** Figma binds `border-secondary` to White with width 0; no border drawn.
- **Focus not in Figma yet:** built as ring around the whole tag (see States); add the variant in Figma. Hover is open.
