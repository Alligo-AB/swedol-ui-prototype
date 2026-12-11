# Compact Icon Button, Badge Small modifier

Moved out of CLAUDE.md 2026-12-10 unchanged (history notes, newest last). Update THIS file, not CLAUDE.md, when the page changes.

**Compact Icon Button (2026-11-15):** the frameless 20/24px icon buttons (Figma section renamed from "Icon Button" to "Compact Icon Button", nine sets renamed `Compact Icon Button/<icon>`) are `components/css/icon-button-compact.css`, linked by both templates and `pdp.html`; skill `eco-icon-button-compact`. Used first on the product card (compare, favourite; the 50% white background stays page-local on `.pcard__act`). Open flags in the skill.

**Badge Small modifier (2026-11-24):** `badge-promo--sm` in `components/css/badge.css` (Figma `25276:76303`): Discount / Closing sale at 12/12 with `3px 5px` padding, 18px high from 769px (same as the default below). The sticky md/lg/xl bar uses it; the page-local override is gone. Updated: `badge.css`, skill `eco-badge`, the Code page `badge-product-discount-code.html` (class table + example). Not updated: the Specifications measurement figure and the Examples page do not show Small yet (open, ask first).

**Badge Small in the measurement figure (2026-11-24):** `badge-product-discount-specifications.html` now shows item 3 "Discount, Small" in the padding figure (live `badge-promo--sm`), a Small row in the dimensions table and an updated spacing row and caption. Still open: the Examples page does not show Small.

**Badge Small on the Examples page (2026-11-24):** `badge-product-discount.html` now has a Size field (Default / Small) in the playground, a Small figure in Variants and a Small sentence in Layout & Appearance. The badge Small docs are now on the Code, Specifications and Examples pages.
