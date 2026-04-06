# Molecules Batch 6 Manifest — Cart & Checkout Components

**Source:** Figma `jjLXa6QT9O4FD45VdekQwi` (SF App Components Library)  
**Domain:** Cart & Checkout (Domain E)  
**Extracted:** April 5, 2026  
**File:** `molecules-batch-6-components.jsx`

---

## Component Inventory

### Basket Pricing System

A parallel pricing system to Listing Pricing (Batch 4), adapted for cart/checkout context with distinct typography and additional discount lines.

| Component | Node | Primitives Used | Key Differences from Listing Pricing |
|---|---|---|---|
| **BasketCurrency** | `30334:52782` | TextBody (custom 21.9px/21.9px) | Semi Bold (600) weight, not Bold (700) |
| **BasketStrikethroughPrice** | `30334:52789` | TextBody (16px/16px) | Identical to Listing |
| **BasketPricePerItem** | `30334:52796` | TextBody (paragraph) | Cart-specific, not in Listing Pricing |
| **BasketCustomerPrice** | `30334:52799` | BasketCurrency, TextBody, Pro Icon | Semi Bold (600) vs Listing Bold (700) |
| **BasketPromoCode** | `30334:52792` | TextBody (caption) | Cart-specific discount line |
| **BasketPromoBadge** | `30334:52808` | Infobadge (Sale/Subtle) | Cart-specific, not in Listing Pricing |
| **BasketBulkSavingsBadge** | `30334:52810` | Infobadge (Primary/Subtle) | Cart-specific, not in Listing Pricing |
| **BasketFlashDeals** | `32101:9435` | Infobadge (Sale/Prominent) | Cart-specific with countdown timer |
| **BasketQuoteDiscount** | `30334:52812` | TextBody (caption) | Cart-specific discount line |
| **BasketEmployeeDiscount** | `30334:52816` | TextBody (caption) | Cart-specific discount line |
| **BasketPricing** (root) | `30334:52956` | All above sub-components | Composed root with 9 boolean toggles |

### Basket Card Components

| Component | Node | Primitives Used | Notes |
|---|---|---|---|
| **BasketCardSubtitle** | `30491:48222` | TextBody (caption × 3) | Manufacturer + store name with pipe separator |

### Card Compositions

| Component | Node | Primitives Used | Layout |
|---|---|---|---|
| **BasketCard** | `29704:49012` | BasketPricing, BasketCardSubtitle, TextBody, ReviewStars, Infobadge, TextAction, Icon | Mobile: 3 rows (image+info, shipping, services). 375px width. Image 120×120px. Image-content gap 16px. |
| **SavedBasketCard** | `30172:189082` | BasketPricing (reduced), BasketCardSubtitle, TextBody, Button, TextAction | Simplified card. Missing: reviews, personalization, stepper, shipping, services. Primary action: Add to Cart button. |
| **OrderSummary** | `32098:10441` | TextHeading, TextBody, TextAction, Divider, Button | 343px width. Line items with optional sub-labels and Remove links. Loyalty banner optional. |

---

## Structural Differences: Basket Pricing vs Listing Pricing

| Dimension | Listing Pricing (PDP/PLP) | Basket Pricing (Cart) |
|---|---|---|
| **Customer Price Font Weight** | Bold (700) | Semi Bold (600) |
| **Customer Price Size** | 21.9px/21.9px | 21.9px/21.9px (same) |
| **Container Width** | 227px fixed | Content-driven (fills parent) |
| **Vertical Gap** | 2px | 2px (same) |
| **Pro Badge** | Supported | Supported (same icon) |
| **Strikethrough Style** | Regular 16px/16px, baseSubtle, line-through | Identical |
| **Price Per Item** | ❌ Not present | ✅ Regular 16px/24px, baseSubtle |
| **Promo Code Line** | ❌ Not present | ✅ Caption 13px/19.5px, baseSubtle |
| **Quote Discount Line** | ❌ Not present | ✅ Caption 13px/19.5px, baseSubtle |
| **Employee Discount** | ❌ Not present | ✅ Caption 13px/19.5px, baseSubtle |
| **Promo Badge** | ❌ Not present | ✅ Infobadge Sale/Subtle |
| **Bulk Savings Badge** | ❌ Not present | ✅ Infobadge Primary/Subtle |
| **Flash Deal Badge** | ❌ Not present | ✅ Infobadge Sale/Prominent with countdown |

**Key Insight:** Basket Pricing uses Semi Bold (600) to de-emphasize individual product prices in cart context, while adding more discount/offer types not needed on PDP/PLP.

---

## Basket Card Slot Composition

### Active Basket Card Slots

| Zone | Slot Name | Component | Always Visible | Notes |
|---|---|---|---|---|
| Status | Status Message | Icon + TextBody | Optional | Error/price change notifications |
| A | Product Image | Image + Flag + Favorite | ✓ | 120×120px, 8px radius |
| A | Inventory Widget | TextBody | Optional | "2 Left in Stock" |
| A | Part of Set Badge | Infobadge (Neutral/Subtle) | Optional | Below image |
| B | Product Name | TextBody (Paragraph) | ✓ | — |
| B | Subtitle | BasketCardSubtitle | ✓ | Manufacturer + store |
| B | Reviews | ReviewStars (Small) + TextBody | ✓ | Rating with count |
| B | Selected Choices | TextBody (Caption) | ✓ | Color, size, etc. |
| B | Personalization | TextBody (Caption) | Optional | Custom text |
| D | Pricing | BasketPricing | ✓ | Full composition |
| E | Numeric Stepper | Icon + Value + Icon | ✓ | Quantity control |
| E | Save for Later | TextAction (Caption) | ✓ | — |
| E | Remove | TextAction (Caption) | ✓ | — |
| C | Shipping Widget | TextBody + Badges | ✓ | Delivery promise |
| F | Services List | AddOnService × N | Optional | Protection, assembly |

### Saved Basket Card Slots (Differences)

| Slot | Active Card | Saved Card |
|---|---|---|
| Product Image | ✓ (120px) | ✓ (120px) |
| Product Name | ✓ | ✓ |
| Subtitle | ✓ (with store) | ✓ (with store) |
| Review Stars | ✓ | ❌ |
| Selected Choices | ✓ | ✓ |
| Personalization | ✓ | ❌ |
| Basket Pricing | Full (all toggles) | Reduced (4 toggles: customer, strikethrough, per item, flash deal) |
| Numeric Stepper | ✓ | ❌ |
| Shipping Widget | ✓ | ❌ |
| Add-On Services | ✓ | ❌ |
| Status Messages | ✓ | ❌ |
| Inventory Widget | ✓ | ❌ |
| Part of Set Badge | ✓ | ❌ |
| Primary Action | (implicit in stepper) | "Add to Cart" (Secondary Button, condensed 32px, full width) |
| Secondary Action | "Save for Later" + "Remove" | "Remove" only (centered) |

---

## Order Summary Line Items

| Line | Always Visible | Optional | Sub-label | Remove Link |
|---|---|---|---|---|
| Item Subtotal (x) | ✓ | — | — | — |
| Services (x) | ✓ | — | — | — |
| Pro Savings | — | ✓ | — | — |
| Bulk Savings | — | ✓ | — | — |
| Delivery | ✓ | — | — | — |
| Promo Code | — | ✓ | Code name | ✓ |
| Bonus Credits | — | ✓ | Remaining amount | ✓ |
| Gift Card | — | ✓ | Remaining amount | ✓ |
| Employee Discount | — | ✓ | Quote number | ✓ |
| Wayfair Rewards | — | ✓ | Remaining amount | ✓ |
| Tax | ✓ | — | — | — |
| **Total** | ✓ | — | — | — |
| Savings Banner | ✓ | — | — | — |

### Loyalty Banner (Optional)

- Background: `background.premiumShipping` (#F8F3FA)
- Border Radius: 8px
- Padding: 8px vertical
- Icon: 💎 (33×34px)
- Text: Caption 13px, mixed: regular + underline + Semi Bold primary for amount

---

## Layout Specifications

### Basket Card (Mobile ≤639px)

| Property | Value |
|---|---|
| Container Width | 375px |
| Structure | 3 rows stacked vertically |
| Row 1 | Image (120px) + Info/Pricing/Actions (flex, 16px gap) |
| Row 2 | Shipping Widget (full width) |
| Row 3 | Services List (full width) |
| Row Gap | 8px |
| Image Size | 120 × 120px, 8px radius |
| Image-Content Gap | 16px |
| Zone B internal gap | 2px (between name/subtitle/reviews) |
| Zone D gap | 2px (pricing stack) |
| Zone E gap | 8px (stepper, save, remove) |

### Basket Card (Tablet+ ≥640px) — DESCOPED

| Property | Value |
|---|---|
| Container Width | 836px |
| Structure | 2 columns |
| Column 1 | Image (200px) |
| Column 2 | Info + Pricing/Actions side by side |
| Image Size | 200 × 200px |

### Saved Basket Card (Mobile ≤639px)

| Property | Value |
|---|---|
| Width | 375px |
| Structure | 2 rows |
| Row 1 | Image (120px) + Info/Pricing (16px gap) |
| Row 2 | Add to Cart button + Remove link (centered) |
| Add to Cart | Secondary button, condensed 32px, pill, full width |
| Remove | Text Action Caption/Primary, centered |

### Saved Basket Card (Tablet+ ≥640px)

| Property | Value |
|---|---|
| Width | 640px |
| Structure | 3 columns |
| Column 1 | Image (200px) |
| Column 2 | Info + Choices (flex) |
| Column 3 | Pricing + Actions (170px, right-aligned) |

### Order Summary

| Property | Value |
|---|---|
| Width | 343px |
| Background | `surface.base` (#FFFFFF) |
| Padding | 16px vertical, 32px horizontal |
| Container Gap | 12px |
| Section Gap | 16px |
| Line Item Gap | 12px |
| Title | Sofia Pro Bold 17.5px/24.5px, centered |
| Line Labels | Sofia Pro Regular 16px/24px, `label.base` |
| Line Values | Sofia Pro Regular 16px/24px, `label.base`, right-aligned |
| Sub-labels | Sofia Pro Regular 13px/19.5px, `label.baseSubtle` |
| Remove Links | Text Action Caption/Primary, right-aligned |
| Divider | 1px, `border.base` (#D1D1D6) |
| Total | Bold 17.5px/24.5px, space-between |
| Savings | Caption 13px centered, positive amount in `label.positive` (#245728) Semi Bold |

---

## Token Usage Summary

### Colors
- `label.base` (#211E22) — Primary text
- `label.baseSubtle` (#4D4A4F) — Secondary text, metadata
- `label.inverse` (#FFFFFF) — Text on dark fills
- `label.primary` (#7B189F) — Links, actions
- `label.positive` (#245728) — Savings amount
- `background.primarySubtle` (#E5D1EC) — Bulk savings badge
- `background.saleSubtle` (#F2D0D9) — Promo badge
- `background.sale` (#990E35) — Flash deal badge
- `background.premiumShipping` (#F8F3FA) — Loyalty banner
- `surface.base` (#FFFFFF) — Order summary background
- `surface.neutralSubtle` (#F5F5F5) — Service rows, shipping widget
- `border.base` (#D1D1D6) — Dividers
- `border.primary` (#7B189F) — Button borders

### Typography
- **21.9px/21.9px Semi Bold (600)** — Basket customer price
- **17.5px/24.5px Bold (700)** — Order summary title, total
- **16px/24px Regular (400)** — Line labels, product name
- **16px/16px Regular (400)** — Strikethrough price
- **13px/19.5px Regular (400)** — Captions, sub-labels, discount lines

### Spacing
- `spacing.500` (4px) — Star gap, inline elements
- `spacing.1000` (8px) — Default stacking, row gap
- `spacing.1500` (12px) — Line item gap, card padding
- `spacing.2000` (16px) — Section gap, image-content gap
- `spacing.4000` (32px) — Order summary horizontal padding

### Border Radius
- `radius.small` (4px) — Infobadges
- `radius.medium` (8px) — Service rows, shipping widget, loyalty banner, product image
- `radius.button` (50px) — Buttons

---

## Composability Rules (Batch 6)

1. **Basket Pricing hierarchy:** Customer price is largest (21.9px Semi Bold 600, not Bold 700). Strikethrough is 16px regular. Discount lines are 13px caption. Badges (flash deal, promo, bulk) sit between price and discount lines.

2. **Basket Card mobile stacking:** Always 3 rows: (1) Image + Info/Pricing/Actions, (2) Shipping Widget, (3) Services List. Row gap 8px. Image-content gap 16px.

3. **Order Summary line order:** Subtotal → Services → Savings (Pro/Bulk) → Delivery → Discounts (Promo/Credits/Gift/Employee/Rewards) → Tax → Divider → Total → Savings Banner. Loyalty banner sits between title and line items.

4. **Saved vs Active Card:** Saved cards remove reviews, personalization, stepper, shipping, services, inventory, part of set, and status messages. Pricing is reduced to 4 toggles. Primary action is Add to Cart button.

5. **Discount line pattern:** All discount lines follow format: `Label: -$amount` (13px caption baseSubtle). Optional sub-labels (code name, remaining balance, quote number) sit below with optional Remove link.

6. **Pro badge placement:** Always left of currency symbol in BasketCustomerPrice. 17×21px icon with 4px gap.

7. **Flash deal countdown:** Always includes time format `HH:MM:SS` in label. Uses Sale/Prominent infobadge (white on red).

8. **Basket Card subtitle wrapping:** Manufacturer capped at 126px. Pipe separator has 5px gap on both sides. "Added from {Store}" wraps if needed.

---

## Export Map

```javascript
export {
  // Pricing sub-components
  BasketCurrency,
  BasketStrikethroughPrice,
  BasketPricePerItem,
  BasketCustomerPrice,
  BasketPromoCode,
  BasketPromoBadge,
  BasketBulkSavingsBadge,
  BasketFlashDeals,
  BasketQuoteDiscount,
  BasketEmployeeDiscount,
  
  // Pricing root
  BasketPricing,
  
  // Card components
  BasketCardSubtitle,
  BasketCard,
  SavedBasketCard,
  
  // Checkout
  OrderSummary,
};
```

---

## Cross-Reference

**Related Batches:**
- **Batch 1 (Primitives):** Infobadge, TextBody, TextHeading, TextAction
- **Batch 2 (Listing Card):** ListingCardImage (shared image pattern)
- **Batch 4 (Listing Pricing):** Parallel pricing system for PDP/PLP

**Composition Tier:** Tier 2 (Domain Molecules)

**Domain:** Cart & Checkout (Domain E)

---

*End of Batch 6 manifest.*
