# Design review: Toast E-Com (Storybook, round 2)

**Ticket:** AE-3546 https://alligo.atlassian.net/browse/AE-3546  
**Page reviewed:** https://test-acceptance--67b6063b450f52d85d87d37f.chromatic.com/?path=/docs/components-toast-e-com--docs (stories Add To Cart, Informational, Informational Without Link, Small)  
**Figma:** `Notification / Toast E-com`, node 13377:22983 (frame sizes and Informational text positions re-read; no change since round 1)  
**Round 1:** comment 43896. Developer reply: comment 43937  
**Method:** Story iframes loaded at 375, 639, 640, 700, 768, 769, 1023, 1024, 1280 and 1281px, computed styles and boxes measured. Keyboard tested with real Tab, Return and Escape. Timers observed over 7 to 10 seconds.

**Summary:** all round 1 points are fixed or answered. No Critical, no Major, no Minor, 1 To confirm (carried over, now smaller). No regressions found.

---

## Round 1 follow-up

| ID | Point | Status | Verified |
|---|---|---|---|
| MA1 | Storybook coverage | Fixed | New stories `Small` and `Informational Without Link`, new `showLink` and `linkLabel` controls. `Small` renders 440×140 with the small button style, also on the Docs page (768px frame). |
| MI1 | Button label letter-spacing | Fixed | 0.42px below 769px, 0.56px from 769px. |
| MI2 | Informational 2px too tall | Fixed | 56px at xs, 72px from 640px. The border is now an inset 1px ring in `border-secondary`; `elevation-b-80` is kept. |
| Q1 | Auto-dismiss (WCAG 2.2.1) | Partly resolved, see below | Add to cart no longer closes by itself (still open after 10s). Informational closes after 4s. |
| Q2 | Escape does not close | Fixed | Escape closes the toast while focus is inside it, and focus returns to the button that opened it. |

## ❓ To confirm

### Q1 – Informational with a link still closes after 4 seconds
**Deviation:** The developer's reason for the 4s default is that Informational usually has no link. The default is also 4s when the link "Visa" is shown, and the link disappears with the toast.  
**Should be:** WCAG 2.2.1 Timing Adjustable: the user can turn off, adjust or extend a time limit. The ticket and Figma set no duration.  
**Currently:** 4s default with or without the link. The timer pauses on hover and while focus is inside the toast. A keyboard or screen reader user has to reach the link within those 4 seconds.  
**Suggestion:** Decide one of these: accept it, because the link only leads to a page that is also reachable elsewhere (document that), or do not auto-close when a link is shown.

## ♿ WCAG 2.2 AA

**Implementation fails WCAG:** none found, apart from the open decision in Q1.

**New or re-checked and passing**
- 2.4.3 Focus order: after closing with the close button (Return) or Escape, focus goes back to "Show toast".
- 2.4.7 Focus visible: 2px focus ring, 2px offset, also on the link and close button on the black toast.
- 2.5.8 Target size: the "Visa" link is 22px high below 769px (24px from 769px). It passes through the spacing exception, since no other target is within the 24px circle.
- 2.2.1 pause: the Informational toast stays open while hovered (scripted pointer events, still open after 8s).

## 📐 Issues in the Figma file itself

None.

## ✅ Matches design and ECO

- Heights: Add to cart 124 (xs), 140 (sm), 144px (769px and up). Informational 56 (xs), 72px (640px and up).
- Width, position, padding and typography unchanged from round 1 and still matching. Breakpoint switches at 639/640 and 768/769.
- Informational text position matches the three frames (24, 26 and 18px from the top).

## Not tested

- Hover pause with a real mouse (checked with scripted events only).
- Hover and active styles of buttons, link and close button (no Figma frames).
- Slide-in and slide-out motion, `prefers-reduced-motion` in a real browser.
- Reflow at 320px, 200% text zoom, screen reader output, long product names.
- Placement on a real page (Storybook only).
