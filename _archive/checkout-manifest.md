# Checkout Components Manifest

**Source:** Figma SF Experience Source of Truth (`cUhCYZ9AC3kT5u5bAmKpSw`)  
**Component Type:** Molecules  
**Extracted From:** `checkout-component-library.jsx` (demo artifact)  
**Output:** `checkout-components.jsx` (clean, importable components)  
**Font:** Sofia Pro primary, Poppins fallback for prototyping  
**Date:** April 2026

---

## Components Extracted

### CH.1 — CheckoutPayment
**Figma Node:** `18273:33812`  
**Surface:** Checkout payment step  
**Description:** Payment method card showing card type, last 4 digits, expiry, and cardholder name. Optional financing section with BNPL partner logos and "See our financing options" link.

**Props:**
- `cardType` (string) — Payment method brand (default: "Mastercard")
- `lastFour` (string) — Last 4 digits (default: "2938")
- `expiry` (string) — Expiration MM/YY (default: "08/24")
- `name` (string) — Cardholder name (default: "John Smith")
- `showFinancing` (bool) — Show BNPL section (default: true)

**Primitives Used:**
- TextBody (Bold) — "Payment Method" title
- TextBody (Regular) — Card number, expiry, name
- TextBody (Caption) — Financing text
- TextAction (Caption) — "See our financing options" link
- HBIcon (creditCard) — Card brand icon (22px)
- HBIcon (arrowCTARightIOS) — Navigation chevron (24px)

**Flags:**
- **New Pattern:** Payment card thumbnail (55×34px) with brand logo. Not in existing Homebase Image variants.
- **New Pattern:** Financing "or" divider (centered text between two horizontal rules).
- **Token Gap:** `#363438` used for "or" text. Not a standard semantic label token.

---

### CH.2 — CheckoutProduct
**Figma Node:** `18268:5227`  
**Surface:** Checkout order review  
**Description:** Product line item with 60×60px image, product name, option, quantity, price, and remove action. Simplified version of Basket Card for checkout context.

**Props:**
- `productName` (string) — Product title (default: "Product Name")
- `option` (string) — Selected variant (default: "Option")
- `qty` (number) — Quantity (default: 1)
- `price` (string) — Line item price (default: "$9,999.99")
- `showRemove` (bool) — Show Remove link (default: true)
- `src` (string) — Product image URL (default: null)

**Primitives Used:**
- HBImage — 60×60px, borderRadius.medium (8px)
- TextBody (Paragraph) — Product name
- TextBody (Caption, Muted ×2) — Option and quantity
- TextBody (Bold, right-aligned) — Price
- TextAction (Caption, Primary) — "Remove" link

**Relationship:**
- Similar to Basket Card (E.3) Zone A + B, simplified for checkout
- No Favorite Button, Flag, reviews, or Numeric Stepper
- Remove is a TextAction link, not a separate zone

---

### CH.3 — CheckoutService
**Figma Node:** `18272:5451`  
**Surface:** Checkout services  
**Description:** Service line item (protection or assembly) with icon, service name, provider attribution, price, and remove action. Typically rendered indented 68px when child of product line item.

**Props:**
- `service` (enum) — "Protection" or "Assembly" (default: "Protection")
- `serviceName` (string) — Service display name (default: "5 Year Protection")
- `provider` (string) — Provider attribution (default: "by Allstate")
- `price` (string) — Service price (default: "$999.99")
- `showRemove` (bool) — Show Remove link (default: true)

**Primitives Used:**
- HBIcon (protection) — Shield icon for protection (24px)
- HBIcon (installation) — Wrench icon for assembly (24px)
- TextBody (Paragraph) — Service name
- TextBody (Caption, Muted) — Provider
- TextBody (Bold, right-aligned) — Price
- TextAction (Caption, Primary) — "Remove" link

**Context:**
- Rendered indented 68px from left when attached to product line item
- Differs from Cart Services List (E.6) which uses MultiSelect checkboxes

---

### CH.4 — CheckoutOrderSummary
**Figma Node:** `18273:33526`  
**Surface:** Checkout order totals  
**Description:** Order summary with title, optional rewards banner (gem icon + mixed-weight text), conditional line items (services, savings, promo, gift card, employee discount), divider, total, and savings banner.

**Props:**
- `itemCount` (number) — Number of items (default: 3)
- `showServices` (bool) — Show services line (default: true)
- `showProSavings` (bool) — Show Pro savings (default: false)
- `showBulkSavings` (bool) — Show bulk savings (default: false)
- `showPromoCode` (bool) — Show promo code + Remove (default: false)
- `showGiftCard` (bool) — Show gift card + Remove (default: false)
- `showEmployeeDiscount` (bool) — Show employee discount (default: false)
- `showRewards` (bool) — Show rewards banner (default: true)

**Primitives Used:**
- TextHeading (Section Title) — "Order Summary (X)" title, centered
- TextBody (Paragraph ×N) — Line labels and values
- TextBody (Caption) — Savings text, rewards text
- TextAction (Caption, Primary) — "Remove" links on removable lines
- Divider (full width) — Above total

**Line Items Order:**
1. Item Subtotal (X) — always
2. Services (X) — conditional
3. Pro Savings — conditional
4. Bulk Savings — conditional
5. Delivery — always
6. Promo Code — conditional, has Remove
7. Gift Card — conditional, has Remove
8. Employee Discount — conditional
9. Wayfair Rewards — conditional, has Remove
10. Tax — always
11. [Divider]
12. Total — always
13. Savings Banner — always

**Flags:**
- **Token Gap:** Total uses Bold 20px/20px, not a standard TextHeading size. Recommend adding "Body Title" (20px) to type scale.
- **New Pattern:** Rewards Banner (gem icon + mixed-weight inline text on primarySubtle bg). Custom composition.

**Relationship:**
- Shares structure with Cart Order Summary (E.5, node `32098:10441`)
- Checkout has Rewards Banner, Cart has secondary buttons for gift card/promo

---

### CH.5 — CheckoutDonation
**Figma Node:** `18274:34314`  
**Surface:** Checkout donation add-on  
**Description:** Charitable donation component with 120×120px charity image, organization label, amount TextInput, and "Add to Cart" secondary button with cartAdd icon.

**Props:**
- `org` (string) — Charity name (default: "Community Solutions")
- `amount` (string) — Donation amount (default: "$1")
- `showAddToCart` (bool) — Show button (default: true)
- `src` (string) — Charity image URL (default: null)

**Primitives Used:**
- HBImage — 120×120px, borderRadius.medium (8px)
- TextBody (Caption) — "Donation to {org}" label
- TextInput (idle state) — Amount input field
- HBIcon (cartAdd) — Cart icon in button (24px)
- HBIcon (arrowCTARightIOS, rotated 180°) — Dropdown indicator in TextInput

**Flags:**
- **New Pattern:** Currency TextInput with dropdown indicator (arrow rotated 180°). May need dedicated "Amount Selector" sub-component.
- **New Pattern:** Horizontal Image + Form layout (120px media + TextInput + Button). Not seen elsewhere in Homebase/Core.

**Relationship:**
- Button uses Secondary + Condensed + cartAdd icon (same as Saved Basket Card ATC)

---

## Shared Patterns Across Components

| Pattern | Components | Implementation |
|---|---|---|
| Right-aligned Bold price | Product, Service | TextBody Bold 16/24, right-aligned |
| "Remove" TextAction link | Product, Service, Order Summary | TextAction Caption, #7B189F, underline |
| 8px icon-to-text gap | Service, Payment | spacing.1000 |
| Product images (60-120px) | Product (60px), Donation (120px) | HBImage, borderRadius.medium |

---

## Primitives Consumed (Aggregate)

| Homebase Primitive | Used By |
|---|---|
| TextBody (Paragraph, Regular) | All 5 components |
| TextBody (Paragraph, Bold) | Payment, Product, Service, Order Summary |
| TextBody (Caption, Regular) | All 5 components |
| TextAction (Caption, Primary) | Product, Service, Order Summary, Payment |
| HBImage (borderRadius.medium) | Product, Donation |
| TextInput | Donation |
| TextHeading (Section Title) | Order Summary |
| Divider | Order Summary, Payment (custom) |
| HBIcon | Payment (creditCard, arrowCTARightIOS), Service (protection, installation), Donation (cartAdd, arrowCTARightIOS) |

---

## Net-New Patterns Requiring Homebase Extension

### 1. Payment Method Card
**Context:** Payment (55×34px thumbnail with brand logo, 4px radius, 1px border)  
**Recommendation:** New Image variant or dedicated PaymentMethodCard sub-component

### 2. "or" Divider
**Context:** Payment (centered text between two horizontal rules)  
**Recommendation:** New Divider variant or custom composition pattern

### 3. Rewards Banner
**Context:** Order Summary (gem icon + mixed-weight inline text on primarySubtle bg)  
**Recommendation:** Custom composition. Closest existing pattern is Content Card.

### 4. Currency Amount Input
**Context:** Donation (TextInput with dropdown indicator for monetary values)  
**Recommendation:** New TextInput interaction variant or dedicated "Amount Selector" sub-component

### 5. Total Typography (Bold 20px/20px)
**Context:** Order Summary  
**Recommendation:** Add "Body Title" size (20px) to type scale. Same discrepancy as Testimonial List title (20/28.8).

---

## Token Gaps

| Gap | Context | Recommendation |
|---|---|---|
| `#363438` (Neutral/70) | Payment "or" divider text | Add to semantic label tokens or map to existing `label.baseSubtle` (#4D4A4F) |
| Bold 20px/20px | Order Summary "Total" | Add "Body Title" size (20px/~28px) to TextHeading scale |
| Semi Bold (600) + #247139 | Order Summary savings amount | Already correct (`fontWeight.semibold` + `label.speedShipping`), but not explicitly documented |

---

## Missing States

| Component | Missing |
|---|---|
| Payment | Error (card declined), Loading (verifying), Expired card state |
| Product | Error (price failed), Loading, Out of stock |
| Service | Error, Loading, Unavailable |
| Order Summary | Loading (calculating), Error (price fetch failed) |
| Donation | Error (invalid amount), Loading, Success (added) |

---

## Usage Notes

### Import
```javascript
import {
  CheckoutPayment,
  CheckoutProduct,
  CheckoutService,
  CheckoutOrderSummary,
  CheckoutDonation
} from './checkout-components.jsx';
```

### Contextual Layout
- **CheckoutService** is typically rendered indented 68px from left when attached to a product line item. This indent is contextual (handled by parent container), not part of the Service component itself.
- **CheckoutProduct** and **CheckoutService** are usually composed together in a vertical stack to show product + attached services.

### Font Loading
Components expect Poppins font (Sofia Pro fallback). The font is loaded via Google Fonts CDN in the component file header. For production, consider self-hosting or using the actual Sofia Pro font family.

---

## File Structure

```
output/
├── checkout-components.jsx   — Clean, importable components with COMPONENT_SPEC blocks
└── checkout-manifest.md      — This file (component catalog and documentation)
```

---

## Next Steps

1. **Extend Homebase Primitives** — Address net-new patterns (Payment Method Card, "or" Divider, Currency Amount Input, Rewards Banner)
2. **Add Token Gaps** — Document `#363438`, add "Body Title" size to type scale
3. **Define Missing States** — Error, Loading, Success states for all 5 components
4. **Production Font** — Replace Poppins fallback with actual Sofia Pro font family
5. **Accessibility** — Add ARIA labels, keyboard navigation, focus states
6. **Responsiveness** — Define mobile/tablet breakpoints for fixed-width components

---

**Extraction Date:** 2026-04-05  
**Extracted By:** Claude Code  
**Format Reference:** `component-contract.md`, `button-component-library.jsx` (lines 1-149)
