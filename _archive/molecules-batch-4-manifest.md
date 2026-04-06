# Batch 4 Molecules Manifest — Pricing System

**Extracted:** April 2026  
**Source:** Figma SF App Components Library (`jjLXa6QT9O4FD45VdekQwi`)  
**Token Source:** Homebase Design Tokens — Wayfair Theme v1.0.0  
**Batch:** 4 — Pricing System (Molecules)  
**Component File:** `molecules-batch-4-components.jsx`

---

## Overview

The pricing system is **deeply hierarchical**. The composition tree matters more here than anywhere else. `ListingPricing` is the root component, orchestrating all sub-components based on boolean props and a `size` prop that switches between Listing Card (compact) and PDP (full) contexts.

This batch extracts **16 molecules** that compose into the complete pricing experience:

1. **ProIcon** — Pro pricing indicator badge
2. **PricingPrefix** — "From" prefix for range pricing
3. **PricingSuffix** — Unit suffixes ("/sq. ft.", "per roll", "per box")
4. **PricingVariationListingCard** — Primary price for listing cards (17.5px)
5. **PricingVariationPDP** — Primary price for PDP (27.34px)
6. **PricingVariationPrevious** — Strikethrough previous price
7. **PricingVariationSecondary** — Per-item price for multi-packs
8. **PromoMessage** — Contextual pricing labels ("Sale", "Pro Price", "Open Box")
9. **FlashDealPercentageOff** — Percentage off badge (Infobadge)
10. **FlashDealEventTimerBadge** — Multi-line event + countdown (Infobadge)
11. **VatPricingMessage** — UK/IE VAT disclosure
12. **PricingMessage** — Bulk pricing promotional copy
13. **OpenBoxPrice** — Open box alternative price (Compact)
14. **BrandNewPrice** — Link to new price (PDP, Open Box context)
15. **PricingGroup** — Composed inline pricing layout (context-aware)
16. **ListingPricing** — Root composition orchestrating all sub-components

---

## Composition Tree

```
ListingPricing (root: 3422:341765)
├── Error State (12279:29642) — Compact only, overrides all pricing if error=true
├── Pricing Group (context-aware inline layout)
│   ├── Pro Icon (4575:185030) — conditional (proPricing)
│   ├── Prefix (7946:1595) — conditional (prefix), "From"
│   ├── Listing Card / Pricing Variation (2760:323666) — 17.5px Bold, Fixed or Range
│   │   OR
│   ├── PDP / Pricing Variation (2873:323549) — 27.34px Bold, Fixed only
│   ├── Suffix (4575:183900) — conditional (suffix)
│   ├── Pricing Variation / Secondary (2760:323749) — per-item price
│   ├── Pricing Variation / Previous (2760:323710) — strikethrough, optional % off
│   └── Flash Deal / Percentage Off (31986:199230) — inline when flashDeal=true AND !sale
├── Promotional Overlays
│   ├── Promo Message (4575:185520) — "Sale" | "Pro Price" | "Open Box"
│   ├── Flash Deal / Event & Timer Badge (33437:2177) — when flashDeal=true AND sale=true
│   └── Open Box Price (34020:66963) / Brand New Price (34020:66974)
├── Supporting Elements
│   ├── VAT Pricing Message (31964:171529) — UK/IE
│   ├── Pricing Message (2760:323754) — bulk pricing
│   ├── Pricing Context Message — Pro / Member savings (PDP only)
│   └── Financing Price Transformation — PDP only, side-by-side with "or" divider
```

---

## Component Specs

### 1. ProIcon

**Figma Node:** `4575:185030`  
**Type:** Molecule  
**Primitives:** SVG raster asset  

**Props:**
- `size`: `"compact"` | `"pdp"` (default: `"pdp"`)

**Description:**  
Star-shaped icon with 'P' glyph indicating Professional pricing. Sized contextually: 17x21px on listing cards, 23x29px on PDP.

**Notes:**  
Not composed from text primitives. This is a vector asset with brand.primary fill (#7B189F).

---

### 2. PricingPrefix

**Figma Node:** `7946:1595`  
**Type:** Molecule  
**Primitives:** Text Body (Bold)  

**Props:**
- `text`: string (default: `"From"`)
- `sale`: boolean (default: `false`)
- `size`: `"compact"` | `"pdp"` (default: `"compact"`)

**Description:**  
'From' label before price in range scenarios. Inherits font size and color from pricing context.

**Notes:**  
Inherits size from context (17.5 or 27.34). Inherits color from context (base or sale).

---

### 3. PricingSuffix

**Figma Node:** `4575:183900`  
**Type:** Molecule  
**Primitives:** Text Body (Bold)  

**Props:**
- `suffix`: `"/sq. ft."` | `"per roll"` | `"per box"` (default: `"/sq. ft."`)
- `sale`: boolean (default: `false`)
- `size`: `"compact"` | `"pdp"` (default: `"compact"`)

**Description:**  
Unit label after price. Three variants: /sq. ft., per roll, per box. Inherits sizing from context.

**Typography:**
- Compact: 17.5px / 20px LH, Bold (700)
- PDP: 27.34px / 32px LH, Bold (700)

**Notes:**  
Inherits size (17.5/20 or 27.34/32) and color (base or sale) from parent pricing context.

---

### 4. PricingVariationListingCard

**Figma Node:** `2760:323666`  
**Type:** Molecule  
**Primitives:** Text Body (Bold, 17.5/20)  

**Props:**
- `price`: string (default: `"$999.99"`)
- `endPrice`: string (default: `"$1,499.99"`)
- `sale`: boolean (default: `false`)
- `priceFormat`: `"Fixed"` | `"Range"` (default: `"Fixed"`)

**Description:**  
Primary price display for listing cards. 17.5px Bold. Supports Fixed and Range formats. Color switches to sale red when sale=true.

**Typography:**
- Font: Bold, 17.5px / 20px LH
- Color (default): `#211E22` (label.base)
- Color (sale): `#990E35` (label.sale)

**Notes:**  
Custom size 17.5/20 (matches $font-size--2000 weight but uses 20px LH instead of 24.5px). Range format displays price–endPrice with en-dash.

---

### 5. PricingVariationPDP

**Figma Node:** `2873:323549`  
**Type:** Molecule  
**Primitives:** Text Body (Bold, 27.34/32)  

**Props:**
- `price`: string (default: `"$999.99"`)
- `sale`: boolean (default: `false`)

**Description:**  
Primary price display for PDP. 27.34px Bold. Larger scale for detail page prominence. Fixed format only.

**Typography:**
- Font: Bold, 27.34px / 32px LH
- Color (default): `#211E22` (label.base)
- Color (sale): `#990E35` (label.sale)

**Notes:**  
Custom 27.34/32 size (matches $font-size--4000 scale but uses Figma fractional value).

---

### 6. PricingVariationPrevious

**Figma Node:** `2760:323710`  
**Type:** Molecule  
**Primitives:** Text Body (Regular, Caption or Paragraph)  

**Props:**
- `price`: string (default: `"$9,999.99"`)
- `large`: boolean (default: `false`)
- `percentOff`: string (default: `"50% off"`)
- `showPercentageOff`: boolean (default: `false`)
- `showPrefix`: boolean (default: `false`)
- `prefixText`: string (default: `"Was"`)
- `showSuffix`: boolean (default: `false`)
- `suffixText`: string (default: `"/ea"`)

**Description:**  
Strikethrough previous price. Small (13px) in compact, Large (16px) in PDP. Sale context adds % off in sale red. Optional prefix/suffix.

**Typography:**
- Small (Compact): Regular, 13px / 19.5px LH
- Large (PDP): Regular, 16px / 16px LH
- Color: `#4D4A4F` (label.baseSubtle)
- % Off Color: `#990E35` (label.sale)

**Layout:**
- Gap: 4px

**Notes:**  
Percentage off only displays when showPercentageOff=true, typically on PDP in sale context.

---

### 7. PricingVariationSecondary

**Figma Node:** `2760:323749`  
**Type:** Molecule  
**Primitives:** Text Body (Regular, Caption or Paragraph)  

**Props:**
- `price`: string (default: `"$149.99"`)
- `label`: string (default: `"per item"`)
- `large`: boolean (default: `false`)

**Description:**  
Per-item price for multi-packs. Subtle color, caption-sized in compact context, paragraph-sized in PDP.

**Typography:**
- Compact: Regular, 13px / 19.5px LH
- PDP: Regular, 16px / 24px LH
- Color: `#4D4A4F` (label.baseSubtle)

**Layout:**
- Gap (price to label): 2px

**Notes:**  
Content example: "$149.99 per item"

---

### 8. PromoMessage

**Figma Node:** `4575:185520`  
**Type:** Molecule  
**Primitives:** Text Body (Bold, 16/20)  

**Props:**
- `label`: `"Pro Price"` | `"Sale"` | `"Pro Price + Sale"` | `"Open Box"` (default: `"Pro Price"`)

**Description:**  
Contextual pricing label. Bold 16px. 'Pro Price' uses base color; 'Sale', 'Pro Price + Sale', and 'Open Box' use sale red.

**Typography:**
- Font: Bold, 16px / 20px LH
- Color (Pro Price): `#211E22` (label.base)
- Color (Sale / Pro+Sale / Open Box): `#990E35` (label.sale)

**Variants:**
- `"Pro Price"` → "Pro Price"
- `"Sale"` → "Sale"
- `"Pro Price + Sale"` → "Pro Price + Sale"
- `"Open Box"` → "Open Box Price"

**Notes:**  
Label variant determines both text content and color. Only "Pro Price" uses base color; all others use sale red.

---

### 9. FlashDealPercentageOff

**Figma Node:** `31986:199230`  
**Type:** Molecule  
**Primitives:** Infobadge (Sale variation, Prominent emphasis)  

**Props:**
- `text`: string (default: `"50% off"`)

**Description:**  
Infobadge primitive with sale background and inverse text. 13/19.5 Regular on sale red bg, 2px radius.

**Design:**
- Background: `#990E35` (background.sale)
- Border Radius: 2px (borderRadius.small)
- Padding: 2px top/bottom, 8px left/right
- Font: Regular, 13px / 19.5px LH
- Text Color: `#FFFFFF` (label.inverse)

**Notes:**  
Locked-down Infobadge composition. No other emphasis or variation should be used.

---

### 10. FlashDealEventTimerBadge

**Figma Node:** `33437:2177`  
**Type:** Molecule  
**Primitives:** Infobadge (Sale variation, Prominent emphasis, multi-line)  

**Props:**
- `eventText`: string (default: `"Event Text"`)
- `timer`: string (default: `"09:42:42"`)

**Description:**  
Multi-line Infobadge. Event name in SemiBold, timer in Regular. Both 13px on sale red background. Width adapts to content (112px default in Figma).

**Design:**
- Background: `#990E35` (background.sale)
- Border Radius: 2px
- Padding: 2px top/bottom, 8px left/right
- Line 1 Font: Semi Bold (600), 13px / 19.5px LH
- Line 2 Font: Regular (400), 13px / 19.5px LH
- Text Color: `#FFFFFF` (label.inverse)
- Line 1 Content: Event name (e.g., "Way Day")
- Line 2 Content: "Ends in HH:MM:SS"

**Notes:**  
Extended Infobadge primitive with two-line layout. The Infobadge primitive is extended with a two-line layout where line 1 is Semi Bold and line 2 is Regular.

---

### 11. VatPricingMessage

**Figma Node:** `31964:171529`  
**Type:** Molecule  
**Primitives:** Text Body (Regular, Caption, base color)  

**Props:**
- `text`: string (default: `"incl. VAT, excl. delivery"`)

**Description:**  
UK/IE regional message. Caption-sized body text in base color.

**Typography:**
- Font: Regular, 13px / 19.5px LH
- Color: `#211E22` (label.base)

---

### 12. PricingMessage

**Figma Node:** `2760:323754`  
**Type:** Molecule  
**Primitives:** Text Body (Regular, Caption, Muted color)  

**Props:**
- `type`: `"Bulk % Off"` | `"Bulk Price"` (default: `"Bulk % Off"`)
- `text`: string (optional)

**Description:**  
Bulk pricing promotional copy. Subtle color, caption size. Two type variants.

**Typography:**
- Font: Regular, 13px / 19.5px LH
- Color: `#4D4A4F` (label.baseSubtle)

**Content by Type:**
- `"Bulk % Off"` → "Up to 5% off with bulk pricing"
- `"Bulk Price"` → "$99.99 when you buy 20+"

---

### 13. OpenBoxPrice

**Figma Node:** `34020:66963`  
**Type:** Molecule  
**Primitives:** Text Body (Regular, Caption, Sale color)  

**Props:**
- `price`: string (default: `"$120.15"`)

**Description:**  
Sale-colored alternative price for open box items. Caption-sized, wrapping allowed.

**Typography:**
- Font: Regular, 13px / 19.5px LH
- Color: `#990E35` (label.sale)

**Layout:**
- Gap: 4px
- Layout: inline flex-wrap, baseline-aligned
- Content: "Open Box: $120.15"

---

### 14. BrandNewPrice

**Figma Node:** `34020:66974`  
**Type:** Molecule  
**Primitives:** Text Body (Regular, Caption, base), Link Small (underline)  

**Props:**
- `price`: string (default: `"$499.99"`)

**Description:**  
Link to new item price when viewing open box. Base color with underlined price. Caption-sized.

**Typography:**
- Font: Regular, 13px / 19.5px LH
- Color: `#211E22` (label.base)
- Price decoration: underline (link)

**Layout:**
- Gap: 4px
- Content: "Buy New: $499.99"

---

### 15. PricingGroup

**Figma Node:** Implied from Listing Pricing structure  
**Type:** Molecule (Composed)  
**Primitives:**
- ProIcon
- PricingPrefix
- PricingVariationListingCard
- PricingVariationPDP
- PricingSuffix
- PricingVariationSecondary
- PricingVariationPrevious
- FlashDealPercentageOff

**Props:**
- `size`: `"compact"` | `"pdp"` (default: `"compact"`)
- `sale`: boolean (default: `false`)
- `proPricing`: boolean (default: `false`)
- `prefix`: boolean (default: `false`)
- `suffix`: boolean (default: `false`)
- `pricePerItem`: boolean (default: `false`)
- `showPrevious`: boolean (default: `true`)
- `flashDeal`: boolean (default: `false`)
- `priceFormat`: `"Fixed"` | `"Range"` (default: `"Fixed"`)

**Description:**  
Context-aware inline layout composing pricing variations. Compact (Listing Card): 4px gap, baseline-aligned, wrapping. Full (PDP): 8px gap, larger scale.

**Layout by Context:**

**Compact (Listing Card):**
- Direction: inline flex-wrap
- Gap: 4px
- Alignment: baseline
- Wraps: yes

**Full (PDP):**
- Direction: inline flex-wrap
- Gap: 8px (between price and secondary/previous)
- Alignment: baseline
- Wraps: yes

**Composition Order:**
1. ProIcon (if proPricing=true)
2. Prefix (if prefix=true)
3. PricingVariationListingCard (size=compact) OR PricingVariationPDP (size=pdp)
4. Suffix (if suffix=true)
5. PricingVariationSecondary (if pricePerItem=true)
6. PricingVariationPrevious (if showPrevious=true)
7. FlashDealPercentageOff (if flashDeal=true)

**Notes:**  
ProIcon renders at start if proPricing=true. FlashDealPercentageOff renders inline when flashDeal=true. The composition is context-aware: Compact uses ListingCardPrice at 17.5px, PDP uses PDPPrice at 27.34px.

---

### 16. ListingPricing

**Figma Node:** `3422:341765`  
**Type:** Molecule (Root Composition)  
**Primitives:**
- PricingGroup
- PromoMessage
- FlashDealEventTimerBadge
- VatPricingMessage
- PricingMessage
- OpenBoxPrice
- BrandNewPrice
- HBIcon (alert, information)

**Props:**
- `size`: `"compact"` | `"pdp"` (default: `"compact"`)
- `sale`: boolean (default: `false`)
- `error`: boolean (default: `false`)
- `prefix`: boolean (default: `false`)
- `suffix`: boolean (default: `false`)
- `proPricing`: boolean (default: `false`)
- `pricePerItem`: boolean (default: `false`)
- `flashDeal`: boolean (default: `false`)
- `vatMessageUkIe`: boolean (default: `false`)
- `openBoxPrice`: boolean (default: `false`)
- `openBoxLabel`: boolean (default: `false`)
- `bulkPricing`: boolean (default: `false`)
- `loyaltyPricing`: boolean (default: `false`)
- `financingPriceTransformation`: boolean (default: `false`)

**Description:**  
Root pricing composition. Orchestrates all sub-components based on boolean props and size prop. Compact: Listing Card context. Full: PDP context with 343px width and optional financing side-by-side.

**Layout by Context:**

**Compact (Listing Card):**
- Direction: column, gap 4px
- Width: content-driven (wraps parent)
- Error state replaces entire pricing block

**Full (PDP):**
- Direction: column, gap 4px
- Width: 343px
- Top row: Pricing + Financing side-by-side (if financing enabled), otherwise stacked
- Pricing sub-column: flex column, gap 4px
- Context messages (Pro, Loyalty) follow below

---

## Composition Architecture

### Conditional Rendering Rules

#### Compact (Listing Card)
1. `error = true` → render Error State only, skip everything else
2. `sale = true` → all pricing text uses `#990E35`; Flash Deal Event Timer appears below Pricing Group
3. `sale = false` → Flash Deal Percentage Off appears inline in Pricing Group
4. `proPricing` adds Pro Icon inline at start of Pricing Group
5. `openBoxPrice` renders Open Box Price line below the group
6. `bulkPricing` renders Pricing Message below
7. `vatMessageUkIe` renders VAT message below Pricing Group

#### Full (PDP)
1. Top-level row: Pricing column + Financing column (if enabled)
2. `sale = true` → sale-colored prices, Previous gets "50% off", Promo Message "Sale" appears
3. `openBoxLabel + sale` → "Open Box Price" promo message + "Buy New: $xxx" link
4. `flashDeal + sale` → Event & Timer Badge appears below promo message
5. `proPricing` → Pro Icon inline, "Pro savings applied" context message below
6. `loyaltyPricing` → "Member savings applied!" context message below
7. `bulkPricing` → Pricing Message at bottom
8. `financingPriceTransformation` → Side-by-side layout with "or" vertical divider

---

## Mutual Exclusivity & Stacking

### Mutually Exclusive States
- **Listing Card Price vs PDP Price**: determined by `size` prop
- **Flash Deal inline vs stacked**: inline when `!sale`, stacked when `sale`
- **OpenBoxPrice (Compact) vs OpenBoxLabel (PDP)**: different rendering strategies
- **Error state (Compact only)** overrides all pricing

### Stackable Elements (can appear together)
- `proPricing + sale + flashDeal + bulkPricing` (all compatible)
- `vatMessageUkIe + any other state`
- `suffix + prefix + pricePerItem` (all compatible)
- `loyaltyPricing + proPricing` (rare but technically allowed in implementation)

---

## Rendering Order

### Compact (Listing Card)
```
1. [IF error] Error State → STOP
2. PricingGroup
   - ProIcon (if proPricing)
   - Prefix (if prefix)
   - ListingCardPrice
   - Suffix (if suffix)
   - SecondaryPrice (if pricePerItem)
   - PreviousPrice
   - FlashDealPercentageOff (if flashDeal && !sale)
3. VatPricingMessage (if vatMessageUkIe)
4. FlashDealEventTimerBadge (if flashDeal && sale)
5. PricingMessage (if bulkPricing)
6. OpenBoxPrice (if openBoxPrice)
```

### Full (PDP)
```
1. Top Row Container (flex row)
   A. Pricing Column
      - PricingGroup
        - ProIcon (if proPricing)
        - PDPPrice
        - Suffix (if suffix)
        - SecondaryPrice (if pricePerItem, large)
        - PreviousPrice (large, showPercentageOff if sale)
        - FlashDealPercentageOff (if flashDeal)
      - VatPricingMessage (if vatMessageUkIe && !sale)
      - BrandNewPrice (if openBoxLabel && !sale)
      - PromoMessage "Sale" or "Open Box" (if sale)
      - FlashDealEventTimerBadge (if flashDeal && sale)
      - VatPricingMessage (if vatMessageUkIe && sale)
      - BrandNewPrice (if openBoxLabel && sale)
   B. Financing Column (if financingPriceTransformation)
      - Vertical "or" divider
      - Financing amount
      - Description
      - Credit card icon + Apply link
      - Info icon
2. PricingContextMessage "Pro" (if proPricing)
3. PricingContextMessage "Member" (if loyaltyPricing)
4. PricingMessage (if bulkPricing)
```

---

## Typography Dependencies

### Custom Sizes (not in token file)
| Scale | Size/LH | Weight | Components |
|---|---|---|---|
| **Listing Card price** | 17.5 / 20 | 700 | PricingVariationListingCard, PricingPrefix/Suffix (compact), Financing amount |
| **PDP price** | 27.34 / 32 | 700 | PricingVariationPDP, PricingPrefix/Suffix (PDP) |

### Standard Sizes (from token file)
| Scale | Size/LH | Weight | Components |
|---|---|---|---|
| **$font-size--1000** | 16 / 24 | 400 | Error text, PromoMessage (bold), PreviousPrice (large), SecondaryPrice (large), Context message |
| **$font-size--500** | 13 / 19.5 | 400 | PreviousPrice (small), SecondaryPrice (small), Flash deals, VAT, Pricing message, Open box, Brand new, Financing desc |
| **$font-size--500-semi** | 13 / 19.5 | 600 | Flash Deal event name line |

---

## Color Dependencies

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

---

## Spacing Dependencies

| Value | Usage |
|---|---|
| **4px** | Pricing Group compact gap, column stacking gap, Previous price gap, Open Box/Brand New gap |
| **8px** | Pricing Group PDP gap |
| **2px** | Secondary price internal gap, Infobadge padding (top/bottom), Infobadge radius |

---

## Notes for Implementation

1. **The pricing system is deeply hierarchical.** The composition tree matters more here than anywhere else.

2. **ListingPricing is the root**, orchestrating all sub-components based on boolean props and a `size` prop that switches between Listing Card (compact) and PDP (full) contexts.

3. **Listing Card vs PDP context differences** drive typography scale, layout density, and available features:
   - Compact: 17.5px price, 4px gap, inline wrap, no financing
   - PDP: 27.34px price, 8px gap, 343px width, financing side-by-side

4. **Mutually exclusive sub-components**:
   - ListingCardPrice vs PDPPrice (size-driven)
   - FlashDeal inline vs stacked (sale-driven)
   - OpenBoxPrice (Compact) vs OpenBoxLabel (PDP)

5. **Stackable promotional overlays**:
   - sale + flashDeal + proPricing + bulkPricing (all compatible)
   - vatMessageUkIe + any other state

6. **Rendering order matters** for proper visual hierarchy. See Rendering Order section above.

7. **Error state (Compact only)** overrides all pricing when `error=true`.

8. **Financing appears PDP-only**, side-by-side with pricing using a vertical "or" divider.

9. **Context messages (Pro/Loyalty savings)** appear below pricing column on PDP only.

10. **All molecules include primitives field** in COMPONENT_SPEC per molecules rules.

---

*End of Batch 4 Molecules Manifest. This file documents the pricing system molecule extraction for Claude Code sessions building Wayfair app UI.*
