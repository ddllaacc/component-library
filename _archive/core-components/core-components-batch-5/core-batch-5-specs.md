# Core Batch 5 Specs — Pricing, Cart & Inventory Components

**Source:** Figma SF App Components Library (`jjLXa6QT9O4FD45VdekQwi`)
**Primitives Source:** Homebase App Components (`mN0VlXdyPJ8XLn5BOotiGm`)
**Version:** Batch 5 — April 2026

---

## How These Components Attach to the Pricing System

Batch 4 established Listing Pricing as the core pricing molecule (composed of Currency, Strikethrough Price, Customer Price, Promo Badge, etc.). The Batch 5 promotional and financing components extend that system:

**Special Promotional Offer** renders as a **sibling block below Listing Pricing** within the pricing section on PDP. It is not a child of Listing Pricing itself — it sits in the same parent container and shares the same 16px page margins. On PLP, a condensed version (single offer line, no expand/collapse) can appear inline within the product card pricing area.

**Financing Price Transformation Message** renders as a **direct child appended below Listing Pricing**. The "or" divider visually connects the cash price above to the financing option below. It shares the same container width as Listing Pricing (343px on mobile).

**Banner** is a **standalone block** — it does not attach to Listing Pricing. It renders as its own full-width section on any surface (PDP, Homepage, PLP). Full-bleed banners go edge-to-edge; padded banners use 16px page margins.

**Add to Cart Button** sits in the **sticky footer** on PDP (always visible) and inline within product cards on PLP (condensed treatment). It is independent of Listing Pricing but responds to inventory status.

**Inventory Widget** renders **inline within or adjacent to Listing Pricing** on PDP. On PLP, the Out of Stock badge appears within the product card. It gates the Add to Cart Button state.

---

## 1. Special Promotional Offer

### 1.1 Custom Badge
**Node:** `33437:108432`

A pennant-shaped badge with a colored background, left-rounded corners, and a chevron tail on the right.

**Primitives Used:**
- Text Body (Caption): Sofia Pro Regular, 13px/19.5px, `#211E22`
- SVG chevron tail (custom, not from icon library)

**Props:**
| Prop | Type | Default |
|---|---|---|
| `label` | string | "Extra 25% off with Code" |
| `badgeColor` | color | `#C8FFCD` |
| `borderColor` | color | `#4DA35D` (Green/30) |

**Dimensions:**
| Property | Value |
|---|---|
| Border | 1.5px solid (left, top, bottom only) |
| Border Radius | 4px (top-left, bottom-left) |
| Padding | 8px left, 4px right |
| Font | Sofia Pro Regular, 13px/19.5px |
| Text Color | `#211E22` (label.base) |
| Chevron Tail | ~11px wide SVG, same fill/stroke as badge |

**Color Variants Observed:**
| Variant | Background | Border |
|---|---|---|
| Coupon / Code | `#C8FFCD` | `#4DA35D` |
| Custom (if needed) | Configurable | Configurable |

---

### 1.2 Special Promotional Offer Type
**Node:** `34006:66755`

A single promotional offer line. Can be Default (with optional coupon checkbox) or Tiered (with quantity breakpoints).

**Primitives Used:**
- Custom Badge (above)
- Multi Select / Checkbox (Homebase): 20×20px, `#7B189F` fill, `#FFFFFF` checkmark, 1.5px border, 2px radius
- Text Body (Caption): 13px/19.5px for secondary text
- Text Action (Caption): 13px/19.5px, underline, `#211E22`
- Divider: 1px, `#D1D1D6` (vertical, between tiers)

**Props:**
| Prop | Type | Default |
|---|---|---|
| `offerType` | "Default" \| "Tiered" | "Default" |
| `coupon` | boolean | true |
| `badgeLabel` | string | "Coupon" |
| `secondaryText` | string | "Click for 20% off in cart" |
| `showSecondaryText` | boolean | true |
| `showLink` | boolean | true |
| `linkText` | string | "Shop all eligible items" |
| `tiers` | array | [{qty, savings}...] |

**Layout:**
| Property | Value |
|---|---|
| Container Gap | 4px (vertical) |
| Row Gap | 8px (horizontal, between badge and text) |
| Checkbox | 24×24px cropped container, 20×20px control |
| Tiered Tier Gap | 12px horizontal, 4px between tier rows |
| Tier Divider | 1px vertical, `#D1D1D6`, 39px tall |

---

### 1.3 Special Offers (Composed)
**Node:** `34006:67261`

Expandable container holding multiple Special Promotional Offer Types with expand/collapse.

**Primitives Used:**
- Special Promotional Offer Type (above)
- Text Action (Paragraph): 16px/24px, underline, `#7B189F` (primary)
- Chevron Down/Up icons: 24×24px, `#7B189F`
- Divider: 1px full-width, `#D1D1D6`

**Props:**
| Prop | Type | Default |
|---|---|---|
| `state` | "Collapsed" \| "Expanded" | "Collapsed" |
| `offerCount` | number | 2 |

**Layout:**
| Property | Collapsed | Expanded |
|---|---|---|
| Width | 354px | 354px |
| Gap | 8px | 12px |
| Show/Hide Link | "Show more offers (N)" + chevronDown | "Show less" + chevronUp |
| Dividers | — | 1px between each offer |

---

## 2. Financing Price Transformation Message

### 2.1 Subcomponent: Divider
**Node:** `31462:455`

An "or" divider that separates the cash price from the financing option.

**Primitives Used:**
- Divider: 1px, `#D1D1D6` (two lines flanking text)
- Text Body (Caption): 13px/19.5px, `#363438` (Neutral/70), centered

**Dimensions:**
| Property | Value |
|---|---|
| Width | 60px |
| Height | 16px |
| Text | "or" |
| Line Color | `#D1D1D6` |
| Text Color | `#363438` |

---

### 2.2 Subcomponent: Title
**Node:** `31508:97891`

**Primitives Used:**
- Text Heading (Subsection Title): Sofia Pro Bold, 17.5px/24.5px, `#211E22`
- In Filled config: Sofia Pro Bold, 16px/24px (promoted to body bold)

**Props:**
| Prop | Type | Default |
|---|---|---|
| `characterCount` | "≤29" \| "30+" | "≤29" |

---

### 2.3 Subcomponent: Credit Card Illustration
**Node:** `31477:4307`

Custom SVG illustration of a Wayfair-branded credit card. 26×25.6px.

---

### 2.4 Subcomponent: Message (Base)
**Node:** `31462:470`

The base financing message containing Title, Subtitle, Credit Card, Link, and Info Icon.

**Primitives Used:**
- Text Heading (Subsection or Body Bold)
- Text Body (Paragraph): 16px/24px, `#211E22`
- Text Action (Paragraph): 16px/24px, underline, `#7B189F`
- Credit Card Illustration (above)
- Information icon: 24×24px, `#211E22`

**Props:**
| Prop | Type | Default |
|---|---|---|
| `creditCardIllustration` | boolean | true |
| `disclosuresInfoIcon` | boolean | true |
| `link` | boolean | true |
| `subtitleText` | boolean | true |

**Layout:**
| Property | Value |
|---|---|
| Padding | 12px vertical |
| Subtitle max-width | 178px (base), full-width (filled) |
| Illustration + Link gap | 4px |
| Link + Icon gap | 8px |

---

### 2.5 Financing Price Transformation Message (Composed)
**Node:** `31508:97989`

**Props:**
| Prop | Type | Default |
|---|---|---|
| `config` | "None" \| "Filled" | "None" |

**Config: None** — Shows base component with placeholder Title/Subtitle/Link.
**Config: Filled** — Shows real content: "$44/mo. suggested payments w/12 mo. financing¹", "financing with suggested payments¹", "Apply Now" link. Width locked to 343px.

---

## 3. Banner
**Node:** `1381:99118`

Full-width promotional image banner.

**Primitives Used:**
- Image (Homebase): border-radius None, object-fit cover, overflow hidden

**Props:**
| Prop | Type | Default |
|---|---|---|
| `isFullBleed` | boolean | false |

**Dimensions:**
| Property | Value |
|---|---|
| Container Width | 375px |
| Image Height | 100px |
| Padded Margin | 16px left/right |
| Full Bleed Margin | 0 |
| Border Radius | None |

---

## 4. Add to Cart Button
**Node:** `2613:319725`

Critical conversion element. The primary action button on PDP and PLP product cards.

**Primitives Used:**
- Button (Homebase): Primary/Secondary variation, border-radius 50px
- Loading Component (Homebase): Wayfair Pinwheel mark, 20×20px
- Tap Target: 48×48px (for Condensed treatment)

### Props

| Prop | Type | Default | Options |
|---|---|---|---|
| `prominence` | enum | "Primary" | Primary, Secondary |
| `state` | enum | "Static" | Static, Adding, Added, Disabled, OutOfStock |
| `treatment` | enum | "Default" | Default, Condensed |

### All States Documented

| State | Description | Primary BG | Primary Text | Secondary Border | Secondary Text |
|---|---|---|---|---|---|
| **Static** | Default resting state, ready for interaction | `#7B189F` | `#FFFFFF` | 1px `#7B189F` | `#7B189F` |
| **Adding** | Actively processing add-to-cart request. Shows Wayfair pinwheel spinner. Button is non-interactive. | `#93939A` | — (spinner) | 1px `#93939A` | — (spinner `#7B189F`) |
| **Added** | Confirmation state after successful add. Same visual as Static (no checkmark — transitions back to Static after brief display). | `#7B189F` | `#FFFFFF` | 1px `#7B189F` | `#7B189F` |
| **Disabled** | Button is present but non-interactive (e.g., variant selection required). | `#93939A` | `#FFFFFF` | 1px `#93939A` | `#93939A` |
| **Out of Stock** | Product unavailable. Shows "Out of Stock" text. Cursor: not-allowed. | `#F5F5F5` | `#93939A` | 1px `#93939A` | `#93939A` |

### Dimensions

| Property | Default | Condensed |
|---|---|---|
| Height | 48px | 32px |
| Padding (Primary) | 24px | 12px |
| Padding (Secondary) | 32px | 12px |
| Border Radius | 50px | 50px |
| Border (Secondary) | 1px solid | 1px solid |
| Tap Target | — | 48×48px |
| Min Width | 180px | 100px |

### Typography

| Property | Value |
|---|---|
| Font | Sofia Pro Regular |
| Size | 16px |
| Line Height | 24px |
| Weight | 400 |

### Loading State
- Uses Wayfair pinwheel mark (not generic spinner)
- Primary: white pinwheel on disabled gray
- Secondary: purple pinwheel on subtle gray
- Size: 20×20px
- Animation: rotate 1.2s ease-in-out infinite

### Interaction with Inventory Widget
| Inventory Status | ATC State |
|---|---|
| In Stock | Static |
| Low Stock / Low Stock + Qty | Static (with urgency signal above) |
| Out of Stock | OutOfStock |
| Backordered | Disabled or custom "Backorder" label |
| Variant not selected | Disabled |

---

## 5. Inventory Widget
**Node:** `2386:318864`

Displays product availability status using badges and text.

**Primitives Used:**
- Infobadge (Neutral Subtle): 13px/19.5px, `#D1D1D6` background, `#211E22` text, 2px radius, 2px/8px padding
- Text Body (Paragraph): 16px/24px, `#211E22`

### Props

| Prop | Type | Default | Options |
|---|---|---|---|
| `statusType` | enum | "Out of Stock" | Out of Stock, Out of Stock + Date, Low Stock, Low Stock + Qty, Backordered |
| `date` | string | "Sep 1, 2023" | — |
| `remainingQty` | number | 3 | — |

### Status Type Breakdown

| Status | Visual | Content |
|---|---|---|
| **Out of Stock** | Infobadge (Neutral Subtle) | "Out of Stock" |
| **Out of Stock + Date** | Infobadge + Text Body | "Out of Stock" badge + "Estimated Back in Stock {date}" |
| **Low Stock** | Text Body (Paragraph) | "Low Stock" |
| **Low Stock + Qty** | Text Body (Paragraph) | "{N} Left in Stock" |
| **Backordered** | Text Body (Paragraph) | "Backordered" |

### Dimensions

| Property | Value |
|---|---|
| Badge Font | 13px / 19.5px (Caption) |
| Badge Padding | 2px vertical, 8px horizontal |
| Badge Radius | 2px |
| Badge Background | `#D1D1D6` (background.neutralSubtle) |
| Badge Text | `#211E22` (label.base) |
| Text Font | 16px / 24px (Paragraph) |
| Text Color | `#211E22` (label.base) |
| Date Row Gap | 8px (badge to text) |

---

## Figma Node Reference

| Component | Node ID | File |
|---|---|---|
| Special Offers | `34006:67261` | jjLXa6QT9O4FD45VdekQwi |
| Special Promotional Offer Type | `34006:66755` | jjLXa6QT9O4FD45VdekQwi |
| Custom Badge | `33437:108432` | jjLXa6QT9O4FD45VdekQwi |
| Financing Price Transformation Message | `31508:97989` | jjLXa6QT9O4FD45VdekQwi |
| FPTM / Message (base) | `31462:470` | jjLXa6QT9O4FD45VdekQwi |
| FPTM / Divider | `31462:455` | jjLXa6QT9O4FD45VdekQwi |
| FPTM / Title | `31508:97891` | jjLXa6QT9O4FD45VdekQwi |
| FPTM / Credit Card Illustration | `31477:4307` | jjLXa6QT9O4FD45VdekQwi |
| Banner | `1381:99118` | jjLXa6QT9O4FD45VdekQwi |
| Add to Cart Button | `2613:319725` | jjLXa6QT9O4FD45VdekQwi |
| Inventory Widget | `2386:318864` | jjLXa6QT9O4FD45VdekQwi |

---

*End of Batch 5 specs. These components connect to the Listing Pricing system from Batch 4 as documented above.*
