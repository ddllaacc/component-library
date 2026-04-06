# Molecules — Batch 8 Manifest

**Source:** SF App Components (`jjLXa6QT9O4FD45VdekQwi`)  
**Token Source:** Homebase Design Tokens — Wayfair Theme v1.0.0  
**Font:** Sofia Pro primary, Poppins fallback  
**Extraction Date:** April 2026  
**Component Count:** 11 (8 composed molecules + 3 base subcomponents)

---

## Component Inventory

### PDP Components

| Component | Node | Type | Primitives | Export Name |
|---|---|---|---|---|
| **Contact Info** | 12571:1823 | Molecule | TextHeading, TextBody, Button, Icon | `ContactInfo` |
| **Listing Title** | 12184:24555 | Molecule | TextHeading, TextBody, TextAction | `ListingTitle` |
| **Table List Row** | 2668:321638 | Base | TextBody | `TableListRow` |
| **Table List** | 12593:81210 | Molecule | TableListRow, Divider | `TableList` |
| **Base Vizcon** | 16011:25427 | Base | Image, TextBody | `BaseVizcon` |
| **Vizcon** | 8708:42377 | Molecule | TextHeading, BaseVizcon, TextAction | `Vizcon` |

### Reviews Components

| Component | Node | Type | Primitives | Export Name |
|---|---|---|---|---|
| **Review Card** | 2676:321383 | Molecule | ReviewStars, TextBody, TextReveal, Carousel, Image, TextAction, Divider | `ReviewCard` |
| **Reviews Header** | 2531:318992 | Molecule | ReviewStars, TextBody, TextAction, Divider (vertical pill) | `ReviewsHeader` |

### Homescreen Components

| Component | Node | Type | Primitives | Export Name |
|---|---|---|---|---|
| **Free Shipping Eyebrow Banner** | 12314:14693 | Molecule | TextBody, Divider, Icon (shipping) | `FreeShippingEyebrowBanner` |
| **In Your Cart Content** | 15442:7893 | Base | TextBody, Button, Image | `InYourCartContent` |
| **In Your Cart** | 15490:5675 | Molecule | TextHeading, ContentCard, InYourCartContent | `InYourCart` |

---

## Component Details

### 1. ContactInfo

**Purpose:** Help module for PDP  
**Width:** 343px  
**Key Props:** `buttons` (array of "primary" | "secondary", 1-4 items)

**Layout:**
- Centered column: Subsection Title heading + Paragraph body + stacked full-width buttons
- Background: `surface.neutralSubtle` (#F5F5F5)
- Border Radius: 8px (medium)
- Padding: 40px vertical, 24px horizontal
- Gap: 10px between all children
- Button area has +14px top padding

**Lockdown:**
- Icons are instance-swapped per button (phone, chat, email, etc.)
- Buttons are full-width within container
- Button1 defaults to secondary, Button2 to primary
- Supports 1-4 buttons via boolean toggles in Figma

**Primitives:**
- TextHeading (Subsection Title: 17.5px/24.5px Bold, center-aligned)
- TextBody (Paragraph: 16px/24px Regular, center-aligned)
- Button (Secondary: outlined purple border, purple text, 48px height, pill radius)
- Button (Primary: filled purple, white text, 48px height, pill radius)

---

### 2. ListingTitle

**Purpose:** Product identity header  
**Width:** 343px  
**Key Props:** `title` (string), `brand` (string)

**Layout:**
- Vertical stack: Subsection Title + "By [Brand]" with underlined link
- Gap: 4px (spacing.500)

**Lockdown:**
- Brand name is always an underlined link (TextAction)
- Title uses Subsection weight (17.5px/24.5px Bold), not Section or Page
- No color variants

**Primitives:**
- TextHeading (Subsection Title: 17.5px/24.5px Bold)
- TextBody (Paragraph: 16px/24px Regular) with inline TextAction (underline link)

---

### 3. TableListRow

**Purpose:** Base row for TableList  
**Width:** Fills parent (343px default)  
**Height:** 64px  
**Key Props:** `term` (string), `details` (string)

**Layout:**
- Two equal-width columns (flex: 1 each)
- Term cell: `surface.neutralSubtle` (#F5F5F5) background
- Details cell: `surface.base` (#FFFFFF) background
- Border: 1px solid #C1C3CD (top border on each cell)
- Padding: 16px top, 16px L/R, 24px bottom

**Lockdown:**
- Term always has subtle background, details always white
- Both use Paragraph body text (16px/24px Regular)

**Diagnostic:**
- Border uses #C1C3CD (labeled `color/border/Base` in SF file), which differs from Homebase `border.base` (#D1D1D6)
- This is a legacy token from before Homebase migration
- **Recommendation:** Align to #D1D1D6 unless SF team has explicit reason for deviation

**Primitives:**
- TextBody (Paragraph: 16px/24px Regular) × 2

---

### 4. TableList

**Purpose:** Specs/dimensions display  
**Width:** 343px  
**Key Props:** `rows` (array of {term, details} objects, 1-8 items)

**Layout:**
- Vertical stack of TableListRow components (rows touch, no gap)
- Bottom divider always present after last row

**Lockdown:**
- Row content is static text per instance (not props in Figma)
- `showRow2`–`showRow8` boolean toggles control visibility in Figma
- Row 1 always visible

**Primitives:**
- TableListRow × 1–8
- Divider (1px, #C1C3CD)

---

### 5. BaseVizcon

**Purpose:** Base row for Vizcon  
**Width:** 348px  
**Key Props:** `label` (string)

**Layout:**
- Horizontal row: 40×40 Image (left) + TextBody (right)
- Gap: 16px (spacing.2000)
- Center-aligned

**Lockdown:**
- Image is always 40×40 square with **no border radius** (borderRadius: 0)
- This is a key differentiator from other image usages in the system
- Image overflow is hidden

**Option Type Rendering:**
- **Color swatches:** Image slot holds solid color fill (40×40 square). Example: #990E35 for red fabric.
- **Size pills:** Image slot holds dimensional icon or text representation (e.g., 'L', 'XL'). Often paired with Selectable or Pill primitives with locked props for size selection UI elsewhere.
- **Material thumbnails:** Image slot holds texture/material thumbnail (e.g., 40×40 wood grain image). Label describes material properties like "Oak veneer."

**Primitives:**
- Image (40×40px, borderRadius: 0, instance swap for swatch/icon/photo)
- TextBody (Paragraph: 16px/24px Regular)

---

### 6. Vizcon

**Purpose:** Visual configuration / At a Glance  
**Width:** 348px  
**Key Props:** `items` (array of strings), `expanded` (boolean, initial state)

**Layout:**
- Vertical stack: "At a Glance" heading + BaseVizcon rows + optional toggle link
- Gap: 16px (spacing.2000)
- Collapsed (Above 4): 4 rows + "See More" link
- Expanded (Above 4): All rows + "See Less" link
- 4 and Below: All rows, no toggle

**Lockdown:**
- Title is "At a Glance" (default)
- If items.length > 4, shows See More/Less toggle
- If items.length <= 4, no toggle appears

**Rendering Logic:**
- BaseVizcon Image primitive renders different option types:
  - **Color swatches:** 40×40 solid color fill + label text (e.g., "Available in Walnut, Oak, and Cherry")
  - **Size options:** 40×40 dimensional icon or text + label text (e.g., "Available in Twin, Full, Queen, King")
  - **Material swatches:** 40×40 texture thumbnail + label text (e.g., "Oak veneer with matte lacquer finish")
- The 40×40 square with no border radius creates a uniform grid-like appearance when stacked

**Diagnostic:**
- Figma prop `error` exists but set to "False" with no "True" variant visible
- This may be placeholder for future error state
- Figma `expanded` prop is static boolean, becomes `useState` toggle in implementation
- No animation between states defined in Figma

**Primitives:**
- TextHeading (Subsection Title: 17.5px/24.5px Bold)
- BaseVizcon × N (repeating)
- TextAction ("See More" / "See Less", 16px underline)

---

### 7. ReviewCard

**Purpose:** Individual review display  
**Width:** 343px  
**Key Props:** `rating` (number), `date` (string), `text` (string), `customer` (string), `location` (string), `showPhotos` (boolean)

**Layout:**
- Vertical stack:
  1. Top row: Stars (left) + Date (right, space-between)
  2. Review text with TextReveal (More/Less toggle)
  3. Optional photo carousel (3 images, 8px gap, 72px height)
  4. Customer row: Name + Location (12px gap) + "Verified Buyer" link (24px gap)
  5. Bottom divider (full width)
- Gap: 16px (spacing.2000)
- Padding bottom: 16px

**Star Details:**
- Size: 16px (Small)
- Color: Black (#211E22) — non-interactive display stars
- Gap: 4px between stars
- Padding bottom: 2px

**Date Details:**
- Color: baseSubtle (#4D4A4F)
- Size: 16px/24px Regular
- Alignment: right

**Photo Details:**
- 3-column carousel layout
- Image size: 72×72px
- Border radius: 8px (medium)
- Gap: 8px (spacing.1000)

**Customer Row Details:**
- Name + Location: baseSubtle (#4D4A4F), 12px gap
- Line height: **20px** (not standard 24px) — tightens spacing
- "Verified Buyer": TextAction underline link
- Row padding: 8px top, 16px bottom

**Lockdown:**
- Stars are always Black (#211E22), not Primary purple
- This is correct per Homebase ReviewStars spec: non-interactive stars use Black
- TextReveal truncation includes gradient fade-to-white on "More" link

**Diagnostic:**
- Date field is raw text string in Figma (##/##/####)
- No date format validation in Figma spec
- **Recommendation:** Standardize to MM/DD/YYYY in implementation
- Customer line height is 20px (not standard 24px) to tighten spacing between name and "Verified Buyer" link

**Primitives:**
- ReviewStars (Small/16px, Black #211E22, non-interactive)
- TextBody (Paragraph: 16px/24px Regular for date #4D4A4F)
- TextReveal (composed: TextBody paragraph + TextAction "More"/"Less")
- Carousel (3 columns, 8px gap, small spacing)
- Image (72×72, borderRadius.medium 8px)
- TextBody (Paragraph: 16px/20px Regular for customer info #4D4A4F)
- TextAction ("Verified Buyer", 16px underline)
- Divider (full width, #D1D1D6)

---

### 8. ReviewsHeader

**Purpose:** Review summary header  
**Key Props:** `size` ("small" | "large"), `rating` (number), `count` (number)

**Small Variant:**
- Stars: 16px, Primary purple (#7B189F), interactive (48×48px tap target)
- Rating number: 16px/24px Regular (e.g., "3.5")
- Vertical divider: 1px × 16px pill (borderRadius: 100px)
- Review count: TextAction underline link (e.g., "861 Reviews")
- Container height: 48px
- Gap: 8px (spacing.1000)

**Large Variant:**
- Stars: 32px, Black (#211E22), non-interactive display
- Rating number: 27.126px/32.55px Bold (Page Title weight, e.g., "4.1")
- No divider or review count link
- Container height: 32px
- Gap: 8px (spacing.1000)

**ReviewStars Composition:**

**Small variant:**
- Uses ReviewStars primitive with `color: Primary` (purple #7B189F)
- Interactive variant with 48×48px tap target
- Composes 5 stars horizontally with 4px gap between stars
- Rating number and review count appear to the right of stars
- Vertical divider (1px × 16px, borderRadius 100px, #D1D1D6) separates rating from count
- Review count is a TextAction underline link

**Large variant:**
- Uses ReviewStars primitive with `color: Black` (#211E22)
- Non-interactive display variant (no tap target)
- Composes 5 stars horizontally with 4px gap between stars
- Only the large bold rating number appears to the right
- No divider or review count link in this variant

**Lockdown:**
- Small variant stars are Primary purple because they are interactive (48×48px tap target)
- Large variant stars are Black because they are display-only
- This pattern is consistent with Homebase ReviewStars spec: interactive stars use Primary, non-interactive use Black

**Diagnostic:**
- Color convention (Black vs. Primary) is intentional per Homebase ReviewStars spec
- Small variant has 48×48px tap target for accessibility (interactive)
- Large variant is display-only (non-interactive)

**Primitives:**
- **Small:** ReviewStars (Small/16px, Primary #7B189F, interactive, tap target), TextBody (Paragraph: 16px/24px Regular), Vertical Divider (1px × 16px, borderRadius 100px), TextAction (underline link)
- **Large:** ReviewStars (Large/32px, Black #211E22, non-interactive), TextBody (Page Title: 27.126px/32.55px Bold)

---

### 9. FreeShippingEyebrowBanner

**Purpose:** Page-top shipping banner  
**Width:** 375px (full device width)  

**Layout:**
- Centered horizontal row: Shipping icon + Caption text
- Background: surface.base (#FFFFFF)
- Padding: 8px vertical
- Icon-to-text gap: 8px (spacing.1000)
- Bottom divider: **2px** (thicker than standard 1px)

**Lockdown:**
- Text uses Caption size (13px/19.5px Regular)
- Text is centered
- Icon is standard 24×24 `shipping` from Homebase icon library

**Diagnostic:**
- Bottom divider is 2px, not the standard 1px `strokeWeight.small`
- Matches `strokeWeight.medium` (normally reserved for selected states and active indicators)
- Likely intentional for visual prominence at the top of the page
- **Note:** Early specs mentioned a custom "Shipping Accent Icon (Vector)" at 34.56×24px, but implementation uses standard 24×24 `shipping` icon

**Primitives:**
- TextBody (Caption: 13px/19.5px Regular)
- Divider (2px height)
- Icon (shipping, 24×24)

---

### 10. InYourCartContent

**Purpose:** Base content for In Your Cart card  
**Width:** 314px (within card padding)  
**Key Props:** `subtotal` (string), `items` (string), `imageCount` ("1-2" | "3+")

**Layout:**
- Horizontal: Text+CTA column (140px fixed) | Images (flex)
- Gap: 16px (spacing.2000)

**Text Column (140px fixed):**
- Vertical stack:
  1. Subtotal: Bold 16px, wrapping flex ("Subtotal: $X")
  2. Items count: Regular 16px/**20px** (e.g., "5 items")
  3. Button: Primary condensed, 113×32px, "Check Out" label

**Image Area:**
- **1-2 items:** Single 96×96 image, 4px radius
- **3+ items:** 3-grid layout:
  - Large left image (90×90, flex)
  - 2 stacked right images (43×43 each)
  - 4px gap between all images
  - Corner-specific rounding: left image gets bottom-left/top-left rounding, right images get top-right and bottom-right respectively

**Lockdown:**
- Button is 113px wide, 32px tall, primary fill
- Item count line height is **20px** (not standard 24px) — tightens spacing

**Diagnostic:**
- Item count line height is 20px (not standard 24px)
- This tightens spacing between subtotal and item count
- 3-grid image layout uses corner-specific rounding to create visually cohesive rounded grid

**Primitives:**
- TextBody (Paragraph Bold: 16px/24px Bold for subtotal)
- TextBody (Paragraph: 16px/20px Regular for items count)
- Button (Primary, Condensed: 32px height, 12px horizontal padding)
- Image (96×96 single or 3-grid layout, borderRadius.small 4px)

---

### 11. InYourCart

**Purpose:** Cart summary module  
**Width:** 343px  
**Key Props:** `itemCount` ("1-2" | "3+")

**Layout:**
- Vertical stack:
  1. Section Title heading ("In Your Cart", 21.88px/28.44px Bold)
  2. ContentCard containing InYourCartContent
- Gap: 16px (spacing.2000)

**Card Details:**
- Border: 1px solid border.base (#D1D1D6)
- Border Radius: 4px (borderRadius.small)
- Padding: 24px all sides
- Background: surface.base (#FFFFFF)
- Emphasis: Subtle (white bg + border)

**Lockdown:**
- If itemCount is "1-2", shows single product image
- If itemCount is "3+", shows 3-grid image layout
- Uses ContentCard with borderRadius.small (4px) per Batch 2 ContentCard spec

**Diagnostic:**
- No empty state defined in Figma
- Component assumes items always exist in cart
- **Recommendation:** Define empty state ("Your cart is empty") for implementation

**Primitives:**
- TextHeading (Section Title: 21.88px/28.44px Bold)
- ContentCard (Subtle: white bg, 1px border, 4px radius, 24px padding)
- InYourCartContent (base subcomponent)

---

## Token Discrepancies & Diagnostics

### 1. Table List Border Color

**Issue:** Table List border uses #C1C3CD (labeled `color/border/Base` in SF file), which differs from Homebase `border.base` (#D1D1D6)

**Impact:** Subtle difference (slightly more blue-tinted), but it's a different token entirely

**Analysis:** May be legacy value from before Homebase token migration, or intentional "InverseSubtle" mapping

**Recommendation:** Align to #D1D1D6 unless SF team has explicit reason for deviation

---

### 2. Free Shipping Banner Divider

**Issue:** Bottom divider is 2px, not standard 1px `strokeWeight.small`

**Impact:** Matches `strokeWeight.medium` (normally reserved for selected states)

**Analysis:** Likely intentional for visual prominence at page top

**Recommendation:** Confirm with design team, or use standard 1px for consistency

---

### 3. Custom Shipping Icon (resolved in implementation)

**Issue (original):** Early specs mentioned custom 34.56×24px "Shipping Accent Icon (Vector)" rather than standard 24×24 `shipping` icon

**Resolution:** Implementation uses standard 24×24 `shipping` icon from Homebase icon library

**Impact:** Eliminates maintenance gap; icon will update when icon library changes

---

### 4. ReviewStars Color Convention

**Not an issue — intentional pattern:**

- Review Card stars: Black (#211E22) — non-interactive display
- Reviews Header small: Primary (#7B189F) — interactive with 48×48px tap target
- Reviews Header large: Black (#211E22) — non-interactive display

**Rationale:** Per Homebase ReviewStars spec, non-interactive stars use Black, interactive stars use Primary. Pattern is consistent across Batch 8 components.

---

### 5. Line Height Variations

**InYourCartContent:** Items count uses 20px line height (not standard 24px)  
**ReviewCard:** Customer info uses 20px line height (not standard 24px)

**Impact:** Tightens spacing in specific contexts

**Analysis:** Intentional design decision for compact layouts

**Recommendation:** Document as exception to standard type scale

---

### 6. Missing States

**ContactInfo:** No error/loading states defined  
**Vizcon:** Has `error` prop set to "False" with no "True" variant visible  
**InYourCart:** No empty state defined

**Recommendation:** Define these states in implementation or coordinate with design team for future variants

---

## Import Usage

```jsx
import {
  ContactInfo,
  ListingTitle,
  TableListRow,
  TableList,
  BaseVizcon,
  Vizcon,
  ReviewCard,
  ReviewsHeader,
  FreeShippingEyebrowBanner,
  InYourCartContent,
  InYourCart,
} from './molecules-batch-8-components.jsx';

// Example usage
<ContactInfo buttons={["secondary", "primary"]} />
<ListingTitle title="Kora 84'' Upholstered Sofa" brand="Mercury Row®" />
<TableList rows={[{term: "Width", details: '60"'}, {term: "Height", details: '32"'}]} />
<Vizcon items={["Material: Oak", "Dimensions: 60\" W"]} expanded={false} />
<ReviewCard rating={4.5} date="03/15/2026" customer="Sarah" location="Portland, OR" showPhotos={true} />
<ReviewsHeader size="small" rating={3.5} count={861} />
<ReviewsHeader size="large" rating={4.1} count={861} />
<FreeShippingEyebrowBanner />
<InYourCart itemCount="3+" />
```

---

## COMPONENT_SPEC Exports

Each component exports a corresponding `[COMPONENT_NAME]_SPEC` object containing:
- `name`: Component name
- `type`: "molecule" or "base"
- `figmaNode`: Figma node ID
- `primitives`: Array of Homebase primitives used
- `props`: Prop definitions with types, defaults, and descriptions
- `tokens`: Token usage (spacing, colors, borders, etc.)
- `behavior`: Functional description and lockdown rules
- Additional fields as needed (e.g., `renderingLogic` for Vizcon, `reviewStarsComposition` for ReviewsHeader)

All specs are exported alongside their components for reference and documentation.

---

## Cross-Batch Dependencies

### Primitives (from earlier batches):
- TextHeading (Batch 1)
- TextBody (Batch 1)
- TextAction (Batch 1)
- Divider (Batch 1)
- Image (Batch 1)
- Button (Batch 1)
- ReviewStars (Batch 1)
- Icon (Homebase icon library)

### Molecules (referenced):
- ContentCard (Batch 2) — used by InYourCart
- TextReveal (Batch TBD) — used by ReviewCard
- Carousel (Batch TBD) — used by ReviewCard

---

## Naming Conventions

All Batch 8 components are labeled `🛍️` (SF App Component) in Figma, not `📦` (Homebase primitive). This is correct: they are storefront molecules composing Homebase primitives.

The naming convention is consistent across all 11 components.

---

*End of Batch 8 Manifest. This document should be used alongside `molecules-batch-8-components.jsx` for implementation and integration into the master component library.*
