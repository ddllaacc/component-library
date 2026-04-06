# Core Components — Batch 8 Specs

**Source:** Figma SF App Components (`jjLXa6QT9O4FD45VdekQwi`)
**Token Source:** Homebase Design Tokens — Wayfair Theme v1.0.0
**Font:** Sofia Pro primary, Poppins fallback
**Version:** April 2026

---

## PDP Components

### 1. Contact Info
**Node:** `12571:1823` · **Type:** SF App Component (Molecule)

**Props:** `title` (string), `subtitle` (string), `button1`–`button4` (bool), `component` (Default)

**Primitives Used:**
- **TextHeading** (Subsection Title: 17.5px/24.5px Bold, `#211E22`, center-aligned)
- **TextBody** (Paragraph: 16px/24px Regular, `#211E22`, center-aligned)
- **Button** (Secondary: outlined `#7B189F` border, `#7B189F` text, 48px height, pill radius)
- **Button** (Primary: filled `#7B189F`, white text, 48px height, pill radius)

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

**Lockdown:** Icons are instance-swapped per button (phone, chat, email, etc.). Buttons are full-width within the container. Button1 defaults to secondary, Button2 to primary.

---

### 2. Listing Title
**Node:** `12184:24555` · **Type:** SF App Component (Molecule)

**Props:** `property` (Default)

**Primitives Used:**
- **TextHeading** (Subsection Title: 17.5px/24.5px Bold, `#211E22`)
- **TextBody** (Paragraph: 16px/24px Regular, `#211E22`) with inline **TextAction** (underline link)

| Property | Value |
|---|---|
| Width | 343px |
| Gap | 4px (`spacing.500`) |
| Product Title | TextHeading subsection, left-aligned |
| Brand Line | "By " + TextAction (underline, 16px, `#211E22`) |

**Lockdown:** Brand name is always an underlined link. Title uses subsection weight (not section or page). No color variants.

---

### 3. Table List

#### 3a. Table List Row (Base)
**Node:** `2668:321638` · **Type:** Base subcomponent

**Primitives Used:**
- **TextBody** (Paragraph: 16px/24px Regular, `#211E22`) × 2

| Property | Value |
|---|---|
| Height | 64px |
| Width | Fills parent (343px default) |
| Term Cell | flex: 1, bg `surface.neutralSubtle` (`#F5F5F5`) |
| Details Cell | flex: 1, bg `surface.base` (`#FFFFFF`) |
| Cell Border Top | 1px solid `#C1C3CD` |
| Cell Padding | 16px top, 16px L/R, 24px bottom |

**Lockdown:** Two equal-width columns. Term always has subtle background, details always white. Both use paragraph body text.

**[Flag] Border token discrepancy:** The table row border uses `#C1C3CD` (labeled `color/border/Base` in this Figma file), which differs from the Homebase `border.base` value of `#D1D1D6`. This SF file appears to use a different border token for table rows specifically.

#### 3b. Table List (Composed)
**Node:** `12593:81210` · **Type:** SF App Component (Molecule)

**Primitives Used:**
- **TableListRow** × 1–8 (boolean `showRow2`–`showRow8`)
- **Divider** (1px, `#C1C3CD`)

| Property | Value |
|---|---|
| Width | 343px |
| Layout | Vertical stack, no gap (rows touch) |
| Row Count | 1–8 (Row 1 always visible) |
| Bottom Divider | Always present after last row |

**Lockdown:** Row content is static text per instance (not props). `showRow2`–`showRow8` toggle visibility.

---

### 4. Vizcon

#### 4a. Base Vizcon
**Node:** `16011:25427` · **Type:** Base subcomponent

**Primitives Used:**
- **Image** (40×40px, `borderRadius: None`, instance swap for swatch/icon/photo)
- **TextBody** (Paragraph: 16px/24px Regular, `#211E22`)

| Property | Value |
|---|---|
| Width | 348px |
| Gap | 16px (`spacing.2000`) |
| Layout | Horizontal, center-aligned |
| Image | 40×40px, no border radius, overflow hidden |
| Label | flex: 1, single line or wrapping |

**Lockdown:** Image is always 40×40 square with no rounding. This is a key differentiator from other image usages in the system.

#### 4b. Vizcon (Composed)
**Node:** `8708:42377` · **Type:** SF App Component (Molecule)

**Primitives Used:**
- **TextHeading** (Subsection Title: 17.5px/24.5px Bold, `#211E22`)
- **BaseVizcon** × N (repeating)
- **TextAction** ("See More" / "See Less", 16px underline, `#211E22`)

**Props:** `error` (False), `expanded` (bool), `vizConCount` ("Above 4" | "4 and Below")

| Property | Value |
|---|---|
| Layout | Vertical stack |
| Gap | 16px (`spacing.2000`) |
| Title | "At a Glance" (default) |
| Collapsed (Above 4) | 4 rows + "See More" link |
| Expanded (Above 4) | All rows + "See Less" link |
| 4 and Below | All rows, no toggle |

**How Vizcon renders option swatches:** The base vizcon uses a 40×40 `Image` primitive as the leading element. For color swatches, this image slot holds a solid color fill. For material swatches, it holds a texture thumbnail. For size options, it can hold a dimensional icon. The image is always square with no border radius, creating a uniform grid-like appearance when stacked. The text label to the right describes the attribute in natural language (e.g., "Available in Walnut, Oak, and Cherry"). The composed Vizcon simply stacks these base rows vertically with a heading and optional expand/collapse behavior.

---

## Reviews

### 5. Review Card
**Node:** `2676:321383` · **Type:** SF App Component (Molecule)

**Primitives Used:**
- **ReviewStars** (Small/16px, Black `#211E22`, non-interactive)
- **TextBody** (Paragraph: 16px/24px Regular, `#4D4A4F` for date)
- **TextReveal** (composed: TextBody paragraph + TextAction "More"/"Less")
- **Carousel** (3 columns, 8px gap, small spacing)
- **Image** (72×72 equivalent, `borderRadius.medium` 8px)
- **TextBody** (Paragraph: 16px/20px Regular, `#4D4A4F` for name/location)
- **TextAction** ("Verified Buyer", 16px underline, `#211E22`)
- **Divider** (full width, `#D1D1D6`)

**Props:** `showPhotoCarousel` (bool), `showReviewsText` (bool)

| Property | Value |
|---|---|
| Width | 343px |
| Gap | 16px (`spacing.2000`) |
| Bottom Padding | 16px |
| Top Row | Stars (left) + Date (right), space-between |
| Stars | 16px, black fill, 4px gap, 2px bottom padding |
| Date | 16px Regular, `#4D4A4F`, right-aligned |
| Review Text | TextReveal (collapsed: truncated with "More" overlay) |
| Photos | 3x images in carousel row, 8px gap, 72px height |
| Customer Row | Name + Location (12px gap, `#4D4A4F`) + "Verified Buyer" link (24px gap) |
| Customer Row Padding | 8px top, 16px bottom |
| Bottom Divider | Full width, `#D1D1D6` |

**Lockdown:** Stars are always black (not primary purple) in review cards. Date is always muted color. Customer line height is 20px (not standard 24px). The TextReveal truncation includes a gradient fade-to-white on the "More" link.

---

### 6. Reviews Header
**Node:** `2531:318992` · **Type:** SF App Component (Molecule)

**Primitives Used (Small):**
- **ReviewStars** (Small/16px, Primary `#7B189F`, interactive, with tap target)
- **TextBody** (Paragraph: 16px/24px Regular, `#211E22` for rating number)
- **Vertical Divider** (1px × 16px, `#D1D1D6`, radius 100px)
- **TextBody** with underline (acts as TextAction for "### Reviews")

**Primitives Used (Large):**
- **ReviewStars** (Large/32px, Black `#211E22`, non-interactive)
- **TextBody** (Page Title: 27.126px/32.55px Bold, `#211E22` for rating number)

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

**ReviewStars lockdown in this molecule:**
- **Small variant:** Stars use `color: Primary` (purple `#7B189F`). This is the interactive variant with a 48×48px tap target. The rating number and review count appear to the right of stars.
- **Large variant:** Stars use `color: Black` (`#211E22`). Non-interactive display. Only the large rating number appears. No review count link.

---

## Homescreen Components

### 7. Free Shipping Eyebrow Banner
**Node:** `12314:14693` · **Type:** SF App Component (Molecule)

**Primitives Used:**
- **TextBody** (Caption: 13px/19.5px Regular, `#211E22`)
- **Divider** (2px height, `#D1D1D6`)
- **Custom Icon** (Shipping Accent Icon, 34.56×24px vector, not from standard icon library)

| Property | Value |
|---|---|
| Width | 375px (full device width) |
| Background | `surface.base` (`#FFFFFF`) |
| Content Padding | 8px vertical |
| Icon-to-Text Gap | 8px (`spacing.1000`) |
| Bottom Divider | 2px (thicker than standard 1px) |
| Text | Caption size, centered |
| Layout | Centered horizontal row |

**[Flag] Non-standard icon:** The shipping icon used here is a custom "Shipping Accent Icon (Vector)" at 34.56×24px, not the standard 24×24 `shipping` icon from the Homebase icon library. This is a stylized truck illustration specific to this banner.

**[Flag] Non-standard divider:** The bottom divider is 2px, not the standard 1px `strokeWeight.small`. May be intentional for visual weight at the page top.

---

### 8. In Your Cart

#### 8a. In Your Cart / Content (Base)
**Node:** `15442:7893` · **Type:** Base subcomponent

**Primitives Used:**
- **TextBody** (Paragraph Bold: 16px/24px Bold, `#211E22` for "Subtotal: $X")
- **TextBody** (Paragraph: 16px/20px Regular, `#211E22` for "N items")
- **Button** (Primary, Condensed: 32px height, 12px horizontal padding, pill radius)
- **Image** (96×96 single or 3-grid layout, `borderRadius.small` 4px)

**Props:** `singleImage` (bool), `3ImageGrid` (bool), `subtotalValue` (string)

| Property | Value |
|---|---|
| Width | 314px (within card padding) |
| Gap | 16px (`spacing.2000`) |
| Layout | Horizontal: Text+CTA (140px) | Images (flex) |
| Text Column | 140px fixed width |
| Subtotal | Bold 16px, wrapping flex |
| Items Count | Regular 16px/20px |
| Button | 113px wide, 32px tall, primary fill |
| Single Image | 96×96px, 4px radius |
| 3-Grid | Large left (flex) + 2 stacked right (43px each), 4px gap |

**[Flag] Item count line height:** The "5 items" text uses 20px line height, not the standard 24px. This tightens the spacing between subtotal and item count.

#### 8b. In Your Cart (Composed)
**Node:** `15490:5675` · **Type:** SF App Component (Molecule)

**Primitives Used:**
- **TextHeading** (Section Title: 21.88px/28.44px Bold, `#211E22`)
- **ContentCard** (Subtle: white bg, 1px `#D1D1D6` border, 4px radius, 24px padding)
- **InYourCartContent** (base subcomponent)

**Props:** `itemCount` ("1-2" | "3+")

| Property | Value |
|---|---|
| Width | 343px |
| Gap | 16px (`spacing.2000`) |
| Card Border | 1px solid `border.base` (`#D1D1D6`) |
| Card Radius | 4px (`borderRadius.small`) |
| Card Padding | 24px all sides |
| Card Emphasis | Subtle (white bg + border) |
| 1-2 items | Single product image visible |
| 3+ items | 3-grid image layout visible |

---

## Diagnostic Summary — Cross-Batch Observations

### Token Discrepancies

1. **Table List border color (`#C1C3CD`) vs. Homebase `border.base` (`#D1D1D6`)**
   This SF file uses `#C1C3CD` for table row borders and the composed table list divider. The Homebase design system uses `#D1D1D6` for `border.base`. The difference is subtle (slightly more blue-tinted) but it's a different token entirely. This may be a legacy value from before the Homebase token migration, or an intentional "InverseSubtle" mapping. **Recommend:** Align to `#D1D1D6` unless the SF team has an explicit reason for the deviation.

2. **Free Shipping banner divider is 2px, not 1px**
   Standard `strokeWeight.small` is 1px. The eyebrow banner uses 2px. This matches `strokeWeight.medium` (normally reserved for selected states and active indicators). Likely intentional for visual prominence at the top of the page, but worth confirming.

3. **Shipping icon is non-standard**
   The Free Shipping Eyebrow Banner uses a custom 34.56×24px "Shipping Accent Icon" vector rather than the standard 24×24 `shipping` icon from the Homebase icon library. This creates a maintenance gap: the icon won't be updated when the icon library changes.

### Naming / Structural Patterns

4. **"SF App Component" vs. "Homebase App" prefix**
   All Batch 8 components are labeled `🛍️` (SF App Component) rather than `📦` (Homebase primitive). This is correct: they are storefront molecules composing Homebase primitives. The naming convention is consistent across all 8 components.

5. **Vizcon `expanded` prop is a Figma boolean, not a dynamic state**
   The Figma component uses a static boolean prop for expanded/collapsed. In implementation, this becomes a `useState` toggle. The Figma design does not account for animation between states.

6. **Review Card date text has no date format validation**
   The date field is a raw text string (`##/##/####`). No format is enforced in the Figma spec. Implementation should standardize to MM/DD/YYYY.

### Missing States

7. **Contact Info has no error/loading states**
   The component assumes buttons are always actionable. No disabled or loading variants are defined.

8. **Vizcon has an `error` prop set to "False" with no "True" variant visible**
   The prop exists in the Figma component set but no error state design was found. This may be placeholder for a future state.

9. **In Your Cart has no empty state**
   The component assumes items are always in the cart. No variant for "Your cart is empty" exists at this node.

### ReviewStars Color Convention (Cross-Component)

10. **Stars use Black in Review Card but Primary in Reviews Header (small)**
    This is intentional per the Homebase ReviewStars spec: non-interactive stars use Black, interactive stars use Primary. The Review Card stars are display-only (non-interactive), so they're black. The Reviews Header small variant has a tap target (interactive), so stars are purple. This pattern is consistent with the Batch 1 ReviewStars contract.

### Content Card Usage

11. **In Your Cart uses ContentCard with `borderRadius.small` (4px)**
    The ContentCard spec (Batch 2) says `borderRadius: 4px` for the card container. The In Your Cart composed component correctly uses this, but the inner images use their own radius values (4px for single, mixed corners for 3-grid). The 3-grid image layout uses corner-specific rounding: left image gets bottom-left/top-left rounding, right images get top-right and bottom-right respectively. This creates a visually cohesive rounded grid.

---

*End of Batch 8 specs. This document should be merged into the master component-contract.md under Part 2, Section "Batch 8 — Core Molecules".*
