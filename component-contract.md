# Homebase Component Contract — Master Reference

**Source:** Figma HB V2 App Components (`mN0VlXdyPJ8XLn5BOotiGm`)
**Token Source:** Homebase Design Tokens — Wayfair Theme v1.0.0 (`hkVMVWSEoaomK8cwjQdXcF`)
**Icon Source:** Figma `8CakgJLcfA8z5hRrLcsW9H` (116 icons, all 24×24 viewBox)
**Font:** Sofia Pro primary, Poppins fallback for prototyping
**Version:** Consolidated April 2026

This is the single source of truth for Claude Code sessions building Wayfair app UI. It contains all design tokens, every component spec, composability rules, the icon library reference, and the dynamic block inventory.

---

# PART 1: DESIGN TOKENS

## 1.1 Color Tokens

### Primitive Brand
| Token | Value | Usage |
|---|---|---|
| `brand.core.primary` | `#7B189F` | Primary CTA fills, active tab items, links, star ratings, selected borders |
| `brand.core.hover` | `#893CAA` | Hover state for primary elements |
| `brand.core.active` | `#5C1277` | Pressed/active state for primary elements |
| `brand.sale.primary` | `#990E35` | Sale badge backgrounds, sale price text |
| `brand.sale.hover` | `#C4113F` | Hover for sale elements |
| `brand.sale.active` | `#790B33` | Pressed for sale elements |

### Primitive Neutrals
| Token | Value | Usage |
|---|---|---|
| `universal.white` | `#FFFFFF` | Primary background, CTA text on fills |
| `universal.black.80` | `#211E22` | Primary text. App's "black" (warm near-black, not #000) |
| `universal.black.60` | `#4D4A4F` | Subtle text, secondary labels |
| `universal.black.30` | `#93939A` | Disabled text, placeholders |
| `universal.black.20` | `#D1D1D6` | Borders, dividers, disabled borders |

### Primitive Functional
| Token | Value | Usage |
|---|---|---|
| `universal.green.primary` | `#245728` | Positive labels |
| `universal.green.hover` | `#247139` | Speed shipping label text |
| `universal.green.active` | `#234414` | Green active/pressed |
| `universal.green.subtle` | `#B3DBB3` | Positive subtle backgrounds |
| `universal.red.primary` | `#9B1000` | Negative/error labels |
| `universal.red.hover` | `#C90000` | Error hover |
| `universal.red.active` | `#6F2119` | Error pressed |
| `universal.red.subtle` | `#F8C4C4` | Negative subtle backgrounds |
| `universal.orange.primary` | `#BD5500` | Warning labels |
| `universal.orange.hover` | `#F06C00` | Warning hover |
| `universal.orange.active` | `#994500` | Warning pressed |
| `universal.orange.subtle` | `#FFC494` | Warning subtle backgrounds |

### Semantic — Surface & Background
| Token | Value | Usage |
|---|---|---|
| `surface.base` | `#FFFFFF` | Page background |
| `surface.inverse` | `#211E22` | Dark surface |
| `surface.neutralSubtle` | `#F5F5F5` | Subtle card backgrounds, disabled bg |
| `surface.primarySubtle` | `#F8F3FA` | Light purple tint surface |
| `background.base` | `#FFFFFF` | Base background |
| `background.baseTransparent` | `#FFFFFF` (transparent) | Transparent base |
| `background.inverseProminent` | `#211E22` | Snackbar, tooltip bg |
| `background.inverse` | `#4D4A4F` | Inverse backgrounds |
| `background.inverseSubtle` | `#D1D1D6` | Banner muted bg, drag indicator |
| `background.primary` | `#7B189F` | Primary button fills |
| `background.primarySubtle` | `#E5D1EC` | Deeper purple tint (Infobadge primary subtle) |
| `background.primaryIdle` | `#7B189F` | Primary idle fills |
| `background.primaryHover` | `#893CAA` | Primary hover fills |
| `background.primaryActive` | `#5C1277` | Primary active fills |
| `background.secondaryIdle` | `#FFFFFF` | Secondary button bg |
| `background.secondaryHover` | `#F8F3FA` | Secondary hover bg |
| `background.secondaryActive` | `#E5D1EC` | Secondary active bg |
| `background.tertiaryIdle` | `#FFFFFF` | Tertiary bg |
| `background.tertiaryHover` | `#F5F5F5` | Tertiary hover bg |
| `background.tertiaryActive` | `#D1D1D6` | Tertiary active bg |
| `background.neutral` | `#4D4A4F` | Neutral fill |
| `background.neutralSubtle` | `#D1D1D6` | Neutral subtle fill |
| `background.positive` | `#245728` | Positive fill |
| `background.positiveSubtle` | `#B3DBB3` | Positive subtle fill |
| `background.negative` | `#9B1000` | Negative/error fill |
| `background.negativeSubtle` | `#F8C4C4` | Negative subtle fill |
| `background.sale` | `#990E35` | Sale badge fills |
| `background.saleSubtle` | `#F2D0D9` | Sale subtle (light pink) |
| `background.warning` | `#BD5500` | Warning fill |
| `background.warningSubtle` | `#FFC494` | Warning subtle fill |
| `background.disabled` | `#93939A` | Disabled button fills |
| `background.disabledSubtle` | `#F5F5F5` | Disabled subtle fills |
| `background.speedShipping` | `#EDF7EC` | Speed delivery bg tint |
| `background.premiumShipping` | `#F8F3FA` | Premium shipping bg tint |

### Semantic — Labels
| Token | Value | Usage |
|---|---|---|
| `label.base` | `#211E22` | Primary text |
| `label.baseSubtle` | `#4D4A4F` | Secondary text (brand names, metadata) |
| `label.inverse` | `#FFFFFF` | Text on dark/filled backgrounds |
| `label.primary` | `#7B189F` | Purple text links, active states |
| `label.primaryIdle` | `#7B189F` | Primary idle labels |
| `label.primaryHover` | `#893CAA` | Primary hover labels |
| `label.primaryActive` | `#5C1277` | Primary active labels |
| `label.secondaryIdle` | `#4D4A4F` | Secondary idle labels |
| `label.secondaryHover` | `#893CAA` | Secondary hover labels |
| `label.secondaryActive` | `#5C1277` | Secondary active labels |
| `label.tertiaryIdle` | `#FFFFFF` | Tertiary idle labels |
| `label.sale` | `#990E35` | Sale price text |
| `label.positive` | `#245728` | Positive text |
| `label.speedShipping` | `#247139` | "FREE Fast Delivery" text |
| `label.premiumShipping` | `#7B189F` | Premium shipping text |
| `label.negative` | `#9B1000` | Error text |
| `label.warning` | `#BD5500` | Warning text |
| `label.disabled` | `#93939A` | Disabled text |

### Semantic — Borders
| Token | Value | Usage |
|---|---|---|
| `border.base` | `#D1D1D6` | Default card borders, dividers |
| `border.inverse` | `#FFFFFF` | Inverse borders |
| `border.primary` | `#7B189F` | Selected variant border, focused input |
| `border.primaryIdle` | `#7B189F` | Primary idle border |
| `border.primaryHover` | `#893CAA` | Primary hover border |
| `border.primaryActive` | `#5C1277` | Primary active border |
| `border.secondarySubtle` | `#777279` | Subtle secondary borders |
| `border.secondaryIdle` | `#4D4A4F` | Secondary button borders at rest |
| `border.secondaryHover` | `#893CAA` | Secondary hover border |
| `border.secondaryActive` | `#5C1277` | Secondary active border |
| `border.tertiaryIdle` | `#4D4A4F` | Tertiary idle border |
| `border.tertiaryIdleSubtle` | `#93939A` | Tertiary de-emphasized borders |
| `border.tertiaryHover` | `#646266` | Tertiary hover border |
| `border.tertiaryActive` | `#363438` | Tertiary active border |
| `border.positive` | `#245728` | Positive border |
| `border.negative` | `#9B1000` | Negative border |
| `border.warning` | `#BD5500` | Warning border |
| `border.disabled` | `#93939A` | Disabled border |

### Veils & Overlays
| Token | Value | Usage |
|---|---|---|
| `$veil-1000` | `rgba(77, 74, 79, 0.5)` | Bottom sheet overlay, image stepper bg |
| Active press overlay | `#211E22` at 20% opacity | Used on tappable elements |
| Overlay scrim | `rgba(255, 255, 255, 0.03)` | Image overlay |

## 1.2 Typography

### Font Stack
```
font-family: 'Sofia Pro', Poppins, -apple-system, BlinkMacSystemFont, sans-serif;
```

### Type Scale — Figma Component Values (Mobile App)
These are the actual values used in Figma components. They differ from the token file's clean values.

| Token | Size | Line Height | Weight | Usage |
|---|---|---|---|---|
| `$font-size--7000` | 40px | 48px (1.2) | 700 | Hero/marketing display |
| `$font-size--6000` | 32px | 38.4px (1.2) | 700 | Page titles |
| `$font-size--5000` | 28px | 33.6px (1.2) | 700 | Large display (rating number "4.1") |
| `$font-size--4000` | 27.126px | 32.55px | 700 | Page Title heading, non-sticky modal heading, alert heading |
| `$font-size--3500` | 21.88px | 28.44px | 700 | Section Title heading |
| `$font-size--2000` | 17.5px | 24.5px | 700 | Subsection Title heading, nav header heading |
| `$font-size--1000` | 16px | 24px | 400 | Body text (Paragraph), tab labels, accordion titles, button labels |
| `$font-size--1000-bold` | 16px | 24px | 700 | Bold body, banner title, subsection headers |
| `$font-size--500` | 13px | 19.5px | 400 | Caption text, tooltip text, small labels, validation text |
| `$font-size--500-bold` | 13px | 19.5px | 700 | Bold captions |
| `$font-size--tab` | 10px | — | 600 (Semi Bold) | iOS26 tab bar labels (selected) |

### Font Weights
| Token | Value |
|---|---|
| `fontWeight.regular` | 400 |
| `fontWeight.medium` | 500 |
| `fontWeight.semibold` | 600 |
| `fontWeight.bold` | 700 |

### Diagnostic: Token File vs. Figma Components
The token JSON has clean values (11, 14, 16, 20, 24, 28, 32, 40px). Figma components use fractional values (17.5, 21.88, 27.126px). The Figma values appear to use a modular scale (ratio ~1.25). When building components, use the Figma values from this contract, not the token JSON.

## 1.3 Spacing

| Token | Value | Usage |
|---|---|---|
| `spacing.500` | 4px | Tight stacking, between lines, between stars and count |
| `spacing.1000` | 8px | Default inline gap, icon-to-text |
| `spacing.1500` | 12px | Card gap in 2-col grids, chip gap |
| `spacing.2000` | 16px | Page margin L/R, card padding, vertical stacking |
| `spacing.2500` | 20px | Between sections within a block |
| `spacing.3000` | 24px | Section gap |
| `spacing.4000` | 32px | Large section gap |
| `spacing.5000` | 40px | Major page separation |
| `spacing.6000` | 48px | Hero spacing |

## 1.4 Border Radius

| Token | Value | Usage |
|---|---|---|
| `borderRadius.small` | 4px | Badges, flags, content card, image medium |
| `borderRadius.medium` | 8px | Product card images, card containers, image large, top-only corners |
| `borderRadius.large` | 12px | Homepage images, larger cards |
| `borderRadius.button` | 50px | Primary CTA pills, filter chips, tabs container, image round, image stepper, pills, search input |
| `borderRadius.round` | 9999px | Circular icon buttons, notification badge |

Note: In Figma components, `$border-radius--button` resolves to 50px (used for pills and circular forms). The token file says 8px for `borderRadius.button` (for card CTAs). These are two different tokens serving different purposes.

## 1.5 Stroke Weight

| Token | Value | Usage |
|---|---|---|
| `strokeWeight.small` | 1px | Card borders, dividers, outlined button borders |
| `strokeWeight.medium` | 2px | Selected variant borders, active tab indicator |
| `strokeWeight.large` | 3px | Focus indicator ring |

## 1.6 Elevation / Shadows

| Token | CSS | Usage |
|---|---|---|
| `elevation.low` | `0px 1px 2px 0px rgba(33,30,34,0.2)` | Card hover, minor floating elements, top nav icon buttons |
| `elevation.mid` (`$layer-20`) | `0px 3px 6px 0px rgba(33,30,34,0.2)` | Tooltip, sticky bars |
| `elevation.high` | `0px 5px 10px 0px rgba(33,30,34,0.2)` | Bottom sheets, popovers |
| `elevation.sky` | `0px 7px 14px 0px rgba(33,30,34,0.2)` | Modals, overlay panels |

Shadow color: `#211E22` at 20% opacity. Warm near-black, no cool-gray/blue shadows.

## 1.7 iOS Screen Dimensions

| Property | Value |
|---|---|
| Screen width | 393px (375px in some Figma frames) |
| Screen height | 852px (812px in some Figma frames) |
| Status bar | 59px (24px in Figma modal frames) |
| Tab bar | 83px |
| Nav bar | 44px |
| Safe area bottom | 34px (25px in iOS26 bottom nav) |
| Min tap target | 44px (48px in many components) |
| Usable viewport | ~666px (excluding chrome) |

---

# PART 2: COMPONENT SPECS

## Batch 1 — Atomic Components


### 2.1 Chip
**Node:** `22181:9664` · **Version:** v2.0.0

**Props:** `label` (string), `state` (Idle | Active | Disabled)

| Property | Value |
|---|---|
| Height | Auto (content-driven) |
| Padding | 2px top/bottom, 12px left, 2px right |
| Border Radius | 100px (pill) |
| Border | 1px solid (varies by state) |
| Gap (label to dismiss icon) | 0px |
| Font | Sofia Pro Regular, 16px/24px |
| Dismiss Icon | 24×24px, × glyph |

| State | Background | Border | Label Color |
|---|---|---|---|
| Idle | `#FFFFFF` | `#4D4A4F` | `#211E22` |
| Active | `#D1D1D6` | `#363438` | `#211E22` |
| Disabled | `#F5F5F5` | `#93939A` | `#93939A` |

Notes: Dismissible chip (always has × icon). Asymmetric padding: 12px left, 2px right.

---

### 2.2 Flag
**Node:** `21621:2787` · **Version:** v2.1.0

**Props:** `label` (string), `style` (Default | Primary | Sale | Blur (iOS Only) | Custom), `cornerRounding` (Top Right | Top Left | Bottom Right | Bottom Left)

| Property | Value |
|---|---|
| Padding | 4px all sides |
| Border Radius | 4px on specified corner only (others 0) |
| Font | Sofia Pro Regular, 13px/19.5px |
| Text Color | `#FFFFFF` for all styles |

| Style | Background |
|---|---|
| Default | `#4D4A4F` |
| Primary | `#7B189F` |
| Sale | `#990E35` |
| Blur (iOS Only) | `rgba(77, 74, 79, 0.5)` + `backdrop-blur: 5px` |
| Custom | `#211E22` |

Notes: Badge overlay for product images. Single-corner rounding sits flush against image edges.

---

### 2.3 Review Stars
**Node:** `21430:3860` · **Version:** v2.1.0

**Props:** `size` (Small | Large), `interactive` (boolean), `state` (Idle | Active | n/a), `labelPosition` (Right | Left), `labelSize` (Paragraph | Caption | n/a), `reviewQuantity` (string)

**Base Star:** `fill` (Full | Empty | Half), `color` (Black `#211E22` | Primary `#7B189F`)

| Size | Star Dimensions |
|---|---|
| Small | 16×16px |
| Large | 32×32px |

| Property | Value |
|---|---|
| Star gap | 4px |
| Star-to-label gap | 8px |
| Star row bottom padding | 2px |
| Label (Paragraph) | Sofia Pro Regular, 16px/24px |
| Label (Caption) | Sofia Pro Regular, 13px/19.5px |
| Label (Large rating) | Sofia Pro Bold, 27.126px/32.55px |
| Label color | `#211E22` |
| Interactive tap target | 48×48px |
| Active overlay | 20% opacity `#211E22` on full width |

Notes: Always 5 stars. Half-star uses clip path. Non-interactive = Black; interactive = Primary (purple).

---

### 2.4 Infobadge
**Node:** `21519:2813` · **Version:** v2.0.0

**Props:** `label` (string), `variation` (Primary | Neutral | Negative | Positive | Warning | Sale), `emphasis` (Subtle | Prominent)

| Property | Value |
|---|---|
| Padding | 2px top/bottom, 8px left/right |
| Border Radius | 2px |
| Font | Sofia Pro Regular, 13px/19.5px |

**Subtle (dark text on light bg):**

| Variation | Background | Label |
|---|---|---|
| Primary | `#E5D1EC` | `#211E22` |
| Neutral | `#D1D1D6` | `#211E22` |
| Negative | `#F8C4C4` | `#211E22` |
| Positive | `#B3DBB3` | `#211E22` |
| Warning | `#FFC494` | `#211E22` |
| Sale | `#F2D0D9` | `#211E22` |

**Prominent (white text on dark bg):**

| Variation | Background | Label |
|---|---|---|
| Primary | `#7B189F` | `#FFFFFF` |
| Neutral | `#4D4A4F` | `#FFFFFF` |
| Negative | `#9B1000` | `#FFFFFF` |
| Positive | `#245728` | `#FFFFFF` |
| Warning | `#BD5500` | `#FFFFFF` |
| Sale | `#990E35` | `#FFFFFF` |

---

### 2.5 Text Heading
**Node:** `21275:776` · **Version:** v1.3.0

**Props:** `heading` (string), `size` (Page Title | Section Title | Subsection Title), `alignment` (Left | Center | Right)

| Size | Font | Size/LH |
|---|---|---|
| Page Title | Sofia Pro Bold (700) | 27.126px / 32.55px |
| Section Title | Sofia Pro Bold (700) | 21.88px / 28.44px |
| Subsection Title | Sofia Pro Bold (700) | 17.5px / 24.5px |

Color: `#211E22` for all sizes.

---

### 2.6 Text Body
**Node:** `21258:1753` · **Version:** v1.3.0

**Props:** `text` (string), `size` (Paragraph | Caption), `color` (Label | Muted | Sale | Error | Success | White | Primary | Disabled), `fontStyle` (Regular | Bold | Italic), `alignment` (Left | Center | Right)

| Size | Regular | Bold | Italic |
|---|---|---|---|
| Paragraph | Regular 16px/24px | Bold 16px/24px | Italic 16px/24px |
| Caption | Regular 13px/19.5px | Bold 13px/19.5px | Italic 13px/19.5px |

| Color Prop | Value |
|---|---|
| Label | `#211E22` |
| Muted | `#4D4A4F` |
| Sale | `#990E35` |
| Error | `#9B1000` |
| Success | `#245728` |
| White | `#FFFFFF` |
| Primary | `#7B189F` |
| Disabled | `#93939A` |

---

### 2.7 Favorite Button
**Node:** `21683:30656` · **Version:** v1.0.0

**Props:** `selected` (boolean)

| Property | Value |
|---|---|
| Outer size | 32×32px |
| Tap target | 48×48px (centered) |
| Background | `#FFFFFF` at 90% opacity |
| Background radius | 50px (circle) |
| Icon size | 24×24px |
| Icon (unselected) | Heart outline, `#7B189F` |
| Icon (selected) | Heart filled, `#7B189F` |

Notes: Semi-transparent white bg for overlay on images. Uses Button/Tertiary internally.

---

## Batch 2 — Structural Components

### 2.8 Accordion
**Nodes:** `37486:1589` (base), `34133:1611` (composed)

**Props:** `expandedState` (Collapsed | Expanded), `hasDivider` (bool), `active` (bool), `showIcon` (bool), `leftElement` (Icon | Multi Select), `swapContent` (ReactNode)

| Property | Value |
|---|---|
| Container Width | Fills parent (343px default) |
| Title Row Height | 56px (16px vert padding × 2 + 24px LH) |
| Title Padding Left | 16px |
| Title Font | Sofia Pro Regular, 16px/24px, `#211E22` |
| Left Icon | 24×24px, 8px gap from title |
| Chevron Padding | 16px all sides |
| Chevron (Collapsed) | `chevronDown` path: `M 17 10.5 L 12 15.5 L 7 10.5` |
| Chevron (Expanded) | `chevronUp` path: `M 7.03 13.5 L 12.03 8.5 L 17.03 13.5` |
| Divider | 1px, `#D1D1D6`, 16px horizontal inset |
| Content Padding | 8px top, 16px L/R/bottom |
| Active Overlay | `#211E22` at 20%, full title row |
| Multi Select | Checkbox 20px, `#7B189F` fill, 1.5px border, 2px radius, 48px tap target |

**Slot:** `swapContent` is an instance swap placeholder accepting any child.

---

### 2.9 Content Card
**Node:** `30878:827`

**Props:** `emphasis` (Subtle | Prominent), `interactive` (bool), `size` (Default | Condensed), `state` (Idle | Active | n/a), `slot1`/`slot2`/`slot3` (bool), `slot1Content`/`slot2Content`/`slot3Content` (ReactNode)

| Property | Value |
|---|---|
| Border Radius | 4px |
| Subtle BG | `#FFFFFF`, 1px solid `#D1D1D6` |
| Prominent BG | `#F5F5F5`, no border |
| Default Padding | 24px all sides |
| Condensed Padding | 12px vertical, 24px horizontal |
| Slot Gap | 4px |
| Interactive Gap | 16px content-to-arrow |
| Arrow | `chevronRightFilled`: `M 9 17 L 14 12 L 9 7 L 9 17 Z`, `#4D4A4F` |
| Active Scale | 0.95× |
| Active Overlay | `#211E22` at 20% |

**Slots:** Condensed = `slot1` only. Default = all three. Each 48px default height.

---

### 2.10 Tabs
**Nodes:** `21728:28750` (segment), `21728:28821` (composed)

**Segment Props:** `label` (string), `selected` (bool)
**Tabs Props:** `resizing` (Fixed | Scrollable), `showTab3`/`showTab4`/`showTab5` (bool)

| Property | Value |
|---|---|
| Segment Height | 48px |
| Padding Top | 12px |
| Padding Horizontal | 16px |
| Background | `#FFFFFF` |
| Selected Border | 2px solid `#7B189F` (bottom) |
| Unselected Border | 1px solid `#D1D1D6` (bottom) |
| Selected Font | Sofia Pro Bold, 16px/24px, `#7B189F` |
| Unselected Font | Sofia Pro Regular, 16px/24px, `#4D4A4F` |
| Fixed Layout | `flex: 1 0 0` per segment |
| Scrollable Layout | `flex: 0 0 auto` |
| Container Radius | 50px |
| Segments | 2–5 (Tab 1+2 always visible) |

---

### 2.11 Carousel
**Node:** `21697:28628`

**Props:** `spacingSize` (Large | Small), `paddingLead` (bool), `showPeek` (bool), `showRow2`/`showRow3` (bool), `showRow1Column3–7` (bool per column), `swapRow{N}Column{M}Content` (ReactNode), `swapRow{N}PeekContent` (ReactNode)

| Property | Large | Small |
|---|---|---|
| Gap | 16px | 8px |
| Leading Padding | 16px | 8px |
| Peek Width | 200px | 32px |

| Property | Value |
|---|---|
| Container Height | 176px |
| Column Layout | `flex: 1 0 0` |
| Rows | 1–3 |
| Columns per Row | 2–7 + optional peek |

**Slots:** Every cell is an instance swap. Typical children: product cards, category thumbnails, promotion tiles.

---

### 2.12 Image
**Nodes:** `22180:137074` (base), `21318:13395` (composed)

**Props:** `borderRadius` (None | Small | Medium | Large | Round | Top Only), `showOverlay` (bool), `swapImage` (ReactNode)

| Radius Variant | Value |
|---|---|
| None | 0px |
| Small | 2px |
| Medium | 4px |
| Large | 8px |
| Round | 50px |
| Top Only | 8px top-left + top-right, 0px bottom |

| Property | Value |
|---|---|
| Default Size | 150×150px |
| Aspect Ratio | 1:1 |
| Overlay | `#211E22` at 3% opacity, z-index 2 |
| Image Fit | `object-fit: cover` |
| Overflow | hidden |

---

### 2.13 Image Stepper
**Nodes:** `27417:6633` (base), `27006:6680` (composed)

**Props:** `maxValue` (bool)

| Property | Value |
|---|---|
| Font | Sofia Pro Regular, 13px/19.5px |
| Text | `#FFFFFF` |
| Background | `rgba(77,74,79,0.5)` |
| Border Radius | 50px |
| Padding | 8px horizontal, 3px top, 1px bottom |
| Backdrop Filter | `blur(5px)` |
| Format | `{current}/{total}` or `{current}/99+` |

---

## Batch 3 — Input Components

### 2.14 Numeric Stepper
**Node:** `21650:2962` · **Version:** v2.0.0

**Props:** `state` (Idle | Active Input | Error | Disabled), `value` (No Min/Max | Minimum | Maximum | N/A), `showValidationText` (bool), `validationText` (string)

| Property | Value |
|---|---|
| Button Width | 48px |
| Button/Value Height | 32px |
| Value Field Width | 48px |
| Total Width | 144px |
| Minus Radius | 50px 0 0 50px |
| Plus Radius | 0 50px 50px 0 |
| Border Width | 1.5px |
| Icon Size | 24×24px |
| Value Font | Sofia Pro Regular, 16px/24px |
| Validation Font | Sofia Pro Regular, 13px/19.5px |

| State | Button BG | Button Border | Value Border | Value Text | Validation |
|---|---|---|---|---|---|
| Idle | `#FFFFFF` | `#777279` | `#777279` (top/bottom) | `#211E22` | `#211E22` |
| Active | `#FFFFFF` | `#777279` | `#5C1277` (all) | `#211E22` | `#211E22` |
| Error | `#FFFFFF` | `#777279` | `#9B1000` (all) | `#211E22` | `#9B1000` |
| Disabled | `#F5F5F5` | `#93939A` | `#93939A` (top/bottom) | `#93939A` | `#93939A` |

---

### 2.15 Search Input
**Node:** `22048:24850` · **Version:** v2.0

**Props:** `state` (Idle | Active), `hasUserInput` (bool), `placeholder` (string), `userInput` (string), `dismissIcon` (bool), `hasRightIcon` (bool), `showCursor` (bool)

| Property | Value |
|---|---|
| Height | 40px |
| Width | 320px (stretches) |
| Border Radius | 50px (pill) |
| Border Width | 1px |
| Padding Left | 16px |
| Icon Gap | 8px |
| Icon Size | 24×24px |
| Cursor | 2px × 18px, radius 2px |
| Font | Sofia Pro Regular, 16px/24px |

| Element | Idle | Active |
|---|---|---|
| Border | `#4D4A4F` | `#363438` |
| Placeholder | `#4D4A4F` | `#4D4A4F` |
| User Input | `#211E22` | `#211E22` |
| Search Icon | `#4D4A4F` | `#4D4A4F` |
| Camera Icon | `#7B189F` | — |
| Dismiss Icon | — | `#211E22` |

Icon behavior: Idle = search + camera. Active no input = search + cursor. Active with input = search + cursor + dismiss.

---

### 2.16 Single Select (Radio)
**Node:** `21282:1652` · **Version:** v1.2.0

**Props:** `state` (Idle | Active | Disabled), `selected` (bool)

| Property | Value |
|---|---|
| Control | 20×20px, radius 100px, border 1.5px |
| Tap Target | 48×48px |
| Inner Dot | 10×10px, radius 100px |

| State + Selected | Border | Dot | BG |
|---|---|---|---|
| Idle + Selected | `#7B189F` | `#7B189F` | transparent |
| Idle + Unselected | `#4D4A4F` | — | transparent |
| Active + Selected | `#5C1277` | `#5C1277` | `#211E22` @ 20% |
| Active + Unselected | `#363438` | — | `#211E22` @ 20% |
| Disabled + Selected | `#93939A` | `#93939A` | `#F5F5F5` |
| Disabled + Unselected | `#93939A` | — | `#F5F5F5` |

---

### 2.17 Multi Select (Checkbox)
**Nodes:** `21343:2052` (composed), `34184:923` (base) · **Version:** v2.0.0

**Props:** `state` (Idle | Active | Disabled), `status` (Selected | Unselected | Indeterminate), `platform` (iOS | Android)

| Property | Value |
|---|---|
| Control | 20×20px, radius 2px, border 1.5px |
| Tap Target | 48×48px |
| Checkmark Icon | 24×24px (overflows box, offset -2px) |
| Indeterminate Bar (Android) | 12×2px |

| State + Status | Background | Border | Icon |
|---|---|---|---|
| Idle + Selected | `#7B189F` | `#7B189F` | `#FFFFFF` |
| Idle + Unselected | transparent | `#4D4A4F` | — |
| Idle + Indeterminate | `#7B189F` | `#7B189F` | `#FFFFFF` |
| Disabled + Selected | `#93939A` | `#93939A` | `#FFFFFF` |
| Disabled + Unselected | `#F5F5F5` | `#93939A` | — |

---

### 2.18 Selectable
**Nodes:** `34364:1359` (composed), `34354:834` (base) · **Version:** v1.1.0

**Props:** `element` (Checkbox | Radio Button | Checkmark), `state` (Idle | Active | Disabled), `isSelected` (bool), `isBordered` (bool), `isAvailable` (bool), `resizing` (Hug Content | Fill Content)

| Property | Value |
|---|---|
| Padding | 16px all sides |
| Gap (control to content) | 16px |
| Border Radius | 4px |
| Border Width (bordered) | 1px |
| Label Font | Sofia Pro Regular, 16px/24px |
| Description Font | Sofia Pro Regular, 13px/19.5px |

| Element | Idle | Disabled | Unavailable |
|---|---|---|---|
| Border (bordered) | `#D1D1D6` | `#93939A` | `#93939A` |
| Border (selected) | `#7B189F` | `#93939A` | — |
| Background | `#FFFFFF` | `#F5F5F5` | opacity 0.5 |
| Label | `#211E22` | `#93939A` | `#211E22` |
| Description | `#4D4A4F` | `#93939A` | `#4D4A4F` |

---

### 2.19 Text Input
**Node:** `21308:21777` · **Version:** v2.2.0

**Props:** `state` (Idle | Active | Error | Disabled), `variation` (Regular | Display), `lines` (Single | Multi), `hasUserValue` (bool), `label` (string), `userValue` (string), `helperText` (string), `characterCounter` (string), `showHelperText` (bool), `showCharacterCount` (bool), `clearInput` (bool), `showIcon` (bool)

| Property | Value |
|---|---|
| Width | 300px default |
| Divider | 1px height |
| Top Padding (empty, Regular) | 20px |
| Top Padding (has value, Regular) | 4px |
| Content-to-divider gap | 4px |
| Icon Size | 24×24px, gap 8px |

| Element | Idle | Active | Error | Disabled |
|---|---|---|---|---|
| Label (floated) | `#4D4A4F` | `#4D4A4F` | `#9B1000` | `#93939A` |
| User Value | `#211E22` | `#211E22` | `#211E22` | `#93939A` |
| Divider | `#4D4A4F` | `#5C1277` | `#9B1000` | `#93939A` |
| Helper Text | `#4D4A4F` | `#4D4A4F` | `#9B1000` | `#93939A` |

Display variation: No floating label, top padding always 20px.

---

### 2.20 Pill
**Nodes:** `22181:9384` (composed), `31209:930` (base) · **Version:** v2.2.0

**Props:** `state` (Idle | Active | Disabled), `selected` (bool), `variation` (Single Select | Multiselect), `label` (string)

| Property | Value |
|---|---|
| Content Height | 28px |
| Padding | 10px vertical, 8px horizontal |
| Multiselect selected left padding | 0px (icon flush) |
| Border Radius | 50px |
| Border Width | 1.5px |
| Check Icon (multi, selected) | 24×24px |
| Font | Sofia Pro Regular, 16px/24px |

| State + Selected | Background | Border | Text | Check |
|---|---|---|---|---|
| Idle + Unselected | `#FFFFFF` | `#4D4A4F` | `#211E22` | — |
| Idle + Selected | `#7B189F` | `#7B189F` | `#FFFFFF` | `#FFFFFF` |
| Active + Unselected | `#D1D1D6` | `#363438` | `#211E22` | — |
| Active + Selected | `#5C1277` | `#5C1277` | `#FFFFFF` | `#FFFFFF` |
| Disabled + Unselected | `#FFFFFF` | `#F5F5F5` | `#93939A` | — |
| Disabled + Selected | `#F5F5F5` | `#F5F5F5` | `#93939A` | `#93939A` |

---

## Batch 4 — Overlay Components

### 2.21 Bottom Sheet (Modal)
**Node:** `21651:3026`

Composed from: Navigation Header (`29457:1238`), Non-Sticky Heading (`43957:1789`), Sticky Footer (`43957:7821`)

**Navigation Header:**

| Property | Value |
|---|---|
| Corner Radius | 8px top corners |
| Drag Indicator | 40×4px, radius 4px, `#D1D1D6`, padding 10px 0 |
| Heading | 48px height, Sofia Pro Bold 17.5px/24.5px, `#211E22`, centered |
| Dismiss Button | 68px wide, 48×48 tap target, dismiss icon `#4D4A4F` |
| Divider | 1px full width, `#D1D1D6` |

**Non-Sticky Heading:**

| Property | Value |
|---|---|
| Width | 343px |
| Padding | 8px top, 24px bottom |
| Font | Sofia Pro Bold, 27.126px/32.55px, `#211E22` |

**Sticky Footer:**

| Property | Value |
|---|---|
| Width | 375px |
| Background | `#FFFFFF` |
| Border Top | 1px solid `#DFD6C2` |
| Padding | 16px top, 16px L/R, 24px bottom |
| Primary Button | 48px height, radius 50px, `#7B189F` bg, `#FFFFFF` text |
| Secondary Button | 48px height, radius 50px, 1px solid `#7B189F`, `#7B189F` text |

**Bottom Sheet Composed:**

| Property | Value |
|---|---|
| Veil | `rgba(77, 74, 79, 0.5)` |
| Sheet | Bottom-anchored, 8px 8px 0 0 radius, white bg |
| Height | Content-driven or max 740px |
| Device | Mobile 375px, Tablet iOS 704px centered, Tablet Android 96% width |

### 2.22 Full Sheet (Modal)
**Node:** `43957:1856`

| Property | Value |
|---|---|
| Container | 375×812px, white bg, no veil |
| Structure | Status Bar → Nav Header → Body → Sticky Footer |
| Footer Spacer | 88px transparent to prevent content hiding |

---

### 2.23 Banner
**Node:** `21950:4923`

**Props:** `showIcon` (bool), `showTitle` (bool), `showActions` (bool), `showSecondaryAction` (bool)

| Property | Value |
|---|---|
| Width | 343px |
| Border Radius | 8px |
| Padding | 16px |
| Gap (icon to text) | 12px |
| Icon | 24×24px |
| Title | Sofia Pro Bold, 16px/24px, `#211E22` |
| Description | Sofia Pro Regular, 16px/24px, `#211E22` |
| Primary Button | 32px height, 12px padding, radius 50px, 1px solid `#211E22` |
| Secondary Link | 16px, underline, `#211E22` |

| Variation | Background |
|---|---|
| Muted | `#D1D1D6` |
| Success | `#B3DBB3` |
| Error | `#F8C4C4` |
| Warning | `#FFC494` |
| Important [DEPRECATED] | `#7B189F` |

---

### 2.24 Alert
**Node:** `21987:23949`

| Property | Value |
|---|---|
| Width | 375px |
| Background | `#FFFFFF` |
| Border Radius | 8px top corners |
| Bottom Padding | 32px |
| Heading | Sofia Pro Bold 27.126px/32.55px, centered, `#211E22` |
| Details | Sofia Pro Regular 16px/24px, centered, `#211E22` |
| Titles Padding | 32px top, 32px L/R |
| Titles Gap | 8px |
| Content-to-Actions Gap | 32px |
| Actions Gap | 8px |
| Standard CTA | `#7B189F`, 48px, radius 50px |
| Destructive CTA | `#9B1000`, 48px, radius 50px |
| Tertiary | underline, `#7B189F`, transparent bg |

---

### 2.25 Snackbar
**Node:** `22061:31888`

| Property | Value |
|---|---|
| Width | 342px |
| Height | 64px |
| Background | `#211E22`, radius 8px, padding 8px 12px |
| Image/Icon | 40×40px, radius 4px |
| Gap | 12px (icon to content), 8px (within content) |
| Label | Sofia Pro Regular 16px/24px, `#FFFFFF` |
| Action Link | underline, `#FFFFFF`, max-width 80px |

---

### 2.26 Tooltip
**Node:** `21887:5314`

| Property | Value |
|---|---|
| Background | `#211E22` |
| Border Radius | 4px |
| Shadow | `0px 3px 6px rgba(33,30,34,0.2)` |
| Text | Sofia Pro Regular, 13px/19.5px, `#FFFFFF`, centered |
| Default Padding | 16px |
| Condensed Padding | 8px |
| Caret Size | 20px on pointing axis |
| Caret Positions | Top, Bottom, Left, Right |
| iOS | `backdrop-filter: blur(65px)` + mask-image |

---

### 2.27 Action Sheet
**Node:** `22067:11954`

| Property | Value |
|---|---|
| Width | 375px |
| Background | `#FFFFFF` |
| Row Height | 57px |
| Row Padding | 16px |
| Row Gap | 12px |
| Row Border | 1px bottom solid `#D1D1D6` |
| Icon | 24×24px, `#7B189F` |
| Label | Sofia Pro Regular 16px/24px, `#7B189F` |
| Cancel Row | centered, 57px, tertiary underline, `#7B189F` |
| Max Rows | 5 action + 1 cancel |

---

### 2.28 Loading Component
**Node:** `21530:3388`

| Appearance | Large | Small |
|---|---|---|
| Custom (Wayfair) | 37px pinwheel, 16px/24px label | 20px pinwheel, 13px/19.5px label |
| Native Android | Material spinner 37×35.5px | 20×20px |
| Native iOS | 8-segment radial 37px | 20px |

| Color | Spinner | Label |
|---|---|---|
| Primary | `#7B189F` | `#211E22` |
| White | `#FFFFFF` | `#FFFFFF` |
| Disabled | `#93939A` | `#93939A` |

---

## Batch 5 — Navigation & Utility

### 2.29 Top Navigation Icon Button
**Node:** `22052:11019` · **Version:** v1.0

| Property | Value |
|---|---|
| Container | 48×48px |
| Background | Circular, `#FFFFFF`, `elevation.low` shadow |
| Icon | 24×24px, centered, `#4D4A4F` |
| Notification Badge | 22×22px, radius 100px, `#7B189F` bg, `#FFFFFF` text, Sofia Pro Regular 13px/19.5px |

---

### 2.30 Top Navigation Bar
**Node:** `22052:9628` · **Version:** v1.0

**Props:** `platform` (Android | iOS), `title` (string), `showBackButton` (bool), `showIconButton2`/`3` (bool)

| Property | iOS | Android |
|---|---|---|
| Background | `#FFFFFF` | `#FFFFFF` |
| Padding | 8px top, 12px bottom, 8px L, 72px R | 8px top, 12px bottom, 8px H |
| Title | Bold 16px/24px, centered | Bold 16px/24px, left-aligned |
| Back arrow | `arrowCTALeftIOS` (chevron) | `arrowCTALeftAndroidAndWeb` (arrow + line) |

---

### 2.31 (iOS26) Bottom Navigation
**Node:** `48486:854`

⚠ This uses Apple's iOS26 design language and conflicts with existing Homebase nav. Scope as platform override.

| Property | Value |
|---|---|
| Container | 402px |
| Background | Frosted glass pill, radius 296px, backdrop-blur 20px, `#F7F7F7` + white overlay |
| Tab Button | 72×54px |
| Icon Size | 30×30px (iOS26-specific icon set) |
| Selected Label | Sofia Pro Semi Bold 10px, `#7B189F` |
| Idle Label | Sofia Pro Regular 10px, `#404040` |
| Selection Indicator | Fill pill radius 100px, `#EDEDED` |
| Safe Area Bottom | 25px (vs. 34px in design primitives) |

---

### 2.32 Divider
**Node:** `21291:15204` · **Version:** v1.1.0

| Property | Value |
|---|---|
| Height | 1px |
| Color | `#D1D1D6` |
| Insets | None (0), Left (16px), Full (16px both) |

---

### 2.33 Drag Indicator
**Node:** `21461:4032` · **Version:** v1.0

| Variant | Dimensions |
|---|---|
| Horizontal/Small | 40×4px |
| Horizontal/Large | 80×4px |
| Vertical/Small | 4×40px |
| Vertical/Large | 4×80px |

Color: `#D1D1D6`, radius 4px.

---

### 2.34 Notification Badge
**Node:** `21872:4743` · **Version:** v1.0

| Property | Primary | White |
|---|---|---|
| Background | `#7B189F` | `#FFFFFF` |
| Text | `#FFFFFF` | `#211E22` |
| Font | Sofia Pro Regular 13px/19.5px | Same |
| Radius | 16px | 16px |
| Padding | 1px vert, 6px horiz | Same |
| Max Value | "99+" | Same |

---

### 2.35 Strikethrough
**Node:** `38048:154` · **Version:** v1.0.0

Fixed -45° angle, 1px bar `#93939A` + 1px white border, radius 50px.

| Dimension | Slash Height |
|---|---|
| 24px | 32px |
| 36px | 50px |
| 48px | 67px |
| 64px | 90px |
| 100px | 140px |
| 150px | 210px |

---

### 2.36 Text Action (Link)
**Node:** `27261:6934` · **Version:** v1.3.0

| Property | Paragraph | Caption |
|---|---|---|
| Font | Regular 16px/24px | Regular 13px/19.5px |
| Decoration | underline (always) | underline (always) |
| Primary color | `#7B189F` | Same |
| Label color | `#211E22` | Same |
| Disabled | `#93939A` | Same |
| Active overlay | 20% `#211E22` | Same |

---

### 2.37 Text Reveal
**Node:** `27481:6755` · **Version:** v1.0.0 · iOS only

| Property | Value |
|---|---|
| Width | 343px |
| Body Font | Sofia Pro Regular 16px/24px, `#211E22` |
| Toggle Link | `#211E22`, underline, absolute bottom-right |
| States | Collapsed ("More") / Expanded ("Less") |

---


## Button (Pre-existing)

Button was built before the batch system. Reference node: `22130:9817`.

**Props:** `variation` (primary | secondary | tertiary | destructive | positive), `state` (idle | active | loading | disabled), `size` (default | condensed), `label` (string), `showLeftIcon` (bool), `showRightIcon` (bool), `iconOnly` (bool), `fullWidth` (bool)

| Property | Value |
|---|---|
| Default Height | 48px |
| Condensed Height | 40px |
| Border Radius | 50px |
| Font | Sofia Pro Regular, 16px/24px |
| Icon Gap | 4px |

| Variation | Background | Border | Text |
|---|---|---|---|
| Primary | `#7B189F` | none | `#FFFFFF` |
| Primary (disabled) | `#93939A` | none | `#FFFFFF` |
| Secondary | `#FFFFFF` | 1px `#7B189F` | `#7B189F` |
| Tertiary | `#FFFFFF` | none | `#7B189F` (underline) |
| Destructive | `#9B1000` | none | `#FFFFFF` |
| Positive | `#245728` | none | `#FFFFFF` |

Active scale: 0.9×. Loading state shows spinner.

---

# PART 2B: CORE COMPONENTS (MOLECULES)

**Source:** Figma SF App Components Library (`jjLXa6QT9O4FD45VdekQwi`)
**Composed from:** Homebase Primitives documented in Part 2 above
**Font:** Sofia Pro primary, Poppins fallback for prototyping
**Version:** Consolidated April 2026

Core Components ("molecules") are composed from Homebase primitives (Part 2 "atoms") into reusable UI patterns for the Wayfair iOS app. They live in the SF App Components Library, prefixed with `🛍️`, and are organized by domain.

---

## Domain A: Discovery & Browse

### A.1 Collection Heading

**Node:** `20141:1899` · **Type:** SF App Sub-Component
**Surface:** Homepage, PLP, Category Landing

**Props:** `alignment` (Left | Center | Right), `hasTitle` (bool), `hasSubtitle` (bool), `hasCtaLink` (bool)

| Property | Value |
|---|---|
| Container Width | 343px (fills parent) |
| Title/Subtitle Gap | 4px (`spacing.500`) |
| Heading-to-CTA Gap | 4px (`spacing.500`) |
| Alignment | Controls text-align + flex alignment |

**Typography:**

| Element | Primitive | Font | Size/LH | Weight | Color |
|---|---|---|---|---|---|
| Title | TextHeading (Section Title) | Sofia Pro Bold | 21.88px / 28.44px | 700 | `#211E22` |
| Subtitle | TextBody (Paragraph) | Sofia Pro Regular | 16px / 24px | 400 | `#211E22` |

**CTA Slot:**

| Property | Value |
|---|---|
| Primitive Used | Button (Primary variation) |
| Height | 48px |
| Padding | 32px horizontal |
| Radius | 50px (pill) |
| Background | `#7B189F` |
| Label | Sofia Pro Regular, 16/24, `#FFFFFF` |

**Primitive Lockdowns:**
- TextHeading: `size=Section Title`, `alignment={alignment}` — locked to 21.88/28.44 Bold
- TextBody: `size=Paragraph`, `color=Label`, `alignment={alignment}` — locked to 16/24 Regular
- Button: `variation=Primary`, `state=Idle` — full primary CTA, no icon slots exposed

---

### A.2 Responsive Image Card

**Node:** `1381:98374` · **Type:** SF App Sub-Component
**Surface:** Homepage carousels, Category collections, Collection grids

**Props:** `textAlignment` (Left | Center | Right), `bgColor` (Default | White), `hasEyebrow` (bool), `hasTitle` (bool), `hasSubtitle` (bool)

| Property | Value |
|---|---|
| Default Width | 90px (flexible, fills carousel column) |
| Image Aspect | 1:1 (any aspect ratio supported) |
| Content Gap | 4px between all text elements |
| Bottom Padding (Default bg) | 4px |
| White BG Padding | 8px all sides |
| White BG Radius | 8px (`borderRadius.medium`) |

**Typography:**

| Element | Primitive | Font | Size/LH | Weight | Color |
|---|---|---|---|---|---|
| Eyebrow | TextBody (Paragraph, Muted) | Sofia Pro Regular | 16px / 24px | 400 | `#4D4A4F` |
| Title | TextBody (Paragraph, Bold) | Sofia Pro Bold | 16px / 24px | 700 | `#211E22` |
| Subtitle | TextBody (Paragraph) | Sofia Pro Regular | 16px / 24px | 400 | `#211E22` |

**Image Slot:**

| Property | Value |
|---|---|
| Primitive | Image (Fixed Aspect Ratio) |
| Border Radius | 12px (`borderRadius.large`) |
| Aspect Ratio | 1:1 default |
| Sizing | Fill width of card |
| Overlay | 3% opacity `#211E22` |

**Primitive Lockdowns:**
- Image: `borderRadius=Large` (12px), `showOverlay=true` — aspect ratio determined by parent
- TextBody (eyebrow): `size=Paragraph`, `color=Muted`, `fontStyle=Regular`
- TextBody (title): `size=Paragraph`, `color=Label`, `fontStyle=Bold`
- TextBody (subtitle): `size=Paragraph`, `color=Label`, `fontStyle=Regular`

---

### A.3 Compact Image Card

**Node:** `1381:99288` · **Type:** SF App Sub-Component
**Surface:** Category browsing, quick-access grids

**Props:** `textAlignment` (Left | Center | Right), `bgColor` (White | Transparent), `hasTitle` (bool), `hasSubtitle` (bool)

| Property | Value |
|---|---|
| Width (Left align) | 167px |
| Width (Center/Right) | 212px |
| Layout | Horizontal (image left, text right) |
| Image-to-Text Gap | 16px (`spacing.2000`) |
| Text Vertical Gap | 4px (`spacing.500`) |
| White BG Padding | 8px |
| White BG Radius | 8px (`borderRadius.medium`) |

**Image:** 64×64px fixed, `borderRadius=None`, no overlay.

**Typography:**

| Element | Primitive | Font | Size/LH | Weight | Color |
|---|---|---|---|---|---|
| Title | TextBody (Paragraph, Bold) | Sofia Pro Bold | 16px / 24px | 700 | `#211E22` |
| Subtitle | TextBody (Paragraph) | Sofia Pro Regular | 16px / 24px | 400 | `#211E22` |

**Primitive Lockdowns:**
- Image: `borderRadius=None`, fixed 64×64, no overlay
- TextBody (title): `size=Paragraph`, `color=Label`, `fontStyle=Bold`
- TextBody (subtitle): `size=Paragraph`, `color=Label`, `fontStyle=Regular`

---

### A.4 Collection Carousel (Sub-Component)

**Node:** `28813:20938` · **Type:** SF App Sub-Component
**Surface:** Homepage, Category landing

**Props:** `cardCount` (number of ResponsiveImageCards)

| Property | Value |
|---|---|
| Layout | Horizontal scroll |
| Card Gap | 16px (`spacing.2000`) |
| Container Width | Fills parent |
| Overflow | Hidden with scroll |
| Card Child | ResponsiveImageCard (hasEyebrow=false default) |

**Primitive Lockdowns:**
- Carousel: `spacingSize=Large` (16px gap), `paddingLead=true` (16px)
- ResponsiveImageCard: standard props, eyebrow typically hidden in carousel context

---

### A.5 Collection Grid (Sub-Component)

**Node:** `1381:100713` · **Type:** SF App Sub-Component
**Surface:** Homepage, Category landing

**Props:** `cardCount` (number of ResponsiveImageCards)

| Property | Value |
|---|---|
| Layout | 2-column CSS grid |
| Gap | 12px (`spacing.1500`) |
| Container Width | 343px (fills parent) |
| Card Child | ResponsiveImageCard (hasEyebrow=false default) |

---

### A.6 Collection (Composed)

**Node:** `1381:102248` · **Type:** SF App Component
**Surface:** Homepage, Category landing, PLP interstitial

**Props:** `layout` (Carousel | Grid), `hasHeading` (bool), plus all CollectionHeading props

| Property | Value |
|---|---|
| Container Width | 343px (fills parent) |
| Heading-to-Content Gap | 8px (`spacing.1000`) |
| Sub-components | CollectionHeading + (CollectionCarousel OR CollectionGrid) |

**Composition Structure:**
```
Collection
├── CollectionHeading (optional)
│   ├── TextHeading (Section Title)
│   ├── TextBody (Paragraph subtitle)
│   └── Button (Primary CTA, optional)
└── CollectionCarousel OR CollectionGrid
    └── ResponsiveImageCard × N
        ├── Image (Fixed Aspect Ratio, borderRadius=Large)
        ├── TextBody (eyebrow, optional)
        ├── TextBody (title, Bold)
        └── TextBody (subtitle)
```

---

### A.7 Collection Callout

**Node:** `5287:188458` · **Type:** SF App Component
**Surface:** Homepage, Category landing, PLP interstitial

**Props:** `orientation` (Vertical | Horizontal Middle | Horizontal Top), `hasIllustration` (bool), `heading` (bool), `subtitle` (bool), `link` (bool), `infoIcon` (bool), `illustration` (ReactNode, instance swap)

| Property | Value |
|---|---|
| Vertical Width | 150px |
| Horizontal Width | 230px |
| Illustration Size | 64×64px |
| Illustration-to-Content Gap | 16px (`spacing.2000`) |
| Heading-to-Subtitle Gap | 4px (`spacing.500`) |
| Text Block-to-Link Gap | 12px (`spacing.1500`) |
| Link-to-Icon Gap | 12px (`spacing.1500`) |

**Typography:**

| Element | Primitive | Font | Size/LH | Weight | Color |
|---|---|---|---|---|---|
| Heading | TextHeading (Subsection Title) | Sofia Pro Bold | 17.5px / 24.5px | 700 | `#211E22` |
| Subtitle | TextBody (Paragraph) | Sofia Pro Regular | 16px / 24px | 400 | `#211E22` |
| Link | TextLink | Sofia Pro Regular | 16px / 20px | 400 | `#7B189F` underline |

**Icon Slot:** Information icon, 24×24px, `#4D4A4F`, strokeWidth 1.5px.
**Illustration Slot:** Instance swap accepting any WF Accent Illustration (64px default).

**Primitive Lockdowns:**
- TextHeading: `size=Subsection Title` (17.5/24.5 Bold)
- TextBody: `size=Paragraph`, `color=Label`
- TextLink: `color=Primary` (#7B189F), `textDecoration=underline`
- Icon (Information): `property1=Default`, fixed 24×24, `#4D4A4F`
- Illustration: slot accepts any WF Accent Illustration instance

---

### A.8 Listing Card Vertical

**Node:** `20608:63917` · **Type:** SF App Component (Molecule)
**Surface:** PLP, Homepage carousels, Collection grids — the most-used commerce card

**Props:**

| Prop | Type | Default | Description |
|---|---|---|---|
| `config` | `Browse \| Full \| None` | `Browse` | Controls which sub-blocks render |
| `showSelectedChoices` | bool | false | Show color/size/material values |
| `showSponsoredText` | bool | false | Show "Sponsored" label |
| `children` | ReactNode | null | Custom slot content (None config) |

**Config Modes:**
- **Browse** (standard PLP): Available Choices, Product Name, Manufacturer Name, Pricing, Review Stars, Shipping Widget, Add to Cart Button. Optional: Selected Choices, Sponsored Text.
- **Full** (expanded): Everything in Browse plus Selected Choices, full Pricing (sale, bulk, open box, flash deal), Inventory Widget, full Shipping Widget (premium + speed), Sponsored Text, Current Item Badge, Add to Cart Button.
- **None** (slot-based): Image only, with a dashed placeholder showing allowed sub-components.

**Layout:**

| Property | Value |
|---|---|
| Width | 164px (flex: 1 0 0 in grid context) |
| Sub-block gap | 6px |
| Image container | 164×164px, borderRadius 8px |
| Font stack | Sofia Pro Regular / Poppins fallback |

**Sub-block order is fixed:** Available Choices → Product Name → Manufacturer Name → Selected Choices → Pricing → Review Stars → Inventory → Shipping → Sponsored → Current Item Badge → ATC. This order cannot be rearranged.

**Primitives Used & Lockdowns:**

| Subcomponent | Primitive(s) | Locked Props |
|---|---|---|
| Listing Card Image | Image (`borderRadius=medium` 8px), Flag (bottom-left flush, `borderRadius: 0 4px 0 8px`), Favorite Button (top-right, 8px inset) | Image 1:1 aspect, overflow hidden |
| Available Choices | TextBody (Caption) | 13px/19.5px Regular, color=baseSubtle, format: `{X} Colors, {X} Sizes` |
| Product Name | TextBody (Paragraph) | 16px/24px Regular, color=base, 2-line max with ellipsis |
| Manufacturer Name | TextBody (Caption) | 13px/19.5px Regular, color=baseSubtle |
| Selected Choices | TextBody (Caption) | 13px/19.5px Regular, color=baseSubtle, comma-separated |
| Listing Pricing | Custom (see Domain D: Pricing) | Price: Bold 17.5px/20px. Default=base, Sale=#990E35. Previous: 13px strikethrough baseSubtle. Flash deal uses Infobadge (sale, prominent). Gap: 4px |
| Review Stars | ReviewStars | size=Small (16px), interactive=false, color=Black, labelPosition=Right, labelSize=Caption, star gap=4px, star-to-label gap=8px |
| Shipping Widget | TextBody (Bold 13px for badges) | Speed: bg=#EDF7EC text=#247139. Premium: bg=#F8F3FA text=#7B189F. Height: 20px. Est arrival: 13px Regular base |
| Sponsored Text | TextBody (Caption) | 13px/19.5px Regular, color=baseSubtle |
| Current Item Badge | Infobadge | variation=primary, emphasis=subtle (bg=#E5D1EC, text=#211E22, radius=4px) |
| Add to Cart Button | Button | variation=secondary, treatment=condensed (32px height), fullWidth, border=1px #7B189F, text=#7B189F, radius=50px |
| Best Value Stamp | Custom (SVG badge) | Positioned absolute top-left, padding=8px, 32px for Small, 70px for Large |

---

### A.9 Listing Card Horizontal

**Node:** `30742:1760` · **Type:** SF App Component (Molecule)
**Surface:** Search results, single-column layouts

**Props:**

| Prop | Type | Default | Description |
|---|---|---|---|
| `config` | `Browse \| None` | `Browse` | Controls sub-block rendering |
| `ratio` | `1:1 \| 1:2` | `1:1` | Column ratio between zones |
| `showSelectedChoices` | bool | true | Show choice values in Zone B |
| `showSponsoredText` | bool | true | Show sponsored label |
| `showInventoryWidget` | bool | false | Show inventory status badge |
| `showZoneC` | bool | false | Show bottom slot |
| `zoneA` / `zoneB` / `zoneC` | ReactNode | null | Custom slot content |

**Layout:** Width: 312px. Three zones:
- Zone A (left): Image + Available Choices
- Zone B (right): All text metadata, pricing, shipping, ATC
- Zone C (bottom, optional): Full-width supplemental slot
- Gap between Zone A and B: 8px. Sub-block gap within zones: 6px.

**Note:** The 1:2 ratio variant cannot be accurately built in Figma's current auto-layout. Workaround: detach a 1:1 instance and manually set the column flex ratios.

**Vertical vs. Horizontal Comparison:**

| Aspect | Vertical | Horizontal |
|---|---|---|
| Dimensions | 164px wide | 312px wide |
| Image/Text | Stacked vertically | Side-by-side (Zone A / Zone B) |
| Grid usage | 2-column grid, 12px gap | Single-column or search results |

---

### A.10 Listing Best Value Stamp

**Node:** `29878:104690` · **Type:** SF App Component
**Surface:** PLP listing cards, PDP media tray

**Props:** `size` (Small | Large), `language` (N/A | English | French)

| Size | Dimensions | Usage |
|---|---|---|
| Small | 32×32px | PLP listing card overlay |
| Large | 70×70px | PDP media tray |

Placement: Absolute top-left in image container, 8px padding. Raster badge asset (PNG) using `brand.core.primary` (#7B189F) circular background with white checkmark. Three variants: Small (icon-only), Large English ("Wayfair Verified"), Large French ("Certifié par Wayfair").

---

### A.11 Listing Collection CTA

**Node:** `21465:43926` · **Type:** SF App Sub-Component (Shared)
**Surface:** Collection headers, Collection footers

**Props:** `location` (Header | Footer)

| Variant | Primitive | Spec |
|---|---|---|
| Header | TextAction | 16px/24px Regular, color=#7B189F, underline. Default: "See all" |
| Footer | Button (Secondary) | 48px height, radius=50px, border=1px #7B189F, text=#7B189F. Default: "See all" |

Convention: Header CTAs are text links (right-aligned). Footer CTAs are secondary buttons (centered).

---

### A.12 Listing Collection Carousel

**Node:** `14577:20318` · **Type:** SF App Component
**Surface:** Homepage, PLP interstitial, Category landing
**Container widths:** 375px, 800px, 1440px

Horizontal scroll layout for listing cards with swappable header pattern.

**Props:**

| Prop | Type | Values |
|---|---|---|
| `containerWidth` | enum | 375px, 800px, 1440px |
| `header` | enum | Top, Inline Scroll |
| `showHeader` | bool | true (default) |

**Composition Structure:**
```
Listing Collection Carousel
├── Header (swappable)
│   ├── Top Header (sits above card row)
│   └── Inline Fixed Scroll Header (scrolls alongside cards)
└── Content (horizontal scroll)
    └── Card Row (flex row, gap 16px, paddingLeft 16px)
        └── Listing Card Vertical × N (flex 1 0 0)
```

**Subcomponent: Top Header** (`28460:73563`)

| Property | Value |
|---|---|
| Layout | Flex row, gap 16px, align-items flex-end |
| Padding | 0 16px (page margin) |
| Title | TextHeading Section (21.88px/28.44px Bold, #211E22) |
| Subtitle | TextBody Paragraph (16px/20px Regular, #211E22), optional |
| Sponsored | TextBody Caption (13px/19.5px Regular, #4D4A4F), optional |
| CTA | TextAction "See all" (16px/24px Regular, #7B189F, underline) |

**Props:** `showSubtitle` (bool), `showSponsored` (bool)

**Subcomponent: Inline Fixed Scroll Header** (`28460:121139`)

Vertically-oriented header card that scrolls alongside the Card Row. Height: 380px fixed.

| Property | Value |
|---|---|
| Layout | Flex column, gap 16px |
| Background | None (transparent), Light Gray (#F5F5F5, borderRadius 8px), Light Brand (#F8F3FA, borderRadius 8px) |
| Padding | 16px (when background), 0 16px 0 0 (no background) |

**Props:** `backgroundColor` (None | Light Gray | Light Brand), `horizontalAlignment` (Left | Center), `verticalAlignment` (Center | Top | Bottom), `showCta` (bool), `showImage` (bool), `showSubtitle` (bool), `showSponsored` (bool), `swapImage` (ReactNode)

**Inline Header Image** (`28460:121150`): Max 140×70px, 8px padding. Logo or badge via instance swap.

**Card Row** (`28501:80903`): Flex row, gap 16px, leading padding 16px, horizontal scroll. Card width 164px (mobile), flexible at larger breakpoints.

**Primitives Used:**

| Primitive | Props Locked | Notes |
|---|---|---|
| TextHeading | size=Section (21.88px/28.44px Bold) | Title in both header variants |
| TextBody | size=Paragraph (16px/24px Regular) | Subtitle; size=Caption for Sponsored |
| TextAction | size=Paragraph, color=label.primary | "See all" CTA, underline |
| Flag | style=Sale, cornerRounding=Top Right | On listing card images |
| Image | borderRadius=Medium (8px) | Product images |
| FavoriteButton | selected=false | Top-right of each card image |
| ReviewStars | size=Small, interactive=false | Below pricing in each card |

---

### A.13 Listing Collection Condensed Grid Display

**Node:** `28158:15695` · **Type:** SF App Component
**Surface:** Homepage, Category landing

2×2 image-only grid of listing cards with optional title section. Tapping the title arrow opens a CTA Overlay (Bottom Sheet).

**Props:** `titleSectionVPosition` (top | bottom), `title` (bool), `subtitle` (bool)

**Layout:**
```
Condensed Grid Display (343px wide)
├── Title Section (top or bottom)
│   ├── Title + Arrow CTA Right icon (flex row, gap 2px)
│   └── Subtitle (TextBody Paragraph)
└── Grid (flex wrap, gap 2px, borderRadius 8px, overflow hidden)
    ├── Row 1: Card × 2 (flex 1 0 0, min-w 215px)
    └── Row 2: Card × 2 (flex 1 0 0, min-w 215px)
```

**CTA Overlay (Bottom Sheet)** (`28875:152835`): Only for Condensed Grid. Opens as Bottom Sheet (812px height, top corners 8px radius) containing a full Listing Collection Grid.

| Property | Value |
|---|---|
| Veil | rgba(77, 74, 79, 0.5) |
| Drag Indicator | 40×4px, #D1D1D6, borderRadius 4px, 10px vertical padding |
| Dismiss | Button/Tertiary with dismiss icon, 48px tap target |
| Heading | TextHeading Page (27.126px/32.55px Bold), 8px top / 24px bottom padding |
| Body Content | Listing Collection Grid (2-col, gap 16px, scrollable) |

**Primitives Used:**

| Primitive | Props Locked |
|---|---|
| TextHeading | size=Section (21.88px/28.44px Bold) |
| TextBody | size=Paragraph (16px/24px Regular) |
| Image | borderRadius=Medium (8px) |
| Flag | style=Sale |
| FavoriteButton | selected=false |
| Arrow CTA Right (icon) | 24×24, #211E22 |

---

### A.14 Condensed Grid Set

**Node:** `28251:88386` · **Type:** SF App Component
**Surface:** Homepage, Category landing

**Props:** `title` (bool, default true), `vAlignment` (top | bottom)

| Property | Value |
|---|---|
| Width | 200-480px (responsive), default 396px |
| Horizontal padding | `var(--wrapperwidth, 18.75px)` |
| Columns gap | `var(--condensedgridset/columnsgap, 32px)` |
| Title-to-grid gap | top=8px, bottom=24px |
| Grid gap | 2px (tight mosaic) |
| Grid radius | 8px (wrapping container) |
| Grid rows | 2 (2×2 layout) |
| Min grid width | 215px per row |

Each grid cell contains a Listing Card Vertical (config=None) showing only the image. The parent adds:
- Title Section: TextHeading (Section Title, 21.88px Bold) + Arrow CTA Right icon + TextBody subtitle
- Grid: 2×2 mosaic of listing card images

---

### A.15 Listing Collection Grid

**Node:** `20659:164457` · **Type:** SF App Component (Page-level container)
**Surface:** PLP, Category landing

2-column product grid composing section heading, Listing Collection CTA, and Listing Card Vertical instances.

| Property | Value |
|---|---|
| Grid columns | 2 |
| Grid gap | 12px (`spacing.1500`) |
| Page margin | 16px (`spacing.2000`) |
| Heading-to-grid gap | 16px |

**CTA Overlay** (`26031:87606`): Dark veil overlay on a grid cell showing "See all" as a clickable link when grid has more items than displayed.

| Property | Value |
|---|---|
| Veil | rgba(33,30,34,0.5) |
| Text | 16px Bold, white, underline |
| Placement | Replaces last grid cell |

---

### A.16 Sponsored

**Node:** `29701:90305` · **Type:** SF App Sub-Component
**Surface:** Listing Collection headers, Listing Cards (FTC disclosure)

A micro-molecule — single TextBody primitive with all props locked.

| Property | Value |
|---|---|
| Primitive | TextBody |
| Font | Sofia Pro Regular 13px/19.5px |
| Color | #4D4A4F (`label.baseSubtle`) |
| Content | "Sponsored" (string literal) |
| Layout | Inline, no padding, no background |

Usage contexts: Inside Listing Collection Top Header (below subtitle), Inline Fixed Scroll Header (bottom-positioned), Listing Card Vertical (below shipping widget, optional).

---

### A.17 Editorial Media (Sub-Component)

**Node:** `24442:4744` · **Type:** SF Web Sub-Component
**Surface:** Homepage, Category landing, Marketing pages

**Props:** `type` (Image | Video — Image only in scope)

| Property | Value |
|---|---|
| Container | Fills parent width |
| Image Primitive | Image with `borderRadius=Medium` (8px) |
| Image Fit | `object-fit: cover` |

**Primitive Lockdowns:** Image: `borderRadius=Medium` (8px), `showOverlay=false`

---

### A.18 Editorial Text (Sub-Component)

**Node:** `24442:4750` · **Type:** SF Web Sub-Component
**Surface:** Homepage, Category landing, Marketing pages

**Props:** `eyebrowTitle` (string), `title` (string), `subtitle` (string), `ctaText` (string), `centered` (bool, mobile only)

| Property | Value |
|---|---|
| Max Width | 382px |
| Text Block Gap (desktop) | 16px |
| Title-to-Subtitle Gap (desktop) | 8px |
| Text-to-CTA Gap (desktop) | 24px |
| Text-to-CTA Gap (mobile) | 4px |

**Typography:**

| Element | Desktop | Mobile | Color |
|---|---|---|---|
| Eyebrow | 16px / 24px Regular | 16px / 24px Regular | `#4D4A4F` |
| Title | 25px / 36px Bold | 21.88px / 28.44px Bold | `#211E22` |
| Subtitle | 16px / 24px Regular | 16px / 24px Regular | `#211E22` |
| CTA Button | Standard primary | Standard primary | `#7B189F` bg, `#FFFFFF` text |

**Primitive Lockdowns:**
- TextBody (eyebrow): `size=Paragraph`, `color=Muted`, locked to Regular
- TextHeading (title): desktop uses custom 25/36 size; mobile uses `size=Section Title` (21.88/28.44)
- TextBody (subtitle): `size=Paragraph`, `color=Label`
- Button (CTA): `variation=Primary`, `state=Idle`

---

### A.19 Editorial (Composed)

**Node:** `24442:4825` · **Type:** SF App/Web Component
**Surface:** Homepage, Category landing, Marketing pages

**Props:** `device` (≤959 | ≥960), `mediaPosition` (Top mobile only | Left-side | Right-side), `mediaRatio` (1/2 | 2/3 | 3/4 | Mobile), `wrapper` (Default | Full Bleed)

| Property | Mobile (≤959) | Desktop (≥960) |
|---|---|---|
| Default Width | 375px | 1440px |
| Min Width | 320px | 960px |
| Max Width | 959px | 1780px |
| Default Margin | 11.25px | 72px |
| Full Bleed Margin | 0px | 0px (one side) |

**Media Ratios (Desktop):** 1/2 = 648px, 2/3 = 864px, 3/4 = 972px (on default 1296px content).

**Composition Structure:**
```
Editorial
├── EditorialMedia
│   └── Image (borderRadius=Medium)
└── EditorialText
    ├── TextBody (eyebrow, Muted)
    ├── TextHeading (title)
    ├── TextBody (subtitle)
    └── Button (Primary CTA)
```

**Responsive:** Mobile: `mediaPosition=Top` only, media stacks above text, text centered. Desktop: `mediaPosition=Left|Right`, side-by-side. Full Bleed removes margin on the media side.

---

### A.20 Customer Photos Carousel

**Node:** `12586:78938` · **Type:** SF App Component
**Surface:** PDP (customer photos section)

**Props:** `showImage6`–`showImage9` (bool × 4)

| Property | Value |
|---|---|
| Image Size | 148×148px (fixed) |
| Image Radius | 0px (`borderRadius.none`) |
| Gap | 8px (`spacing.1000`) |
| Layout | Horizontal scroll |
| Default Count | 5 images (4 visible + peek) |
| Max Count | 9 images (toggle 6–9) |

**Primitive Lockdowns:** Image: `borderRadius=None`, 148×148 fixed, `showOverlay=false`. Uses Carousel primitive with `spacingSize=Small` (8px gap).

---

### A.21 Media Tray Carousel

**Node:** `2668:320209` · **Type:** SF App Component
**Surface:** PDP (hero image carousel)

Full-width horizontal carousel of image slots. No text primitives.

**Props:** `showImage5`–`showImage8` (bool × 4)

| Property | Value |
|---|---|
| Slot Size | 375 × 375px (screen width, 1:1) |
| Default Slot Count | 4 (always visible) |
| Max Slot Count | 8 (showImage5-8 toggles) |
| Layout | Flex row, horizontal scroll |
| Navigation | Swipe (native) + dot indicators |
| Slot Content | Instance swap — accepts any child component |

---

## Domain B: Product Detail (PDP)

### B.1 Listing Title

**Node:** `12184:24555` · **Type:** SF App Component (Molecule)
**Surface:** PDP

**Props:** `property` (Default)

| Property | Value |
|---|---|
| Width | 343px |
| Gap | 4px (`spacing.500`) |
| Product Title | TextHeading subsection (17.5px/24.5px Bold), left-aligned |
| Brand Line | "By " + TextAction (underline, 16px, `#211E22`) |

**Primitive Lockdowns:** Brand name is always an underlined link. Title uses subsection weight (not section or page). No color variants.

---

### B.2 Contact Info

**Node:** `12571:1823` · **Type:** SF App Component (Molecule)
**Surface:** PDP

**Props:** `title` (string), `subtitle` (string), `button1`–`button4` (bool), `component` (Default)

| Property | Value |
|---|---|
| Width | 343px |
| Background | `surface.neutralSubtle` (`#F5F5F5`) |
| Border Radius | 8px (`borderRadius.medium`) |
| Padding | 40px vertical, 24px horizontal |
| Inner Gap | 10px (between all children) |
| Button Area Top Padding | 14px additional |
| Button Gap | 10px |
| Max Buttons | 4 (boolean toggles) |

**Primitives Used:**
- TextHeading (Subsection Title: 17.5px/24.5px Bold, `#211E22`, center-aligned)
- TextBody (Paragraph: 16px/24px Regular, `#211E22`, center-aligned)
- Button (Secondary: outlined `#7B189F`, 48px height, pill radius)
- Button (Primary: filled `#7B189F`, white text, 48px height, pill radius)

**Lockdown:** Icons are instance-swapped per button. Buttons are full-width. Button1 defaults to secondary, Button2 to primary.

**[Flag] No error/loading states defined.** Component assumes buttons are always actionable.

---

### B.3 Table List

**Node:** `12593:81210` (composed), `2668:321638` (row base) · **Type:** SF App Component (Molecule)
**Surface:** PDP (product specs)

**Table List Row (Base)** (`2668:321638`):

| Property | Value |
|---|---|
| Height | 64px |
| Width | Fills parent (343px default) |
| Term Cell | flex: 1, bg `surface.neutralSubtle` (`#F5F5F5`) |
| Details Cell | flex: 1, bg `surface.base` (`#FFFFFF`) |
| Cell Border Top | 1px solid `#C1C3CD` |
| Cell Padding | 16px top, 16px L/R, 24px bottom |
| Font | TextBody Paragraph (16px/24px Regular, `#211E22`) × 2 columns |

**[Flag] Border token discrepancy:** Table row border uses `#C1C3CD`, which differs from Homebase `border.base` `#D1D1D6`. May be a legacy value. **Recommend:** Align to `#D1D1D6` unless SF team has explicit reason.

**Table List (Composed)** (`12593:81210`):

| Property | Value |
|---|---|
| Width | 343px |
| Layout | Vertical stack, no gap (rows touch) |
| Row Count | 1–8 (Row 1 always visible, showRow2–showRow8 toggle) |
| Bottom Divider | Always present after last row |

---

### B.4 Vizcon

**Node:** `8708:42377` (composed), `16011:25427` (base) · **Type:** SF App Component (Molecule)
**Surface:** PDP ("At a Glance" section)

**Base Vizcon** (`16011:25427`):

| Property | Value |
|---|---|
| Width | 348px |
| Gap | 16px (`spacing.2000`) |
| Layout | Horizontal, center-aligned |
| Image | 40×40px, `borderRadius=None`, overflow hidden |
| Label | TextBody (Paragraph), flex: 1, wrapping |

Image slot holds color swatches (solid fill), material swatches (texture thumbnail), or dimensional icons. Always square with no rounding.

**Vizcon (Composed)** (`8708:42377`):

**Props:** `error` (False), `expanded` (bool), `vizConCount` ("Above 4" | "4 and Below")

| Property | Value |
|---|---|
| Layout | Vertical stack, gap 16px (`spacing.2000`) |
| Title | TextHeading (Subsection, 17.5px/24.5px Bold) — "At a Glance" default |
| Collapsed (Above 4) | 4 rows + "See More" TextAction link |
| Expanded (Above 4) | All rows + "See Less" TextAction link |
| 4 and Below | All rows, no toggle |

**[Flag]** `error` prop exists but no error state design was found. Placeholder for future state.
**[Flag]** `expanded` is a Figma boolean, not a dynamic state. Implementation becomes `useState` toggle. No animation between states defined.

---

### B.5 Testimonial

**Node:** `24631:7765` (sub-component), `24631:7791` (list composed) · **Type:** SF App Component
**Surface:** PDP

**Testimonial (Sub-Component)** (`24631:7765`):

| Property | Value |
|---|---|
| Container Width | 328px |
| Quote-to-Name Gap | 4px (`spacing.500`) |

| Element | Font | Size/LH | Style | Color |
|---|---|---|---|---|
| Quote | Sofia Pro Regular | 16px / 24px | Normal | `#211E22` |
| Customer Name | Sofia Pro Regular Italic | 13px / 19.5px | Italic | `#211E22` |

**Testimonial List (Composed)** (`24631:7791`):

**Props:** `hasTitle` (bool), `hasTestimonial2`–`hasTestimonial5` (bool × 4)

| Property | Value |
|---|---|
| Container Width | 328px |
| Title-to-List Gap | 8px (`spacing.1000`) |
| Testimonial-to-Testimonial Gap | 12px (`spacing.1500`) |
| Testimonial Count | 1–5 (testimonial 1 always shown, 2–5 toggleable) |
| Title | Sofia Pro Bold, 20px / 28.8px (custom size) |

**[Flag] Title size discrepancy:** Uses 20/28.8 which doesn't match standard TextHeading sizes (27.126, 21.88, 17.5). Closest is Subsection Title (17.5/24.5). May be desktop-specific or custom override.

---

### B.6 Value Prop List

**Node:** `24631:8932` (composed), `24631:8850` (sub-component) · **Type:** SF App Component
**Surface:** PDP, Marketing pages

Vertical list of check-icon + text rows with optional title and CTA.

**Props:** `property1` (Paragraph | Caption), `hasTitle` (bool), `hasLink` (bool), `hasValueProp3`–`hasValueProp5` (bool × 3)

| Property | Paragraph | Caption |
|---|---|---|
| Container Width | fills parent (343px) | 343px |
| Container Gap | 8px | 8px |
| Props Group Gap | 12px | 16px |
| Check-to-Text Gap | 8px | 8px |
| Max Items | 5 (2 always visible, 3 optional) | 5 |

**Value Prop (Sub-Component)** (`24631:8850`): Flex row, gap 8px, align-items flex-start. Check icon (24×24, stroke #211E22, strokeWidth 1.5) + TextBody (fills remaining width).

**Primitives Used:**
- TextHeading: `size=Subsection` (17.5px/24.5px Bold) — Paragraph variant uses 20px/28.8px
- TextBody: `size=Paragraph` (16px/24px) or `size=Caption` (13px/19.5px)
- TextAction: underline, size matches body. Color: `#211E22` (base, not primary)
- Check icon: 24×24, stroke #211E22

---

### B.7 FAQ List

**Node:** `32534:14676` (composed), `32534:14576` (sub-component) · **Type:** SF App Component
**Surface:** PDP

Expandable question/answer list using TextReveal for collapse/expand (iOS only).

**Props:** `showFaq3`–`showFaq5` (bool × 3)

| Property | Value |
|---|---|
| Container Width | 343px |
| Title-to-FAQs Gap | 8px |
| Between FAQs Gap | 12px |
| Question-to-Answer Gap | 4px |
| List Title | Sofia Pro Bold 17.5px/24.5px (`TextHeading Subsection`) |
| Question Font | Sofia Pro Bold 16px/20px (`TextHeading Body`) |
| Answer Font | Sofia Pro Regular 16px/24px (TextBody Paragraph) |
| Min FAQs | 2 (FAQ 1+2 always visible) |
| Max FAQs | 5 (FAQ 3/4/5 togglable) |

**FAQ Sub-Component** (`32534:14576`): Flex column, gap 4px, width 343px. Full question row is tap target. Chevron 24×24 toggles between chevronDown/chevronUp.

---

### B.8 Review Card

**Node:** `2676:321383` · **Type:** SF App Component (Molecule)
**Surface:** PDP (reviews section)

**Props:** `showPhotoCarousel` (bool), `showReviewsText` (bool)

| Property | Value |
|---|---|
| Width | 343px |
| Gap | 16px (`spacing.2000`) |
| Bottom Padding | 16px |
| Top Row | Stars (left) + Date (right), space-between |
| Stars | 16px, **black fill** (#211E22), 4px gap, 2px bottom padding |
| Date | 16px Regular, `#4D4A4F`, right-aligned |
| Review Text | TextReveal (collapsed: truncated with "More" gradient overlay) |
| Photos | 3× images in carousel row, 8px gap, 72px height |
| Customer Row | Name + Location (12px gap, `#4D4A4F`) + "Verified Buyer" link (24px gap) |
| Customer Row Padding | 8px top, 16px bottom |
| Customer Line Height | 20px (not standard 24px) |
| Bottom Divider | Full width, `#D1D1D6` |

**Primitive Lockdowns:** Stars are always **Black** (not Primary purple) in review cards — they are non-interactive display-only. Date is always muted color.

**Primitives Used:**
- ReviewStars (Small/16px, Black `#211E22`, non-interactive)
- TextBody (Paragraph Regular for date: `#4D4A4F`)
- TextReveal (TextBody paragraph + TextAction "More"/"Less")
- Carousel (3 columns, 8px gap, small spacing)
- Image (72px, `borderRadius.medium` 8px)
- TextBody (Paragraph Regular 16px/20px, `#4D4A4F` for name/location)
- TextAction ("Verified Buyer", 16px underline, `#211E22`)
- Divider (full width, `#D1D1D6`)

---

### B.9 Reviews Header

**Node:** `2531:318992` · **Type:** SF App Component (Molecule)
**Surface:** PDP (reviews section header)

**Props:** `size` (Small | Large)

| Property | Small | Large |
|---|---|---|
| Star Size | 16px | 32px |
| Star Color | Primary (`#7B189F`) | Black (`#211E22`) |
| Rating Text | 16px/24px Regular | 27.126px/32.55px Bold |
| Divider | 1px × 16px vertical pill | None |
| Review Count | Underline link | None |
| Container Height | 48px (tap target) | 32px |
| Gap | 8px | 8px |

**ReviewStars color convention (cross-component):** Small variant uses `color: Primary` (purple) — interactive with 48×48px tap target. Large variant uses `color: Black` — non-interactive display. This is consistent with the Homebase ReviewStars contract: non-interactive = Black, interactive = Primary.

---

## Domain C: Shipping & Delivery

### C.1 Shipping Widget

**Node:** `8500:224` · **Type:** SF App Component
**Surface:** PDP, PLP (listing cards), Cart (basket cards)

**Props:**

| Prop | Type | Default | Description |
|---|---|---|---|
| `density` | `Default \| Condensed` | `Default` | Default = Paragraph (16/24), Condensed = Caption (13/19.5) |
| `showErrorMsg` | bool | false | Shows error message below all slots |
| `slot1`–`slot4` | bool | true | Toggle individual slot visibility |

Each slot accepts custom content via `slot{N}Content` (Default) or `slot{N}CContent` (Condensed).

**Layout:** Column, gap 2px, content-driven width (slots default to 255px).

**Composition Tree:**
```
ShippingWidget
├── slot1: DeliveryPromise
│   ├── Badge: Premium (bg:#F8F3FA, text:#7B189F, Bold 13px)
│   ├── Badge: Speed (bg:#EDF7EC, text:#247139, Bold 13px)
│   └── Badge: Plain (bg:transparent, text:#211E22, Regular)
├── slot2: PaidShippingMessage ("Orders over $35 ship free")
├── slot3: DeliveryMethod ("Outside Your Front Door")
├── slot4: EstArrival + Zip
│   ├── Text Block (gap: 2px default, 0px condensed)
│   │   ├── EstArrival + ZipCode (flex-wrap, gap: 0 4px)
│   │   ├── ScheduledDeliveryInCheckout (optional)
│   │   └── UrgencyMsg (optional)
│   └── ZipCodeInput
│       ├── TextInput (float label "Zip Code")
│       └── ZipCodeUpdateButton (primary, "Update", 132px)
└── ErrorMsg (conditional, color=negative/#9B1000)
```

---

### C.2 Delivery Promise Badges

Three badge types sharing the same frame (20px height, overflow clip, 4px horizontal padding).

| Badge | Node | Background | Text Color | Weight | Semantic |
|---|---|---|---|---|---|
| Speed | `14563:15320` | `#EDF7EC` | `#247139` | Bold 13px | Fast/expedited shipping |
| Premium | `27473:62322` | `#F8F3FA` | `#7B189F` | Bold 13px | White-glove delivery |
| Plain | `27477:62019` | transparent | `#211E22` | Regular 16/24 or 13/19.5 | Standard delivery |

**Speed labels:** `FREE Fast Delivery`, `FREE 1-Day Delivery`, `FREE 2-Day Delivery`, `FREE 3-Day Delivery`
**Premium labels:** `FREE Full Service Delivery`, `Premium Delivery`

---

### C.3 Zip Code Input

**Node:** `3232:341373` · **Type:** Sub-Component
**Surface:** Shipping Widget (all surfaces)

Composes TextInput + ZipCodeUpdateButton.

| Property | Value |
|---|---|
| Container Gap | 8px |
| Width | 255px |

**TextInput States:**

| State | Float Label Color | Divider Color | User Value Color |
|---|---|---|---|
| Idle | `#4D4A4F` | `#4D4A4F` | `#211E22` |
| Active | `#4D4A4F` | `#5C1277` | `#211E22` |
| Error | `#9B1000` | `#9B1000` | `#211E22` |
| Disabled | `#93939A` | `#93939A` | `#93939A` |

**ZipCodeUpdateButton** (`5504:327`): Button (primary), 132px × 48px, "Update", `#7B189F` bg, `#FFFFFF` text, 50px pill radius.

---

## Domain D: Pricing System

### D.1 Listing Pricing (Root Component)

**Node:** `3422:341765` · **Type:** SF App Component
**Surface:** PLP (listing cards), PDP (full pricing section)

The pricing system is deeply hierarchical. Listing Pricing orchestrates all sub-components based on boolean props and a `size` prop that switches between Listing Card (compact) and PDP (full) contexts.

**Composition Tree:**
```
Listing Pricing (root)
├── Pricing Group (context-aware inline layout)
│   ├── Pro Icon (conditional)
│   ├── Prefix ("From", conditional)
│   ├── Listing Card / Pricing Variation (compact)
│   │   └── OR PDP / Pricing Variation (full)
│   ├── Suffix (conditional)
│   ├── Pricing Variation / Secondary (per-item price)
│   ├── Pricing Variation / Previous (strikethrough)
│   └── Flash Deal / Percentage Off (conditional)
├── Promotional Overlays
│   ├── Promo Message (Sale / Pro Price / Open Box)
│   ├── Flash Deal / Event & Timer Badge
│   └── Open Box Price / Brand New Price
├── Supporting Elements
│   ├── VAT Pricing Message (UK/IE)
│   ├── Pricing Message (bulk pricing)
│   ├── Pricing Context Message (Pro / Member savings)
│   └── Financing Price Transformation (PDP only)
└── Error State (Listing Card only)
```

**Props (all boolean except size):**

| Prop | Type | Default | Description |
|---|---|---|---|
| `size` | `"Compact (Listing Card)" \| "Full (PDP)"` | Compact | Context switch |
| `sale` | bool | false | Activates sale color (#990E35) |
| `error` | bool | false | Error state (Compact only) |
| `prefix` | bool | false | "From" prefix |
| `suffix` | bool | false | Unit suffix (/sq. ft., per roll, per box) |
| `proPricing` | bool | false | Pro Icon + "Pro Price" context message |
| `pricePerItem` | bool | false | Secondary per-item price |
| `flashDeal` | bool | false | Flash Deal badge(s) |
| `vatMessageUkIe` | bool | false | VAT message (UK/IE) |
| `openBoxPrice` | bool | false | Open Box price line (Compact) |
| `openBoxLabel` | bool | false | "Open Box Price" label + Brand New Price (PDP) |
| `bulkPricing` | bool | false | Bulk pricing message |
| `loyaltyPricing` | bool | false | Member savings context message |
| `financingPriceTransformation` | bool | false | Financing side-by-side (PDP only) |
| `specialOffers` | bool | false | Expandable special offers (PDP only) |

**Layout by Context:**

| Aspect | Compact (Listing Card) | Full (PDP) |
|---|---|---|
| Direction | column, gap 4px | column, gap 4px, width 343px |
| Pricing Group | inline flex-wrap, baseline-aligned, gap 4px | Top row: Pricing + Financing side-by-side |
| Width | content-driven | 343px |

---

### D.2 Pricing Variation Sub-Components

**Listing Card / Pricing Variation** (`2760:323666`):

| Property | Value |
|---|---|
| Font | Bold, 17.5px / 20px LH |
| Color (default) | `#211E22` |
| Color (sale) | `#990E35` |
| Format | Fixed: `$999.99` / Range: `$999.99–$1,499.99` |

**PDP / Pricing Variation** (`2873:323549`):

| Property | Value |
|---|---|
| Font | Bold, 27.34px / 32px LH |
| Color (default/sale) | Same as above |
| Format | Fixed only |

**Prefix** (`7946:1595`): Bold, inherits size from context (17.5 or 27.34), content "From".

**Suffix** (`4575:183900`): Bold, inherits size. Variants: "/sq. ft.", " per roll", " per box".

**Previous (Strikethrough)** (`2760:323710`):

| Property | Small (Compact) | Large (PDP) |
|---|---|---|
| Font | Regular, 13px / 19.5px | Regular, 16px / 16px |
| Color | `#4D4A4F` | `#4D4A4F` |
| Decoration | line-through | line-through |
| % Off Color | — | `#990E35` |

**Secondary (Per-Item)** (`2760:323749`):

| Property | Compact | PDP |
|---|---|---|
| Font | Regular, 13px / 19.5px | Regular, 16px / 24px |
| Color | `#4D4A4F` | `#4D4A4F` |
| Content | "$149.99 per item" | "$149.99 per item" |

---

### D.3 Promotional Overlay Components

**Promo Message** (`4575:185520`): Bold 16px/20px. Variants: `Pro Price` (#211E22), `Sale` / `Pro Price + Sale` / `Open Box` (#990E35).

**Flash Deal / Percentage Off** (`31986:199230`): Infobadge (Sale/Prominent). bg=#990E35, text=#FFFFFF, 2px radius, 2px/8px padding, 13px/19.5px Regular. Content: "50% off".

**Flash Deal / Event & Timer Badge** (`33437:2177`): Infobadge (Sale/Prominent) multi-line. bg=#990E35, text=#FFFFFF, 2px radius. Line 1: Semi Bold 600 13px (event name). Line 2: Regular 400 13px (countdown "Ends in HH:MM:SS").

**Pro Icon** (`4575:185030`): Vector asset (not text primitive). Compact: 17×21.4px. PDP: 23×29px. Color: `#7B189F`.

**Open Box Price** (`34020:66963`): TextBody Caption, #990E35, "Open Box: $120.15".

**Brand New Price** (`34020:66974`): TextBody Caption, #211E22 + underline link, "Buy New: $499.99".

---

### D.4 Supporting Pricing Elements

**VAT Pricing Message** (`31964:171529`): TextBody Caption Regular, `#211E22`, "incl. VAT, excl. delivery".

**Pricing Message** (`2760:323754`): TextBody Caption Regular, `#4D4A4F`. Types: `Bulk % Off` ("Up to 5% off with bulk pricing") or `Bulk Price` ("$99.99 when you buy 20+").

**Error State** (`12279:29642`, Listing Card only):

| Property | Value |
|---|---|
| Layout | flex row, 4px gap, center-aligned |
| Icon | Alert, 24×24, `#9B1000` |
| Message | Regular 16px/24px, `#9B1000`, "Price failed to load." |
| Action | Regular 16px/24px, `#211E22`, underline, "Retry" |
| Border Radius | 8px |

---

### D.5 Conditional Rendering Rules

**Compact (Listing Card):**
1. `error` = true → render Error State only, skip everything else
2. `sale` = true → all pricing text uses `#990E35`; Flash Deal Event Timer appears below Pricing Group
3. `sale` = false → Flash Deal Percentage Off appears inline in Pricing Group
4. `proPricing` adds Pro Icon inline at start of Pricing Group
5. `openBoxPrice` renders Open Box Price line below the group
6. `bulkPricing` renders Pricing Message below
7. `vatMessageUkIe` renders VAT message below Pricing Group

**Full (PDP):**
1. Top-level row: Pricing column + Financing column (if enabled)
2. `sale` = true → sale-colored prices, Previous gets "50% off", Promo Message "Sale" appears
3. `openBoxLabel` + `sale` → "Open Box Price" promo message + "Buy New: $xxx" link
4. `flashDeal` + `sale` → Event & Timer Badge appears below promo message
5. `proPricing` → Pro Icon inline, "Pro savings applied" context message below
6. `loyaltyPricing` → "Member savings applied!" context message below
7. `bulkPricing` → Pricing Message at bottom
8. `specialOffers` → Expandable section with checkbox + custom badge + link

---

### D.6 Special Promotional Offer

**Surface:** PDP (sibling block below Listing Pricing), PLP (condensed inline)

**Custom Badge** (`33437:108432`): Pennant-shaped badge with colored background, left-rounded corners, chevron tail.

| Property | Value |
|---|---|
| Border | 1.5px solid (left, top, bottom only) |
| Border Radius | 4px (top-left, bottom-left) |
| Padding | 8px left, 4px right |
| Font | Sofia Pro Regular, 13px/19.5px, `#211E22` |
| Default Color | bg: `#C8FFCD`, border: `#4DA35D` (green/coupon) |
| Chevron Tail | ~11px wide SVG, same fill/stroke as badge |

**Special Promotional Offer Type** (`34006:66755`):

**Props:** `offerType` (Default | Tiered), `coupon` (bool), `badgeLabel` (string), `secondaryText` (string), `showSecondaryText` (bool), `showLink` (bool), `linkText` (string)

| Property | Value |
|---|---|
| Container Gap | 4px (vertical) |
| Row Gap | 8px (horizontal, badge to text) |
| Checkbox | Multi Select 20×20px, `#7B189F` fill selected |
| Tiered: Tier Gap | 12px horizontal, 4px between tier rows |
| Tier Divider | 1px vertical, `#D1D1D6`, 39px tall |

**Special Offers (Composed)** (`34006:67261`):

**Props:** `state` (Collapsed | Expanded), `offerCount` (number)

| Property | Collapsed | Expanded |
|---|---|---|
| Width | 354px | 354px |
| Gap | 8px | 12px |
| Toggle | "Show more offers (N)" + chevronDown | "Show less" + chevronUp |
| Dividers | — | 1px between each offer |

---

### D.7 Financing Price Transformation Message

**Surface:** PDP (direct child appended below Listing Pricing)

**"or" Divider** (`31462:455`): 60×16px, two 1px `#D1D1D6` lines flanking "or" text (13px/19.5px `#363438`).

**Title** (`31508:97891`): TextHeading Subsection (17.5px/24.5px Bold) or Body Bold (16px/24px in Filled config).

**Credit Card Illustration** (`31477:4307`): Custom SVG, 26×25.6px.

**Message (Base)** (`31462:470`):

**Props:** `creditCardIllustration` (bool), `disclosuresInfoIcon` (bool), `link` (bool), `subtitleText` (bool)

| Property | Value |
|---|---|
| Padding | 12px vertical |
| Subtitle max-width | 178px (base), full-width (filled) |
| Illustration + Link gap | 4px |
| Link + Icon gap | 8px |

**Financing Price Transformation Message (Composed)** (`31508:97989`):

**Props:** `config` (None | Filled)
- **None:** Placeholder Title/Subtitle/Link
- **Filled:** Real content: "$44/mo. suggested payments w/12 mo. financing¹", "Apply Now" link. Width 343px.

---

### D.8 Listing Pricing vs. Basket Pricing — Cross-Reference

The pricing system has two distinct root components serving different contexts:

| Dimension | Listing Pricing (PDP/PLP) | Basket Pricing (Cart) |
|---|---|---|
| Root Node | `3422:341765` | `30334:52956` |
| Customer Price Font | Bold 21.9px/21.9px (or 17.5/20 compact) | **Semi Bold** 21.9px/21.9px |
| Customer Price Weight | 700 | **600** |
| Container Width | 227px (PDP) / content (PLP) | Content-driven (fills parent) |
| Price Per Item | Not in compact | Regular 16px/24px, baseSubtle |
| Promo Code Line | Not present | Caption 13px/19.5px, baseSubtle |
| Quote Discount | Not present | Caption 13px/19.5px, baseSubtle |
| Employee Discount | Not present | Caption 13px/19.5px, baseSubtle |
| Promo Badge | Not present | Infobadge Sale/Subtle |
| Bulk Savings Badge | Not present | Infobadge Primary/Subtle |
| Flash Deal Badge | Infobadge Sale/Prominent | Same |
| Pro Badge | Supported (same icon) | Supported (same icon) |
| Strikethrough | Regular 16px/16px, baseSubtle, line-through | Same |

**Key difference:** Basket Pricing uses **Semi Bold (600)** for the customer price instead of **Bold (700)**. This is a deliberate distinction — the cart de-emphasizes individual prices slightly since the total is the focal point.

---

## Domain E: Cart & Checkout

### E.1 Basket Pricing

**Node:** `30334:52956` · **Type:** SF App Component
**Surface:** Cart (basket card pricing section)

**Sub-Components:**

| Sub-Component | Node | Font | Color |
|---|---|---|---|
| Currency | `30334:52782` | Semi Bold 21.9px/21.9px | `#211E22` |
| Strikethrough Price | `30334:52789` | Regular 16px/16px, line-through | `#4D4A4F` |
| Price Per Item | `30334:52796` | Regular 16px/24px | `#4D4A4F` |
| Customer Price | `30334:52799` | Semi Bold 21.9px/21.9px | `#211E22` |
| Promo Code | `30334:52792` | Regular 13px/19.5px | `#4D4A4F` |
| Promo Badge | `30334:52808` | Infobadge Sale/Subtle | bg: `#F2D0D9`, text: `#211E22` |
| Bulk Savings Badge | `30334:52810` | Infobadge Primary/Subtle | bg: `#E5D1EC`, text: `#211E22` |
| Flash Deals | `32101:9435` | Infobadge Sale/Prominent | bg: `#990E35`, text: `#FFFFFF` |
| Quote Discount | `30334:52812` | Regular 13px/19.5px | `#4D4A4F` |
| Employee Discount | `30334:52816` | Regular 13px/19.5px | `#4D4A4F` |

**Composed Layout:**
```
┌─ Basket Pricing ─────────────────────┐
│ [PRO] $9,999.99  $9,999.99           │  Customer + Strikethrough
│ $999.99 per item                      │  Price Per Item
│ ┌Flash Deal - Ends in 00:00:00┐      │  Flash Deals
│ ┌Extra 00% Off with Code──────┐      │  Promo Badge
│ ┌Bulk Savings Applied─────────┐      │  Bulk Savings
│ Promo code: -$9,999.99               │  Promo Code
│ Quote #12345678: -$99.99             │  Quote Discount
│ Employee Discount: -$99.99           │  Employee Discount
└───────────────────────────────────────┘
```

**Props (boolean toggles):** `strikethroughPrice`, `pricePerItem`, `flashDeals`, `promoBadge`, `bulkSavingsBadge`, `promoCodePrice`, `quotePrice`, `employeeDiscount`

---

### E.2 Basket Card Subtitle

**Node:** `30491:48222` · **Type:** SF App Sub-Component
**Surface:** Cart (basket cards)

**Props:** `showStoreName` (bool)

| Property | Value |
|---|---|
| Layout | Flex wrap, center-aligned |
| Manufacturer Width | 126px max |
| Font | Sofia Pro Regular, 13px/19.5px |
| Color | `#4D4A4F` |
| Separator | Pipe "|", 5px gap |
| Store Format | "Added from {Store Name}" |

---

### E.3 Basket Card (Active)

**Node:** `29704:49012` · **Type:** SF App Component
**Surface:** Cart

**Props:** `display` (Cart | DESCOPED Cart), `showInventoryMsg`, `showPartOfSet`, `showPersonalized`, `showStatusMessage1`, `showStatusMessage2`

**Composition Map:**

| Zone | Sub-Component | Primitives |
|---|---|---|
| Status | Basket Card Errors & Notifications | Icon (information), TextBody |
| A (Image) | Listing Card Image | Image (8px radius), Flag, Favorite Button |
| A (below image) | Inventory Widget | TextBody |
| A (below image) | Part of Set Badge | Infobadge (Neutral/Subtle) |
| B (Info) | Product Name | TextBody (Paragraph) |
| B (Info) | Basket Card Subtitle | TextBody (Caption) × 3 |
| B (Info) | Basket Card Reviews | ReviewStars (Small), TextAction |
| B (Info) | Selected Choices | TextBody (Caption) |
| B (Info) | Customizations | TextBody (Caption) |
| D (Pricing) | Basket Pricing | Full composition |
| E (Actions) | Numeric Stepper | Buttons, Value Field, Icons |
| E (Actions) | Save for Later | TextAction (Caption/Primary) |
| E (Actions) | Remove | TextAction (Caption/Primary) |
| C (Shipping) | Shipping Widget | Delivery badges, TextBody |
| F (Services) | Add-On Services | MultiSelect, Icon, TextBody, TextAction |

**Mobile Layout (≤639px):**

| Property | Value |
|---|---|
| Container Width | 375px |
| Structure | 3 rows stacked vertically |
| Row 1 | Image (120px) + Info/Pricing/Actions (flex, 16px gap) |
| Row 2 | Shipping Widget (full width) |
| Row 3 | Services List (full width) |
| Row Gap | 8px |
| Image Size | 120 × 120px, 8px radius |
| Zone B internal gap | 2px |
| Zone D gap | 2px |
| Zone E gap | 8px |

---

### E.4 Saved Basket Card

**Node:** `30172:189082` · **Type:** SF App Component
**Surface:** Cart (saved for later section)

**Key Differences from Active Basket Card:**

| Feature | Active | Saved |
|---|---|---|
| Review Stars | ✓ | ✗ |
| Personalization | ✓ | ✗ |
| Basket Pricing | Full (all toggles) | Reduced (customer + strikethrough + per item + flash deal) |
| Numeric Stepper | ✓ | ✗ |
| Shipping Widget | ✓ | ✗ |
| Add-On Services | ✓ | ✗ |
| Status Messages | ✓ | ✗ |
| Inventory Widget | ✓ | ✗ |
| Primary Action | (implicit in stepper) | "Add to Cart" (Secondary Button, condensed 32px, full width) |
| Secondary Action | "Save for Later" + "Remove" | "Remove" only |

**Props:** `containerSize` (≤639px | ≥640px)

**Mobile:** Width 375px, 2 rows (Image+Info/Pricing, then ATC button + Remove link centered).
**Tablet+:** Width 640px, 3 columns (Image 200px, Info+Choices flex, Pricing+Actions 170px right-aligned).

---

### E.5 Order Summary

**Node:** `32098:10441` · **Type:** SF App Component
**Surface:** Cart, Checkout

| Property | Value |
|---|---|
| Width | 343px |
| Background | `surface.base` (#FFFFFF) |
| Padding | 16px vertical, 32px horizontal |
| Container Gap | 12px |
| Title | Sofia Pro Bold 17.5px/24.5px, centered |
| Line Labels | Regular 16px/24px, `#211E22` |
| Line Values | Regular 16px/24px, `#211E22`, right-aligned |
| Sub-labels | Regular 13px/19.5px, `#4D4A4F` |
| Remove Links | TextAction Caption/Primary, right-aligned |
| Divider | 1px, `#D1D1D6` |
| Total | Bold 17.5px/24.5px, space-between |
| Savings | Caption 13px centered, positive amount in `#245728` Semi Bold |

**Line Items:**

| Line | Always | Optional |
|---|---|---|
| Item Subtotal (x) | ✓ | — |
| Services (x) | ✓ | — |
| Pro Savings | — | ✓ |
| Bulk Savings | — | ✓ |
| Delivery | ✓ | — |
| Promo Code | — | ✓ (with Remove) |
| Bonus Credits | — | ✓ (with Remove) |
| Gift Card | — | ✓ (with Remove) |
| Employee Discount | — | ✓ (with Remove) |
| Wayfair Rewards | — | ✓ (with Remove) |
| Tax | ✓ | — |
| **Total** | ✓ | — |
| Savings Banner | ✓ | — |

**Loyalty Banner (Optional):** bg: `#F8F3FA`, radius 8px, padding 8px, gem icon 33×34px, text Caption 13px mixed with Semi Bold primary for amount.

**Secondary Actions:** Secondary condensed buttons (32px, pill, 0.5px `#7B189F` border). Actions: "Apply Gift Card ($X)", "Add Gift Card/Promo Code".

**Props:** `bonusCredits`, `bulkSavings`, `employeeDiscount`, `giftCard`, `loyaltyMemberEstimatedRewardsEarned`, `promoCode`, `proSavings`, `wayfairRewards`

---

### E.6 Services List

**Node:** `26436:6599` (composed), `26436:6539` (unit) · **Type:** SF App Component
**Surface:** Cart (basket cards), PDP

**Layout:** Column, gap 8px, width 343px.

**Add-On Service (Unit)** (`26436:6539`):

| Property | Value |
|---|---|
| Background | `#F5F5F5` |
| Height | 48px |
| Padding | 12px all sides |
| Border Radius | 8px |

**Internal Layout:**
```
AddOnService
├── Left Group (flex, gap 4px, align-center)
│   ├── MultiSelect (20×20, radius 2px, border 1.5px)
│   └── Service & Price (flex, gap 2px)
│       ├── Icon (24×24, swap per service type)
│       └── TextBody (caption) — "{Service Name} - {Price}"
└── Right: TextAction (caption) — "Details" (#7B189F, underline)
```

**Props:** `service` (enum of 9 options), `state` (Default | Attached)

**Service Options:**

| Service | Icon | Price |
|---|---|---|
| 5 Year Protection Plan | protection (shield) | $56.99 |
| 3 Year Protection Plan | protection (shield) | $46.99 |
| 10 Year Protection Plan | protection (shield) | $99.99 |
| Professional Assembly | installation (wrench) | $95.99 |
| Professional Installation | installation (wrench) | $99.99 |
| Installation & Parts | installation (wrench) | $99.99 |
| Required Parts | installation (wrench) | $19.99 |
| Haul Away | shipping (truck) | $39.99 |
| Move to Another Room | shipping (truck) | $34.99 |

**State:** Default = unselected (transparent bg, `#4D4A4F` border). Attached = selected (`#7B189F` fill, white checkmark).

---

### Checkout Components

**Source:** Figma SF Experience Source of Truth (`cUhCYZ9AC3kT5u5bAmKpSw`)
**Note:** These are checkout-specific molecules living in the SF Experience Source of Truth file, NOT the SF App Components Library or Homebase Primitives file.

---

#### CH.1 Checkout / Payment

**Node:** `18273:33812` · **Type:** SF Experience Component
**Surface:** Checkout (payment step)

**Props:**

| Prop | Type | Default | Description |
|---|---|---|---|
| `cardType` | string | "Mastercard" | Payment method brand |
| `lastFour` | string | "2938" | Last 4 digits of card |
| `expiry` | string | "08/24" | Expiration date |
| `name` | string | "John Smith" | Cardholder name |
| `showFinancing` | bool | true | Show BNPL financing section |

**Layout:**

| Property | Value |
|---|---|
| Container Width | 350px |
| Container Background | `surface.neutralSubtle` (#F5F5F5) |
| Container Radius | 8px (`borderRadius.medium`) |
| Container Padding | 16px all sides |
| Card Thumbnail | 55 × 34px, 4px radius, 1px solid #D1D1D6, white bg |
| Card-to-Info Gap | 8px (`spacing.1000`) |
| Title-to-Card Gap | 4px (`spacing.500`) |
| Chevron Position | Right-aligned, vertically centered with card info |
| Financing Divider | 1px #D1D1D6 lines with centered "or" text |
| BNPL Partner Logos | Inline, variable heights (~20px), 4px gap |

**Typography:**

| Element | Font | Size/LH | Weight | Color |
|---|---|---|---|---|
| Title ("Payment Method") | Sofia Pro Bold | 16px / 24px | 700 | #211E22 |
| Card Number | Sofia Pro Regular | 16px / 24px | 400 | #211E22 |
| Card Details (exp + name) | Sofia Pro Regular | 16px / 24px | 400 | #211E22 |
| Financing Text | Sofia Pro Regular | 13px / 19.5px | 400 | #211E22 |
| Financing "or" | Sofia Pro Regular | 13px / 19.5px | 400 | #363438 |
| Financing Link | Sofia Pro Regular | 13px / 19.5px | 400 | #7B189F, underline |

**Primitives Used & Lockdowns:**

| Primitive | Props Locked | Notes |
|---|---|---|
| TextBody | `size=Paragraph`, `color=Label`, `fontStyle=Bold` | Title |
| TextBody | `size=Paragraph`, `color=Label`, `fontStyle=Regular` | Card number, details |
| TextBody | `size=Caption`, `color=Label` | Financing body text |
| TextAction | `size=Caption`, `color=Primary` | "See our financing options" |
| HBIcon (arrowCTARightIOS) | 24×24, `#211E22` | Navigation chevron |
| Divider | Custom "or" variant | Two horizontal rules with centered text |

**[Flag] New Patterns:**

1. **Payment Method Card (55×34px)**: Custom thumbnail showing card brand logo inside a bordered container. Not in existing Homebase Image variants. Needs either a new Image size variant or a dedicated PaymentMethodCard sub-component.
2. **Financing "or" Divider**: Centered text between two horizontal rules. Not a standard Divider. Custom composition.
3. **BNPL Partner Logos**: Inline partner brand logos (Affirm, Klarna, Afterpay). External assets, variable sizing. Not tokenized.
4. **#363438 (Neutral/70)**: Used for "or" text. Not a standard semantic label token. Closest is `label.baseSubtle` (#4D4A4F).

---

#### CH.2 Checkout / Product

**Node:** `18268:5227` · **Type:** SF Experience Component
**Surface:** Checkout (order review)

**Props:**

| Prop | Type | Default | Description |
|---|---|---|---|
| `productName` | string | "Product Name" | Product title |
| `option` | string | "Option" | Selected variant/option |
| `qty` | number | 1 | Quantity |
| `price` | string | "$9,999.99" | Line item price |
| `showRemove` | bool | true | Show Remove link |

**Layout:**

| Property | Value |
|---|---|
| Container Width | 342px |
| Layout | Flex row, space-between |
| Image Size | 60 × 60px |
| Image Radius | 8px (`borderRadius.medium`) |
| Image-to-Info Gap | 8px (`spacing.1000`) |
| Info Column Width | Flex (fills remaining) |
| Price Column | Right-aligned, flex-end |

**Typography:**

| Element | Font | Size/LH | Weight | Color |
|---|---|---|---|---|
| Product Name | Sofia Pro Regular | 16px / 24px | 400 | #211E22 |
| Option | Sofia Pro Regular | 13px / 19.5px | 400 | #4D4A4F |
| Quantity | Sofia Pro Regular | 13px / 19.5px | 400 | #4D4A4F |
| Price | Sofia Pro Bold | 16px / 24px | 700 | #211E22 |
| Remove | Sofia Pro Regular | 13px / 19.5px | 400 | #7B189F, underline |

**Primitives Used & Lockdowns:**

| Primitive | Props Locked | Notes |
|---|---|---|
| Image | `borderRadius=Medium` (8px), 60×60 fixed | Product thumbnail |
| TextBody | `size=Paragraph`, `color=Label`, `fontStyle=Regular` | Product name |
| TextBody | `size=Caption`, `color=Muted` (×2) | Option, quantity |
| TextBody | `size=Paragraph`, `color=Label`, `fontStyle=Bold`, `alignment=Right` | Price |
| TextAction | `size=Caption`, `color=Primary` | "Remove" link |

**Composition Relationship:**

This component is structurally similar to the **Basket Card (E.3)** Zone A + Zone B, but simplified for checkout context:
- No Favorite Button, Flag, or review stars
- No Numeric Stepper (quantity is display-only text)
- No Shipping Widget or Services
- Remove action is a TextAction link (not a separate zone)
- Image is 60px (vs. 120px in active Basket Card)

---

#### CH.3 Checkout / Service

**Node:** `18272:5451` · **Type:** SF Experience Component
**Surface:** Checkout (services attached to products)

**Props:**

| Prop | Type | Default | Options |
|---|---|---|---|
| `service` | enum | "Protection" | Protection, Assembly |
| `serviceName` | string | "5 Year Protection" | Service display name |
| `provider` | string | "by Allstate" | Provider attribution |
| `price` | string | "$999.99" | Service price |
| `showRemove` | bool | true | Show Remove link |

**Layout:**

| Property | Value |
|---|---|
| Container Width | 282px (content area) |
| Context Indent | 68px from left (aligns under product info) |
| Layout | Flex row, space-between |
| Icon Size | 24 × 24px |
| Icon-to-Text Gap | 8px (`spacing.1000`) |
| Info Width | 163px |
| Price-to-Remove Gap | 4px (`spacing.500`) |

**Typography:**

| Element | Font | Size/LH | Weight | Color |
|---|---|---|---|---|
| Service Name | Sofia Pro Regular | 16px / 24px | 400 | #211E22 |
| Provider | Sofia Pro Regular | 13px / 19.5px | 400 | #4D4A4F |
| Price | Sofia Pro Bold | 16px / 24px | 700 | #211E22 |
| Remove | Sofia Pro Regular | 13px / 19.5px | 400 | #7B189F, underline |

**Primitives Used & Lockdowns:**

| Primitive | Props Locked | Notes |
|---|---|---|
| HBIcon (protection) | 24×24, `#211E22`, strokeWidth 1.5 | Shield icon for protection services |
| HBIcon (installation) | 24×24, `#211E22`, strokeWidth 1.5 | Wrench icon for assembly services |
| TextBody | `size=Paragraph`, `color=Label` | Service name |
| TextBody | `size=Caption`, `color=Muted` | Provider attribution |
| TextBody | `size=Paragraph`, `color=Label`, `fontStyle=Bold`, `alignment=Right` | Price |
| TextAction | `size=Caption`, `color=Primary` | "Remove" link |

**Relationship to Services List (E.6):**

This differs from the Cart Services List component:
- Cart Services List uses MultiSelect (checkbox) + "$ServiceName - $Price" in a single caption line on a #F5F5F5 card (48px height)
- Checkout Service is a standalone line item with icon + name/provider + price/remove
- No checkbox interaction (service is already attached)
- No background card container
- Contextual indent (68px) positions it as a child of the product line item

---

#### CH.4 Checkout / Order Summary

**Node:** `18273:33526` · **Type:** SF Experience Component
**Surface:** Checkout (order totals)

**Props:**

| Prop | Type | Default | Description |
|---|---|---|---|
| `itemCount` | number | 3 | Number of items |
| `showServices` | bool | true | Services line |
| `showProSavings` | bool | false | Pro savings line |
| `showBulkSavings` | bool | false | Bulk savings line |
| `showPromoCode` | bool | false | Promo code + Remove |
| `showGiftCard` | bool | false | Gift card + Remove |
| `showEmployeeDiscount` | bool | false | Employee discount line |
| `showRewards` | bool | true | Rewards banner |

**Layout:**

| Property | Value |
|---|---|
| Container Width | 375px |
| Padding | 16px vertical, 40px horizontal |
| Section Gap | 16px |
| Line Item Gap | 8px |
| Rewards Banner | bg #F8F3FA, 8px radius, 55px height, 7px inner gap |
| Gem Icon | 33 × 31px |
| Divider | 1px, #D1D1D6, full width |
| Total-to-Savings Gap | 4px |

**Typography:**

| Element | Font | Size/LH | Weight | Color |
|---|---|---|---|---|
| Title | Sofia Pro Bold | 21.88px / 28.44px | 700 | #211E22, center |
| Line Labels | Sofia Pro Regular | 16px / 24px | 400 | #211E22 |
| Line Values | Sofia Pro Regular | 16px / 24px | 400 | #211E22, right |
| Remove Links | Sofia Pro Regular | 13px / 19.5px | 400 | #7B189F, underline |
| Total Label | Sofia Pro Bold | 20px / 20px | 700 | #211E22 |
| Total Value | Sofia Pro Bold | 20px / 20px | 700 | #211E22, right |
| Savings Amount | Sofia Pro Semi Bold | 13px / 19.5px | 600 | #247139 |
| Savings Text | Sofia Pro Regular | 13px / 19.5px | 400 | #211E22 |
| Rewards Amount | Sofia Pro Semi Bold | 13px / 19.5px | 600 | #7B189F |
| Rewards Text | Sofia Pro Regular | 13px / 19.5px | 400 | #211E22 |
| "estimated" | Sofia Pro Regular | 13px / 19.5px | 400 | #211E22, underline |

**Line Items (ordered):**

| Line | Always | Optional | Has Remove |
|---|---|---|---|
| Item Subtotal (X) | ✓ | — | — |
| Services (X) | ✓ | — | — |
| Pro Savings | — | ✓ | — |
| Bulk Savings | — | ✓ | — |
| Delivery | ✓ | — | — |
| Promo Code | — | ✓ | ✓ |
| Gift Card | — | ✓ | ✓ |
| Employee Discount | — | ✓ | — |
| Wayfair Rewards | — | ✓ | ✓ |
| Tax | ✓ | — | — |
| **Divider** | ✓ | — | — |
| **Total** | ✓ | — | — |
| Savings Banner | ✓ | — | — |

**Primitives Used & Lockdowns:**

| Primitive | Props Locked | Notes |
|---|---|---|
| TextHeading | `size=Section Title` (21.88px Bold), `alignment=Center` | Order Summary title |
| TextBody | `size=Paragraph`, `color=Label` (×N) | Line labels and values |
| TextBody | `size=Caption` | Savings text, rewards text |
| TextAction | `size=Caption`, `color=Primary` | "Remove" links on applicable lines |
| Divider | `inset=None` (full width) | Above total |

**Relationship to Cart Order Summary (E.5):**

This checkout variant shares structure with the Cart Order Summary (E.5, node `32098:10441`) but:
- Same line item structure and ordering
- Same TextHeading Section Title for header
- Same Divider above total
- Checkout version includes Rewards Banner (gem icon + mixed-weight text)
- Cart version has secondary condensed buttons ("Apply Gift Card", "Add Gift Card/Promo Code")
- Checkout version uses horizontal padding 40px (vs. Cart's 32px)

**[Flag] Token Gaps:**

1. **Total uses Bold 20px/20px**: Not a standard TextHeading size. Same discrepancy as Testimonial List title (20/28.8). Recommend adding a "Body Title" size (20px) to the type scale.
2. **Savings amount uses Semi Bold (600) + #247139**: Mixes `fontWeight.semibold` with `label.speedShipping` green. This is correct semantically but not explicitly documented in the token table.

---

#### CH.5 Checkout / Donation

**Node:** `18274:34314` · **Type:** SF Experience Component
**Surface:** Checkout (charitable donation add-on)

**Props:**

| Prop | Type | Default | Description |
|---|---|---|---|
| `org` | string | "Community Solutions" | Charity name |
| `amount` | string | "$1" | Donation amount |
| `showAddToCart` | bool | true | Show Add to Cart button |

**Layout:**

| Property | Value |
|---|---|
| Container Width | 375px |
| Layout | Horizontal flex, 16px gap |
| Image Size | 120 × 120px |
| Image Radius | 8px (`borderRadius.medium`) |
| Info Section | Flex column, right-aligned end |
| Label-to-Input Gap | 8px (`spacing.1000`) |
| Button Width | Content-fit (146px in Figma) |
| Button Height | 32px (condensed) |
| Button Radius | 50px (pill) |
| Button Tap Target | 48 × 48px |

**Typography:**

| Element | Font | Size/LH | Weight | Color |
|---|---|---|---|---|
| Org Label | Sofia Pro Regular | 13px / 19.5px | 400 | #211E22 |
| Input Float Label | Sofia Pro Regular | 13px / 19.5px | 400 | #4D4A4F |
| Input Value | Sofia Pro Regular | 16px / 24px | 400 | #211E22 |
| Input Divider | 1px | — | — | #4D4A4F |
| Button Text | Sofia Pro Regular | 16px / 24px | 400 | #7B189F |

**Primitives Used & Lockdowns:**

| Primitive | Props Locked | Notes |
|---|---|---|
| Image | `borderRadius=Medium` (8px), 120×120 fixed | Charity organization image |
| TextBody | `size=Caption`, `color=Label` | Donation organization name |
| TextInput | `state=Idle`, `variation=Regular`, `lines=Single` | Amount input field |
| Button | `variation=Secondary`, `size=Condensed` (32px), leftIcon=cartAdd | "Add to Cart" |
| HBIcon (cartAdd) | 24×24, `#7B189F` | Cart icon in button |
| HBIcon (arrowCTARightIOS) | 24×24, rotated 180° | Dropdown indicator in TextInput |

**[Flag] New Patterns:**

1. **Currency TextInput**: TextInput used for monetary amount input. Arrow icon rotated 180° suggests a dropdown/selector behavior (not a standard text input interaction). May need a dedicated "Amount Selector" sub-component.
2. **Horizontal Image + Form**: Image (120px) + TextInput + Button composed horizontally. This layout pattern (media + interactive form) doesn't exist elsewhere in the Homebase or Core Components library.
3. **Contextual "Add to Cart" Button**: Uses Secondary + Condensed + cartAdd icon. Same Button primitive as Saved Basket Card's ATC, but here it's for a donation add-on rather than a product.

---

#### Cross-Component Analysis — Checkout

**Shared Patterns Across Checkout Components:**

| Pattern | Components | Implementation |
|---|---|---|
| Right-aligned Bold price | Product, Service | TextBody Bold 16/24, right-aligned |
| "Remove" TextAction link | Product, Service, Order Summary | TextAction Caption, #7B189F, underline |
| 8px icon-to-text gap | Service (icon + name), Payment (card + info) | `spacing.1000` |
| 60-120px product images | Product (60px), Donation (120px) | Image, borderRadius=Medium |

**Primitives Consumed (Aggregate):**

| Homebase Primitive | Used By |
|---|---|
| TextBody (Paragraph, Regular) | All 5 components |
| TextBody (Paragraph, Bold) | Payment, Product, Service, Order Summary |
| TextBody (Caption, Regular) | All 5 components |
| TextAction (Caption, Primary) | Product, Service, Order Summary, Payment |
| Image (borderRadius=Medium) | Product, Donation |
| TextInput | Donation |
| Button (Secondary, Condensed) | Donation |
| TextHeading (Section Title) | Order Summary |
| Divider | Order Summary, Payment (custom) |
| HBIcon | Payment (creditCard, arrowCTARightIOS), Service (protection, installation), Donation (cartAdd, arrowCTARightIOS) |

**Net-New Patterns Requiring Homebase Extension:**

1. **Payment Method Card** (55×34px thumbnail with brand logo, bordered) — needs new Image variant or sub-component
2. **"or" Divider** (centered text between two horizontal rules) — needs new Divider variant
3. **Rewards Banner** (gem icon + mixed-weight inline text on primarySubtle bg) — custom composition, closest existing pattern is Content Card
4. **Currency Amount Input** (TextInput with dropdown indicator for monetary values) — needs new TextInput interaction variant
5. **Total Typography** (Bold 20px/20px) — non-standard size, recommend adding to type scale

**Missing States:**

| Component | Missing |
|---|---|
| Payment | Error (card declined), Loading (verifying), Expired card state |
| Product | Error (price failed), Loading, Out of stock |
| Service | Error, Loading, Unavailable |
| Order Summary | Loading (calculating), Error (price fetch failed) |
| Donation | Error (invalid amount), Loading, Success (added) |

---

## Domain F: Conversion Components

### F.1 Add to Cart Button

**Node:** `2613:319725` · **Type:** SF App Component
**Surface:** PDP (sticky footer), PLP (inline in product cards)

**Props:**

| Prop | Type | Default | Options |
|---|---|---|---|
| `prominence` | enum | Primary | Primary, Secondary |
| `state` | enum | Static | Static, Adding, Added, Disabled, OutOfStock |
| `treatment` | enum | Default | Default, Condensed |

**All States:**

| State | Primary BG | Primary Text | Secondary Border | Secondary Text |
|---|---|---|---|---|
| Static | `#7B189F` | `#FFFFFF` | 1px `#7B189F` | `#7B189F` |
| Adding | `#93939A` | — (spinner) | 1px `#93939A` | — (spinner `#7B189F`) |
| Added | `#7B189F` | `#FFFFFF` | 1px `#7B189F` | `#7B189F` |
| Disabled | `#93939A` | `#FFFFFF` | 1px `#93939A` | `#93939A` |
| Out of Stock | `#F5F5F5` | `#93939A` | 1px `#93939A` | `#93939A` |

**Dimensions:**

| Property | Default | Condensed |
|---|---|---|
| Height | 48px | 32px |
| Padding (Primary) | 24px | 12px |
| Padding (Secondary) | 32px | 12px |
| Border Radius | 50px | 50px |
| Tap Target | — | 48×48px |
| Min Width | 180px | 100px |

Font: Sofia Pro Regular, 16px/24px, weight 400.

**Loading State:** Wayfair pinwheel mark (not generic spinner), 20×20px, rotate 1.2s ease-in-out infinite. Primary: white on disabled gray. Secondary: purple on subtle gray.

**Interaction with Inventory Widget:**

| Inventory Status | ATC State |
|---|---|
| In Stock | Static |
| Low Stock / Low Stock + Qty | Static (urgency signal above) |
| Out of Stock | OutOfStock |
| Backordered | Disabled or "Backorder" label |
| Variant not selected | Disabled |

---

### F.2 Inventory Widget

**Node:** `2386:318864` · **Type:** SF App Component
**Surface:** PDP, PLP (listing cards), Cart

**Props:** `statusType` (Out of Stock | Out of Stock + Date | Low Stock | Low Stock + Qty | Backordered), `date` (string), `remainingQty` (number)

| Status | Visual | Content |
|---|---|---|
| Out of Stock | Infobadge (Neutral Subtle) | "Out of Stock" |
| Out of Stock + Date | Infobadge + TextBody | Badge + "Estimated Back in Stock {date}" |
| Low Stock | TextBody (Paragraph) | "Low Stock" |
| Low Stock + Qty | TextBody (Paragraph) | "{N} Left in Stock" |
| Backordered | TextBody (Paragraph) | "Backordered" |

| Property | Value |
|---|---|
| Badge Font | 13px / 19.5px (Caption) |
| Badge Padding | 2px vertical, 8px horizontal |
| Badge Radius | 2px |
| Badge Background | `#D1D1D6` |
| Badge Text | `#211E22` |
| Text Font | 16px / 24px (Paragraph) |
| Date Row Gap | 8px |

---

### F.3 Banner (Promotional Image)

**Node:** `1381:99118` · **Type:** SF App Component
**Surface:** PDP, Homepage, PLP

Full-width promotional image banner. Not composed from text primitives.

**Props:** `isFullBleed` (bool)

| Property | Value |
|---|---|
| Container Width | 375px |
| Image Height | 100px |
| Padded Margin | 16px left/right |
| Full Bleed Margin | 0 |
| Border Radius | None |

Note: This is distinct from the Homebase Banner primitive (Part 2, §2.23) which is a text+icon notification banner.

---

## Domain G: Homescreen

### G.1 Free Shipping Eyebrow Banner

**Node:** `12314:14693` · **Type:** SF App Component (Molecule)
**Surface:** Homepage (top of page)

| Property | Value |
|---|---|
| Width | 375px (full device width) |
| Background | `surface.base` (`#FFFFFF`) |
| Content Padding | 8px vertical |
| Icon-to-Text Gap | 8px (`spacing.1000`) |
| Bottom Divider | 2px (non-standard, thicker than 1px default) |
| Text | TextBody Caption (13px/19.5px Regular, `#211E22`), centered |
| Layout | Centered horizontal row |

**[Flag] Non-standard icon:** Uses a custom "Shipping Accent Icon" at 34.56×24px, not the standard 24×24 `shipping` icon from Homebase. Creates a maintenance gap.

**[Flag] Non-standard divider:** Bottom divider is 2px (`strokeWeight.medium`), not standard 1px. Likely intentional for visual weight.

---

### G.2 In Your Cart

**Node:** `15490:5675` (composed), `15442:7893` (content base) · **Type:** SF App Component (Molecule)
**Surface:** Homepage

**In Your Cart / Content (Base)** (`15442:7893`):

**Props:** `singleImage` (bool), `3ImageGrid` (bool), `subtotalValue` (string)

| Property | Value |
|---|---|
| Width | 314px (within card padding) |
| Gap | 16px (`spacing.2000`) |
| Layout | Horizontal: Text+CTA (140px) &#124; Images (flex) |
| Subtotal | TextBody Bold 16px, wrapping |
| Items Count | Regular 16px/20px (non-standard LH) |
| Button | 113px wide, 32px tall, primary fill |
| Single Image | 96×96px, 4px radius |
| 3-Grid | Large left (flex) + 2 stacked right (43px each), 4px gap |

**[Flag] Item count line height:** Uses 20px, not standard 24px. Tightens spacing.

**In Your Cart (Composed)** (`15490:5675`):

**Props:** `itemCount` ("1-2" | "3+")

| Property | Value |
|---|---|
| Width | 343px |
| Gap | 16px |
| Title | TextHeading Section Title (21.88px/28.44px Bold) |
| Card | ContentCard Subtle (white bg, 1px `#D1D1D6` border, 4px radius, 24px padding) |
| 1-2 items | Single product image |
| 3+ items | 3-grid image layout |

**[Flag] No empty state defined.** Component assumes items are always in cart.

---

## Molecule Composition Map

This graph shows every molecule's dependency on Homebase primitives (Part 2).

### Tier 1: Direct Primitive Compositions

```
CollectionHeading → TextHeading, TextBody, Button
ResponsiveImageCard → Image, TextBody (×3)
CompactImageCard → Image, TextBody (×2)
Sponsored → TextBody (locked)
DeliveryPromiseBadge → TextBody
ListingCollectionCTA → TextAction (header) | Button (footer)
BasketCardSubtitle → TextBody (×3)
```

### Tier 2: Multi-Primitive + Sub-Component Compositions

```
ListingCardVertical → Image, Flag, FavoriteButton, TextBody (×5), ReviewStars, Infobadge, Button, ListingPricing, ShippingWidget
ListingCardHorizontal → (same primitives as Vertical, zone layout)
CollectionCallout → TextHeading, TextBody, TextLink, Icon (Information), Illustration (swap)
EditorialText → TextBody (×2), TextHeading, Button
ValuePropList → TextHeading, TextBody, TextAction, Check icon
FAQList → TextHeading (×2), TextBody, TextReveal, Chevron icons
ReviewCard → ReviewStars, TextBody (×3), TextReveal, Carousel, Image, TextAction, Divider
ReviewsHeader → ReviewStars, TextBody, Divider (vertical)
ShippingWidget → TextBody (×N), TextInput, Button, DeliveryPromiseBadges
ListingPricing → TextBody (×6+), Infobadge, Pro Icon (vector)
BasketPricing → TextBody (×8+), Infobadge (×3), Pro Icon
InventoryWidget → Infobadge, TextBody
AddToCartButton → Button, Loading
ServicesList → MultiSelect, TextBody, TextAction, HBIcon
```

### Tier 3: Page-Level Compositions

```
Collection → CollectionHeading + (CollectionCarousel | CollectionGrid) → ResponsiveImageCard
Editorial → EditorialMedia + EditorialText
ListingCollectionCarousel → TopHeader|InlineHeader + CardRow → ListingCardVertical
ListingCollectionGrid → TextHeading + ListingCollectionCTA + ListingCardVertical grid
CondensedGridDisplay → TextHeading + ListingCardVertical (image-only grid) + CTA Overlay (Bottom Sheet)
TestimonialList → TextHeading + Testimonial (×5)
BasketCard → ListingCardImage + BasketPricing + NumericStepper + ShippingWidget + ServicesList + InventoryWidget
SavedBasketCard → BasketCard (reduced) + AddToCartButton
OrderSummary → TextHeading + TextBody (×N) + Divider + Button + LoyaltyBanner
InYourCart → TextHeading + ContentCard + InYourCartContent
```

---

## Cross-Batch Diagnostics & Flags

### Token Discrepancies

1. **Table List border color (`#C1C3CD`) vs. Homebase `border.base` (`#D1D1D6`):** The SF file uses `#C1C3CD` for table row borders. The Homebase system uses `#D1D1D6`. The difference is subtle (slightly more blue-tinted) but is a different token. Likely legacy. **Recommend:** Align to `#D1D1D6`.

2. **Free Shipping banner divider is 2px, not 1px:** Standard `strokeWeight.small` is 1px. The eyebrow banner uses 2px (`strokeWeight.medium`). Likely intentional for visual prominence.

3. **Testimonial List title uses non-standard 20/28.8 size:** Doesn't match TextHeading sizes (27.126, 21.88, 17.5). Closest is Subsection Title (17.5/24.5).

4. **Basket Pricing uses Semi Bold (600) vs. Listing Pricing Bold (700):** Deliberate distinction — cart de-emphasizes individual prices.

5. **Review Card customer name line height is 20px, not standard 24px.**

6. **In Your Cart item count line height is 20px, not standard 24px.**

### Non-Standard Assets

7. **Free Shipping Eyebrow uses custom 34.56×24px icon** instead of standard 24×24 `shipping` from Homebase. Maintenance gap.

8. **Best Value Stamp is a raster PNG badge**, not composed from Homebase primitives. Three language variants.

9. **Pro Icon is a vector asset**, not a text primitive.

10. **Credit Card Illustration is a custom SVG** (26×25.6px).

### Missing States

11. **Contact Info:** No error/loading states defined.
12. **Vizcon:** `error` prop exists but no error state design found.
13. **In Your Cart:** No empty state variant.
14. **Review Card date:** No date format validation (raw string `##/##/####`). Standardize to MM/DD/YYYY.
15. **Vizcon `expanded`:** Figma boolean, not dynamic state. No animation defined.

### Naming Conventions

16. All Batch 2B components use `🛍️` (SF App Component) prefix, not `📦` (Homebase primitive). Correct: they are storefront molecules composing Homebase primitives.

---

## Composability Rules (Molecule Additions)

These rules extend Part 3 with molecule-specific composition conventions.

1. **Listing Card sub-block order is fixed:** Available Choices → Product Name → Manufacturer Name → Selected Choices → Pricing → Review Stars → Inventory → Shipping → Sponsored → Current Item Badge → ATC. Cannot be rearranged.

2. **Flag placement:** Always bottom-left of image container, flush with edges. Uses `borderRadius: 0 4px 0 8px` (matching image bottom-left corner).

3. **Favorite Button placement:** Always top-right, 8px padding from image edges. Semi-transparent white background (90% opacity).

4. **Best Value Stamp placement:** Always top-left, 8px padding. Only visible in Browse and Full configs.

5. **Pricing hierarchy:** Current price is always largest (17.5px Bold compact / 27.34px Bold PDP). Previous price is always 13px strikethrough. Sale color (#990E35) overrides base when `sale=true`. Flash deal badge follows price inline.

6. **Delivery badges stack horizontally** with 4px gap, wrapping if needed. Speed (green) and Premium (purple) can co-exist.

7. **Grid composition:** PLP grids use 2-column layout with 12px gap. Condensed grids use 2px gap (tight mosaic). Both use 8px outer border-radius.

8. **CTA position convention:** Header CTAs are text links (right-aligned). Footer CTAs are secondary buttons (centered).

9. **ReviewStars color convention:** Non-interactive = Black (`#211E22`). Interactive = Primary (`#7B189F`). Applied consistently across Review Card (black) and Reviews Header small (purple).

10. **Pricing system boundary:** Listing Pricing (Domain D) governs PDP and PLP. Basket Pricing (Domain E) governs Cart. They share sub-component patterns but differ in weight (700 vs 600), available discount lines, and layout.

---

## Figma Node Reference (Molecules)

All molecules live in Figma file `jjLXa6QT9O4FD45VdekQwi` (SF App Components Library).

### Domain A: Discovery & Browse
| Component | Node ID |
|---|---|
| Collection Heading | `20141:1899` |
| Responsive Image Card | `1381:98374` |
| Compact Image Card | `1381:99288` |
| Collection Carousel (sub) | `28813:20938` |
| Collection Grid (sub) | `1381:100713` |
| Collection (composed) | `1381:102248` |
| Collection Callout | `5287:188458` |
| Listing Card Vertical | `20608:63917` |
| Listing Card Horizontal | `30742:1760` |
| Listing Best Value Stamp | `29878:104690` |
| Listing Collection CTA | `21465:43926` |
| Listing Collection Carousel | `14577:20318` |
| Listing Collection Top Header | `28460:73563` |
| Listing Collection Inline Header | `28460:121139` |
| Inline Header Image | `28460:121150` |
| Card Row | `28501:80903` |
| Listing Collection Condensed Grid | `28158:15695` |
| CTA Overlay (Bottom Sheet) | `28875:152835` |
| Condensed Grid Set | `28251:88386` |
| Listing Collection Grid | `20659:164457` |
| CTA Overlay (Grid Veil) | `26031:87606` |
| Sponsored | `29701:90305` |
| Editorial Media | `24442:4744` |
| Editorial Text | `24442:4750` |
| Editorial (composed) | `24442:4825` |
| Customer Photos Carousel | `12586:78938` |
| Media Tray Carousel | `2668:320209` |

### Domain B: Product Detail
| Component | Node ID |
|---|---|
| Listing Title | `12184:24555` |
| Contact Info | `12571:1823` |
| Table List Row (base) | `2668:321638` |
| Table List (composed) | `12593:81210` |
| Base Vizcon | `16011:25427` |
| Vizcon (composed) | `8708:42377` |
| Testimonial (sub) | `24631:7765` |
| Testimonial List | `24631:7791` |
| Value Prop List | `24631:8932` |
| Value Prop (sub) | `24631:8850` |
| FAQ List | `32534:14676` |
| FAQ (sub) | `32534:14576` |
| Review Card | `2676:321383` |
| Reviews Header | `2531:318992` |

### Domain C: Shipping & Delivery
| Component | Node ID |
|---|---|
| Shipping Widget (root) | `8500:224` |
| Delivery Promise | `1752:71021` |
| Badge: Speed | `14563:15320` |
| Badge: Premium | `27473:62322` |
| Badge: Plain | `27477:62019` |
| Paid Shipping Message | `1752:71032` |
| Delivery Method | `1752:71039` |
| Est Arrival + Zip | `8521:2321` |
| Est Arrival | `1752:71044` |
| Zip Code | `1752:71049` |
| Zip Code Input | `3232:341373` |
| Zip Code Update Button | `5504:327` |
| Scheduled Delivery in Checkout | `17071:12475` |

### Domain D: Pricing System
| Component | Node ID |
|---|---|
| Listing Pricing (root) | `3422:341765` |
| Listing Card Pricing Variation | `2760:323666` |
| PDP Pricing Variation | `2873:323549` |
| Prefix | `7946:1595` |
| Suffix | `4575:183900` |
| Previous (Strikethrough) | `2760:323710` |
| Secondary (Per-Item) | `2760:323749` |
| Promo Message | `4575:185520` |
| Flash Deal % Off | `31986:199230` |
| Flash Deal Event & Timer | `33437:2177` |
| Pro Icon | `4575:185030` |
| VAT Pricing Message | `31964:171529` |
| Pricing Message | `2760:323754` |
| Open Box Price | `34020:66963` |
| Brand New Price | `34020:66974` |
| Error State | `12279:29642` |
| Special Offers (composed) | `34006:67261` |
| Special Promotional Offer Type | `34006:66755` |
| Custom Badge | `33437:108432` |
| Financing Message (composed) | `31508:97989` |
| Financing Message (base) | `31462:470` |
| Financing Divider | `31462:455` |
| Financing Title | `31508:97891` |
| Credit Card Illustration | `31477:4307` |

### Domain E: Cart & Checkout
| Component | Node ID |
|---|---|
| Basket Pricing (composed) | `30334:52956` |
| Currency | `30334:52782` |
| Strikethrough Price | `30334:52789` |
| Price Per Item | `30334:52796` |
| Customer Price | `30334:52799` |
| Promo Code | `30334:52792` |
| Promo Badge | `30334:52808` |
| Bulk Savings Badge | `30334:52810` |
| Flash Deals | `32101:9435` |
| Quote Discount | `30334:52812` |
| Employee Discount | `30334:52816` |
| Basket Card Subtitle | `30491:48222` |
| Basket Card | `29704:49012` |
| Saved Basket Card | `30172:189082` |
| Order Summary | `32098:10441` |
| Add-On Service | `26436:6539` |
| Services List (composed) | `26436:6599` |

### Domain F: Conversion
| Component | Node ID |
|---|---|
| Add to Cart Button | `2613:319725` |
| Inventory Widget | `2386:318864` |
| Banner (Promotional Image) | `1381:99118` |

### Domain G: Homescreen
| Component | Node ID |
|---|---|
| Free Shipping Eyebrow Banner | `12314:14693` |
| In Your Cart (composed) | `15490:5675` |
| In Your Cart Content (base) | `15442:7893` |

---

# PART 3: COMPOSABILITY RULES

## 3.1 Layout Rules

1. **Full-width image blocks** go edge-to-edge (0 margin). Content blocks use 16px (`spacing.2000`) page margins.
2. **Card containers** use `border.base` at 1px, `borderRadius.medium` (8px), 16px padding.
3. **Section breaks** use Section Title (21.88px) or Page Title (27.126px) headings with 24px or 32px vertical gap.
4. **Product grids** are 2-column with 12px (`spacing.1500`) gap.
5. **One filled CTA per viewport.** Outlined = secondary/repeated. Tertiary = utility.
6. **44px minimum tap target** (48px used in most components).

## 3.2 Color Hierarchy

1. **Text:** `label.base` (`#211E22`) → `label.baseSubtle` (`#4D4A4F`) → `label.disabled` (`#93939A`). Functional color only for sale/positive/warning/link.
2. **One accent:** `brand.core.primary` (`#7B189F`). Sale red is sale-only. Green is delivery-only.
3. **Shadows are used sparingly.** Elevation via borders and background differentiation is default. Shadows for floating elements only.
4. **Subtle tint surfaces:** `surface.primarySubtle` (`#F8F3FA`) and `background.saleSubtle` (`#F2D0D9`) for blocks needing attention without strong fills.

## 3.3 Image & Badge Placement

1. **Image badges:** bottom-left (promotional), top-left (Verified). Heart/favorite top-right.
2. **Primary CTAs use `borderRadius.round`** (pill). Card CTAs use `borderRadius.button` (8px).

## 3.4 Component Composition Patterns

### Product Card (PLP)
```
┌─────────────────────────────────────┐
│ [Image — borderRadius.medium]        │
│ ☑ Verified (top-L)    ♡ (top-R)     │
│ ┌──────────────────┐                │  bg: sale, radius: small
│ │ 5 Days of Deals  │                │
│ └──────────────────┘                │
│ + More Options (13px, baseSubtle)    │
│ Product Name (16px, label.base)      │  2 lines max
│ Brand Name (16px, label.baseSubtle)  │
│ $450.00 (16px/bold, label.sale)      │
│   $510.00 (16px, strikethrough)      │
│ ★★★★☆ 861 (brand.primary, 13px)     │
│ ┌──FREE Fast Delivery──┐            │
│ └──────────────────────┘            │
│ Get it by Wed, Apr 8 (13px)          │
│ ┌───Add to Cart────────┐            │  border: primary, 8px radius
│ └──────────────────────┘            │
└─────────────────────────────────────┘
```

### Badge System
| Badge | Background | Text | Radius | Placement |
|---|---|---|---|---|
| Promotional deal | `background.sale` | `label.inverse` | 4px | Bottom-left on image |
| "Sale" | `background.sale` | `label.inverse` | 4px | Bottom-left on image |
| "Low Stock" | `surface.neutralSubtle` | `label.base` | 4px | Inline |
| Wayfair Verified | `brand.core.primary` | `label.inverse` ✓ | circular | Top-left |
| "FREE Fast Delivery" | `background.speedShipping` | `label.speedShipping` | 4px | Inline |
| "Sponsored" | none | `label.baseSubtle` 13px | none | Inline text |

### Buttons
| Type | Background | Border | Text | Radius |
|---|---|---|---|---|
| Primary filled | `background.primary` | none | `label.inverse` | `round` |
| Secondary outlined | `background.secondaryIdle` | `border.primary` | `label.primary` | `button` (8px) |
| Tertiary outlined | `background.tertiaryIdle` | `border.tertiaryIdleSubtle` | `label.base` | `round` |
| Disabled | `background.disabled` | none | `label.inverse` | inherits |

### Chips
| Type | Background | Border | Text | Radius |
|---|---|---|---|---|
| Filter inactive | transparent | `border.tertiaryIdleSubtle` | `label.base` | `round` |
| Filter active | `background.primary` | none | `label.inverse` | `round` |
| Applied (dismissible) | transparent | `border.base` | `label.base` + × | `round` |
| Category (homepage) | `surface.neutralSubtle` | none | `label.base` | `round` |

### Cards
| Type | Background | Border | Radius | Padding |
|---|---|---|---|---|
| Content card | `surface.base` | `border.base` 1px | 8px | 16px |
| Subtle card | `surface.neutralSubtle` | none | 8px | 16px |
| Rewards card | `surface.base` + gradient | `border.base` | 12px | 16px |

## 3.5 Slot Pattern

Many components use **instance swap slots** (dashed purple rectangles in Figma). These accept any child component:

- **Accordion:** `swapContent` — expanded content area
- **Content Card:** `slot1`/`slot2`/`slot3` — stacked content areas (48px each)
- **Carousel:** `swapRow{N}Column{M}Content` — each cell is a slot
- **Image:** `swapImage` — image content
- **Bottom Sheet:** `swapContent` — body content
- **Full Sheet:** `swapContent` — body content

## 3.6 Known Diagnostics & Conflicts

1. **Token file vs. Figma type scale mismatch:** Token JSON has clean values (14, 16, 20, 24px). Figma uses fractional (17.5, 21.88, 27.126px). Use Figma values.
2. **Three names for `#D1D1D6`:** `background.NeutralSubtle`, `background.InverseSubtle`, and `border.base` all resolve to the same value.
3. **iOS26 nav conflicts with existing nav:** Different icon set, frosted glass vs. flat, SF Pro vs. Sofia Pro, selection pills vs. border indicators. Treat iOS26 as platform override.
4. **Safe area discrepancy:** iOS26 = 25px bottom, design primitives = 34px bottom.
5. **Search input radius mismatch:** Top Nav says `$border-radius--large` (12px) but renders at 8px. Verify per-surface.

---

# PART 4: ICON LIBRARY

116 icons, all 24×24 viewBox. Default stroke: `#211E22`, strokeWidth 1.5, strokeLinecap round, strokeLinejoin round.

## Usage

```jsx
import { Icon } from './homebase-icons';
// <Icon name="cart" size={24} color="#211E22" />
```

## Complete Icon Index

### Navigation & Arrows
`arrowCTALeftAndroidAndWeb`, `arrowCTALeftIOS`, `arrowCTARightAndroidAndWeb`, `arrowCTARightIOS`, `chevronCarouselLeft`, `chevronCarouselRight`, `chevronDown`, `chevronDownFilled`, `chevronLeftFilled`, `chevronRightFilled`, `chevronUp`, `chevronUpFilled`, `jumpToFirst`, `jumpToLast`, `sortAsc`, `sortDesc`, `sortHorizontal`, `sortVertical`

### Actions
`cart`, `cartAdd`, `check`, `copy`, `decrease`, `delete`, `dismiss`, `download`, `downloadCenter`, `edit`, `filter`, `flip`, `fullScreen`, `increase`, `openNewTab`, `pause`, `play`, `replay`, `rotateLeft`, `rotateRight`, `scan`, `search`, `shuffle`, `skip`, `smallScreen`, `upload`, `zoomIn`, `zoomOut`

### Communication
`chat`, `email`, `liveHelp`, `notification`, `phone`, `sms`, `writeAReview`

### Content & Media
`attachment`, `camera`, `captions`, `date`, `folder`, `grid`, `image`, `list`, `reports`, `swatches`, `tag`, `tickets`

### Commerce
`creditCard`, `heartFilled`, `heartUnfilled`, `installation`, `myOrders`, `myProjects`, `protection`, `registry`, `shipping`, `shops`, `starFilled`, `starUnfilled`

### Status & Information
`alert`, `blocked`, `helpCenter`, `information`, `success`, `timer`, `trendDown`, `trendUp`, `warning`

### User & Settings
`account`, `dragHandle`, `idFace`, `idTouch`, `language`, `location`, `locked`, `menu`, `more`, `mute`, `settings`, `shareAndroid`, `shareIOS`, `share`, `sound`, `thumbsDown`, `thumbsUp`, `thumbsUpFilled`, `unlocked`, `view`, `hide`, `recentlyViewed`, `virtualAssistant`

### AR & Spatial
`augmentedRealityAndroid`, `augmentedRealityIOS`, `roomPlanner3d`

### Social & Brand
`tiktok`, `ai`

### Fill vs. Stroke Notes
Most icons are stroke-only. The following use `fill: true`:
- `dragHandle` (6 dots, fill only, no stroke)
- `more` (3 dots, fill only)
- `shareAndroid` (3 circles, fill + line stroke)
- `thumbsUpFilled` (fill only, no stroke)
- `tiktok` (two overlapping paths, both fill)
- `sms` (dots are fill, bubble is stroke)
- Several icons have mixed fill+stroke paths: `cart` (wheels filled), `shipping` (wheels filled), `shops` (windows filled), `starFilled`, `heartFilled`, `play`, `pause`, `skip`

### Special Stroke Widths
- `augmentedRealityIOS`: uses 0.45 and 0.8 strokeWidth (not default 1.5)

## Full Path Data

The complete icon path data is available in `homebase-icons.js` (833 lines). Each icon follows this structure:

```javascript
{
  "iconName": {
    paths: [
      { d: "M ...", stroke: true },           // stroke-only path
      { d: "M ...", fill: true, stroke: true }, // fill + stroke
      { d: "M ...", fill: true, stroke: false }, // fill only
      { d: "M ...", stroke: true, strokeWidth: 0.8 }, // custom stroke width
    ]
  }
}
```

---


# PART 5: DYNAMIC BLOCK INVENTORY

Working inventory of every block that can vary across surfaces, its variants, governing signals, and reuse patterns. Foundation for composition maps.

## PDP Blocks

### Block 1: Media Tray (Mandatory)
Product images, lifestyle photography, video, 360° views, UGC room photos.

| Variant | Trigger | Notes |
|---|---|---|
| Studio photography leads | Default / anonymous | Standard product shots first |
| UGC/real-home photos promoted | Evaluation stage; returning visitor; has room context | Similar-context photos surface first |
| "Complete the Look" integration | Category = furniture/decor; has viewed styled rooms | Shoppable hotspots in lifestyle imagery |
| In-room visualization | Returning customer with room photo; initiates "See it in my room" | Product rendered into uploaded space |
| Influencer/brand takeover | Active influencer partnership | Large hero featuring influencer content |

Reusable: PDP only (thumbnails on PLP/carousels)

### Block 2: Product Identity (Mandatory)
Product name, brand, key specs headline. Minimal variation.
Reusable: PDP only

### Block 3: Price Block (Mandatory)
Price display, financing options, promotional messaging.

| Variant | Trigger |
|---|---|
| Standard pricing | Default |
| Membership pricing push | Close to membership threshold; high predicted LTV |
| Layaway/Affirm financing lead | Price sensitivity signals; past financing usage; basket in financing range |
| Hot deal pricing | Active promotion; deal-seeking behavior |
| Clearance pricing | Product in clearance; browses sale categories |

Reusable: PDP, Cart (line-item), PLP (card price)

### Block 4: Badging (Mandatory — which badges are dynamic)
Product badges (hot deal, best seller, eco-friendly, etc.)

| Variant | Trigger |
|---|---|
| Hot deal / promotional | Active promo; deal-seeking behavior |
| Category-relevant | Category context (e.g., "Made in North Carolina") |
| Social proof | High engagement; discovery/evaluation mode |
| Affinity | Customer context match ("Popular with renters") |
| Sustainability/origin | Interest in sustainability filters |
| No badge | Badge fatigue risk; nothing contextually relevant |

Key rule: Badges are infinite in eligibility but ranked in display. Show 1 (maybe 2), not 5. Consistency within session is an unresolved guardrail.

Reusable: PDP, PLP cards, carousels, cart line items

### Block 5: AI Product Highlights (Mandatory — content dynamic)
Key product attributes, replacing static bullet lists.

| Variant | Trigger |
|---|---|
| Durability/cleanability leads | Kid-friendly categories; family signals |
| Dimensions/fit leads | Filtering by dimensions; small-space signals |
| Style coherence leads | Established style profile; design-conscious browsing |
| Value/quality leads | Price-sensitive pattern; comparison behavior |
| Decision-factor adaptive | Mixed signals; uses review dimension tagging |

Reusable: PDP (full), PLP cards (1-line condensed), carousel tooltips

### Block 6: Review Synthesis (Mandatory — lens dynamic)

| Variant | Trigger |
|---|---|
| General synthesis | Anonymous / no signal |
| Personal-lens synthesis | Established preferences/decision factors |
| Concern-specific synthesis | Viewed similar + bounced; objection pattern detected |

Reusable: PDP (full), companion panel (conversational), PLP (condensed)

### Block 7: Description Block (Mandatory — position dynamic)
Content is fixed. Position on page moves based on higher-value optional blocks promoted above it.
Reusable: PDP only

### Block 8: Buy the Family / Complete the Collection (Optional)
Cross-sell showing matching products in same family/finish line.

| Variant | Trigger |
|---|---|
| Appliance family | Category = appliances; product has family associations |
| Plumbing/hardware family | Category = plumbing/bath hardware |
| Furniture collection | Category = furniture; part of named collection |
| Seasonal bundle | Category = seasonal/frequency |

Position: Higher when customer shows project-scope signals. Reusable: PDP, Cart

### Block 9: Complete the Look (Optional)
Styled room/scene with complementary items from other categories.

| Variant | Trigger |
|---|---|
| AI-generated room scene | AI-renderable context; discovery/evaluation stage |
| Curated editorial look | Part of editorial/trend story |
| Personalized look | Returning customer with style profile |

Position: Promoted for furniture, decor, lighting. Reusable: PDP, PLP ("shop the look"), Homepage

### Block 10: Configure This Product (Optional)
Interactive configurator for customizable products. Shows when product is configurable. High on page. Reusable: PDP only

### Block 11: Comparison (Optional)

| Variant | Trigger |
|---|---|
| Auto-populated | Viewed 2+ SKUs in same class |
| Category-generic | Category = appliances; evaluation mode |
| AI-populated | Requested via companion |

Position: Promoted during comparison behavior. Reusable: PDP, Cart, PLP, Companion panel

### Block 12: Financing Details (Optional)

| Variant | Trigger |
|---|---|
| Affirm/Klarna breakdown | Price-sensitive; basket in financing range |
| Membership ROI | Near membership threshold |
| Bundle financing incentive | Multiple items in cart/session |

Reusable: PDP, Cart

### Block 13: Companion Access Point / Prompt Chips (Optional)

| Variant | Trigger |
|---|---|
| Product-specific questions | Default for products with common questions |
| Comparison prompt | Browsed alternatives |
| Project prompt | Project-scope signals |
| Friction-point prompt | Hesitation signals (long dwell, scroll up/down) |
| Suppressed | Early-stage anonymous; low engagement |

Reusable: PDP, PLP, Cart, Homepage

### Block 14: Taste Checkpoint / Preference Confirmation (Optional)

| Variant | Trigger |
|---|---|
| Style confirmation | 70%+ confidence on style direction |
| Category focus confirmation | Browsing across related categories |
| Suppressed | Below confidence threshold; anonymous; first visit |

One per session max. Reusable: PLP (primary), PDP, Homepage

### Block 15: "You Might Also Need" / Accessories (Optional)
Contextual add-ons based on primary product. Category-driven (box spring for mattress, pillows for sofa). Reusable: PDP, Cart

### Block 16: Trend / Seasonality Block (Optional)

| Variant | Trigger |
|---|---|
| Seasonal tie-in | Seasonal category; seasonal timing |
| "Buy the Trend" | Active trend; trend-adjacent browsing |
| Influencer/editorial | Active campaign |

Reusable: PDP, PLP, Homepage

## PLP / Super Browse Blocks

### Block 17: Grid Layout (Mandatory — structure dynamic)

| Variant | Trigger |
|---|---|
| Standard grid (48 items) | Default |
| Reduced grid + content interleaving | Strong enough signal to curate tightly (8 → content → 8) |
| Personalized sort | In-session behavior; returning customer profile |

### Block 18: Content Blocks (interspersed in grid) (Optional)
Styled rooms, trend stories, project inspiration inserted between product groups.
Reusable: PLP, Homepage feed

### Block 19: Smart Pre-Filters (Optional)
Pre-applied filters for returning visitors. Requires 5+ sessions of consistent filter behavior. Always shows "Show all" escape.
Reusable: PLP, Search results

### Block 20: Elimination Controls (Optional)
"Not for me" dismissal with optional structured reasons (style, price, size, already have it).
Reusable: PLP, Homepage recs, Post-purchase

## Cart Blocks

### Block 21: Cart Layout (Mandatory — structure dynamic)

| Variant | Trigger |
|---|---|
| Full detail | 1–5 items |
| Progressive loading | 6–15 items (prices first, delivery dates shimmer) |
| Summary view | 16+ items (collapsed with expand-on-demand) |

### Block 22: Cart Financing Summary (Optional)
Basket-level financing. Same logic as PDP (#3) applied to full basket.
Reusable: Cart, Checkout

### Block 23: Cart Comparison (Optional)
Compare similar items already in cart. Shows when 2+ items in same category.
Reusable: Cart, PDP, PLP

### Block 24: Cart "Complete the Look" / Intelligent Add-ons (Optional)
Style-coherent suggestions based on cart composition + taste profile.
Reusable: Cart, Checkout

## Homepage Blocks

### Block 25: Hero / Entry Points (Mandatory — content dynamic)

| Variant | Trigger |
|---|---|
| Generic category tiles | Anonymous |
| Project continuity | Returning with active project |
| Personalized entry points | Established style/category profile |
| Seasonal/life-event | Seasonal timing; life-stage signals |

### Block 26: Recommendation Carousels (Optional — content/ranking dynamic)
Which carousels appear, their order, and products within. Governed by customer profile + session context.
Reusable: Homepage, Category landing, Post-purchase

## Cross-Surface Blocks

### Block 27: Saved Composite Cards (New concept)
Persistent cards capturing AI interaction output (comparison, styled look, project plan) as structured artifacts.
Reusable: Saved items, Homepage, Companion, Cart (reference), Shareable externally

### Block 28: Signal Capture Interactions
Lightweight engagement for preference signal (thumbs up/down, style quizzes, room remixing).
Reusable: Homepage, idle moments, email/push, post-purchase

## Signals Reference

**Customer-level:** Relationship stage, price sensitivity, style profile, life stage, project scope, category affinity, financing propensity, decision mode (discovery → evaluation → comparison → confidence-building)

**Product/category-level:** Category, product family membership, configurability, active promotions, influencer campaigns, review volume/dimensions

**Session-level:** Entry point, browse pattern (linger/dismiss/compare), cart contents, time in session, return vs. new

**Contextual:** Seasonality, geo/zip, device/platform

## Open Questions

1. Badge consistency within a session — if system learns mid-session, should badges change on already-viewed pages?
2. Block count limits per page — max optional blocks on PDP? Varies by device?
3. Who owns the ranking algorithm — design defines what to rank between; ML owns the model. Rules/guardrails are design decisions.
4. Interaction between optional blocks — if both "Buy the Family" and "Complete the Look" qualify, do both show? Exclusion rules?
5. Consistency across surfaces within a session — if PDP shows membership pricing, does PLP? Cart?
6. Mobile vs. desktop composition — block count and priority likely differ by device.

---

# PART 6: FIGMA NODE REFERENCE

All components live in Figma file `mN0VlXdyPJ8XLn5BOotiGm`.

| Component | Node ID(s) |
|---|---|
| Chip | `22181:9664` |
| Flag | `21621:2787` |
| Review Stars | `21430:3860` (composed), `21430:4022` (base) |
| Infobadge | `21519:2813` (composed), `22277:6671` (base) |
| Text Heading | `21275:776` |
| Text Body | `21258:1753` |
| Favorite Button | `21683:30656` |
| Button | `22130:9817` |
| Accordion | `34133:1611` (composed), `37486:1589` (base) |
| Content Card | `30878:827` |
| Tabs | `21728:28821` (composed), `21728:28750` (segment) |
| Carousel | `21697:28628` |
| Image | `21318:13395` (composed), `22180:137074` (base) |
| Image Stepper | `27006:6680` (composed), `27417:6633` (base) |
| Numeric Stepper | `21650:2962` |
| Search Input | `22048:24850` |
| Single Select | `21282:1652` |
| Multi Select | `21343:2052` (composed), `34184:923` (base) |
| Selectable | `34364:1359` (composed), `34354:834` (base) |
| Text Input | `21308:21777` |
| Pill | `22181:9384` (composed), `31209:930` (base) |
| Bottom Sheet | `21651:3026` |
| Full Sheet | `43957:1856` |
| Nav Header (base) | `29457:1238` |
| Non-Sticky Heading (base) | `43957:1789` |
| Sticky Footer (base) | `43957:7821` |
| Banner | `21950:4923` |
| Alert | `21987:23949` |
| Snackbar | `22061:31888` |
| Tooltip | `21887:5314` |
| Action Sheet | `22067:11954` |
| Loading | `21530:3388` |
| Top Nav Icon Button | `22052:11019` |
| Top Nav Bar | `22052:9628` |
| (iOS26) Bottom Nav | `48486:854` |
| (iOS26) Nav Icons | `48518:533` |
| (iOS26) Tab Bar Button | `48486:839` |
| (iOS26) Tab Bar Search | `48486:828` |
| (iOS26) Status Bar | `48489:558` |
| (iOS26) Top Buttons | `48620:1722` |
| (iOS26) Top Toolbar | `48620:1551` |
| Divider | `21291:15204` |
| Drag Indicator | `21461:4032` |
| Notification Badge | `21872:4743` |
| Strikethrough | `38048:154` |
| Text Action | `27261:6934` |
| Text Reveal | `27481:6755` |

---

*End of contract. This file is the single source of truth for Claude Code sessions building Wayfair app UI.*
