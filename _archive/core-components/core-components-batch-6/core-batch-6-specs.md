# Core Batch 6 Specs — Cart & Checkout Components

**Source:** Figma `jjLXa6QT9O4FD45VdekQwi`
**Batch:** 6 — Cart & Checkout
**Components:** Basket Pricing, Basket Card Subtitle, Basket Card, Saved Basket Card, Order Summary

---

## 1. Basket Pricing

**Node:** `30334:52956`

### Structural Differences: Basket Pricing vs Listing Pricing (Batch 4)

| Dimension | Listing Pricing (PDP) | Basket Pricing (Cart) |
|---|---|---|
| Customer Price Font | Bold 21.9px/21.9px | Semi Bold 21.9px/21.9px |
| Customer Price Weight | 700 | 600 |
| Container Width | 227px | Content-driven (fills parent) |
| Vertical Gap | 2px between lines | 2px between lines |
| Pro Badge | Supported (same icon) | Supported (same icon) |
| Strikethrough Style | Regular 16px/16px, baseSubtle, line-through | Same |
| Price Per Item | Not present | Regular 16px/24px, baseSubtle |
| Promo Code Line | Not present | Caption 13px/19.5px, baseSubtle |
| Quote Discount Line | Not present | Caption 13px/19.5px, baseSubtle |
| Employee Discount | Not present | Caption 13px/19.5px, baseSubtle |
| Promo Badge | Not present | Infobadge Sale/Subtle |
| Bulk Savings Badge | Not present | Infobadge Primary/Subtle |
| Flash Deal Badge | Not present | Infobadge Sale/Prominent with countdown |

### Sub-Components

#### Currency (`30334:52782`)
**Primitives:** Text Body
**Props:** `symbol` (Dollar)
- Font: Sofia Pro Semi Bold, 21.9px/21.9px
- Color: `label.base` (#211E22)

#### Strikethrough Price (`30334:52789`)
**Primitives:** Text Body, Currency
- Font: Sofia Pro Regular, 16px/16px
- Color: `label.baseSubtle` (#4D4A4F)
- Decoration: line-through

#### Price Per Item (`30334:52796`)
**Primitives:** Currency, Text Body
- Font: Sofia Pro Regular, 16px/24px
- Color: `label.baseSubtle` (#4D4A4F)
- Format: `$999.99 per item`

#### Customer Price (`30334:52799`)
**Primitives:** Currency, Text Body, Pro Icon (optional)
- Font: Sofia Pro Semi Bold, 21.9px/21.9px
- Color: `label.base` (#211E22)
- Pro Badge: 17×21px icon, left of currency

#### Promo Code (`30334:52792`)
**Primitives:** Text Body (×3)
- Font: Sofia Pro Regular, 13px/19.5px
- Color: `label.baseSubtle` (#4D4A4F)
- Format: `Promo code: -$9,999.99`

#### Promo Badge (`30334:52808`)
**Primitives:** Infobadge (Sale/Subtle)
- Background: `background.saleSubtle` (#F2D0D9)
- Text: `label.base` (#211E22), 13px/19.5px
- Default label: "Extra 00% Off with Code"

#### Bulk Savings Badge (`30334:52810`)
**Primitives:** Infobadge (Primary/Subtle)
- Background: `background.primarySubtle` (#E5D1EC)
- Text: `label.base` (#211E22), 13px/19.5px
- Label: "Bulk Savings Applied"

#### Flash Deals (`32101:9435`)
**Primitives:** Infobadge (Sale/Prominent)
- Background: `background.sale` (#990E35)
- Text: `label.inverse` (#FFFFFF), 13px/19.5px
- Label: "Flash Deal - Ends in 00:00:00"

#### Quote Discount (`30334:52812`)
**Primitives:** Text Body (×3)
- Font: Sofia Pro Regular, 13px/19.5px
- Color: `label.baseSubtle` (#4D4A4F)
- Format: `Quote #12345678: -$99.99`

#### Employee Discount (`30334:52816`)
**Primitives:** Text Body (×3)
- Font: Sofia Pro Regular, 13px/19.5px
- Color: `label.baseSubtle` (#4D4A4F)
- Format: `Employee Discount: -$99.99`

### Composed Layout
```
┌─ Basket Pricing ────────────────────┐
│ [PRO] $9,999.99  $9,999.99          │  Customer + Strikethrough (baseline-aligned, wrapping)
│ $999.99 per item                     │  Price Per Item
│ ┌Flash Deal - Ends in 00:00:00┐     │  Flash Deals (Sale/Prominent)
│ ┌Extra 00% Off with Code──────┐     │  Promo Badge (Sale/Subtle)
│ ┌Bulk Savings Applied─────────┐     │  Bulk Savings (Primary/Subtle)
│ Promo code: -$9,999.99              │  Promo Code
│ Quote #12345678: -$99.99            │  Quote Discount
│ Employee Discount: -$99.99          │  Employee Discount
└──────────────────────────────────────┘
```

**Props (boolean toggles):** `strikethroughPrice`, `pricePerItem`, `flashDeals`, `promoBadge`, `bulkSavingsBadge`, `promoCodePrice`, `quotePrice`, `employeeDiscount`

---

## 2. Basket Card Subtitle

**Node:** `30491:48222`

**Primitives Used:** Text Body (Caption)

**Props:** `showStoreName` (boolean)

| Property | Value |
|---|---|
| Layout | Flex wrap, center-aligned |
| Manufacturer Width | 126px max |
| Font | Sofia Pro Regular, 13px/19.5px |
| Color | `label.baseSubtle` (#4D4A4F) |
| Separator | Pipe character "|", 5px gap |
| Store Format | "Added from {Store Name}" |

---

## 3. Basket Card (Active)

**Node:** `29704:49012`

### Composition Map

Basket Card composes these sub-components:

| Zone | Sub-Component | Primitives Used |
|---|---|---|
| Status | Basket Card Errors & Notifications | Icon (information), Text Body |
| A (Image) | Listing Card Image | Image (8px radius), Flag, Favorite Button |
| A (below image) | Inventory Widget | Text Body |
| A (below image) | Part of Set Badge | Infobadge (Neutral/Subtle) |
| B (Info) | Product Name | Text Body (Paragraph) |
| B (Info) | Basket Card Subtitle | Text Body (Caption) × 3 |
| B (Info) | Basket Card Reviews | Review Stars (Small), Text Action |
| B (Info) | Selected Choices | Text Body (Caption) |
| B (Info) | Customizations | Text Body (Caption) |
| D (Pricing) | Basket Pricing | Full composition (see above) |
| E (Actions) | Numeric Stepper | Buttons, Value Field, Icons |
| E (Actions) | Save for Later | Text Action (Caption/Primary) |
| E (Actions) | Remove | Text Action (Caption/Primary) |
| C (Shipping) | Shipping Widget | Delivery badges, Text Body |
| F (Services) | Add-On Services | Multi Select, Icon, Text Body, Text Action |

### Layout: Mobile (≤639px / Cart variant)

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

### Layout: Tablet+ (≥640px / DESCOPED variant)

| Property | Value |
|---|---|
| Container Width | 836px |
| Structure | 2 columns |
| Column 1 | Image (200px) |
| Column 2 | Info + Pricing/Actions side by side |
| Image Size | 200 × 200px |

**Props:** `display` (Cart | DESCOPED Cart), `showInventoryMsg`, `showPartOfSet`, `showPersonalized`, `showStatusMessage1`, `showStatusMessage2`

### Add-On Service Row

| Property | Value |
|---|---|
| Container | Full width, 48px height, 12px padding |
| Background | `surface.neutralSubtle` (#F5F5F5) |
| Border Radius | 8px |
| Checkbox | 20 × 20px, 1.5px border, 2px radius |
| Icon | 24 × 24px |
| Label | Caption 13px/19.5px, `label.base` |
| Details Link | Text Action Caption/Primary |
| Services | Protection Plan, Assembly |

---

## 4. Saved Basket Card

**Node:** `30172:189082`

### Key Differences from Active Basket Card

| Feature | Active | Saved |
|---|---|---|
| Product Image | ✓ (120px) | ✓ (120px) |
| Product Name | ✓ | ✓ |
| Subtitle | ✓ (with store) | ✓ (with store) |
| Review Stars | ✓ | ✗ |
| Selected Choices | ✓ | ✓ |
| Personalization | ✓ | ✗ |
| Basket Pricing | Full (all toggles) | Reduced (customer + strikethrough + per item + flash deal) |
| Numeric Stepper | ✓ | ✗ |
| Shipping Widget | ✓ | ✗ |
| Add-On Services | ✓ | ✗ |
| Status Messages | ✓ | ✗ |
| Inventory Widget | ✓ | ✗ |
| Part of Set Badge | ✓ | ✗ |
| Primary Action | (implicit in stepper) | "Add to Cart" (Secondary Button, condensed 32px, full width) |
| Secondary Action | "Save for Later" + "Remove" | "Remove" only |

### Layout

**Props:** `containerSize` (≤639px | ≥640px)

#### Mobile (≤639px)
| Property | Value |
|---|---|
| Width | 375px |
| Structure | 2 rows |
| Row 1 | Image (120px) + Info/Pricing (16px gap) |
| Row 2 | Add to Cart button + Remove link (centered) |
| Add to Cart | Secondary button, condensed 32px, pill, full width |
| Remove | Text Action Caption/Primary, centered |

#### Tablet+ (≥640px)
| Property | Value |
|---|---|
| Width | 640px |
| Structure | 3 columns |
| Column 1 | Image (200px) |
| Column 2 | Info + Choices (flex) |
| Column 3 | Pricing + Actions (170px, right-aligned) |

---

## 5. Order Summary

**Node:** `32098:10441`

**Primitives Used:** Text Heading (Subsection Title), Text Body (Paragraph + Caption), Divider, Button (Secondary condensed), Text Action (Caption/Primary)

### Layout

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

### Line Items

| Line | Always | Optional | Sub-label |
|---|---|---|---|
| Item Subtotal (x) | ✓ | — | — |
| Services (x) | ✓ | — | — |
| Pro Savings | — | ✓ | — |
| Bulk Savings | — | ✓ | — |
| Delivery | ✓ | — | — |
| Promo Code | — | ✓ | Code name + Remove |
| Bonus Credits | — | ✓ | Remaining amount + Remove |
| Gift Card | — | ✓ | Remaining amount + Remove |
| Employee Discount | — | ✓ | Quote number + Remove |
| Wayfair Rewards | — | ✓ | Remaining amount + Remove |
| Tax | ✓ | — | — |
| **Total** | ✓ | — | — |
| Savings Banner | ✓ | — | — |

### Loyalty Banner (Optional)
| Property | Value |
|---|---|
| Background | `background.premiumShipping` (#F8F3FA) |
| Border Radius | 8px |
| Padding | 8px vertical |
| Gem Icon | 33 × 34px |
| Text | Caption 13px, mixed: regular + underline + Semi Bold primary for amount |

### Secondary Actions
| Property | Value |
|---|---|
| Button Style | Secondary condensed, 32px height, pill, full width |
| Border | 0.5px solid `border.primary` (#7B189F) |
| Text | Regular 16px, `label.primary` (#7B189F) |
| Actions | "Apply Gift Card ($X)" + "Add Gift Card/Promo Code" |

**Props:** `bonusCredits`, `bulkSavings`, `employeeDiscount`, `giftCard`, `loyaltyMemberEstimatedRewardsEarned`, `promoCode`, `proSavings`, `wayfairRewards`

---

## Figma Node Reference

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

---

*End of Batch 6 specs.*
