# Core Components — Batch 2 Specs

**Source:** Figma SF App Components Library (`jjLXa6QT9O4FD45VdekQwi`)
**Primitives Contract:** `component-contract.md` (Homebase HB V2)
**Version:** April 2026

This document covers the commerce molecule layer: components composed from Homebase primitives (Batch 1) that form the core product browsing and collection display patterns.

---

## 1. Listing Card Vertical

**Node:** `20608:63917`
**Type:** SF App Component (Molecule)

### Overview

The primary commerce card. Stacks an image container with product metadata, pricing, reviews, shipping, and an add-to-cart button into a vertical column. This is the most-used component on PLP, Homepage carousels, and collection grids.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `config` | `Browse \| Full \| None` | `Browse` | Controls which sub-blocks render |
| `showSelectedChoices` | bool | false | Show color/size/material values |
| `showSponsoredText` | bool | false | Show "Sponsored" label |
| `children` | ReactNode | null | Custom slot content (None config) |

### Config Modes

**Browse** (standard PLP): Available Choices, Product Name, Manufacturer Name, Pricing, Review Stars, Shipping Widget, Add to Cart Button. Optional: Selected Choices, Sponsored Text.

**Full** (expanded): Everything in Browse plus Selected Choices, full Pricing (sale, bulk, open box, flash deal), Inventory Widget, full Shipping Widget (premium + speed), Sponsored Text, Current Item Badge, Add to Cart Button.

**None** (slot-based): Image only, with a dashed placeholder showing allowed sub-components. Spacing between components is 6px unless grouped at 0px.

### Layout Specs

| Property | Value |
|---|---|
| Width | 164px (flex: 1 0 0 in grid context) |
| Sub-block gap | 6px |
| Image container | 164×164px, borderRadius 8px |
| Font stack | Sofia Pro Regular / Poppins fallback |

### Primitives Used & Prop Lockdown

| Subcomponent | Primitive(s) | Locked Props |
|---|---|---|
| **Listing Card Image** | `Image` (borderRadius=medium 8px), `Flag` (corner=bottom-left flush to image, rounding=bl:8px tr:4px), `Favorite Button` (positioned absolute top-right, 8px inset) | Image 1:1 aspect, overflow hidden |
| **Available Choices** | `Text Body` (Caption) | 13px/19.5px Regular, color=baseSubtle, format: `{X} Colors, {X} Sizes` |
| **Product Name** | `Text Body` (Paragraph) | 16px/24px Regular, color=base, 2-line max with ellipsis |
| **Manufacturer Name** | `Text Body` (Caption) | 13px/19.5px Regular, color=baseSubtle |
| **Selected Choices** | `Text Body` (Caption) | 13px/19.5px Regular, color=baseSubtle, comma-separated, 1-3 values |
| **Listing Pricing** | Custom (not a direct primitive) | Price: Sofia Pro Bold 17.5px/20px. Default=base color, Sale=#990E35. Previous price: 13px strikethrough baseSubtle. Flash deal uses `Infobadge` (sale, prominent). Per-item: 13px baseSubtle. Pricing gap: 4px between lines, 4px inline |
| **Review Stars** | `Review Stars` | size=Small (16px), interactive=false, color=Black, labelPosition=Right, labelSize=Caption, star gap=4px, star-to-label gap=8px |
| **Shipping Widget** | `Text Body` (Bold 13px for badges) | Speed badge: bg=#EDF7EC, text=#247139. Premium badge: bg=#F8F3FA, text=#7B189F. Height per badge: 20px. Est arrival: 13px Regular base |
| **Sponsored Text** | `Text Body` (Caption) | 13px/19.5px Regular, color=baseSubtle |
| **Current Item Badge** | `Infobadge` | variation=primary, emphasis=subtle (bg=#E5D1EC, text=#211E22, radius=4px) |
| **Add to Cart Button** | `Button` | variation=secondary, treatment=condensed (32px height), fullWidth, border=1px #7B189F, text=#7B189F, radius=50px |
| **Best Value Stamp** | Custom (SVG badge) | Positioned absolute top-left in image container, padding=8px, 32px for Small, 70px for Large |

### Vertical vs. Horizontal Layout Differences

| Aspect | Vertical | Horizontal |
|---|---|---|
| **Dimensions** | 164px wide, height varies | 312px wide, height varies |
| **Image/Text** | Stacked vertically | Side-by-side (Zone A / Zone B) |
| **Zone A** | N/A (single column) | Image + Available Choices |
| **Zone B** | N/A (single column) | Name, Manufacturer, Choices, Price, Stars, Shipping, Sponsored, ATC |
| **Zone C** | N/A | Optional full-width slot below |
| **Zone split** | N/A | flex: 1 0 0 per zone (50/50) |
| **Zone gap** | N/A | 8px |
| **Ratio options** | N/A | 1:1 (default), 1:2 (manual detach) |
| **Sub-block gap** | 6px | 6px within each zone |
| **Grid usage** | 2-column grid, 12px gap | Single-column or search results |

---

## 2. Listing Card Horizontal

**Node:** `30742:1760`
**Type:** SF App Component (Molecule)

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `config` | `Browse \| None` | `Browse` | Controls sub-block rendering |
| `ratio` | `1:1 \| 1:2` | `1:1` | Column ratio between zones |
| `showSelectedChoices` | bool | true | Show choice values in Zone B |
| `showSponsoredText` | bool | true | Show sponsored label |
| `showInventoryWidget` | bool | false | Show inventory status badge |
| `showZoneC` | bool | false | Show bottom slot |
| `zoneA` / `zoneB` / `zoneC` | ReactNode | null | Custom slot content |

### Layout

Width: 312px. Three zones:
- Zone A (left): Image + Available Choices
- Zone B (right): All text metadata, pricing, shipping, ATC
- Zone C (bottom, optional): Full-width supplemental slot

Gap between Zone A and B: 8px. Sub-block gap within zones: 6px.

### 1:2 Ratio Note

The 1:2 variant cannot be accurately built in Figma's current auto-layout. Workaround: detach a 1:1 instance and manually set the column flex ratios.

---

## 3. Listing Best Value Stamp

**Node:** `29878:104690`
**Type:** SF App Component

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `size` | `Small \| Large` | `Small` | Badge dimensions |
| `language` | `N/A \| English \| French` | `N/A` | Label variant (Large only) |

### Specs

| Size | Dimensions | Container Padding | Usage |
|---|---|---|---|
| Small | 32×32px | 8px all sides | PLP listing card overlay |
| Large | 70×70px | 8px all sides | PDP media tray |

Placement: Absolute top-left in the listing card image container. Sits inside the `Listing Best Value Stamp Container` which has top-left rounded corners matching the image (8px).

### Primitives Used

This is a raster badge asset (PNG), not composed from standard Homebase primitives. Three variants are exported from Figma: Small (icon-only, 32px), Large English ("Wayfair Verified", 70px), and Large French ("Certifié par Wayfair", 70px). The badge uses brand.core.primary (#7B189F) as the circular background with a white checkmark and text.

---

## 4. Listing Collection CTA

**Node:** `21465:43926`
**Type:** SF App Sub-Component (Shared)

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `location` | `Header \| Footer` | `Header` | Determines render variant |

### Variants

**Header:** Uses `Text Action` primitive — 16px/24px Regular, color=#7B189F, underline. Default text: "See all".

**Footer:** Uses `Button` primitive — variation=secondary, 48px height, radius=50px, border=1px #7B189F, text=#7B189F. Default label: "See all".

Both support custom CTA text and URL override.

---

## 5. Condensed Grid Set

**Node:** `28251:88386`
**Type:** SF App Component

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `title` | bool | true | Show the set-level title above |
| `vAlignment` | `top \| bottom` | `top` | Position of title relative to grid |

### Layout

| Property | Value |
|---|---|
| Width | 200-480px (responsive), default 396px |
| Horizontal padding | `var(--wrapperwidth, 18.75px)` |
| Columns gap | `var(--condensedgridset/columnsgap, 32px)` |
| Title-to-grid gap | top=8px, bottom=24px |
| Grid gap | 2px (tight mosaic) |
| Grid radius | 8px (wrapping container) |
| Grid rows | 2 (2×2 layout) |
| Min grid width | 215px per row |

### Composition

Each grid cell contains a `Listing Card Vertical` (config=None) showing only the image. The parent `Listing Collection Condensed Grid Display` adds:
- Title Section: `Text Heading` (Section Title, 21.88px Bold) + `Arrow CTA Right` icon + `Text Body` subtitle
- Grid: 2×2 mosaic of listing card images

### Primitives Used

| Element | Primitive | Locked Props |
|---|---|---|
| Set Title | `Text Heading` | size=Section Title (21.88px/28.44px Bold) |
| Grid Title | `Text Heading` + Arrow CTA icon | Section Title + 24px arrow, gap=2px |
| Grid Subtitle | `Text Body` | 16px/24px Regular, color=base |
| Grid Cells | `Listing Card Vertical` (None) → `Listing Card Image` | Images only, 2px gap, 8px outer radius |

---

## 6. Listing Collection Grid

**Node:** `20659:164457`
**Type:** SF App Component (Page-level container)

### Layout

A 2-column product grid that composes:
- Section heading (`Text Heading`, Section Title)
- `Listing Collection CTA` (header or footer position)
- Grid of `Listing Card Vertical` instances

| Property | Value |
|---|---|
| Grid columns | 2 |
| Grid gap | 12px (spacing.1500) |
| Page margin | 16px (spacing.2000) |
| Heading-to-grid gap | 16px |

### CTA Overlay (node: 26031:87606)

A dark veil overlay on a grid cell showing "See all" as a clickable link. Used when the grid has more items than displayed.

| Property | Value |
|---|---|
| Veil | rgba(33,30,34,0.5) |
| Text | 16px Bold, white, underline |
| Placement | Replaces last grid cell |

---

## Composability Rules (Batch 2 additions)

1. **Listing Card sub-block order is fixed:** Available Choices → Product Name → Manufacturer Name → Selected Choices → Pricing → Review Stars → Inventory → Shipping → Sponsored → Current Item Badge → ATC. This order cannot be rearranged.

2. **Flag placement:** Always bottom-left of the image container, flush with image edges. Uses `borderRadius: 0 4px 0 8px` (matching image bottom-left corner).

3. **Favorite Button placement:** Always top-right, 8px padding from image edges. Semi-transparent white background (90% opacity).

4. **Best Value Stamp placement:** Always top-left, 8px padding. Only visible in Browse and Full configs.

5. **Pricing hierarchy:** Current price is always largest (17.5px Bold). Previous price is always 13px strikethrough. Sale color (#990E35) overrides base color when `sale=true`. Flash deal badge follows price inline.

6. **Delivery badges stack horizontally** with 4px gap, wrapping if needed. Speed (green) and Premium (purple) can co-exist.

7. **Grid composition:** PLP grids use 2-column layout with 12px gap. Condensed grids use 2px gap (tight mosaic). Both use 8px outer border-radius.

8. **CTA position convention:** Header CTAs are text links (right-aligned). Footer CTAs are secondary buttons (centered).

---

*End of Batch 2 specs. This file should be merged with batch-1-specs.md and component-contract.md for the consolidated Claude Code handoff.*
