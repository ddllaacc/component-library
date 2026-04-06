# Wayfair iOS App: Design System Primitives

Extracted from 17 app screenshots and the Homebase Design Tokens (Wayfair Theme v1.0.0, sourced from Figma). This is the constraint set for composing dynamic block variants.

---

## 1. Color Tokens

### Primitive Brand Colors
| Token Path | Value | Usage |
|---|---|---|
| `brand.core.primary` | `#7B189F` | Primary CTA fills, active tab bar items, links, star ratings, Verified badge, selected variant border, review chip active border, financing text, rewards branding |
| `brand.core.hover` | `#893CAA` | Hover state for primary interactive elements |
| `brand.core.active` | `#5C1277` | Pressed/active state for primary interactive elements |
| `brand.sale.primary` | `#990E35` | Sale badge backgrounds ("5 Days of Deals", "Sale", "30-Day Low Price"), sale price text |
| `brand.sale.hover` | `#C4113F` | Hover state for sale elements |
| `brand.sale.active` | `#790B33` | Pressed state for sale elements |

### Primitive Neutrals
| Token Path | Value | Usage |
|---|---|---|
| `universal.white` | `#FFFFFF` | Primary background, CTA text on fills, card backgrounds |
| `universal.black.80` | `#211E22` | Primary text (product names, headings, body copy). This is the app's "black" — not pure #000 |
| `universal.black.60` | `#4D4A4F` | Subtle text (brand names, secondary labels) |
| `universal.black.30` | `#93939A` | Disabled text, placeholder text |
| `universal.black.20` | `#D1D1D6` | Borders (default), dividers, disabled borders |

### Primitive Functional Colors
| Token Path | Value | Usage |
|---|---|---|
| `universal.green.primary` | `#245728` | Positive labels (delivery confirmation text) |
| `universal.green.hover` | `#247139` | Speed shipping label text |
| `universal.green.subtle` | `#B3DBB3` | Positive subtle backgrounds |
| `universal.red.primary` | `#9B1000` | Negative/error labels |
| `universal.red.subtle` | `#F8C4C4` | Negative subtle backgrounds |
| `universal.orange.primary` | `#BD5500` | Warning labels |
| `universal.orange.subtle` | `#FFC494` | Warning subtle backgrounds |

### Semantic Surface & Background
| Token Path | Value | Usage |
|---|---|---|
| `surface.base` | `#FFFFFF` | Page background |
| `surface.inverse` | `#211E22` | Dark surface (inverse contexts) |
| `surface.neutralSubtle` | `#F5F5F5` | Subtle card backgrounds, filter chip fills, disabled background |
| `surface.primarySubtle` | `#F8F3FA` | Light purple tint surface (premium shipping background, secondary hover) |
| `background.primary` | `#7B189F` | Primary button fills, prominent purple backgrounds |
| `background.sale` | `#990E35` | Sale badge fills, promotional banner accents |
| `background.saleSubtle` | `#F2D0D9` | Sale subtle background (light pink tint) |
| `background.speedShipping` | `#EDF7EC` | Speed/fast delivery background tint |
| `background.premiumShipping` | `#F8F3FA` | Premium shipping background tint |
| `background.positive` | `#245728` | Positive action fills |
| `background.positiveSubtle` | `#B3DBB3` | Positive subtle fills |
| `background.negative` | `#9B1000` | Negative/error fills |
| `background.negativeSubtle` | `#F8C4C4` | Negative subtle fills |
| `background.disabled` | `#93939A` | Disabled button fills |
| `background.disabledSubtle` | `#F5F5F5` | Disabled subtle fills |

### Semantic Labels
| Token Path | Value | Usage |
|---|---|---|
| `label.base` | `#211E22` | Primary text |
| `label.baseSubtle` | `#4D4A4F` | Secondary text (brand names, metadata) |
| `label.inverse` | `#FFFFFF` | Text on dark/filled backgrounds |
| `label.primary` | `#7B189F` | Purple text links, active states, financing callouts |
| `label.sale` | `#990E35` | Sale price text, savings callouts |
| `label.positive` | `#245728` | Positive text (delivery confirmations) |
| `label.speedShipping` | `#247139` | "FREE Fast Delivery" text |
| `label.premiumShipping` | `#7B189F` | Premium shipping text (purple) |
| `label.negative` | `#9B1000` | Error text |
| `label.warning` | `#BD5500` | Warning text |
| `label.disabled` | `#93939A` | Disabled text |

### Semantic Borders
| Token Path | Value | Usage |
|---|---|---|
| `border.base` | `#D1D1D6` | Default card borders, dividers, input borders |
| `border.primary` | `#7B189F` | Selected variant border, active chip border, focused input border |
| `border.secondaryIdle` | `#4D4A4F` | Secondary button borders (outlined buttons at rest) |
| `border.secondarySubtle` | `#777279` | Subtle secondary borders |
| `border.tertiaryIdleSubtle` | `#93939A` | Tertiary/de-emphasized borders (inactive chips, quantity selector) |
| `border.disabled` | `#93939A` | Disabled borders |

---

## 2. Typography

### Font Family
```
font-family: 'Sofia Pro', Poppins, -apple-system, BlinkMacSystemFont, sans-serif;
```

Sofia Pro is the primary typeface. Poppins as the first fallback (closest match in weight/proportion from Google Fonts, useful for prototyping). System fonts as final fallback.

### Type Scale
| Token | Size | Line Height | Weight | Usage |
|---|---|---|---|---|
| `scale.7000` | 40px | tight (1.2) | 700 | Hero/marketing display |
| `scale.6000` | 32px | tight (1.2) | 700 | Page titles ("Sectionals", "Filter", "Reviews") |
| `scale.5000` | 28px | tight (1.2) | 700 | Large display (rating number "4.1") |
| `scale.4000` | 24px | tight-base | 700 | PDP product name, large price display |
| `scale.3000` | 20px | 24px | 700 | Section headers ("Customers are saying", "Compare Similar Items", homepage section titles) |
| `scale.2000` | 16px | 24px | 700 | Subsection headers, bold labels, "Product Overview" |
| `scale.1000` | 14px | 24px | 400 | Body text, brand names, card product names, metadata, descriptions, reviews |
| `scale.500` | 11px | 16px | 400 | Small labels ("Sponsored", "+ More Options", "AI-generated from customer reviews", badge text) |

### Weight Tokens
| Token | Value |
|---|---|
| `fontWeight.regular` | 400 |
| `fontWeight.medium` | 500 |
| `fontWeight.semibold` | 600 |
| `fontWeight.bold` | 700 |

---

## 3. Spacing

| Token | Value | Common Usage |
|---|---|---|
| `spacing.500` | 4px | Tight stacking (between lines of product name, between stars and count) |
| `spacing.1000` | 8px | Default inline gap, between price and rating |
| `spacing.1500` | 12px | Card gap in 2-column grids, gap between chips |
| `spacing.2000` | 16px | **Page margin (left/right)**, internal card padding, loose vertical stacking |
| `spacing.2500` | 20px | Between sections within a block |
| `spacing.3000` | 24px | Section gap (between major sections) |
| `spacing.4000` | 32px | Large section gap |
| `spacing.5000` | 40px | Major page-level separation |
| `spacing.6000` | 48px | Hero spacing |

---

## 4. Border Radius

| Token | Value | Usage |
|---|---|---|
| `borderRadius.small` | 4px | Badge pills, small chip corners |
| `borderRadius.medium` | 8px | Product card images, variant thumbnails, card containers, review photos |
| `borderRadius.large` | 12px | Homepage inspiration grid images, larger card containers |
| `borderRadius.button` | 8px | Secondary/outlined button corners on cards |
| `borderRadius.round` | 9999px | Primary CTA pills, filter chips, applied filter tags, circular icon buttons |

---

## 5. Stroke Weight

| Token | Value | Usage |
|---|---|---|
| `strokeWeight.small` | 1px | Card borders, dividers, outlined button borders |
| `strokeWeight.medium` | 2px | Selected variant borders, active tab indicator |
| `strokeWeight.large` | 3px | Focus indicator ring |

---

## 6. iOS Screen Dimensions

| Property | Value |
|---|---|
| Screen width | 393px |
| Screen height | 852px |
| Status bar | 59px |
| Tab bar | 83px |
| Nav bar | 44px |
| Safe area bottom | 34px |
| Min tap target | 44px |
| Usable viewport | ~666px (excluding chrome) |
| PDP viewport (with sticky bar) | ~596-606px |

---

## 7. Component Patterns

### Product Card (PLP)
```
┌─────────────────────────────────────┐
│ [Image — borderRadius.medium]        │
│ ☑ Verified (top-L)    ♡ (top-R)     │
│ ┌──────────────────┐                │  bg: background.sale, radius: borderRadius.small
│ │ 5 Days of Deals  │                │  text: label.inverse, scale.500/bold
│ └──────────────────┘                │
│ + More Options (scale.500, label.baseSubtle) │
│ Product Name (scale.1000, label.base)│  2 lines max, truncated
│ Brand Name (scale.1000, label.baseSubtle) │
│ $450.00 (scale.2000/bold, label.sale) │
│   $510.00 (scale.1000, strikethrough, label.baseSubtle) │
│ ★★★★☆ 861 (brand.core.primary, scale.500) │
│ ┌──FREE Fast Delivery──┐            │  label.speedShipping, bg: background.speedShipping
│ └──────────────────────┘            │
│ Get it by Wed, Apr 8 (scale.500, label.baseSubtle) │
│ Sponsored (scale.500, label.baseSubtle) │
│ ┌───Add to Cart────────┐            │  border: border.primary, label.primary
│ └──────────────────────┘            │  borderRadius.button (8px)
└─────────────────────────────────────┘
```

### PDP Layout (Top to Bottom)
```
1. Media Tray — edge-to-edge, no margins
2. Product Identity — scale.4000/bold name, scale.1000 brand (underlined), stars + reviews link
3. Variant Selector — horizontal carousel, 120px thumbs, border.primary on selected (strokeWeight.medium)
4. Price Block — scale.4000/bold price + financing line (scale.1000, label.primary for link)
5. Delivery Block — card container (border.base, borderRadius.medium, spacing.2000 padding)
6. Quantity Selector — border.tertiaryIdleSubtle pill
7. Action Row — Save (outlined, borderRadius.round) + Add to Cart (filled, borderRadius.round)
8. Rewards Upsell — icon + scale.1000 text + label.primary link
9. Services — checkbox rows (border.base containers)
10. Product Overview — expandable row (scale.2000/bold + chevron)
11. "Get Everything You Need" — card container (border.base, borderRadius.medium)
12. Sponsored Product — horizontal card layout
13. "Compare Similar Items" — scale.3000 heading + 2-col product grid
14. "Get the Look" — full-width hero image + tab bar (label.primary active + underline) + product carousel
15. "More like this" — scale.3000 heading + 2-col image grid
```

### Badge System
| Badge Type | Background | Text | Radius | Placement |
|---|---|---|---|---|
| Promotional deal | `background.sale` | `label.inverse` | `small` (4px) | Bottom-left on image |
| "Sale" | `background.sale` | `label.inverse` | `small` (4px) | Bottom-left on image |
| "Low Stock" | `surface.neutralSubtle` | `label.base` | `small` (4px) | Inline below delivery |
| Wayfair Verified | `brand.core.primary` | `label.inverse` ✓ | circular | Top-left on image |
| "Current Item" | transparent | `label.baseSubtle` | `round` + `border.base` | Inline below delivery |
| "FREE Fast Delivery" | `background.speedShipping` | `label.speedShipping` | `small` (4px) | Inline below rating |
| "Sponsored" | none | `label.baseSubtle` scale.500 | none | Inline text |

### Buttons
| Type | Background | Border | Text | Radius |
|---|---|---|---|---|
| Primary filled | `background.primary` | none | `label.inverse` | `round` |
| Primary hover | `background.primaryHover` | none | `label.inverse` | `round` |
| Primary active | `background.primaryActive` | none | `label.inverse` | `round` |
| Secondary outlined | `background.secondaryIdle` | `border.primary` | `label.primary` | `button` (8px) |
| Tertiary outlined | `background.tertiaryIdle` | `border.tertiaryIdleSubtle` | `label.base` | `round` |
| Disabled | `background.disabled` | none | `label.inverse` | inherits |

### Chips
| Type | Background | Border | Text | Radius |
|---|---|---|---|---|
| Filter inactive | transparent | `border.tertiaryIdleSubtle` | `label.base` | `round` |
| Filter active/filled | `background.primary` | none | `label.inverse` | `round` |
| Applied (dismissible) | transparent | `border.base` | `label.base` + × | `round` |
| Review dimension | transparent | `border.base` | `label.base` scale.1000 | `round` |
| Category (homepage) | `surface.neutralSubtle` | none | `label.base` scale.1000 | `round` |

### Cards / Containers
| Type | Background | Border | Radius | Padding |
|---|---|---|---|---|
| Content card | `surface.base` | `border.base` 1px | `medium` (8px) | `spacing.2000` |
| Subtle card | `surface.neutralSubtle` | none | `medium` (8px) | `spacing.2000` |
| Rewards card | `surface.base` + purple gradient | `border.base` | `large` (12px) | `spacing.2000` |

---

## 8. Composability Rules

1. **Full-width image blocks** go edge-to-edge (0 margin). Content blocks use `spacing.2000` (16px) margins.
2. **Card containers** use `border.base` at `strokeWeight.small`, `borderRadius.medium`, `spacing.2000` padding.
3. **Section breaks** use `scale.3000`/bold headings with `spacing.3000` or `spacing.4000` vertical gap.
4. **Product grids** are 2-column with `spacing.1500` (12px) gap.
5. **Image badges** go bottom-left (promotional) and top-left (Verified). Heart top-right.
6. **One accent: `brand.core.primary` (#7B189F).** Sale red (`brand.sale.primary` #990E35) is sale-only. Green is delivery-only.
7. **Filled CTA = one per viewport.** Outlined = secondary/repeated. Tertiary outlined = utility.
8. **Text color hierarchy:** `label.base` → `label.baseSubtle` → `label.disabled`. Functional color only for sale/positive/warning/link.
9. **Shadows are available but used sparingly.** Elevation via `border.base` and background differentiation is the default. Shadows reserved for floating elements (sticky bars, modals, elevated cards).
10. **44px minimum tap target.**
11. **Primary CTAs use `borderRadius.round`.** Card CTAs use `borderRadius.button` (8px).
12. **Subtle tint surfaces available:** `surface.primarySubtle` (#F8F3FA) and `background.saleSubtle` (#F2D0D9) for blocks that need attention without strong fills.

---

## 9. Key Corrections from Token File

1. **Primary purple: `#7B189F`** (not #7B2D8E). More saturated than estimated.
2. **Sale red: `#990E35`** (not #8B1A32). Sale prices use this red, not purple.
3. **"Black": `#211E22`** (warm near-black, not pure #000).
4. **Font: Sofia Pro** (not Roboto or SF Pro). Poppins as fallback for prototyping.
5. **Border: `#D1D1D6`** (not #E5E5E5).
6. **Delivery green: `#247139`** (speed) / `#245728` (positive).
7. **Button radius:** Primary = `9999px` (pill). Card = `8px`.
8. **Subtle purple tint: `#F8F3FA`** — useful for new dynamic blocks.

---

## 10. Elevation / Shadows

| Token | CSS | Usage |
|---|---|---|
| `elevation.low` (Shadow 10) | `box-shadow: 0px 1px 2px 0px #211E2233` | Subtle lift — card hover states, minor floating elements |
| `elevation.mid` (Shadow 20) | `box-shadow: 0px 3px 6px 0px #211E2233` | Moderate lift — sticky bottom bar, floating action buttons |
| `elevation.high` (Shadow 30) | `box-shadow: 0px 5px 10px 0px #211E2233` | Prominent lift — bottom sheets, popovers |
| `elevation.sky` (Shadow 40) | `box-shadow: 0px 7px 14px 0px #211E2233` | Maximum lift — modals, overlay panels |

Shadow color is `#211E22` at 20% opacity (the `33` hex suffix), using the same warm near-black as the text system. No cool-gray or blue shadows.

---

## 11. Resolved Questions

1. **Homepage section header casing:** Lowercase is a content rule specific to homescreen section headers. Other surfaces (PDP, PLP, Cart) use standard title case.
2. **Dark mode:** Not in scope for these compositions.
3. **Discover tab:** Not the companion/Stylist surface. It's a Pinterest-style inspiration feed inside the app. Note: the sparkle icon currently used for Discover will likely need to move to the companion as AI features become more prominent.
4. **Delivery badge variants:** Speed / Standard / Full Service is the complete set, confirmed.
5. **Elevation values:** Now resolved (see Section 10 above).
