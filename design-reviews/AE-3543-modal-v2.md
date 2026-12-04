# Design review, round 2: Modal (AE-3543)

**Page reviewed:** Storybook (Chromatic, test-acceptance), Components / Modal, stories Small, Large, With label and Destructive
**Design:** Figma ECO Design System, Notification / Modal `13377:48335`
**Motion and destructive behaviour:** ECO E-Com Modal rules (`eco-design-system/components/modal.html`)
**Method:** `getComputedStyle` at 375, 639, 640, 768, 769 and 1024 px for all four stories. Close, Esc and focus return tested in the Destructive story.

The round 1 items are fixed. One new Minor item (closing animation) and one question remain. No Critical or Major items.

## Follow-up on round 1 and the comments

- **MI1 button letter-spacing: fixed.** 0.48px from 769px and 0.42px below, in all four stories.
- **Q1 Primary or Destructive: fixed in the new Destructive story.** The button is Destructive (`#d90000`) and initial focus is on "Avbryt". See Q2 for the other stories.
- **"Danger" renamed to "Destructive" in `primaryVariant`: done.**
- **Padding at breakpoint Small: confirmed.** 24px on all sides at 640–768px, 16px below 640px. This matches Figma (`13377:48594`).
- **Open and close animation: added.** See MI2 for the closing timing.

## 🔴 Critical

None.

## 🟠 Major

None.

## 🟢 Minor

### MI2 – The modal closes with the same timing as it opens
**Deviation:** Open and close both use 200ms with `cubic-bezier(0.16, 0, 0.16, 1)`, for the panel and the backdrop.
**Should be:** Opening: 200ms (`duration-fast-4`), `ease-decelerate-emphasized`. This is correct today. Closing: 150ms (`duration-fast-3`), `ease-accelerate-generic` = `cubic-bezier(0.36, 0.09, 1, 0.58)`.
**Currently:** `modal-panel-out` and `modal-out` run for 200ms with the opening curve.
**Suggestion:** Change only duration and easing on the `data-[closing]` animations. The movement (48px and fade) is correct.

## ❓ To confirm

### Q2 – Primary "Ta bort" in the Small, Large and With label stories
**Deviation:** These three stories still delete a user with a Primary button, and initial focus is on the close (×) button.
**Should be:** By the ECO rule, deleting a user uses the Destructive variant with focus on "Avbryt".
**Currently:** `btn-primary`, focus on ×. The Destructive story is correct.
**Suggestion:** Either set `primaryVariant: "destructive"` in these stories, or change their example text to an action that is not destructive.

## ✅ Matches design and ECO

- Width: Small 440px; Large 576px at 640–768px and 705px from 769px. Small floats with 16px side margin below 640px. Large is full screen below 640px.
- Padding 16px below 640px and 24px from 640px.
- Button height 32px below 769px and 40px from 769px.
- Label text 14/14 below 769px and 16/16 from 769px.
- Closing with ×, "Avbryt", "Ta bort" and Esc runs the animation. Focus returns to "Open modal" (checked for "Avbryt", "Ta bort" and Esc).
- Reduced motion: the animations are switched off by `motion-reduce:animate-none`.

## Note on the ticket text

The ticket lists the sizes Small, Medium and Large. Figma and ECO have only Small and Large (Medium was removed from the design system). The implementation is correct. The ticket text could be updated. Round 1 did not mention this.

## Not tested

- Backdrop click.
- Page scroll behind the open modal, and very long content. `overflow` on the page is not locked.
- Reduced motion in a real system setting (only simulated).
- Reflow at 320px and 200% zoom.
- Hover states.
