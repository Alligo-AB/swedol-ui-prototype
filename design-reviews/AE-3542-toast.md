# Design review: ECO Notifications: Toast (AE-3542)

**Page reviewed:** Storybook "Components / Toast" (https://test-acceptance--67b6063b450f52d85d87d37f.chromatic.com/?path=/docs/components-toast--docs), measured in the story iframe at 375, 700, 1024 and 1440px, plus the edges 639/640, 768/769, 1023/1024, 1280/1281.
**Figma:** Notification / Toast, node 13377:29321 (32 variants: XLarge-Large-Medium and Small-XSmall × Information/Success/Warning/Error × Strong/Weak × with/without action). Variants read in detail: 13377:29356, 29352, 29360, 29364, 29354, 29372, 29374, 29404 and 15570:306477.
**Prototype:** not used. **Source of truth:** Figma for visuals, the Jira ticket for scope, WCAG 2.2 AA.
**Method:** `getComputedStyle` and `getBoundingClientRect` in the story iframe at each width, real keyboard (Tab, Enter) in the browser pane. No comparison images: the deviations are behaviour and a 0.42–0.48px letter-spacing, which a picture does not show.

## 🔴 Critical

### C1 – Auto-dismiss is on by default (WCAG 2.2.1)
**Deviation:** Every toast closes itself after 4 seconds unless `autoDismiss` is turned off, also toasts with buttons and a text link. The ticket says automatic dismissal is not included unless the design specification confirms it.
**Should be:** No timeout by default (ticket AE-3542, "Requirements"). A toast with actions must stay until the user acts or closes it.
**Currently:** `data-toast-autodismiss="4"` by default; with the story `With Actions` the toast was gone after 5.5s. The timer pauses on hover and focus (good), but a user who needs more time, or who reads with a screen reader, can lose the toast and its actions (WCAG 2.2.1 Timing Adjustable, Level A).
**Suggestion:** Default `autoDismiss` to `false`. Keep the 2–10s option as opt-in for toasts without actions, and never apply it to a toast that has buttons or a link. If the design confirms a timeout, see Q1.

## 🟠 Major

None found.

## 🟢 Minor

### MI1 – Button label letter-spacing missing in the toast buttons
**Deviation:** The label of both action buttons has `letter-spacing: normal`.
**Should be:** `label-md` letter-spacing: 0.48px at 769px and up (16px label), 0.42px below 769px (14px label). Figma 13377:29372 and 13377:29404.
**Currently:** `normal` on `.btn-val` at 375, 700, 1024 and 1440px. Size (16/16 and 14/14), weight (700), uppercase, padding (4px 8px, 5px 6px) and height (40px, 32px) match.
**Suggestion:** Set the `label-md` letter-spacing token on `.btn-val`. Same cause as MI1 in AE-3543 (Modal), so one fix in the shared button covers both.

## ♿ WCAG

**Implementation fails WCAG**

### W1 – Focus is lost when the toast closes (WCAG 2.4.3 Focus Order, A)
**Deviation:** After closing with the keyboard (Tab to "Stäng", Enter), the toast is removed and `document.activeElement` becomes `BODY`. Keyboard users start again from the top of the page.
**Should be:** Focus returns to the element that had focus before the user moved into the toast (or the nearest sensible element).
**Currently:** Focus on `BODY` after close; the story's own "Show toast" button does not get it back.
**Suggestion:** In the close handler, store the previously focused element when focus enters the toast and restore it on close. If the site script owns the behaviour (the docs say it does), add this to the documented script contract.

### W2 – Text link focus ring is thin and low contrast (WCAG 1.4.11 / 2.4.7)
**Deviation:** The text link uses a different focus style from the other controls and it is hard to see on the Warning surface.
**Should be:** The same visible focus as close button and buttons: 2px solid rgb(69, 94, 251), offset 2px (contrast 4.5:1 against #fff5c2).
**Currently:** Link: `outline: auto 1px rgb(229, 151, 0)`, offset 1px, contrast about 2.2:1 against #fff5c2. Close button and both buttons: 2px solid rgb(69, 94, 251). Measured on the Warning / Strong toast with a real Tab; not checked on the other statuses.
**Suggestion:** Give `.inline-link:focus-visible` the same ring as the buttons. Same area as the focus ring note on AE-3540 (Banner).

**Design or ECO conflicts with WCAG (do not deviate from ECO; for the design system owners)**

### W3 – Warning colour has too little contrast as a graphic (WCAG 1.4.11, AA)
**Deviation:** The Warning icon and the 2px left border use `surface-warning-default` #fac000.
**Should be:** 3:1 against the adjacent colour for graphics needed to understand the content.
**Currently:** #fac000 on #fff5c2 (Strong) about 1.5:1; on white (Weak) about 1.7:1. The other statuses pass: Information #0066ff on #e2f1ff about 4.2:1, Success #248616 on #edffe7 about 4.5:1, Error #d90000 passes. The status is also in the icon shape and the title or text, so the message is not lost, but the icon itself is faint.
**Suggestion:** Design system decision, for example a darker warning icon colour. Implementation matches Figma, so developers do not change it.

**Design gap**

### W4 – No focus, hover or pressed state in Figma (WCAG 2.4.7)
Figma has no frames for keyboard focus or hover of the close button, buttons and link. Design adds them; the implementation already has a visible ring for the close button and buttons (see W2 for the link).

**Checked and passing:** role (`alert` on Error, `status` on the others), icons `aria-hidden`, close button has an accessible name (`aria-label="Stäng"`, label is configurable), close button 24×24px (2.5.8), real `<button>` and `<a>` elements, tab order close → secondary → primary → link, `prefers-reduced-motion` (animations use `motion-safe:`), close with Enter removes the toast.

## ❓ To confirm

### Q1 – Is a timeout wanted for toasts without actions?
Figma and the ticket show no timeout. The Storybook docs describe a 2–10s timeout with pause on hover and focus. If design wants it, say so in the design specification and keep it opt-in (see C1).

### Q2 – Placement and enter/exit animation (closed)
Decided by design: the current behaviour is as intended (full window width at the top below 640px, 375px wide and 32px from the top right from 640px, 40px from 1024px, slides in from the top or from the right). No change needed.

### Q3 – Should a screen reader hear the status type?
The status icon is `aria-hidden` and the text does not say "Error" or "Warning". For Information, Success and Warning the status is only visual. Add visually hidden text, or leave it to the message copy?

## 📐 Issues in the Figma file itself

### F1 – Missing states and frames
**Deviation:** Figma has no frames for focus, hover, auto-dismiss or stacking of several toasts. The XSmall and Small widths share one frame (Small-XSmall, 375px). Placement on the page and enter/exit animation are decided (see Q2) and are not a gap.
**Suggestion:** Add focus and hover for the three controls, so the implementation has something to be compared with.

## ✅ Matches design and ECO

- Toast width 375px and height 81px (no actions), 161px (actions, 769px and up) and 147px (actions, below 769px): same as Figma, all 8 status × emphasis combinations at 1024px.
- Background and left border (2px) colour for all 8 combinations: Information #e2f1ff / #0066ff, Error #ffebeb / #d90000, Success #edffe7 / #248616, Warning #fff5c2 / #fac000, Weak = white.
- Status icon: name, colour, 24px, filled, weight 300.
- Padding 16px, action group indent 32px and 16px above the buttons, button gap 8px.
- Title: 17/20 (769px and up) and 16/18 (below), weight 600, letter-spacing 0. Body: 17/24 and 16/22, letter-spacing 0.32px. Measured at 375, 700, 1024 and 1440px.
- Close button 24×24px with a 20px outline icon.
- Action buttons: Secondary and Primary, 40px high from 769px and 32px below, label 16/16 and 14/14, uppercase, padding as Figma (letter-spacing: see MI1).
- Shadow equals elevation-b-80 (0 8px 16px at 10% plus 0 0 1px at 5%); no border radius.
- The switch between Mobile and Desktop Base happens exactly between 768 and 769px.

**Not tested:** hover and pressed states, long text and wrapping, a toast without a title (height), the text link at other statuses, 320px reflow and 200% zoom, screen reader output, the Weak variants with actions (checked by colour and structure only), and Tablet separately from XSmall.
