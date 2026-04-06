# Batch 4: Overlay Components — Exact Specs

Extracted from Figma file `mN0VlXdyPJ8XLn5BOotiGm` (HB V2 App Components).
All values pulled via `get_design_context` with `disableCodeConnect: true`.

---

## 1. Modals

Modals are **container shells** — they define structure (header, body, footer) but the body content is an instance-swap slot. Three structural bases compose into two modal types.

### 1a. Base/Sheet/Navigation Header
**Node:** `29457:1238`

| Property | Value |
|---|---|
| Width | Full parent (373px in Figma frame) |
| Corner Radius | `$corner-top-right--large`, `$corner-top-left--large` (8px top corners) |
| Drag Indicator | 40 x 4px, `border-radius: 4px`, `background: #D1D1D6` (`color/background/NeutralSubtle`), centered, `padding: 10px 0` |
| Heading Layout | Height: 48px, `padding-left: 16px`, flex row, `gap: 4px`, items center, justify end |
| Heading Text | `font-size: 17.5px`, `font-weight: 700` (`Sofia Pro Bold`), `line-height: 24.5px`, `color: #211E22` (`color/label/Base`), centered absolute position |
| Dismiss Button | Minimal button variant, 68px wide, 48px min-width, 48x48 tap target, dismiss icon (`#4D4A4F`, `color/label/SecondaryIdle`) |
| Divider | 1px height, full width, `background: #D1D1D6` (`color/background/NeutralSubtle`) |
| Toggle Props | `showDragIndicator`, `showHeaderSection`, `showHeading`, `showDismissButton`, `showDivider` |

### 1b. Base/Sheet/Non-Sticky Heading
**Node:** `43957:1789`

| Property | Value |
|---|---|
| Width | 343px (body content width) |
| Padding | `padding-top: 8px`, `padding-bottom: 24px` |
| Font | `font-size: 27.126px`, `font-weight: 700` (`Sofia Pro Bold`), `line-height: 32.55px`, `color: #211E22` |
| Layout | Flex row, heading text fills available space (`flex: 1 0 0`) |

### 1c. Base/Sheet/Sticky Footer
**Node:** `43957:7821`

| Property | Value |
|---|---|
| Width | 375px (full sheet width) |
| Background | `#FFFFFF` (`color/surface/Base`) |
| Border Top | `1px solid #DFD6C2` (`color/background/NeutralSubtle` in footer context) |
| Padding | `padding: 16px 16px 24px 16px` |
| Layout | Flex row, `gap: 16px`, items center |
| Primary Action | Full-width Button component (primary variation), `height: 48px`, `border-radius: 50px`, `background: #7B189F`, `color: #FFFFFF`, `font-size: 16px`, `font-weight: 400` |
| Secondary Action | Full-width Button component (secondary variation), `height: 48px`, `border-radius: 50px`, `border: 1px solid #7B189F`, `color: #7B189F` |
| Toggle Props | `showSecondaryAction` |

### 1d. Bottom Sheet (Composed)
**Node:** `21651:3026`

| Property | Value |
|---|---|
| Container | Full viewport frame (375 x 812px for mobile) |
| Veil | `background: rgba(77, 74, 79, 0.5)` — `$veil-1000: #4D4A4F` at 50% opacity |
| Sheet | Anchored to bottom, `border-radius: 8px 8px 0 0`, `background: #FFFFFF` |
| Slot Structure | Navigation Header -> Body Content (instance swap) |
| No-Scroll Mode | Nav header hides divider and heading text; Non-Sticky Heading appears inside body content; body `overflow: hidden`, bottom padding 64px |
| Scroll Mode | Nav header shows heading text and divider; body `overflow-y: auto`, `padding-top: 16px` |
| Height Variants | "Below Max Height" = content-driven; "Max Height" = 740px (mobile) |
| Device Variants | Mobile (375px), Tablet iOS (704px centered modal, min 640 / max 983), Tablet Android (96% width, bottom-anchored) |
| Toggle Props | `device`, `height`, `modal`, `scroll`, `showHeadingText`, `swapContent` |

### 1e. Full Sheet (Composed)
**Node:** `43957:1856`

| Property | Value |
|---|---|
| Container | 375 x 812px, `background: #FFFFFF`, no veil |
| Structure | Status Bar (24px) -> Navigation Header (no drag indicator) -> Body Content -> Sticky Footer |
| Status Bar | 24px height, `font-family: Helvetica`, `font-size: 14px`, right-aligned "9:41" |
| No-Scroll Mode | Nav header hides heading/divider; Non-Sticky Heading in body; body flex column, `overflow: auto` |
| Scroll Mode | Nav header shows heading/divider; body `padding-top: 16px`, `overflow: auto` |
| Footer Space Holder | 88px transparent spacer to prevent content from hiding behind absolute-positioned sticky footer |
| Toggle Props | `scroll`, `showStickyFooter`, `swapContent` |

---

## 2. Banner
**Node:** `21950:4923`

| Property | Value |
|---|---|
| Width | 343px |
| Border Radius | 8px |
| Padding | 16px |
| Layout | Flex row, `gap: 12px` (icon to text), isolation context |
| Icon Size | 24 x 24px |
| Title Font | `font-size: 16px`, `font-weight: 700` (`Sofia Pro Bold`), `line-height: 24px` |
| Description Font | `font-size: 16px`, `font-weight: 400` (`Sofia Pro Regular`), `line-height: 24px` |
| Text Color | `#211E22` (`color/label/Base`) — all non-deprecated variations |
| Action Row | Flex row, `gap: 16px`, justify end, items center |
| Primary Button | `height: 32px`, `padding: 0 12px`, `border-radius: 50px`, `border: 1px solid #211E22`, `color: #211E22` |
| Secondary Link | `font-size: 16px`, `text-decoration: underline`, `color: #211E22` |
| Toggle Props | `showIcon`, `showTitle`, `showActions`, `showSecondaryAction` |

### Variation Backgrounds
| Variation | Background Token | Background Value | Icon |
|---|---|---|---|
| Muted | `color/background/InverseSubtle` | `#D1D1D6` | Information |
| Success | `color/background/PositiveSubtle` | `#B3DBB3` | Success |
| Error | `color/background/NegativeSubtle` | `#F8C4C4` | Alert |
| Warning | `color/background/WarningSubtle` | `#FFC494` | Warning |
| Important [DEPRECATED] | `color/background/Primary` | `#7B189F` | None (deprecated 1/10/25) |

---

## 3. Alert
**Node:** `21987:23949`

| Property | Value |
|---|---|
| Width | 375px |
| Background | `#FFFFFF` (`color/background/Base`) |
| Border Radius | 8px top corners only |
| Layout | Flex column, center-aligned |
| Bottom Padding | 32px |
| Image Slot | Full width, flex `1 0 0`, `overflow: hidden`, accepts Image component |
| Heading Font | `font-size: 27.126px`, `font-weight: 700`, `line-height: 32.55px`, `text-align: center`, `color: #211E22` |
| Details Font | `font-size: 16px`, `font-weight: 400`, `line-height: 24px`, `text-align: center`, `color: #211E22` |
| Titles Padding | `padding-top: 32px`, `padding-left/right: 32px` |
| Titles Gap | 8px between heading and details |
| Content Gap | 32px between titles block and actions block |
| Actions Gap | 8px between primary button and tertiary link |
| Primary Button | `height: 48px`, `padding: 0 32px`, `border-radius: 50px` |
| Standard Primary bg | `#7B189F` (`color/background/Primary`) |
| Destructive Primary bg | `#9B1000` (`color/background/Negative`) |
| Primary text | `#FFFFFF`, `font-size: 16px`, `font-weight: 400` |
| Tertiary Button | `height: 48px`, `padding: 0 32px`, `color: #7B189F`, `text-decoration: underline`, transparent bg |
| Toggle Props | `showImage`, `showDetails`, `showTertiaryButton`, `variation` (Standard / Destructive) |

---

## 4. Snackbar
**Node:** `22061:31888`

| Property | Value |
|---|---|
| Outer Frame | 342px wide, 64px height |
| Snackbar Content | `background: #211E22` (`color/background/InverseProminent`), `border-radius: 8px`, `padding: 8px 12px` |
| Layout | Flex row, `gap: 12px`, items center |
| Image/Icon Slot | 40 x 40px, `border-radius: 4px` (Small radius), wraps Image component |
| Content Layout | Flex row, `gap: 8px`, items center |
| Label Font | `font-size: 16px`, `font-weight: 400`, `line-height: 24px`, `color: #FFFFFF` |
| Secondary Action | `font-size: 16px`, `text-decoration: underline`, `color: #FFFFFF`, below label text |
| Action Link | `font-size: 16px`, `text-decoration: underline`, `color: #FFFFFF`, max-width 80px, right-aligned |
| Toggle Props | `showImageIcon`, `showAction`, `showSecondaryAction` |

---

## 5. Tooltip
**Node:** `21887:5314`

| Property | Value |
|---|---|
| Background | `#211E22` (`color/background/InverseProminent`) |
| Border Radius | 4px |
| Shadow | `0px 3px 6px 0px rgba(33, 30, 34, 0.2)` (`Shadows/$layer-20`) |
| Text Font | `font-size: 13px`, `font-weight: 400`, `line-height: 19.5px`, `color: #FFFFFF`, `text-align: center` |
| Default Padding | 16px |
| Condensed Padding | 8px |
| Caret Size | 20px dimension on the pointing axis |
| Caret Positions | Top, Bottom, Left, Right |
| Caret Alignments | Start, Center, End (horizontal axes) / Top, Center, Bottom (vertical axes) |
| Platform: iOS | Uses native iOS TipKit; background uses `backdrop-filter: blur(65px)` and mask-image for the balloon shape |
| Toggle Props | `platform`, `caretPosition`, `caretAlignment`, `spacingDensity`, `showCaret` |

---

## 6. Action Sheet
**Node:** `22067:11954`

| Property | Value |
|---|---|
| Width | 375px |
| Background | `#FFFFFF` (`color/background/TertiaryIdle`) |
| Row Height | 57px |
| Row Padding | 16px |
| Row Layout | Flex row, `gap: 12px`, items center |
| Row Border | `border-bottom: 1px solid #D1D1D6` (`color/border/Base`) |
| Icon Size | 24 x 24px |
| Icon Color | `#7B189F` (`color/label/Primary`) |
| Label Font | `font-size: 16px`, `font-weight: 400`, `line-height: 24px`, `color: #7B189F` |
| Cancel Row | Centered, 57px height, tertiary button with underline, `color: #7B189F` |
| Max Rows | 5 action rows + 1 cancel row |
| Toggle Props | `showRow2` through `showRow5` |

---

## 7. Loading Component
**Node:** `21530:3388`

| Property | Value |
|---|---|
| Layout | Flex column, center-aligned, `gap: 4px` |
| Background | Transparent (`color/background/BaseTransparent`) |

### Appearance: Custom (Wayfair Only)
| Property | Large | Small |
|---|---|---|
| Spinner Width | 37px | 20px |
| Spinner Content | Wayfair pinwheel mark (4 rotated lozenges) | Same, scaled |
| Label Font | `16px / 400 / 24px LH` | `13px / 400 / 19.5px LH` |

### Appearance: Native
| Platform | Large | Small |
|---|---|---|
| Android | Material circular spinner, 37 x 35.5px | 20 x 20px |
| iOS | 8-segment radial indicator, 37px | 20px, each segment at decreasing opacity (0.13 to 1.0) |

### Color Variants
| Color | Spinner Fill | Label Color |
|---|---|---|
| Primary | `#7B189F` | `#211E22` |
| White | `#FFFFFF` | `#FFFFFF` |
| Disabled | `#93939A` | `#93939A` |

### Toggle Props
`appearance`, `platform`, `size`, `color`, `showLabel`, `label`

---

## Shared Tokens Reference

### Colors Used Across Batch 4
| Token | Value | Usage |
|---|---|---|
| `color/label/Base` | `#211E22` | Primary text, banner text |
| `color/label/Inverse` | `#FFFFFF` | Text on dark surfaces |
| `color/label/Primary` | `#7B189F` | Action sheet labels, tertiary links |
| `color/label/SecondaryIdle` | `#4D4A4F` | Dismiss icon default |
| `color/label/Disabled` | `#93939A` | Disabled loading text |
| `color/background/Primary` | `#7B189F` | Alert standard CTA |
| `color/background/Negative` | `#9B1000` | Alert destructive CTA |
| `color/background/InverseProminent` | `#211E22` | Snackbar, tooltip bg |
| `color/background/NeutralSubtle` | `#D1D1D6` | Banner muted bg, drag indicator |
| `color/background/PositiveSubtle` | `#B3DBB3` | Banner success bg |
| `color/background/NegativeSubtle` | `#F8C4C4` | Banner error bg |
| `color/background/WarningSubtle` | `#FFC494` | Banner warning bg |
| `color/border/Base` | `#D1D1D6` | Action sheet row borders, dividers |
| `color/border/Secondary` | `#211E22` | Banner primary button border |
| `color/surface/Base` | `#FFFFFF` | Modal backgrounds, alert bg |
| `$veil-1000` | `#4D4A4F` @ 50% | Bottom sheet overlay veil |

### Typography Used
| Token | Size | Weight | Line Height | Usage |
|---|---|---|---|---|
| `$font-size--4000` | 27.126px | 700 | 32.55px | Non-sticky heading, alert heading |
| `$font-size--2000` | 17.5px | 700 | 24.5px | Nav header heading |
| `$font-size--1000` | 16px | 400 | 24px | Body text, labels, button labels |
| `$font-size--500` | 13px | 400 | 19.5px | Tooltip text, small loading label |
| `Utilities/Base - Bold` | 16px | 700 | 24px | Banner title |
| `Utilities/Link - Large` | 16px | 400/underline | 24px | Tertiary/secondary links |

### Shadows Used
| Token | Value | Usage |
|---|---|---|
| `Shadows/$layer-20` | `0px 3px 6px rgba(33,30,34,0.2)` | Tooltip |
| `elevation.sky` | `0px 7px 14px rgba(33,30,34,0.2)` | Modal sheets |
