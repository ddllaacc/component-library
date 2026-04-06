# Core Components — Batch 3 Specs

**Source:** Figma SF App Components Library (`jjLXa6QT9O4FD45VdekQwi`)
**Token Source:** Homebase Design Tokens — Wayfair Theme v1.0.0
**Font:** Sofia Pro primary, Poppins fallback for prototyping
**Date:** April 2026

---

## 3.1 Listing Collection Carousel

**Node:** `14577:20318` | **Container widths:** 375px, 800px, 1440px

A horizontal scroll layout container for listing cards. The header is swappable between two patterns: Top Header and Inline Fixed Scroll Header.

### Primitives Used
| Primitive | Props Locked | Notes |
|---|---|---|
| TextHeading | size=Section (21.88px/28.44px Bold) | Title in both header variants |
| TextBody | size=Paragraph (16px/24px Regular) | Subtitle; size=Caption for Sponsored text |
| TextAction | size=Paragraph, color=label.primary | "See all" CTA, underline style |
| Flag | style=Sale, cornerRounding=Top Right | On listing card images |
| Image | borderRadius=Medium (8px) | Product images in cards |
| FavoriteButton | selected=false | Top-right of each card image |
| ReviewStars | size=Small, interactive=false | Below pricing in each card |

### Props
| Prop | Type | Values |
|---|---|---|
| `containerWidth` | enum | 375px, 800px, 1440px |
| `header` | enum | Top, Inline Scroll |
| `showHeader` | bool | true (default) |

### Layout Structure
```
Listing Collection Carousel
+-- Header (swappable)
|   +-- Top Header (sits above card row)
|   +-- Inline Fixed Scroll Header (scrolls alongside cards)
+-- Content (horizontal scroll)
    +-- Card Row (flex row, gap 16px, paddingLeft 16px)
        +-- Listing Card Vertical x N (flex 1 0 0)
```

### Subcomponent: Listing Collection Top Header
**Node:** `28460:73563`

| Property | Value |
|---|---|
| Layout | Flex row, gap 16px, align-items flex-end |
| Padding | 0 16px (page margin via CSS var) |
| Title Group | Flex column, gap 8px, flex 1 |
| Title | TextHeading Section (21.88px/28.44px Bold, #211E22) |
| Subtitle | TextBody Paragraph (16px/20px Regular, #211E22), optional |
| Sponsored | TextBody Caption (13px/19.5px Regular, #4D4A4F), optional |
| CTA | TextAction "See all" (16px/24px Regular, #7B189F, underline) |

**Props:** `showSubtitle` (bool), `showSponsored` (bool)

### Subcomponent: Listing Collection Inline Fixed Scroll Header
**Node:** `28460:121139`

A vertically-oriented header card that scrolls alongside the Card Row. Supports background color, horizontal/vertical alignment, optional logo image, and optional CTA.

| Property | Value |
|---|---|
| Height | 380px (fixed) |
| Layout | Flex column, gap 16px |
| Background Color | None (transparent), Light Gray (#F5F5F5, borderRadius 8px), Light Brand (#F8F3FA, borderRadius 8px) |
| Horizontal Alignment | Left, Center |
| Vertical Alignment | Top, Center, Bottom |
| Padding | 16px (when background), 0 16px 0 0 (no background) |
| Title | TextHeading Section |
| Subtitle | TextBody Paragraph, optional |
| CTA | TextAction "See all", optional |
| Sponsored | TextBody Caption, bottom-positioned |

**Props:** `backgroundColor` (None | Light Gray | Light Brand), `horizontalAlignment` (Left | Center), `verticalAlignment` (Center | Top | Bottom), `showCta` (bool), `showImage` (bool), `showSubtitle` (bool), `showSponsored` (bool), `swapImage` (ReactNode)

### Subcomponent: Inline Header Image
**Node:** `28460:121150`

| Property | Value |
|---|---|
| Max Width | 140px |
| Max Height | 70px |
| Padding | 8px |
| Content | Logo or badge image (instance swap) |

### Subcomponent: Card Row
**Node:** `28501:80903`

| Property | Value |
|---|---|
| Layout | Flex row, gap 16px |
| Leading Padding | 16px (page margin) |
| Overflow | Horizontal scroll |
| Children | Listing Card Vertical x N (each flex 1 0 0) |
| Card Width | 164px (mobile), flexible at larger breakpoints |

---

## 3.2 Listing Collection Condensed Grid Display

**Node:** `28158:15695`

A 2x2 image-only grid of listing cards with optional title section. Tapping the title arrow opens a CTA Overlay (Bottom Sheet) containing a full Listing Collection Grid.

### Primitives Used
| Primitive | Props Locked | Notes |
|---|---|---|
| TextHeading | size=Section (21.88px/28.44px Bold) | Title text |
| TextBody | size=Paragraph (16px/24px Regular) | Subtitle |
| Image | borderRadius=Medium (8px) | Product thumbnails |
| Flag | style=Sale | Bottom-left of each image |
| FavoriteButton | selected=false | Top-right of each image |
| Arrow CTA Right (icon) | 24x24, #211E22 | Adjacent to title, indicating tap-through |

### Props
| Prop | Type | Values |
|---|---|---|
| `titleSectionVPosition` | enum | top, bottom |
| `title` | bool | true (default) |
| `subtitle` | bool | true (default) |

### Layout Structure
```
Condensed Grid Display (343px wide)
+-- Title Section (top or bottom)
|   +-- Title + Arrow CTA Right icon (flex row, gap 2px)
|   +-- Subtitle (TextBody Paragraph)
+-- Grid (flex wrap, gap 2px, borderRadius 8px, overflow hidden)
    +-- Row 1: Card x 2 (flex 1 0 0, min-w 215px)
    +-- Row 2: Card x 2 (flex 1 0 0, min-w 215px)
```

### Subcomponent: CTA Overlay
**Node:** `28875:152835`

Only available for Condensed Grid Display. Opens as a Bottom Sheet containing a full Listing Collection Grid.

| Property | Value |
|---|---|
| Container | Bottom Sheet (812px height, top corners borderRadius 8px) |
| Veil | rgba(77, 74, 79, 0.5) behind sheet |
| Drag Indicator | 40x4px, #D1D1D6, borderRadius 4px, 10px vertical padding |
| Dismiss | Button/Tertiary with dismiss icon (x), 48px tap target |
| Heading | TextHeading Page (27.126px/32.55px Bold), 8px top / 24px bottom padding |
| Body Content | Listing Collection Grid (2-col, gap 16px, scrollable) |
| Max rows | 3 rows visible (6 cards), scrollable for more |

---

## 3.3 Media Tray Carousel

**Node:** `2668:320209`

A full-width horizontal carousel of image slots. Each slot is an instance swap placeholder for product images, room scenes, or marketing content. No text primitives.

### Primitives Used
| Primitive | Props Locked | Notes |
|---|---|---|
| Image (Instance Swap) | -- | Each slot is a 375x375 placeholder |

### Props
| Prop | Type | Values |
|---|---|---|
| `showImage5` | bool | false (default) |
| `showImage6` | bool | false (default) |
| `showImage7` | bool | false (default) |
| `showImage8` | bool | false (default) |

### Layout
| Property | Value |
|---|---|
| Slot Size | 375 x 375px (screen width, 1:1) |
| Default Slot Count | 4 (always visible) |
| Max Slot Count | 8 (showImage5-8 toggles) |
| Layout | Flex row, horizontal scroll |
| Navigation | Swipe (native) + dot indicators |
| Slot Content | Instance swap -- accepts any child component |

---

## 3.4 Value Prop List

**Node:** `24631:8932` (composed), `24631:8850` (subcomponent)

A vertical list of check-icon + text rows with optional title heading and plain text CTA.

### Primitives Used
| Primitive | Props Locked | Notes |
|---|---|---|
| TextHeading | size=Subsection (17.5px/24.5px Bold) [Paragraph variant uses 20px/28.8px] | Optional list title |
| TextBody | size=Paragraph (16px/24px) OR Caption (13px/19.5px) | Value prop text, max 2 lines |
| TextAction | underline, size matches body size | "Plain Text CTA", color #211E22 (base, not primary) |
| Check icon | 24x24, stroke #211E22 | Left-aligned, flexShrink 0 |

### Props
| Prop | Type | Values |
|---|---|---|
| `property1` | enum | Paragraph, Caption |
| `hasTitle` | bool | true (default) |
| `hasLink` | bool | true (default) |
| `hasValueProp3` | bool | true |
| `hasValueProp4` | bool | true |
| `hasValueProp5` | bool | true |

### Layout
| Property | Paragraph | Caption |
|---|---|---|
| Container Width | fills parent (343px default) | 343px |
| Container Gap | 8px (title to props group) | 8px |
| Props Group Gap | 12px | 16px |
| Check-to-Text Gap | 8px | 8px |
| Max Items | 5 (2 always visible, 3 optional) | 5 |

### Subcomponent: Value Prop
**Node:** `24631:8850`

| Property | Value |
|---|---|
| Layout | Flex row, gap 8px, align-items flex-start |
| Icon | Check (24x24, stroke #211E22, strokeWidth 1.5) |
| Text | TextBody, fills remaining width (flex 1 0 0) |
| Width | 305px (Paragraph), fills parent (Caption) |

---

## 3.5 Sponsored

**Node:** `29701:90305`

A micro-molecule -- a single TextBody primitive with all props locked. Used as an FTC disclosure label within Listing Collection headers and Listing Cards.

### Primitives Used
| Primitive | Props Locked | Notes |
|---|---|---|
| TextBody | size=Caption, color=label.baseSubtle (#4D4A4F), fontStyle=Regular | All props are fully locked |

### Spec
| Property | Value |
|---|---|
| Font | Sofia Pro Regular 13px/19.5px |
| Color | #4D4A4F (label.baseSubtle) |
| Content | "Sponsored" (string literal) |
| Layout | Inline, no padding, no background |

### Usage Contexts
- Inside Listing Collection Top Header (below subtitle)
- Inside Listing Collection Inline Fixed Scroll Header (bottom-positioned)
- Inside Listing Card Vertical (below shipping widget, optional via `showSponsoredText`)

---

## 3.6 FAQ List

**Node:** `32534:14676` (composed), `32534:14576` (subcomponent)

An expandable question/answer list. Uses TextReveal primitive for collapse/expand behavior (iOS only).

### Primitives Used
| Primitive | Props Locked | Notes |
|---|---|---|
| TextHeading | size=Subsection (17.5px/24.5px Bold) | List title "Frequently Asked Questions" |
| TextHeading | size=Body (16px/20px Bold) | Individual question text |
| TextBody | size=Paragraph (16px/24px Regular) | Answer text (inside TextReveal) |
| TextReveal | -- | Collapse/expand wrapper for answer, currently iOS only |
| Chevron Down/Up icons | 24x24 | Expand/collapse indicator |

### Props
| Prop | Type | Values |
|---|---|---|
| `showFaq3` | bool | true (default) |
| `showFaq4` | bool | true (default) |
| `showFaq5` | bool | true (default) |

### Layout
| Property | Value |
|---|---|
| Container Width | 343px |
| Title-to-FAQs Gap | 8px |
| Between FAQs Gap | 12px |
| Question-to-Answer Gap | 4px |
| Question Font | Sofia Pro Bold 16px/20px, #211E22 |
| Answer Font | Sofia Pro Regular 16px/24px, #211E22 |
| List Title Font | Sofia Pro Bold 17.5px/24.5px, #211E22 |
| Min FAQs | 2 (FAQ 1+2 always visible) |
| Max FAQs | 5 (FAQ 3/4/5 togglable) |

### Subcomponent: FAQ
**Node:** `32534:14576`

| Property | Value |
|---|---|
| Layout | Flex column, gap 4px, width 343px |
| Question | TextHeading Body (16px/20px Bold, #211E22) |
| Answer | TextReveal > TextBody Paragraph (16px/24px Regular, #211E22) |
| Tap Target | Full question row |
| Chevron | 24x24, chevronDown (collapsed) / chevronUp (expanded) |

---

## Shared Subcomponents Referenced

### Listing Collection CTA
**Node:** `21465:43926`

| Property | Value |
|---|---|
| Content | TextAction "See all" (overridable) |
| Font | Sofia Pro Regular 16px/24px, #7B189F, underline |
| Behavior | Opens URL (configurable via `ctaUrl` prop) |

### Listing Card Vertical
**Node:** `20608:63917`

Layout container for individual listing cards within carousels and grids. Contains slots for: Available Choices, Product Name, Manufacturer Name, Pricing, Review Stars, Shipping Widget, Sponsored Text, Add to Cart Button. All child slots use Batch 1 primitives (TextBody, Flag, Image, FavoriteButton, ReviewStars, Infobadge, Button).

### Add to Cart Button
**Node:** `2613:319725`

Uses Button/Secondary with treatment=Condensed (32px height, 12px horizontal padding, 50px borderRadius, 1px solid #7B189F border, #7B189F label).

---

*End of Batch 3 specs. These components are layout containers (Carousel, Grid, Media Tray) and content lists (Value Prop, FAQ) composed from Homebase primitives documented in the master component contract.*
