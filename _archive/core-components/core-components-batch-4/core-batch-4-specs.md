# Core Batch 4 Specs — Pricing System

**Source:** Figma SF App Components Library (`jjLXa6QT9O4FD45VdekQwi`)
**Token Source:** Homebase Design Tokens — Wayfair Theme v1.0.0
**Batch:** 4 — Pricing System
**Version:** Extracted April 2026

---

## Composition Tree

The pricing system is deeply hierarchical. **Listing Pricing** is the root component, orchestrating all sub-components based on boolean props and a `size` prop that switches between Listing Card (compact) and PDP (full) contexts.

```
Listing Pricing (root: 3422:341765)
├── Pricing Group (context-aware inline layout)
│   ├── Pro Icon (4575:185030) — conditional
│   ├── Prefix (7946:1595) — conditional, "From"
│   ├── Listing Card / Pricing Variation (2760:323666) — compact context
│   │   └── OR PDP / Pricing Variation (2873:323549) — full context
│   ├── Suffix (4575:183900) — conditional
│   ├── Pricing Variation / Secondary (2760:323749) — per-item price
│   ├── Pricing Variation / Previous (2760:323710) — strikethrough
│   └── Flash Deal / Percentage Off (31986:199230) — conditional
├── Promotional Overlays
│   ├── Promo Message (4575:185520) — Sale / Pro Price / Open Box
│   ├── Flash Deal / Event & Timer Badge (33437:2177)
│   └── Open Box Price (34020:66963) / Brand New Price (34020:66974)
├── Supporting Elements
│   ├── VAT Pricing Message (31964:171529) — UK/IE
│   ├── Pricing Message (2760:323754) — bulk pricing
│   ├── Pricing Context Message — Pro / Member savings
│   └── Financing Price Transformation — PDP only, side-by-side
└── Error State (12279:29642) — Listing Card only
```

---

## Root Component: Listing Pricing

**Node:** `3422:341765`

### Props (all boolean except size)

| Prop | Type | Default | Description |
|---|---|---|---|
| `size` | `"Compact (Listing Card)"` \| `"Full (PDP)"` | Compact | Context switch. Changes typography scale, layout, and available features |
| `sale` | boolean | false | Activates sale color (#990E35) on price, adds Promo Message "Sale" |
| `error` | boolean | false | Shows error state (Compact only). Overrides all pricing |
| `prefix` | boolean | false | Shows "From" prefix |
| `suffix` | boolean | false | Shows unit suffix (/sq. ft., per roll, per box) |
| `proPricing` | boolean | false | Shows Pro Icon and "Pro Price" context message |
| `pricePerItem` | boolean | false | Shows secondary per-item price |
| `flashDeal` | boolean | false | Shows Flash Deal badge(s) |
| `vatMessageUkIe` | boolean | false | Shows VAT message (UK/IE markets) |
| `openBoxPrice` | boolean | false | Shows Open Box price line (Compact) |
| `openBoxLabel` | boolean | false | Shows "Open Box Price" label + Brand New Price (PDP) |
| `bulkPricing` | boolean | false | Shows bulk pricing message |
| `loyaltyPricing` | boolean | false | Shows member savings context message |
| `financingPriceTransformation` | boolean | false | Shows financing side-by-side (PDP only) |
| `specialOffers` | boolean | false | Shows expandable special offers section (PDP only) |

### Layout by Context

**Compact (Listing Card):**
- Direction: column, gap 4px
- Pricing Group: inline flex-wrap, baseline-aligned, gap 4px
- Width: content-driven (wraps parent)
- Error state replaces entire pricing block

**Full (PDP):**
- Direction: column, gap 4px, width 343px
- Top row: Pricing + Financing side-by-side (if financing enabled), otherwise stacked
- Pricing sub-column: flex column, gap 4px
- Context messages (Pro, Loyalty) follow below

---

## Pricing Group Sub-Components

### 1. Listing Card / Pricing Variation
**Node:** `2760:323666`

| Property | Value |
|---|---|
| Font | Bold, 17.5px / 20px LH |
| Color (default) | `#211E22` (label.base) |
| Color (sale) | `#990E35` (label.sale) |
| Format | Fixed: `$999.99` / Range: `$999.99–$1,499.99` |

**Primitives used:** Text Body (Bold, custom 17.5px size, matches $font-size--2000 weight but not the 24.5px LH — uses 20px instead)

**Props:** `sale` (bool), `priceFormat` (Fixed \| Range)

---

### 2. PDP / Pricing Variation
**Node:** `2873:323549`

| Property | Value |
|---|---|
| Font | Bold, 27.34px / 32px LH |
| Color (default) | `#211E22` |
| Color (sale) | `#990E35` |
| Format | Fixed only |

**Primitives used:** Text Body (Bold, custom 27.34px — matches $font-size--4000 but used at the Figma fractional value)

**Props:** `sale` (bool)

---

### 3. Prefix
**Node:** `7946:1595`

| Property | Value |
|---|---|
| Font | Bold, inherits size from context (17.5 or 27.34) |
| Color | Inherits from context (base or sale) |
| Content | "From" |

**Primitives used:** Text Body (Bold, inherited sizing)

---

### 4. Suffix
**Node:** `4575:183900`

| Property | Compact | PDP |
|---|---|---|
| Font Size | 17.5px / 20px LH | 27.34px / 32px LH |
| Font Weight | Bold (700) | Bold (700) |
| Color | Inherits (base or sale) | Inherits (base or sale) |

**Variants:** `sq ft` → "/sq. ft.", `per roll` → " per roll", `per box` → " per box"

**Props:** `suffix` (sq ft \| per roll \| per box), `size` (Compact \| Full)

---

### 5. Pricing Variation / Previous
**Node:** `2760:323710`

| Property | Small (Compact) | Large (PDP) |
|---|---|---|
| Font | Regular, 13px / 19.5px LH | Regular, 16px / 16px LH |
| Color | `#4D4A4F` (subtle) | `#4D4A4F` (subtle) |
| Decoration | line-through | line-through |
| % Off Color | — | `#990E35` (sale) |
| Gap | 4px | 4px |

**Props:** `large` (bool), `showPercentageOff` (bool), `showPrefix` (bool), `showSuffix` (bool)

**Primitives used:** Text Body (Regular, Caption or Paragraph depending on `large`)

---

### 6. Pricing Variation / Secondary
**Node:** `2760:323749`

| Property | Compact | PDP |
|---|---|---|
| Font | Regular, 13px / 19.5px | Regular, 16px / 24px |
| Color | `#4D4A4F` | `#4D4A4F` |
| Gap (price to label) | 2px | 2px |
| Content | "$149.99 per item" | "$149.99 per item" |

**Primitives used:** Text Body (Regular, Caption or Paragraph)

---

## Promotional Overlay Components

### 7. Promo Message
**Node:** `4575:185520`

| Property | Value |
|---|---|
| Font | Bold, 16px / 20px LH |
| Color (Pro Price) | `#211E22` |
| Color (Sale / Pro+Sale / Open Box) | `#990E35` |

**Variants:** `Pro Price`, `Sale`, `Pro Price + Sale`, `Open Box`

The label variant determines both the text content and the color. Only "Pro Price" uses base color; all others use sale red.

**Primitives used:** Text Body (Bold, Paragraph size)

---

### 8. Flash Deal / Percentage Off
**Node:** `31986:199230`

| Property | Value |
|---|---|
| Background | `#990E35` (background.sale) |
| Border Radius | 2px (borderRadius.small — same as Infobadge) |
| Padding | 2px top/bottom, 8px left/right |
| Font | Regular, 13px / 19.5px |
| Text Color | `#FFFFFF` (label.inverse) |
| Content | "50% off" (configurable) |

**Primitives used:** Infobadge (Sale variation, Prominent emphasis). This is a locked-down Infobadge with sale background and inverse text. No other emphasis or variation should be used.

---

### 9. Flash Deal / Event & Timer Badge
**Node:** `33437:2177`

| Property | Value |
|---|---|
| Background | `#990E35` |
| Border Radius | 2px |
| Padding | 2px top/bottom, 8px left/right |
| Width | Content-driven (112px default in Figma) |
| Line 1 Font | Semi Bold (600), 13px / 19.5px |
| Line 2 Font | Regular (400), 13px / 19.5px |
| Text Color | `#FFFFFF` |
| Line 1 Content | Event name (e.g., "Way Day") |
| Line 2 Content | "Ends in HH:MM:SS" |

**Primitives used:** Infobadge (Sale variation, Prominent emphasis) — multi-line variant. The Infobadge primitive is extended with a two-line layout where line 1 is Semi Bold and line 2 is Regular.

---

### 10. Pro Icon
**Node:** `4575:185030`

| Property | Compact | PDP |
|---|---|---|
| Width | 17px | 23px |
| Height | 21.4px | 29px |
| Asset | Raster/SVG star with "P" glyph | Same, scaled up |
| Color | `#7B189F` (brand.primary) | Same |

Not composed from text primitives. This is a vector asset.

---

### 11. VAT Pricing Message
**Node:** `31964:171529`

| Property | Value |
|---|---|
| Font | Regular, 13px / 19.5px |
| Color | `#211E22` (label.base) |
| Content | "incl. VAT, excl. delivery" |

**Primitives used:** Text Body (Regular, Caption, base color)

---

### 12. Pricing Message
**Node:** `2760:323754`

| Property | Value |
|---|---|
| Font | Regular, 13px / 19.5px |
| Color | `#4D4A4F` (label.baseSubtle) |
| Type: Bulk % Off | "Up to 5% off with bulk pricing" |
| Type: Bulk Price | "$99.99 when you buy 20+" |

**Props:** `type` (Bulk % Off \| Bulk Price)

**Primitives used:** Text Body (Regular, Caption, Muted color)

---

### 13. Open Box Price
**Node:** `34020:66963`

| Property | Value |
|---|---|
| Font | Regular, 13px / 19.5px |
| Color | `#990E35` (label.sale) |
| Gap | 4px |
| Layout | inline flex-wrap, baseline-aligned |
| Content | "Open Box: $120.15" |

**Primitives used:** Text Body (Regular, Caption, Sale color)

---

### 14. Brand New Price
**Node:** `34020:66974`

| Property | Value |
|---|---|
| Font | Regular, 13px / 19.5px |
| Color | `#211E22` (label.base) |
| Price decoration | underline (link) |
| Gap | 4px |
| Content | "Buy New: $499.99" |

**Primitives used:** Text Body (Regular, Caption, base) + Link Small (underline)

---

## Supporting PDP-Only Components

### 15. Financing Price Transformation

PDP only. Displayed side-by-side with pricing using an "or" vertical divider.

| Element | Property | Value |
|---|---|---|
| Container | Layout | inline grid, attached to right of pricing |
| Vertical Divider | Height | 35px, 1px line + "or" text |
| "or" text | Font | Regular, 13px, `#363438` |
| Amount | Font | Bold, 17.5px / 24.5px, `#211E22` |
| Content | Text | "$10/mo. for 48 mos." |
| Description | Font | Regular, 13px / 19.5px |
| Credit Card | Size | 23x14px, 4px radius, 0.34px border |
| Apply link | Font | Regular, 13px, `#7B189F`, underline |
| Info icon | Size | 18px, `#4D4A4F` |

---

### 16. Error State (Listing Card Only)
**Node:** `12279:29642`

| Property | Value |
|---|---|
| Layout | flex row, 4px gap, center-aligned |
| Icon | Alert, 24x24, `#9B1000` |
| Message Font | Regular, 16px / 24px, `#9B1000` |
| Message | "Price failed to load." |
| Action Font | Regular, 16px / 24px, `#211E22`, underline |
| Action | "Retry" |
| Border Radius | 8px |

**Primitives used:** HBIcon (alert), Text Body (Regular, Paragraph, Negative), Text Action (underline link)

---

## Token Dependencies

### Colors Used
| Token | Value | Components |
|---|---|---|
| `label.base` | `#211E22` | All default prices, prefix, suffix, Pro Price label, VAT, Brand New |
| `label.baseSubtle` | `#4D4A4F` | Previous price, secondary price, pricing message, financing desc |
| `label.sale` | `#990E35` | Sale prices, promo messages, open box price, % off, flash deals |
| `label.inverse` | `#FFFFFF` | Flash deal badge text |
| `label.primary` | `#7B189F` | Pro icon, apply link, info icon |
| `label.negative` | `#9B1000` | Error state text, alert icon |
| `background.sale` | `#990E35` | Flash deal badges (Infobadge prominent) |

### Typography Used
| Scale | Size/LH | Weight | Components |
|---|---|---|---|
| Custom (Listing Card price) | 17.5 / 20 | 700 | Listing Card Pricing Variation, Prefix/Suffix (compact), Financing amount |
| Custom (PDP price) | 27.34 / 32 | 700 | PDP Pricing Variation, Prefix/Suffix (PDP) |
| $font-size--1000 | 16 / 24 | 400 | Error text, Promo Message (bold), Previous (large), Secondary (large), Context message |
| $font-size--500 | 13 / 19.5 | 400 | Previous (small), Secondary (small), Flash deals, VAT, Pricing message, Open box, Brand new, Financing desc |
| $font-size--500-semi | 13 / 19.5 | 600 | Flash Deal event name line |

### Spacing
| Value | Usage |
|---|---|
| 4px | Pricing Group compact gap, column stacking gap, Previous price gap, Open Box/Brand New gap |
| 8px | Pricing Group PDP gap |
| 2px | Secondary price internal gap |

---

## Conditional Rendering Rules

### Compact (Listing Card)
1. `error` = true → render Error State only, skip everything else
2. `sale` = true → all pricing text uses `#990E35`; Flash Deal Event Timer appears below Pricing Group
3. `sale` = false → Flash Deal Percentage Off appears inline in Pricing Group
4. `proPricing` adds Pro Icon inline at start of Pricing Group
5. `openBoxPrice` renders Open Box Price line below the group
6. `bulkPricing` renders Pricing Message below
7. `vatMessageUkIe` renders VAT message below Pricing Group

### Full (PDP)
1. Top-level row: Pricing column + Financing column (if enabled)
2. `sale` = true → sale-colored prices, Previous gets "50% off", Promo Message "Sale" appears
3. `openBoxLabel` + `sale` → "Open Box Price" promo message + "Buy New: $xxx" link
4. `flashDeal` + `sale` → Event & Timer Badge appears below promo message
5. `proPricing` → Pro Icon inline, "Pro savings applied" context message below
6. `loyaltyPricing` → "Member savings applied!" context message below
7. `bulkPricing` → Pricing Message at bottom
8. `specialOffers` → Expandable section with checkbox + custom badge + link

---

*End of Batch 4 specs. This file documents the pricing system for Claude Code sessions building Wayfair app UI.*
