# Molecules Batch 2 — Commerce Components Manifest

## Overview

Batch 2 contains 15 commerce-focused molecule components extracted from the SF App Components Library. These components form the core of the product listing and discovery experience, including listing cards, product metadata displays, pricing, review indicators, and collection layouts.

**Figma Source**: jjLXa6QT9O4FD45VdekQwi (SF App Components Library)
**Category**: Commerce
**Component Type**: Molecules
**Total Components**: 15

---

## Table of Contents

1. [ListingCardImage](#1-listingcardimage)
2. [SelectedChoices](#2-selectedchoices)
3. [AvailableChoices](#3-availablechoices)
4. [ListingCardReviewStars](#4-listingcardreviewstars)
5. [ListingCardProductName](#5-listingcardproductname)
6. [ListingCardManufacturerName](#6-listingcardmanufacturername)
7. [ListingCardSponsoredText](#7-listingcardsponsoredtext)
8. [ListingCardCurrentItemBadge](#8-listingcardcurrentitembadge)
9. [ListingCardVertical](#9-listingcardvertical)
10. [ListingCardHorizontal](#10-listingcardhorizontal)
11. [ListingBestValueStamp](#11-listingbestvaluestamp)
12. [CondensedGridSet](#12-condensedgridset)
13. [ListingCollectionCTA](#13-listingcollectioncta)
14. [ListingCollectionGrid](#14-listingcollectiongrid)
15. [ListingCollectionCTAOverlay](#15-listingcollectionctaoverlay)

---

## Component Specifications

### 1. ListingCardImage

**Figma Node ID**: 20608:63917
**Type**: molecule
**Category**: commerce

#### Description
Product listing card image container with overlays for flags, favorite button, and best value stamp. Handles image placeholder and overlay positioning.

#### Primitives Used
- Image
- Flag
- FavoriteButton

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `showFlag` | boolean | `true` | Show sale/new flag overlay |
| `showFavorite` | boolean | `true` | Show favorite heart button |
| `showBestValue` | boolean | `false` | Show best value stamp |
| `flagLabel` | string | `"Sale"` | Text for flag label |
| `flagVariant` | enum | `"sale"` | Flag color variant (sale, primary, default, blur, custom) |
| `favoriteSelected` | boolean | `false` | Is item favorited |
| `width` | number | `164` | Image container width in px |
| `height` | number | `164` | Image container height in px |

#### Tokens
- `borderRadius`: 8px (medium)
- `background`: #E8E5E9
- `flagPosition`: bottom-left
- `favoritePosition`: top-right (8px inset)
- `bestValuePosition`: top-left (8px padding)

---

### 2. SelectedChoices

**Figma Node ID**: 20608:63917
**Type**: molecule
**Category**: commerce

#### Description
Displays comma-separated selected product variant choices (e.g., color, size, firmness). Shows current configuration in PDP and cart contexts.

#### Primitives Used
- TextBody

#### Sub-components
- `SelectedValueVariants`: Internal component for rendering individual variant values

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `values` | array (string[]) | `["Gray", "Queen", "Firm"]` | Array of selected variant values to display |

#### Tokens
- `fontSize`: 13px (caption)
- `lineHeight`: 19.5px
- `color`: baseSubtle (#4D4A4F)
- `separator`: comma + 4px space

---

### 3. AvailableChoices

**Figma Node ID**: 20608:63917
**Type**: molecule
**Category**: commerce

#### Description
Displays count of available product choices/variants. Used on listing cards to indicate customization options before user selects.

#### Primitives Used
- TextBody

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `colors` | number | `5` | Number of color options available |
| `sizes` | number | `3` | Number of size options available |

#### Tokens
- `fontSize`: 13px (caption)
- `lineHeight`: 19.5px
- `color`: baseSubtle (#4D4A4F)
- `format`: {N} Colors, {N} Sizes

---

### 4. ListingCardReviewStars

**Figma Node ID**: 20608:63917
**Type**: molecule
**Category**: commerce

#### Description
Review stars display for listing cards. Shows 5-star rating visualization with half-star support and optional review count label.

#### Primitives Used
- ReviewStars
- TextBody

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `rating` | number | `3.5` | Star rating value (0-5, supports half stars) |
| `count` | number | `125` | Number of reviews |
| `size` | number | `16` | Star icon size in px |
| `showCount` | boolean | `true` | Show review count label |

#### Tokens
- `starSize`: 16px (small)
- `starGap`: 4px
- `starColor`: base (#211E22)
- `countFontSize`: 13px (caption)
- `countColor`: base (#211E22)
- `containerGap`: 8px
- `interactive`: false

#### Locked Props
- `size`: Small (16px)
- `interactive`: false
- `color`: Black
- `labelStyle`: Caption

---

### 5. ListingCardProductName

**Figma Node ID**: 20608:63917
**Type**: molecule
**Category**: commerce

#### Description
Product name display for listing cards. Uses line clamping to truncate long names with ellipsis.

#### Primitives Used
- TextBody

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | string | `"Product Name"` | Product name to display |
| `maxLines` | number | `2` | Maximum lines before truncation |

#### Tokens
- `fontSize`: 16px (body)
- `lineHeight`: 24px
- `color`: base (#211E22)
- `fontWeight`: 400
- `clamp`: 2 lines (default)

---

### 6. ListingCardManufacturerName

**Figma Node ID**: 20608:63917
**Type**: molecule
**Category**: commerce

#### Description
Manufacturer/brand name display for listing cards. Shows brand identity below product name.

#### Primitives Used
- TextBody

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | string | `"Manufacturer Name"` | Manufacturer/brand name |

#### Tokens
- `fontSize`: 13px (caption)
- `lineHeight`: 19.5px
- `color`: baseSubtle (#4D4A4F)
- `fontWeight`: 400

---

### 7. ListingCardSponsoredText

**Figma Node ID**: 20608:63917
**Type**: molecule
**Category**: commerce

#### Description
Sponsored attribution label for paid listing cards. No props - displays 'Sponsored' text.

#### Primitives Used
- TextBody

#### Props
None (no configurable props)

#### Tokens
- `fontSize`: 13px (caption)
- `lineHeight`: 19.5px
- `color`: baseSubtle (#4D4A4F)
- `text`: Sponsored (fixed)

---

### 8. ListingCardCurrentItemBadge

**Figma Node ID**: 20608:63917
**Type**: molecule
**Category**: commerce

#### Description
Badge indicating the currently viewed/selected product in a comparison or collection context.

#### Primitives Used
- Infobadge

#### Props
None (no configurable props)

#### Tokens
- `label`: Current Item (fixed)
- `variation`: primary (locked)
- `emphasis`: subtle (locked)

#### Locked Props
- `variation`: primary
- `emphasis`: subtle

---

### 9. ListingCardVertical

**Figma Node ID**: 20608:63917
**Type**: molecule
**Category**: commerce

#### Description
Primary commerce card for product listings. Vertically stacks image, metadata, pricing, reviews, shipping, and ATC button. Three config modes: Browse (standard PLP), Full (all subcomponents), None (image only for slot-based composition).

#### Primitives Used
- ListingCardImage
- Flag
- FavoriteButton
- Infobadge
- ReviewStars
- Button
- TextBody

#### Slot Composition

The ListingCardVertical component uses a vertical stack with 12 defined slots:

1. **Slot 1: ListingCardImage** (164x164, borderRadius 8px) - Always visible
2. **Slot 2: AvailableChoices** - Conditional (`showChoices`)
3. **Slot 3: ProductName** (16px/24px, 2-line clamp) - Always visible
4. **Slot 4: ManufacturerName** (13px/19.5px, baseSubtle) - Always visible
5. **Slot 5: SelectedChoices** - Conditional (`showSelectedChoices`)
6. **Slot 6: ListingPricing** (17.5px/20px Bold) - Always visible
7. **Slot 7: ReviewStars** (16px, with count) - Always visible
8. **Slot 8: Inventory badge** - Conditional (`showInventory`)
9. **Slot 9: DeliveryPromise** - Conditional (`showDelivery`)
10. **Slot 10: SponsoredText** - Conditional (`showSponsored`)
11. **Slot 11: CurrentItemBadge** - Conditional (`showCurrentItem`)
12. **Slot 12: Add to Cart button** (condensed, 32px, secondary) - Conditional (`showATC`)

**Gap**: 6px between all slots
**Width**: 164px (fixed)

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `config` | enum | `"browse"` | Display configuration preset (browse, full, none) |
| `showFlag` | boolean | `true` | Show sale/new flag |
| `showBestValue` | boolean | `false` | Show best value stamp |
| `showFavorite` | boolean | `true` | Show favorite button |
| `showChoices` | boolean | `true` | Show available choices count |
| `showSelectedChoices` | boolean | `false` | Show selected variant choices |
| `showSponsored` | boolean | `false` | Show sponsored label |
| `showCurrentItem` | boolean | `false` | Show current item badge |
| `showInventory` | boolean | `false` | Show inventory status badge |
| `showATC` | boolean | `true` | Show Add to Cart button |
| `isSale` | boolean | `false` | Apply sale pricing and flag styling |
| `showDelivery` | boolean | `true` | Show delivery promise |
| `favoriteSelected` | boolean | `false` | Is item favorited |

#### Tokens
- `cardWidth`: 164px
- `imageHeight`: 164px (1:1 ratio)
- `imageRadius`: 8px (borderRadius.medium)
- `slotGap`: 6px
- `productNameSize`: 16px/24px Regular
- `manufacturerSize`: 13px/19.5px Regular, baseSubtle
- `priceSize`: 17.5px/20px Bold
- `atcButtonHeight`: 32px (condensed)
- `atcButtonRadius`: 50px
- `atcButtonVariation`: secondary

---

### 10. ListingCardHorizontal

**Figma Node ID**: 30742:1760
**Type**: molecule
**Category**: commerce

#### Description
Horizontal layout listing card with side-by-side zones. Zone A (left): image + choices. Zone B (right): metadata + pricing. Optional Zone C (below) for supplemental content. 1:1 ratio splits evenly at 50/50.

#### Primitives Used
- ListingCardImage
- Flag
- FavoriteButton
- Infobadge
- ReviewStars
- Button
- TextBody

#### Zone Composition

The ListingCardHorizontal component uses a horizontal layout with three zones:

**Zone A (flex: 1 0 0 - left side)**:
1. ListingCardImage (100% width, 164px height)
2. AvailableChoices

**Zone B (flex: 1 0 0 - right side)**:
1. ProductName
2. ManufacturerName
3. SelectedChoices (conditional: `showSelectedChoices`)
4. ListingPricing
5. ReviewStars
6. DeliveryPromise (conditional: `showDelivery`)
7. SponsoredText (conditional: `showSponsored`)
8. Add to Cart button (conditional: `showATC`)

**Zone C (optional - below Zones A + B)**:
- Slot for supplemental content (manual implementation)

**Layout**: display: flex, gap: 8px
**Card Width**: 312px
**Zone Gap**: 8px (between A and B)
**Vertical Gap within zones**: 6px

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `showSelectedChoices` | boolean | `true` | Show selected variant choices in Zone B |
| `showSponsored` | boolean | `true` | Show sponsored label |
| `showDelivery` | boolean | `true` | Show delivery promise |
| `showATC` | boolean | `true` | Show Add to Cart button |

#### Tokens
- `cardWidth`: 312px
- `zoneABSplit`: flex: 1 0 0 (50/50)
- `zoneGap`: 8px
- `zoneAContents`: Image + Choices
- `zoneBContents`: Name, Price, Stars, Ship, ATC
- `zoneCContents`: Optional slot (manual)
- `ratioOptions`: 1:1 (default), 1:2 (manual override)

---

### 11. ListingBestValueStamp

**Figma Node ID**: 29878:104690
**Type**: molecule
**Category**: commerce

#### Description
Verified badge overlay for listing card images. Two sizes: Small (32px, icon-only) for PLP cards, Large (70px, with text) for PDP. Positioned top-left in image container. PNG assets exported from Figma.

#### Primitives Used
- Image

#### Assets
- `small`: Small.png (32x32)
- `largeEn`: Large_English.png (70x70)
- `largeFr`: Large_French.png (70x70)

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `size` | enum | `"small"` | Stamp size variant (small, large) |
| `language` | enum | `"en"` | Language for large stamp (en, fr) |

#### Tokens
- `smallSize`: 32px
- `largeSize`: 70px
- `padding`: 8px
- `position`: top-left (absolute in image container)

---

### 12. CondensedGridSet

**Figma Node ID**: 28251:88386
**Type**: molecule
**Category**: commerce

#### Description
A collection display showing 4 listing card images in a 2x2 grid with title + arrow CTA. Title can appear above (top) or below (bottom) the grid. Used for category discovery on Homepage.

#### Primitives Used
- ListingCardImage
- TextHeading
- Icon
- TextBody

#### Composition
- **Structure**: Title (optional) + Grid (2x2) + CTA row
- **Grid Layout**: 2x2 (4 images), flex-wrap, gap: 2px
- **Image Aspect Ratio**: 1:1
- **Title Variants**: top, bottom

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `vAlignment` | enum | `"top"` | Title + CTA position relative to grid (top, bottom) |
| `showTitle` | boolean | `true` | Show optional set title above title/subtitle |

#### Tokens
- `maxWidth`: 396px
- `padding`: 0 16px
- `gridGap`: 2px
- `borderRadius`: 8px (on grid container)
- `titleSize`: section (21.88px/28.44px Bold)
- `titleGap`: top: 8px, bottom: 24px
- `ctaIcon`: arrowCTARightAndroidAndWeb (24px)
- `subtitleSize`: 16px/24px

---

### 13. ListingCollectionCTA

**Figma Node ID**: 21465:43926
**Type**: molecule
**Category**: commerce

#### Description
Shared CTA used across collection components. Header variant is a text link ('See all'). Footer variant is a secondary outlined button. Default copy is 'See all', overridable.

#### Primitives Used
- TextAction
- Button

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `location` | enum | `"header"` | CTA position determines styling variant (header, footer) |

#### Tokens
- `headerStyle`: TextAction (16px/24px, primary color, underline)
- `footerStyle`: Button (secondary, 48px height)
- `defaultLabel`: See all

#### Locked Props
- `header`: TextAction (primary, underline)
- `footer`: Button (secondary, 48px)

---

### 14. ListingCollectionGrid

**Figma Node ID**: 20659:164457
**Type**: molecule
**Category**: commerce

#### Description
A 2-column product grid with section heading and CTA. Composes Listing Card Vertical instances with Collection CTA in header or footer position. Standard PLP/Homepage layout.

#### Primitives Used
- ListingCardVertical
- ListingCollectionCTA
- TextHeading

#### Composition
- **Structure**: Header (title + CTA) + Grid (N columns) + Footer CTA (optional)
- **Default Columns**: 2
- **Card Variant**: ListingCardVertical (browse config)

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `columns` | number | `2` | Number of grid columns |
| `showCTA` | boolean | `true` | Show CTA link/button |
| `ctaLocation` | enum | `"header"` | CTA position (header, footer) |

#### Tokens
- `padding`: 0 16px
- `headerGap`: space-between (flex)
- `gridGap`: 12px
- `titleSize`: section (21.88px/28.44px Bold)
- `containerGap`: 16px (vertical stack)

---

### 15. ListingCollectionCTAOverlay

**Figma Node ID**: 21465:43926
**Type**: molecule
**Category**: commerce

#### Description
CTA overlay variant for Condensed Grid Set. Displays 'See all' text over a darkened image placeholder. Used as the 4th tile in 2x2 grids to indicate more content.

#### Primitives Used
- Image
- TextAction

#### Props
None (no configurable props)

#### Tokens
- `width`: 180px
- `height`: 180px
- `borderRadius`: 8px
- `overlay`: rgba(33,30,34,0.5) (50% black)
- `textSize`: 16px/24px
- `textColor`: inverse (#FFFFFF)
- `textWeight`: 700
- `textDecoration`: underline

---

## Composability Rules

### Primitives Composition Map

#### ListingCardImage
- **Primitives**: Image, Flag, FavoriteButton
- **Locked Props**: Image.radius=medium (8px), Flag.corner=bl-tr, FavBtn positioned top-right

#### ListingPricing
- **Primitives**: TextBody, Infobadge
- **Locked Props**: Price=17.5px Bold, Previous=13px strikethrough, FlashDeal badge=Sale Prominent

#### ListingCardReviewStars
- **Primitives**: ReviewStars
- **Locked Props**: size=Small (16px), interactive=false, color=Black, label=Caption

#### ListingCardATC
- **Primitives**: Button
- **Locked Props**: variation=secondary, size=condensed (32px), fullWidth, radius=50px

#### DeliveryPromise
- **Primitives**: TextBody (Bold 13px)
- **Locked Props**: Speed=green bg+text, Premium=purple bg+text, height=20px per badge

#### ListingCardCurrentItemBadge
- **Primitives**: Infobadge
- **Locked Props**: variation=primary, emphasis=subtle

#### ListingCollectionCTA
- **Primitives**: TextAction, Button
- **Locked Props**: Header=TextAction(primary, underline), Footer=Button(secondary, 48px)

---

## Layout Specifications

### ListingCardVertical Layout
- **Card Width**: 164px (flex in grid)
- **Image Height**: 164px (1:1)
- **Image Radius**: 8px (borderRadius.medium)
- **Sub-block Gap**: 6px
- **Product Name**: 16px/24px Regular
- **Manufacturer**: 13px/19.5px Regular, baseSubtle
- **Price**: 17.5px/20px Bold
- **ATC Button**: 32px, secondary, 50px radius

### ListingCardHorizontal Layout
- **Card Width**: 312px
- **Zone A/B Split**: flex: 1 0 0 (50/50)
- **Zone Gap**: 8px
- **Zone A Contents**: Image + Choices
- **Zone B Contents**: Name, Price, Stars, Ship, ATC
- **Zone C Contents**: Slot below zones A+B
- **Ratio Options**: 1:1, 1:2 (manual)

---

## Token Reference

### Colors
- **base**: #211E22
- **subtle**: #4D4A4F
- **disabled**: #93939A
- **inverse**: #FFFFFF
- **primary**: #7B189F
- **primaryActive**: #5C1277
- **sale**: #990E35
- **negative**: #9B1000
- **positive**: #245728
- **warning**: #BD5500
- **border**: #D1D1D6
- **neutralSubtle**: #F5F5F5
- **surfacePrimarySubtle**: #F8F3FA
- **primarySubtle**: #E5D1EC
- **saleSubtle**: #F2D0D9
- **negativeSubtle**: #F8C4C4
- **positiveSubtle**: #B3DBB3
- **warningSubtle**: #FFC494
- **speedShipping**: #247139
- **speedShippingBg**: #EDF7EC
- **premiumShipping**: #7B189F
- **premiumShippingBg**: #F8F3FA

### Typography
- **Font Family**: 'Poppins', -apple-system, BlinkMacSystemFont, sans-serif
- **Page Heading**: 27.126px/32.55px, Bold
- **Section Heading**: 21.88px/28.44px, Bold
- **Subsection Heading**: 17.5px/24.5px, Bold
- **Body**: 16px/24px, Regular
- **Body Bold**: 17.5px/20px, Bold
- **Caption**: 13px/19.5px, Regular

### Spacing
- **Card Gap**: 6px (vertical stack within card)
- **Zone Gap**: 8px (horizontal layout zones)
- **Grid Gap**: 12px (collection grids)
- **Condensed Grid Gap**: 2px (condensed grid sets)
- **Container Padding**: 0 16px

### Border Radius
- **Small**: 2px (badges)
- **Medium**: 8px (cards, images)
- **Large**: 50px (buttons)

---

## Dependencies

### Batch 1 Primitives Required
- Flag
- Infobadge
- ReviewStars
- FavoriteButton
- TextHeading
- HBButton (Button)
- Icon

### Asset Dependencies
- Best Value Stamp images (Small.png, Large_English.png, Large_French.png)
- Icon path data (heartUnfilled, heartFilled, starFilled, starUnfilled, arrowCTARightAndroidAndWeb, image)

---

*Generated for Homebase Component Library — Commerce Molecules Batch 2*
