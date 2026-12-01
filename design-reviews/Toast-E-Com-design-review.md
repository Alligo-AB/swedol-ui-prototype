# Design review: Toast E-Com (Storybook, round 1)

**Ticket:** AE-3546 https://alligo.atlassian.net/browse/AE-3546 (ECO Notifications: Toast Ecom)
**Page reviewed:** https://test-acceptance--67b6063b450f52d85d87d37f.chromatic.com/?path=/docs/components-toast-e-com--docs (stories `add-to-cart`, `informational`)
**Figma:** ECO Design System, `Notification / Toast E-com` https://www.figma.com/design/42MgqJjV9vfplwQnrUB62r/ECO-Design-System?node-id=13377-22983

| Figma frame | Node | Width |
|---|---|---|
| Add to cart, XLarge-Large-Medium | 13377:22984 | 440 |
| Add to cart, Small | 13377:22990 | 440 |
| Add to cart, XSmall | 13377:22987 | 375 |
| Informational, XLarge-Large-Medium | 13377:22993 | 375 |
| Informational, Small | 13377:23007 | 375 |
| Informational, XSmall | 13377:23000 | 375 |

**Prototype (behaviour/spec reference):** `eco-design-system/components/toast-ecom.html`, skill `eco-toast-ecom`
**Source of truth:** Figma for visuals, ECO tokens/skills for rules, ticket for scope. WCAG 2.2 AA.
**Method:** Figma read per frame (`get_design_context`). Storybook story iframes loaded at exact widths 375, 639, 640, 700, 768, 769, 1023, 1024, 1280, 1281, 1440. `getComputedStyle` and `getBoundingClientRect` on root, row, image, text, strong, close button, close icon, both buttons and their labels, and the link. Keyboard tested with real Tab and Escape. Not compared: hover state of buttons and link, slide-in/out motion curves (only `motion-safe` classes were confirmed).

Summary: no Critical, 1 Major (Storybook coverage against the ticket), 2 Minor, 2 To confirm, no Figma-file issues. Layout, spacing, colours, shadow, border, sizes, padding, gaps and the 640/769 breakpoint switches all match.

---

## 🔴 Critical

None.

## 🟠 Major

### MA1 – Storybook does not cover two acceptance criteria (AE-3546)
**Deviation:** The ticket requires Storybook coverage for "All three responsive configurations" and "Informational with and without the optional link".
**Should be:** AE-3546, section Storybook and Acceptance Criteria ("Storybook coverage is complete").
**Currently:** The stories are `Add To Cart` and `Informational` only. The `version` control offers Desktop and Mobile, so the Small configuration (640–768px, wide card with mobile-sized buttons) cannot be selected. The controls (productName, message, imageSrc, imageAlt, secondaryLabel, primaryLabel, closeLabel, autoDismiss) have no link label, link href or show-link option, and no story shows Informational without the link. Both variants, configurable product content and dismiss ("Show toast", close button) are covered.
**Suggestion:** Add a Small option to the `version` control (or a story at 700px) and an `InformationalWithoutLink` story (or a link on/off control).

## 🟢 Minor

### MI1 – Button labels have no letter-spacing
**Deviation:** Both buttons in Add to cart ("Välj tillbehör", "Gå till varukorgen") render with `letter-spacing: normal`. Figma and the ECO tokens set tracking on the label.
**Should be:** md and up: `alt-label-sm` 14/14, `0.56px` (Figma 13377:22984). xs and sm: `label-md` 14/14, `0.42px` (Figma 13377:22987, 13377:22990).
**Currently:** `normal` at 375, 700 and 1024px. Label width is 83px (xs/sm) and 79px (md+), about 4–6px narrower than the tracked label would be.
**Suggestion:** Set `letter-spacing` on the label (`.btn-val`) from the label tokens: `var(--letter-spacing-label-md)` below 769px, the `alt-label-sm` value from 769px. Check whether the cause is the shared Button component. If so, the same gap exists on every button and should be fixed there.

### MI2 – Informational toast is 2px too tall
**Deviation:** The 1px border is added outside the padding, so the card is 2px taller than the frame. Figma draws the stroke inside the 56/72px frame.
**Should be:** xs 56px, sm and md+ 72px (Figma 13377:23000, 13377:23007, 13377:22993).
**Currently:** xs 58px, sm and md+ 74px. Content starts at 25px (1px border + 24px padding) at sm+ and 17px at xs.
**Suggestion:** Keep the box at 56/72px: reduce padding by the border width (`calc(24px - 1px)`, `calc(16px - 1px)`), or draw the border as `box-shadow: inset 0 0 0 1px var(--color-border-secondary)`. Add to cart has no border and is not affected.

## ♿ WCAG 2.2 AA

**Implementation fails WCAG:** none found.

**Checked and passing**
- 1.4.3 Contrast: black on white and white on black, 21:1 (text, link and close icon). Link "Visa" is white on black.
- 1.4.11 Non-text contrast: focus ring `#455efb` is 4.95:1 on white and 4.25:1 on black.
- 2.4.7 Focus Visible: real Tab shows a 2px solid `--color-border-focus` ring with 2px offset on close, "Välj tillbehör" and "Gå till varukorgen". Order is close, secondary, primary, which follows the visual order of the controls.
- 2.5.8 Target size: close button is 24×24px (the minimum). Buttons are 32px high. "Visa" link is 24px high.
- 4.1.2 Name, role, value: real `<button>` elements, close button has `aria-label="Stäng"`, icon is `aria-hidden`.
- 4.1.3 Status messages: `role="status"`.
- 1.1.1 Non-text content: product image has `alt=""` and the product name is in the text next to it.
- 2.2.2 / pause: auto-dismiss pauses while focus is inside the toast (verified: still open 7s after Tab into it).
- 2.3.3 Motion: animation classes are `motion-safe:*`.

**Design or ECO conflicts with WCAG:** none.

**Design gap / to decide:** see Q1 and Q2.

## ❓ To confirm

### Q1 – Auto-dismiss after 4 seconds (WCAG 2.2.1 Timing Adjustable)
**Deviation:** The toast closes by itself after 4s by default and Add to cart contains two actions. Pause on hover and on focus-within works. A user cannot turn the timer off or extend it from the UI. The prop `autoDismiss` can do it, but only the developer can set it.
**Should be:** 2.2.1 (Level A) is met if the user can turn off, adjust or extend the limit, or the limit is 20 hours or more.
**Currently:** 4s default, 2–10s range or off, pause on hover/focus.
**Suggestion:** Decide whether this is accepted as a transient status message with the actions available elsewhere (cart link in the header), or whether Add to cart should not auto-close by default. Document the decision in the Accessibility section of the docs.

### Q2 – Escape does not close the toast
**Deviation:** A real Escape key press while focus is on a toast button does nothing. The docs do not promise it and the ticket may not ask for it.
**Should be:** not specified in Figma. Common practice for dismissible overlays.
**Currently:** toast stays; only the close button or the timer closes it.
**Suggestion:** Confirm whether Escape is wanted. If yes, close the toast with the same `data-leaving` path as the close button.

## 📐 Issues in the Figma file itself (for design)

None. The unstyled space between the product name and the text was fixed in the Figma file on 2026-11-30 (main components 6642:59621 and 6642:59565 and the instances in 13377:22987 and 13377:22984). Re-read: no text layer in the six frames has an unstyled segment, and Add to cart XSmall is now 124px, the same as the implementation.

## ✅ Matches design and ECO

- Root surface: white (Add to cart), black with 1px `border-secondary` (Informational), `#000` text colours, white text on black.
- Shadow: `0 8px 16px rgba(0,0,0,.1), 0 0 1px rgba(0,0,0,.05)` = `elevation-b-80`.
- Root padding: 16px below 640px, 24px from 640px (measured at 639/640). Informational padding 16/24 matches.
- Root width: Add to cart 375 (xs, full width), 440 (640px and up). Informational 375 at every width from 640px.
- Docs-stated position: top-flush full width below 640px; 32px from the top right from 640px; 40px from 1024px (measured at 639/640 and 1023/1024).
- Add to cart height at 769px and up: 144px, same as Figma.
- Image: 40×40px, `object-fit: contain`, 16px gap to text. Header gap 12px. Close button 24×24 with a 20px icon (`FILL 0, wght 300`). Button row: 16px top padding, 8px gap.
- Buttons: 32px high at every breakpoint, primary fills the remaining width, padding matches Figma (md+: 6px base + 4px/3px text inset; xs/sm: 4px base + 6px/5px text inset), label 14/14 bold uppercase.
- Typography at 769px and up: 17/24, 0.32px tracking, strong weight 600 (draws the Bold file). Link "Visa": underline, 16px (xs/sm) and 17px (md+).
- Breakpoint switches occur between 639/640 and 768/769, not at other widths.
- Informational gaps: 8px row, `8px 12px` from 769px.
- Focus: ring uses the focus token (`#455efb`), 2px, 2px offset.
- Auto-dismiss pause on focus works.

## Not tested

- Hover and active states of buttons, link and close button (no Figma frames for them).
- Slide-in/out curve and duration (only `motion-safe` usage confirmed).
- Reflow at 320px and 200% text zoom (1.4.10, 1.4.4), `prefers-reduced-motion` in a real browser.
- Where focus moves after the close button is pressed or the toast closes (2.4.3).
- Long product names, three-line wrapping and RTL.
- Real page placement: the toast was reviewed inside the Storybook iframe only.
