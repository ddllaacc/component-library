# Molecules Batch 5 — Component Manifest

**Extracted:** April 5, 2026  
**Source:** Figma SF App Components Library (`jjLXa6QT9O4FD45VdekQwi`)  
**Primitives Source:** Homebase App Components (`mN0VlXdyPJ8XLn5BOotiGm`)  
**Output:** `output/molecules-batch-5-components.jsx`

---

## Overview

Batch 5 contains **11 components** focused on pricing extensions, promotional offers, financing messages, cart actions, and inventory status. These molecules extend the Listing Pricing system from Batch 4 and provide critical e-commerce conversion elements.

### Component Categories

1. **Special Promotional Offers (3 components)**
   - CustomBadge
   - SpecialPromotionalOfferType
   - SpecialOffers (composed)

2. **Financing Messages (4 components)**
   - FinancingDivider
   - FinancingTitle (embedded in FinancingMessage)
   - CreditCardIllustration
   - FinancingMessage (composed, aka FinancingPriceTransformationMessage)

3. **Promotional Content (1 component)**
   - Banner

4. **Cart & Inventory (2 components)**
   - AddToCartButton
   - InventoryWidget

---

## Components Index

### 1. CustomBadge

**Node:** `33437:108432`  
**Type:** Molecule  
**Primitives:** Text Body (Caption 13/19.5), SVG chevron tail

**Description:**  
Pennant-shaped badge with colored background, left-rounded corners, and chevron tail on right. Used within Special Promotional Offer Type for coupon/promotion indicators.

**Props:**
| Prop | Type | Default | Options |
|------|------|---------|---------|
| `label` | string | "Extra 25% off with Code" | — |
| `badgeColor` | color | "#C8FFCD" | — |
| `borderColor` | color | "#4DA35D" | — |

**Key Dimensions:**
- Border: 1.5px solid (left, top, bottom only)
- Border Radius: 4px (left corners only)
- Padding: 8px left, 4px right
- Font: Sofia Pro Regular 13/19.5
- Text Color: #211E22
- Chevron Width: ~11px

**Notes:**  
Asymmetric design with chevron tail extending right. Common color variants: Coupon (green #C8FFCD), Sale (pink), Bundle (custom).

---

### 2. SpecialPromotionalOfferType

**Node:** `34006:66755`  
**Type:** Molecule  
**Primitives:** CustomBadge, Multi Select (checkbox), Text Body (Caption), Text Action, Divider

**Description:**  
Single promotional offer line. Two variants: Default (with optional coupon checkbox) and Tiered (with quantity breakpoints and savings).

**Props:**
| Prop | Type | Default | Options |
|------|------|---------|---------|
| `offerType` | enum | "Default" | "Default", "Tiered" |
| `coupon` | boolean | true | — |
| `badgeLabel` | string | "Coupon" | — |
| `secondaryText` | string | "Click for 20% off in cart" | — |
| `showSecondaryText` | boolean | true | — |
| `showLink` | boolean | true | — |
| `linkText` | string | "Shop all eligible items" | — |
| `tiers` | array | [{qty, savings}...] | — |

**Key Dimensions:**
- Container Gap: 4px vertical
- Row Gap: 8px horizontal (between badge and text)
- Checkbox: 24×24px cropped container, 20×20px control
- Tiered Tier Gap: 12px horizontal, 4px between tier rows
- Tier Divider: 1px vertical, #D1D1D6, 39px tall

**Notes:**  
Default variant shows badge + text in single row with optional checkbox. Tiered variant shows badge + multi-column tier grid with quantity breakpoints and savings amounts.

---

### 3. SpecialOffers (Composed)

**Node:** `34006:67261`  
**Type:** Molecule (Composed)  
**Primitives:** SpecialPromotionalOfferType, Text Action (Paragraph), Chevron Down/Up icons, Divider

**Description:**  
Expandable container holding multiple SpecialPromotionalOfferType instances with expand/collapse functionality. Renders as a sibling block below Listing Pricing on PDP. On PLP, shows condensed version (single offer line, no expand/collapse).

**Props:**
| Prop | Type | Default | Options |
|------|------|---------|---------|
| `state` | enum | "Collapsed" | "Collapsed", "Expanded" |
| `offerCount` | number | 2 | — |

**Key Layout:**
- Width: 354px
- Gap: 8px (Collapsed), 12px (Expanded)
- Show/Hide Link: Text Action 16/24, underline, #7B189F + chevron icon
- Dividers: 1px full-width, #D1D1D6 between offers when expanded

**Attachment:**  
Renders as **sibling block below Listing Pricing** within pricing section on PDP (not a child of Listing Pricing). Shares same 16px page margins as Listing Pricing. On PLP, condensed version appears inline within product card pricing area.

**Notes:**  
Primary offer always visible. Additional offers revealed on expand. Dividers separate each offer when expanded.

---

### 4. FinancingDivider

**Node:** `31462:455`  
**Type:** Molecule (Subcomponent)  
**Primitives:** Divider (1px), Text Body (Caption 13/19.5)

**Description:**  
"or" divider that separates cash price from financing option. Two horizontal lines flanking centered text.

**Dimensions:**
- Width: 60px
- Height: 16px
- Text: "or"
- Line Color: #D1D1D6
- Text Color: #363438 (Neutral/70)

**Notes:**  
Used within FinancingMessage to visually connect cash price above to financing option below.

---

### 5. FinancingTitle

**Node:** `31508:97891`  
**Type:** Molecule (Subcomponent)  
**Primitives:** Text Heading (Subsection Title 17.5/24.5 Bold), Text Body (Body Bold 16/24)

**Description:**  
Title text for financing message. In Filled config uses Body Bold (16/24) instead of Subsection. Character count prop affects sizing.

**Props:**
| Prop | Type | Default | Options |
|------|------|---------|---------|
| `characterCount` | enum | "≤29" | "≤29", "30+" |

**Notes:**  
Embedded within FinancingMessage component. Not exported separately in the implementation. Base config: Subsection Title 17.5/24.5 Bold. Filled config: Body Bold 16/24.

---

### 6. CreditCardIllustration

**Node:** `31477:4307`  
**Type:** Molecule (Icon/Illustration)  
**Primitives:** Custom SVG

**Description:**  
Wayfair-branded credit card illustration. Custom SVG with purple branding.

**Props:**
| Prop | Type | Default |
|------|------|---------|
| `size` | number | 26 |

**Dimensions:**
- Default: 26×25.6px
- Scalable via size prop

**Notes:**  
Purple (#7B189F) color scheme. Used in FinancingMessage alongside apply link.

---

### 7. FinancingMessage (Composed)
**Alias:** FinancingPriceTransformationMessage

**Node:** `31508:97989` (composed), `31462:470` (base message)  
**Type:** Molecule (Composed)  
**Primitives:** FinancingDivider, FinancingTitle, CreditCardIllustration, Text Body (Paragraph), Text Action, Information icon

**Description:**  
Shows financing options below the price. Includes "or" divider, title, subtitle, credit card illustration, apply link, and disclosure icon. Attaches below Listing Pricing as a direct child within the pricing block on PDP.

**Props:**
| Prop | Type | Default | Options |
|------|------|---------|---------|
| `config` | enum | "None" | "None", "Filled" |
| `title` | string | "Title" | — |
| `subtitle` | string | "Subtitle" | — |
| `linkText` | string | "Link" | — |
| `showCreditCard` | boolean | true | — |
| `showInfoIcon` | boolean | true | — |
| `showSubtitle` | boolean | true | — |
| `showLink` | boolean | true | — |
| `filledTitle` | string | "$44/mo. suggested payments w/12 mo. financing¹" | — |
| `filledSubtitle` | string | "financing with suggested payments¹" | — |
| `filledLinkText` | string | "Apply Now" | — |

**Config Variants:**
- **None:** Shows placeholder Title/Subtitle/Link (auto width)
- **Filled:** Shows real financing content with 343px locked width

**Key Layout:**
- Padding: 12px vertical
- Subtitle max-width: 178px (base), full-width (filled)
- Illustration + Link gap: 4px
- Link + Icon gap: 8px
- Width: auto (None), 343px (Filled)

**Attachment:**  
Renders as **direct child appended below Listing Pricing**. The "or" divider visually connects the cash price above to the financing option below. Shares same container width as Listing Pricing (343px on mobile).

**Integration with Batch 4 ListingPricing:**  
FinancingMessage should be rendered as a direct child of the same container that holds ListingPricing. Example structure:
```jsx
<div className="pricing-section">
  <ListingPricing {...priceProps} />
  <FinancingMessage config="Filled" />
</div>
```

**Notes:**  
This is the main financing messaging component. The "or" divider creates visual hierarchy between cash and financing options. Disclosure icon (information) leads to financing terms modal.

---

### 8. Banner

**Node:** `1381:99118`  
**Type:** Molecule  
**Primitives:** Image (Homebase primitive)

**Description:**  
Full-width promotional image banner. Supports full-bleed (edge-to-edge) and padded (16px margin) layouts. Renders as standalone block on any surface (PDP, Homepage, PLP).

**Props:**
| Prop | Type | Default |
|------|------|---------|
| `isFullBleed` | boolean | false |
| `height` | number | 100 |
| `imageSrc` | string \| null | null |

**Dimensions:**
- Container Width: 375px
- Image Height: 100px (default)
- Padded Margin: 16px L/R
- Full Bleed Margin: 0
- Border Radius: None

**Relationship to Homebase Primitive Banner:**  
This is the **SF App Components** implementation of a promotional banner. The Homebase primitive Banner may differ in implementation details but serves the same purpose. This version is specifically designed for app promotional use cases with mobile-first dimensions (375px container, 100px height default).

**Notes:**  
Standalone promotional banner. Renders independently on any surface (not attached to Listing Pricing). Full-bleed banners go edge-to-edge; padded banners use 16px page margins.

---

### 9. AddToCartButton

**Node:** `2613:319725`  
**Type:** Molecule  
**Primitives:** Button (Homebase), Loading Component (Wayfair Pinwheel), Tap Target

**Description:**  
Critical conversion element. Primary action button on PDP and PLP product cards. Supports Primary/Secondary prominence, Default/Condensed treatment, and five states: Static, Adding, Added, Disabled, OutOfStock.

**Props:**
| Prop | Type | Default | Options |
|------|------|---------|---------|
| `prominence` | enum | "Primary" | "Primary", "Secondary" |
| `state` | enum | "Static" | "Static", "Adding", "Added", "Disabled", "OutOfStock" |
| `treatment` | enum | "Default" | "Default", "Condensed" |

**All States Documented:**

| State | Description | Primary BG | Primary Text | Secondary Border | Secondary Text |
|-------|-------------|------------|--------------|------------------|----------------|
| **Static** | Default resting state, ready for interaction | #7B189F | #FFFFFF | 1px #7B189F | #7B189F |
| **Adding** | Processing add-to-cart. Shows Wayfair pinwheel spinner. Non-interactive. | #93939A | — (spinner) | 1px #93939A | — (spinner #7B189F) |
| **Added** | Confirmation after successful add. Same visual as Static (transitions back). | #7B189F | #FFFFFF | 1px #7B189F | #7B189F |
| **Disabled** | Present but non-interactive (e.g., variant selection required). | #93939A | #FFFFFF | 1px #93939A | #93939A |
| **OutOfStock** | Product unavailable. Shows "Out of Stock" text. Cursor: not-allowed. | #F5F5F5 | #93939A | 1px #93939A | #93939A |

**Dimensions:**
- Height: 48px (Default), 32px (Condensed)
- Padding: 24px (Primary Default), 32px (Secondary Default), 12px (Condensed)
- Border Radius: 50px (pill)
- Border: 1px solid (Secondary only)
- Tap Target: 48×48px (Condensed only)
- Min Width: 180px (Default), 100px (Condensed)

**Typography:**
- Font: Sofia Pro Regular
- Size: 16px
- Line Height: 24px
- Weight: 400

**Loading State:**
- Uses Wayfair pinwheel mark (not generic spinner)
- Primary: white pinwheel on disabled gray
- Secondary: purple pinwheel on subtle gray
- Size: 20×20px
- Animation: rotate 1.2s ease-in-out infinite

**Interaction with Inventory Widget:**

| Inventory Status | ATC State |
|------------------|-----------|
| In Stock | Static |
| Low Stock / Low Stock + Qty | Static (with urgency signal above) |
| Out of Stock | OutOfStock |
| Backordered | Disabled or custom "Backorder" label |
| Variant not selected | Disabled |

**Relationship to Homebase Button Primitive:**  
This is a **locked variant** of the Homebase Button primitive with specific size, label, and state patterns for e-commerce cart actions. Key differences:
- **Locked border-radius:** 50px (pill)
- **Locked label patterns:** "Add to Cart" / "Out of Stock"
- **Custom loading indicator:** Wayfair pinwheel instead of generic spinner
- **E-commerce state logic:** Adding/Added/OutOfStock states specific to cart actions
- **Treatment variations:** Condensed (32px) for PLP cards, Default (48px) for PDP

**Placement:**
- **PDP:** Sits in sticky footer (always visible)
- **PLP:** Inline within product cards (condensed treatment)
- Independent of Listing Pricing but responds to inventory status

**Notes:**  
Critical conversion button. All five states must be implemented. Adding state shows Wayfair pinwheel (brand-specific loading indicator). Added state briefly shows confirmation before returning to Static. OutOfStock state displays disabled styling with "Out of Stock" label.

---

### 10. InventoryWidget

**Node:** `2386:318864`  
**Type:** Molecule  
**Primitives:** Infobadge (Neutral Subtle), Text Body (Paragraph 16/24)

**Description:**  
Displays product availability status using badges and text. Five status types: Out of Stock, Out of Stock + Date, Low Stock, Low Stock + Qty, Backordered.

**Props:**
| Prop | Type | Default | Options |
|------|------|---------|---------|
| `statusType` | enum | "Out of Stock" | "Out of Stock", "Out of Stock + Date", "Low Stock", "Low Stock + Qty", "Backordered" |
| `date` | string | "Sep 1, 2023" | — |
| `remainingQty` | number | 3 | — |

**Status Type Breakdown:**

| Status | Visual | Content |
|--------|--------|---------|
| **Out of Stock** | Infobadge (Neutral Subtle) | "Out of Stock" |
| **Out of Stock + Date** | Infobadge + Text Body | "Out of Stock" badge + "Estimated Back in Stock {date}" |
| **Low Stock** | Text Body (Paragraph) | "Low Stock" |
| **Low Stock + Qty** | Text Body (Paragraph) | "{N} Left in Stock" |
| **Backordered** | Text Body (Paragraph) | "Backordered" |

**Dimensions:**
- Badge Font: 13px / 19.5px (Caption)
- Badge Padding: 2px vertical, 8px horizontal
- Badge Radius: 2px
- Badge Background: #D1D1D6 (background.neutralSubtle)
- Badge Text: #211E22 (label.base)
- Text Font: 16px / 24px (Paragraph)
- Text Color: #211E22 (label.base)
- Date Row Gap: 8px (badge to text)

**Attachment:**  
Renders **inline within or adjacent to Listing Pricing** on PDP. On PLP, Out of Stock badge appears within product card. **Gates Add to Cart Button state.**

**Notes:**  
Urgency messaging for inventory status. Low Stock variants create FOMO. Out of Stock badge gates AddToCartButton to OutOfStock state. Date variant provides transparency on restock timing.

---

## Primitive Dependencies

All components in this batch compose from the following Homebase primitives:

### From Homebase Core:
- **Text Body** (Paragraph 16/24, Caption 13/19.5) — All components
- **Text Heading** (Subsection Title 17.5/24.5 Bold) — FinancingMessage
- **Text Action** (underline links) — SpecialOffers, FinancingMessage
- **Button** (Primary/Secondary) — AddToCartButton base
- **Infobadge** (Neutral Subtle) — InventoryWidget
- **Multi Select** (checkbox 20×20px) — SpecialPromotionalOfferType
- **Image** — Banner
- **Divider** (1px #D1D1D6) — SpecialOffers, FinancingDivider

### Custom SVG/Icons:
- **Chevron Down/Up** (24×24px) — SpecialOffers expand/collapse
- **Information icon** (24×24px) — FinancingMessage disclosure
- **Credit Card illustration** (26×25.6px custom SVG) — FinancingMessage
- **Wayfair Pinwheel** (20×20px custom loading animation) — AddToCartButton
- **Tag icon** (24×24px) — Banner placeholder
- **Checkmark** — Multi Select checkbox in SpecialPromotionalOfferType

---

## Integration with Batch 4 Pricing System

### How These Components Attach to Listing Pricing

**Batch 4** established **Listing Pricing** as the core pricing molecule (composed of Currency, Strikethrough Price, Customer Price, Promo Badge, etc.). The Batch 5 promotional and financing components extend that system:

### Special Promotional Offer
Renders as a **sibling block below Listing Pricing** within the pricing section on PDP. It is not a child of Listing Pricing itself — it sits in the same parent container and shares the same 16px page margins.

```jsx
<div className="pricing-section" style={{ padding: "0 16px" }}>
  <ListingPricing {...priceProps} />
  <SpecialOffers state="Collapsed" offerCount={2} />
</div>
```

On PLP, a condensed version (single offer line, no expand/collapse) can appear inline within the product card pricing area.

### Financing Price Transformation Message
Renders as a **direct child appended below Listing Pricing**. The "or" divider visually connects the cash price above to the financing option below. It shares the same container width as Listing Pricing (343px on mobile).

```jsx
<div className="pricing-section" style={{ padding: "0 16px" }}>
  <ListingPricing {...priceProps} />
  <FinancingMessage config="Filled" />
</div>
```

### Banner
A **standalone block** — it does not attach to Listing Pricing. It renders as its own full-width section on any surface (PDP, Homepage, PLP). Full-bleed banners go edge-to-edge; padded banners use 16px page margins.

```jsx
<Banner isFullBleed={false} height={100} imageSrc="/promo.jpg" />
```

### Add to Cart Button
Sits in the **sticky footer** on PDP (always visible) and inline within product cards on PLP (condensed treatment). It is independent of Listing Pricing but responds to inventory status.

```jsx
<div className="sticky-footer">
  <AddToCartButton prominence="Primary" state="Static" treatment="Default" />
</div>
```

### Inventory Widget
Renders **inline within or adjacent to Listing Pricing** on PDP. On PLP, the Out of Stock badge appears within the product card. It gates the Add to Cart Button state.

```jsx
<div className="pricing-section">
  <ListingPricing {...priceProps} />
  <InventoryWidget statusType="Low Stock + Qty" remainingQty={3} />
</div>
```

---

## Design Token Summary

All components use the shared token system:

### Colors
- **Brand Primary:** #7B189F
- **Sale Primary:** #990E35
- **Label Base:** #211E22
- **Label Disabled:** #93939A
- **Border Base:** #D1D1D6
- **Background Disabled:** #93939A
- **Background Disabled Subtle:** #F5F5F5
- **Background Neutral Subtle:** #D1D1D6
- **Green 30:** #4DA35D (coupon badge border)
- **Neutral 70:** #363438 (financing divider text)

### Typography
- **Font:** Sofia Pro (Poppins fallback)
- **Paragraph:** 16px / 24px, Regular (400)
- **Caption:** 13px / 19.5px, Regular (400)
- **Subsection Title:** 17.5px / 24.5px, Bold (700)
- **Body Bold:** 16px / 24px, Bold (700)

### Spacing
- **500:** 4px (tight gaps)
- **1000:** 8px (default inline gap)
- **1500:** 12px (card gap)
- **2000:** 16px (page margin, card padding)
- **3000:** 24px (section gap)
- **4000:** 32px (large section gap)

### Border Radius
- **small:** 4px (badges, flags)
- **button:** 50px (pill-shaped buttons)
- **round:** 2px (infobadge)

---

## File Exports

The `molecules-batch-5-components.jsx` file exports:

### Named Component Exports:
- `CustomBadge`
- `SpecialPromotionalOfferType`
- `SpecialOffers`
- `FinancingDivider`
- `CreditCardIllustration`
- `FinancingMessage`
- `Banner`
- `AddToCartButton`
- `InventoryWidget`

### COMPONENT_SPEC Exports:
Each component includes a corresponding `COMPONENT_SPEC` constant with full metadata:
- `CUSTOM_BADGE_SPEC`
- `SPECIAL_PROMOTIONAL_OFFER_TYPE_SPEC`
- `SPECIAL_OFFERS_SPEC`
- `FINANCING_DIVIDER_SPEC`
- `FINANCING_TITLE_SPEC`
- `CREDIT_CARD_ILLUSTRATION_SPEC`
- `FINANCING_MESSAGE_SPEC`
- `BANNER_SPEC`
- `ADD_TO_CART_BUTTON_SPEC`
- `INVENTORY_WIDGET_SPEC`

### Default Export:
Default object containing all components for convenient import.

---

## Usage Examples

### Special Promotional Offers on PDP

```jsx
import { SpecialOffers } from './molecules-batch-5-components';

<div className="pricing-section">
  <ListingPricing price="$999.99" salePrice="$799.99" />
  <SpecialOffers state="Collapsed" offerCount={3} />
</div>
```

### Financing Message with Pricing

```jsx
import { FinancingMessage } from './molecules-batch-5-components';

<div className="pricing-block">
  <ListingPricing price="$999.99" />
  <FinancingMessage 
    config="Filled"
    filledTitle="$44/mo. suggested payments w/12 mo. financing¹"
    filledSubtitle="financing with suggested payments¹"
    filledLinkText="Apply Now"
  />
</div>
```

### Add to Cart with Inventory Status

```jsx
import { AddToCartButton, InventoryWidget } from './molecules-batch-5-components';

<div className="product-actions">
  <InventoryWidget statusType="Low Stock + Qty" remainingQty={3} />
  <AddToCartButton 
    prominence="Primary" 
    state="Static" 
    treatment="Default" 
  />
</div>
```

### Full-Bleed Banner

```jsx
import { Banner } from './molecules-batch-5-components';

<Banner 
  isFullBleed={true} 
  height={120} 
  imageSrc="/promotions/spring-sale.jpg" 
/>
```

---

## Testing Checklist

### Special Promotional Offers
- [ ] CustomBadge renders with correct colors and chevron tail
- [ ] SpecialPromotionalOfferType Default variant shows checkbox when coupon=true
- [ ] SpecialPromotionalOfferType Tiered variant displays quantity grid with dividers
- [ ] SpecialOffers expands/collapses on click
- [ ] SpecialOffers shows correct offer count in "Show more offers (N)"
- [ ] Dividers appear between offers when expanded

### Financing Message
- [ ] FinancingDivider displays "or" text between divider lines
- [ ] CreditCardIllustration renders purple Wayfair card SVG
- [ ] FinancingMessage config="None" shows placeholder content
- [ ] FinancingMessage config="Filled" locks to 343px width
- [ ] FinancingMessage config="Filled" shows real financing content
- [ ] Information icon appears when showInfoIcon=true

### Banner
- [ ] Banner renders with 16px margins when isFullBleed=false
- [ ] Banner renders edge-to-edge when isFullBleed=true
- [ ] Banner displays image when imageSrc provided
- [ ] Banner shows placeholder (tag icon + "Banner Image Slot") when imageSrc=null

### Add to Cart Button
- [ ] All five states render correctly: Static, Adding, Added, Disabled, OutOfStock
- [ ] Primary prominence uses filled purple background
- [ ] Secondary prominence uses white background with purple border
- [ ] Default treatment: 48px height, correct padding (24px Primary, 32px Secondary)
- [ ] Condensed treatment: 32px height, 12px padding
- [ ] Adding state shows Wayfair pinwheel (not generic spinner)
- [ ] OutOfStock state shows "Out of Stock" label and disabled styling
- [ ] Cursor changes to "not-allowed" for Disabled and OutOfStock states

### Inventory Widget
- [ ] "Out of Stock" renders badge only
- [ ] "Out of Stock + Date" renders badge + date text with 8px gap
- [ ] "Low Stock" renders text only
- [ ] "Low Stock + Qty" renders "{N} Left in Stock" text
- [ ] "Backordered" renders text only
- [ ] Badge uses Neutral Subtle styling (#D1D1D6 bg, #211E22 text)
- [ ] Text uses Paragraph styling (16/24)

### Integration
- [ ] SpecialOffers renders as sibling below ListingPricing (not child)
- [ ] FinancingMessage renders as direct child below ListingPricing
- [ ] FinancingMessage "or" divider visually connects to price above
- [ ] Banner renders independently (not attached to Listing Pricing)
- [ ] AddToCartButton state responds to InventoryWidget status
- [ ] Low Stock InventoryWidget keeps AddToCartButton in Static state
- [ ] Out of Stock InventoryWidget sets AddToCartButton to OutOfStock state

---

## Notes

1. **Molecule vs. Composed:** Components marked "composed" contain multiple child molecules. SpecialOffers and FinancingMessage are composed roots.

2. **Primitives Field:** All COMPONENT_SPEC objects include a `primitives` field listing the Homebase primitives used, per molecules rules.

3. **State Management:** SpecialOffers includes internal state for expand/collapse. Parent components should manage state for AddToCartButton (e.g., transitioning from Adding → Added → Static).

4. **Loading Animation:** AddToCartButton uses custom Wayfair Pinwheel mark, not the generic Homebase spinner. Animation keyframes (`@keyframes spin`) must be injected globally.

5. **Responsive Behavior:** All components designed mobile-first. Container widths assume 375px mobile viewport with 16px page margins. Desktop implementations should scale appropriately.

6. **Accessibility:** AddToCartButton states must be announced to screen readers. OutOfStock and Disabled states should include appropriate ARIA attributes (`aria-disabled="true"`, `aria-label="Out of Stock"`).

7. **Performance:** InventoryWidget and AddToCartButton should respond to real-time inventory data. Low Stock urgency messaging creates FOMO but must be accurate to avoid customer frustration.

---

*End of Batch 5 Manifest*
