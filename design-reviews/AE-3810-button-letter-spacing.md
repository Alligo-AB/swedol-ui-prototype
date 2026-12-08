# Design review: Buttons, letter spacing (AE-3810)

**Page reviewed:** https://test-acceptance--67b6063b450f52d85d87d37f.chromatic.com/?path=/docs/components-buttons--docs
**Figma:** https://www.figma.com/design/42MgqJjV9vfplwQnrUB62r/ECO-Design-System?node-id=2007-68126
**Scope:** letter spacing in the button styling, as the ticket asks.
**Method:** computed styles of the Storybook stories at 320, 375, 639, 640, 700, 768, 769, 1024, 1280 and 1281px, compared with the Figma text layers. Medium, Small and XSmall were measured by changing the size class on the story button.

## Buttons

✅ No deviations. The button label letter spacing matches Figma in all four sizes on both breakpoint groups. The switch happens between 768px and 769px.

Button label (`.btn-val`), font size, line height and letter spacing:

| Size | Below 769px | 769px and wider |
|---|---|---|
| Large | 16px / 16px, 0.32px | 18px / 18px, 0.18px |
| Medium | 16px / 16px, 0.32px | 18px / 18px, 0.18px |
| Small | 14px / 14px, 0.42px | 16px / 16px, 0.48px |
| XSmall | 12px / 12px, 0.48px | 14px / 14px, 0.56px |

- All four sizes were checked in every variant story (Primary, Secondary, Blank, System, System toggled, Danger, Accent and the three Inverted ones) at 375, 700 and 1280px. Large also holds with icons, badges and full width.
- Weight 700, uppercase and Breuer Condensed are the same on all text buttons measured.
- Button heights match Figma: 48 / 40 / 32 / 32px below 769px and 56 / 48 / 40 / 32px from 769px.

## Notification banner (uses the Button component)

The banner overrides the Button component's values.

### 🟠 Major: MA1 – Notification banner buttons are 30px high instead of 32px
**Deviation:** The banner overrides the height of the Button component. It must use the values the Button component provides.  
**Should be:** `32px` (Button, XSmall, all breakpoints).  
**Currently:** `30px` at 375px and 1280px, from `.notification-banner-large__actions .btn-xs { height: 30px; }` and `.notification-banner-large__actions .md\:btn-xs { height: 30px; }`.  
**Suggestion:** Remove both rules.

### 🟢 Minor: MI1 – Notification banner sets its own button letter spacing
**Deviation:** The banner repeats the letter spacing instead of getting it from the Button component. The values are the same today, but later changes to Button will not reach the banner.  
**Should be:** No local rule. `.btn-xs` provides `0.48px`, and `0.56px` from 769px.  
**Currently:** `.notification-banner-large__actions .btn-val` sets `0.48px`, and `0.56px` from 769px.  
**Suggestion:** Remove both rules.

## Not tested

- Colours, spacing, hover, focus, disabled states and WCAG: outside the ticket scope.
- Buttons inside other components: in the Notification banner, Modal, Toast and E-Com Toast stories only the label size, letter spacing and button height were read (375px and 1280px). The Notification banner buttons were also compared on padding, border, line height and weight.
