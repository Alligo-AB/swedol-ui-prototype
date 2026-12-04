# Design re-review: Notification Banner (AE-3540), round 3

**Reviewed:** [Storybook UAT, Components / Notification Banner](https://test-acceptance--67b6063b450f52d85d87d37f.chromatic.com/?path=/docs/components-notification-banner--docs) (Playground, All Variants), 2026-11-30  
**Previous review:** round 2, Jira comment of 2026-11-19 (updated 2026-11-20). Ids below refer to it. The developers' replies of 2026-11-25 and 2026-11-27 are taken into account.  
**Method:** computed styles at 375, 640, 768, 769 and 1232 px; close animation sampled frame by frame; reduced motion simulated through `matchMedia`.

Thanks for the work and for the list of decisions. MA8, MI1, MI4, Q3 and N1 are now fixed, and W1, W5 and W6 are closed by decision. Two points remain for development: N2 and the `version` control (MA9). The token naming question (Q4) is still open.

## Status of the open points

| Id | Point | Status |
|---|---|---|
| MA8 | Inline link in the body | ✅ Fixed |
| MA9 | Storybook coverage | 🟡 Partly: width stories removed, `version` control still has no effect |
| MI1 | Button label letter-spacing | ✅ Fixed (banner-only override until the shared Buttons rule is updated) |
| MI4 | Link transition on ECO motion values | ✅ Fixed (values; tokens follow when they are in the package) |
| Q3 | Close animation with height collapse | ✅ Fixed in the story, see note |
| N1 | 24 px above links without buttons | ✅ Fixed |
| N2 | Emphasis options ignore the size | ❌ Not fixed |
| W1 | Focus after closing | ✅ Decided: the consuming page moves focus |
| W5 | Focus ring on coloured surfaces | ✅ Decided and implemented |
| W6 | Warning icon contrast | ✅ Accepted by the designer |
| Q4 | `--color-color-*` names | ❓ Open, platform question |

## Fixed in this round

- **MA8:** `bodyLinkLabel` renders an underlined inline link: 17/24 from 769 px, 16/22 below, same size as the body text. `{link}` in the body places it, for example "Change it in the {link} today." Without `{link}`, the link is added at the end.
- **MI1:** button labels have letter-spacing 0.56 px (14 px) from 769 px, and 0.48 px (12 px) at 375, 640 and 768 px.
- **MI4:** the link transition is 150 ms with `cubic-bezier(.35, 0, .35, 1)`, the values of `--duration-fast-3` and `--ease-standard`. They are written as literals until the motion tokens are in the token package.
- **Q3:** closing animates height, padding, margin and opacity together over 150 ms with `--ease-accelerate-generic`. Content below moves up smoothly, with no jump. With reduced motion, the banner is removed at once.
- **N1:** the footer has 24 px top padding when only links are shown, at 375, 640, 768 and 1232 px.

## Closed by decision

- **W1:** the banner does not move focus. It fires `n-dismissed`, which bubbles from the banner (checked), and the consuming page moves focus. This is a requirement for every site that uses the banner.
- **W5:** each Strong surface has its own focus colour: Informational, Success and Error use `surface-information-weaker`, and Warning uses `text-primary`. The rules are in the stylesheet. The rendered ring was not measured, because a scripted focus does not trigger `:focus-visible`.
- **W6:** the warning icon stays in `surface-warning-default` (#fac000), as accepted by the designer.

## Still open

### N2 – Emphasis options ignore the size (Minor, unchanged)
**Deviation:** options that do not exist for a size fall back to Weak without warning.  
**Should be:** status banners offer Strong, Weak and Weaker. Promotion offers Strong, Weak, Dark and Light.  
**Currently:** the `emphasis` control lists all five options for every size. Small with `Dark` or `Light` renders Informational Weak, and Promotion with `Weaker` renders Weak.  
**Suggestion:** limit the options by `size` in the argTypes, and in the component's prop type.

### MA9 – `version` control has no effect (Minor)
**Deviation:** the Mobile width and Tablet width stories are removed ✅, but the `version` control (Desktop, Tablet, Mobile) is still in Controls and changes nothing. Large is 188 px high at 1232 px with both Mobile and Desktop.  
**Suggestion:** remove the `version` control, and use the Storybook viewport toolbar to show the breakpoints.

### Q3 – Close animation lives in the story (note)
**Currently:** the reply says the close animation is in the Storybook story, so each consuming site must build the same behaviour.  
**Risk:** sites can end up with different closing behaviour, or none.  
**Suggestion:** move the close (height collapse, fade, reduced motion, `n-dismissed`) into the component, so every site gets it for free. If that is not possible, document it as a requirement next to W1.

### Q4 – Token names `--color-color-*` (open, platform question)
**Currently:** the component still uses the doubled prefix in about 90 places, for example `--color-color-surface-information-default`. The values match `tokens.json`.  
**Question to the platform owner:** is the doubled prefix intended, or a side effect of the token build?

## Still open: design

- **Small banner title:** it is a `<span>`, not a heading. Design decides whether the Small title should be a heading like on Large.
- **W7:** inverted link hover contrast (about 3.5:1) belongs to the Links module and its owner.
- **W8:** hover and focus frames for the banner itself (link and close button on each surface) are not in Figma yet. The designer will supply them.

## No regressions found

- **Small:** 40 px below 769 px, 48 px from 769 px.
- **Large:** icon 24 px at 375, 40 px at 768 and 48 px from 769 px.
- **Promotion:** 32 px below 769 px, 48 px from 769 px, no close button.
- The switch is exactly between 768 and 769 px.

## Not tested

- Colours and states of every status and emphasis combination again (all matched in round 2).
- The rendered focus rings on the Strong surfaces (only the CSS rules were read).
- A real `prefers-reduced-motion` setting: only simulated through `matchMedia`.
- Real pages, screen reader, 200% zoom, Tools brand.
