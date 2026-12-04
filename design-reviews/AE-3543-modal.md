# Design review: Modal (AE-3543)

**Page reviewed:** Storybook (Chromatic, test-acceptance), Components / Modal, stories Small, Large and With label, opened directly as `iframe.html?id=components-modal--…`
**Figma frames:** ECO Design System, Notification / Modal `13377:48335`
- XL / L / M: Small `13377:48588`, Large `13377:48592`
- Small (640–768): Small `13377:48594`, Large `13377:48598`
- XSmall: Large `13377:48600`, Small `13407:187228`

**Prototype:** `eco-design-system/components/modal.html` (used for behaviour and for the ECO copy and focus rules only)
**Source of truth:** Figma for visuals, ECO skills for tokens, the Jira ticket for scope
**Method:** `getComputedStyle` and `getBoundingClientRect` at 375, 639, 640, 700, 768, 769 and 1024 px. Keyboard test with Tab, Esc and focus return.

Overall the implementation is very close to the design. One deviation and two questions were found. No Critical or Major items.

## 🔴 Critical

None.

## 🟠 Major

None.

## 🟢 Minor

### MI1 – Button labels have no letter-spacing (label-md)
**Deviation:** Both footer buttons (Blank and Primary) render their label with `letter-spacing: normal`.
**Should be:** `label-md` letter-spacing. 0.48px from 769px (Figma `13377:48588`) and 0.42px below 769px (Figma `13377:48594`, `13377:48600`, `13407:187228`).
**Currently:** `normal` at every measured width (375, 640, 700, 768, 769, 1024). Size and line-height are correct (16/16 from 769px, 14/14 below).
**Suggestion:** Set the label-md letter-spacing token on the shared button label (`.btn-val`). It is most likely a Button component gap, not Modal-specific, so check the Buttons story too.

## ♿ WCAG (2.2 AA)

### Implementation fails WCAG
None found.

### Design or ECO conflicts with WCAG
### W1 – Close button is exactly the minimum target size (WCAG 2.5.8 Target Size Minimum, AA)
**Deviation:** The close button is 24×24 px (20 px icon plus 2 px padding). This meets the 24 px minimum with no margin and is not larger than the minimum.
**Should be:** ≥ 24×24. It passes, so this is informational.
**Currently:** 24×24 px at all widths, matching Figma.
**Suggestion:** –. No change for developers. It is listed for the design system owners in case a larger touch target is wanted on mobile.

### Design gap
Covered under F1.

### Checked and passing
- 2.4.3 Focus Order and 2.1.2 No Keyboard Trap: Tab moves between the close button and the two footer buttons. Esc closes the modal and focus returns to the "Open modal" trigger.
- 2.4.7 Focus Visible: keyboard focus on "Avbryt" shows a 2 px solid #455EFB ring with 2 px offset.
- 4.1.2 Name, Role, Value: native `<dialog>` opened with `showModal()` (`:modal` matches). `aria-labelledby` points to the title and `aria-describedby` to the body. The close button has `aria-label="Stäng"` and the icon is `aria-hidden`.
- 1.4.3 Contrast: label and body text `#4f4f4f` on white is about 8:1. Title and buttons are black on white or white on black.

## ❓ To confirm

### Q1 – Primary or Destructive for "Ta bort", and focus on open
**Deviation:** The Small, Large and With label stories delete a user ("Ta bort användare", "Ta bort"), but the confirm button is Primary. Focus lands on the close (×) button when the modal opens.
**Should be:** Figma shows a black Primary button, but its text is placeholder copy ("button Label"). The ECO rule for E-Com Modal (`eco-modal-ecom`, `components/modal.html`) says: Destructive when data or access is removed and cannot be undone, and a Destructive modal focuses Cancel on open, never the confirm button.
**Currently:** `btn-primary` on "Ta bort". Initial focus is on the close button (`document.activeElement` is the × button).
**Suggestion:** Decide whether the delete stories should use a Destructive variant, and whether initial focus should go to "Avbryt" for destructive use. If the example copy is only a neutral demo, keep Primary and ignore the focus point.

## 📐 Issues in the Figma file itself (for design, not developers)

### F1 – Missing states and behaviour in Figma
**Deviation:** The Modal frames show only the enabled state. These are not designed:
- scrim/backdrop (the implementation uses `surface-opacity-black-20`, the drawer scrim)
- hover and focus state of the close button and the footer buttons
- open and close animation
- long content that scrolls (maximum height, scrolling body or footer)
- widths between 376 and 639 px (the implementation floats the dialog with 16 px side margin; Figma only gives a minimum width of 343 px)
**Should be:** Frames or a note for each, so developers do not have to guess.
**Currently:** Implementation behaves sensibly (scrim 20 %, 16 px margin, native Esc and focus handling) but nothing in Figma confirms it.
**Suggestion:** Add the missing frames or confirm that the current implementation is the intended behaviour.
**Decision (2026-11-30, design):** Current behaviour confirmed as intended. No action for developers.

## ✅ Matches design and ECO

- Dialog width: Small 440 px, Large 576 px (sm) and 705 px (md and up), full screen on XSmall Large. The switch happens between 768 and 769 px.
- Dialog padding: 16 px below 640 px, 24 px from 640 px (639 → 16, 640 → 24).
- Dialog background `surface-raised-primary`, square corners, shadow equals `elevation-b-100` (0 16 24 rgba 0.1 and 0 0 1 rgba 0.05).
- Title: 20/24 from 769 px and 18/22 below, weight 600, letter-spacing 0, `text-primary`.
- Label (With label story): 14/14 from 769 px and 12/12 below, letter-spacing 0.56 / 0.48 px, uppercase, `text-secondary`, 8 px above the title.
- Body: 17/24 from 769 px and 16/22 below, letter-spacing 0.32 px, `text-secondary`, 8 px below the header.
- Header: gap 12 px, 2 px top padding on the text column, close icon 20 px (Material 300) in a 24×24 button.
- Footer: top padding 32 px from 769 px and 24 px below, gap 8 px, primary button fills the row.
- Button height: 40 px from 769 px and 32 px below. Label padding 4/8 px and 5/6 px respectively.
- Scrim `rgba(0,0,0,0.2)`.

Not matched for every property: button label letter-spacing (see MI1).

## Not tested

- Reflow at 320 px and 200 % zoom (WCAG 1.4.10, 1.4.4).
- `prefers-reduced-motion` and the open and close animations.
- Hover state of the buttons, backdrop click, very long titles and body text.
- Large story at 640–768 px by measurement (only the class `sm:w-[576px]` was read). The Large story was measured at 375 and 1024 px.
- The docs page content (props table, controls). Only the stories were reviewed.
