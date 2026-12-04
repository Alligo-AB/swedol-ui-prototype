# Design review round 2: ECO Notifications: Toast (AE-3542)

**Page reviewed:** Storybook "Components / Toast" (story iframe), re-tested against the round 1 comment, Srdjan's reply and the current Figma (node 13377:29321).
**Method:** computed styles at 320, 375, 700, 768, 769, 1024 and 1440px (not every story at every width), real keyboard (Tab, Shift+Tab, Enter, Escape).

## ✅ Fixed since round 1

- **C1 Auto-dismiss:** off by default. The opt-in timeout (4s) closes a toast without actions and is ignored when the toast has buttons or a link.
- **MI1 Button letter-spacing:** 0.42px below 769px, 0.48px from 769px.
- **W1 Focus on close:** after Enter on close, and after Escape, focus returns to "Show toast".
- **W2 Text link focus ring:** same 2px rgb(69, 94, 251) ring, offset 2px, as the buttons (checked on Warning).
- **Q3 Status for screen readers:** hidden text "Information: / Error: / Success: / Warning: " before the title (`statusLabel` can override).
- **Q1 Timeout without actions:** kept as opt-in, 2 to 10s. Closed.

## 🔴 Critical

None.

## 🟠 Major

### MA1 – Default emphasis is still Strong
**Deviation:** Without an `emphasis` value the toast is tinted (Strong).
**Should be:** Weak is the default (decision in the comment of 30 Nov).
**Currently:** Default `'strong'` in the docs table and in the stories (Information default: background #e2f1ff).
**Suggestion:** Change the default to `weak`.

### MA2 – Action buttons from 769px do not match the updated Figma
Figma has changed since round 1, when this matched.
**Deviation:** Desktop buttons are Small (40px) instead of XSmall (32px).
**Should be:** 32px, label 14/14, Figma 13377:29372. Toast height with actions 153px.
**Currently:** 40px, label 16/16, toast height 161px. Below 769px it matches (32px, 147px).
**Suggestion:** Use button size XSmall for the actions from 769px.

## 🟢 Minor

### MI1 – Screen reader status text is English by default
**Deviation:** The hidden status text is "Warning: ", while the close button default is "Stäng".
**Should be:** Same language as the page (WCAG 3.1.2).
**Currently:** English defaults for `statusLabel`.
**Suggestion:** Swedish defaults, or localise them with `closeLabel`.

### MI2 – Buttons get different heights with long labels at 320px
**Deviation:** With "Keep shopping here" and "Continue to checkout now", one button wraps.
**Should be:** Both buttons the same height.
**Currently:** 32px and 46px. No overflow.
**Suggestion:** Let the button row stretch both buttons.

## ♿ WCAG (design side, no developer action)

- **W3** Warning icon and border (#fac000) are still below 3:1.
- **W4** Figma still has no focus, hover or pressed frames.

## ❓ To confirm

### Q2 – Stacking several toasts
Not answered yet and not described in the docs. If it is needed: a newer toast is placed above, and older ones move down. Decide whether it belongs in this ticket.

## Checked, no regression

Width 375px; heights 81px without actions; status colours and 2px left border; Weak is white; icons; padding 16px; title and body type per breakpoint; close button 24×24px with "Stäng"; role `alert` on Error and `status` on the others; shadow elevation-b-80; no radius; breakpoint switch between 768 and 769px; no overflow at 320px; a toast without a title and with a long body grows correctly.

**Not tested:** hover and pressed states, screen reader output, 200% zoom, focus return after mouse use, pausing the opt-in timer on hover and focus.
