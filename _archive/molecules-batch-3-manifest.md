# Core Components Batch 3 — Molecule Manifest

**Source:** Figma SF App Components Library (`jjLXa6QT9O4FD45VdekQwi`)  
**Extraction Date:** April 2026  
**Token Source:** Homebase Design Tokens — Wayfair Theme v1.0.0  
**Font:** Sofia Pro primary, Poppins fallback for prototyping

This manifest documents 13 molecule components extracted from Batch 3. All components are layout containers, media carousels, content lists, and disclosure patterns composed from Homebase primitives.

---

## COMPONENT_SPEC: ListingCollectionTopHeader

**Node:** `28460:73563`  
**Type:** Molecule (Sub-Component)  
**Surface:** Homepage, PLP, Category Landing  
**Composed Root:** ListingCollectionCarousel

**Primitives:**
- TextHeading (Section Title)
- TextBody (Paragraph)
- TextAction (Paragraph, underline)
- Sponsored

**Props:**
```javascript
{
  title: string = "Title",
  subtitle: string = "Subtitle",
  showSubtitle: boolean = true,
  showSponsored: boolean = true,
  showCta: boolean = true,
  ctaLabel: string = "See all"
}
```

**Layout:**
| Property | Value |
|---|---|
| Display | Flex row, gap 16px, align-items flex-end |
| Padding | 0 16px (page margin) |
| Title Group | Flex column, gap 8px, flex 1 |
| Title | TextHeading Section (21.88px/28.44px Bold, #211E22) |
| Subtitle | TextBody Paragraph (16px/20px Regular, #211E22) |
| Sponsored | TextBody Caption (13px/19.5px Regular, #4D4A4F) |
| CTA | TextAction "See all" (16px/24px Regular, #7B189F, underline) |

**Usage Context:**  
Header variant for ListingCollectionCarousel. Sits above the card row. Supports title, optional subtitle, optional sponsored label, and optional "See all" CTA.

---

## COMPONENT_SPEC: ListingCollectionInlineHeaderImage

**Node:** `28460:121150`  
**Type:** Molecule (Sub-Component)  
**Surface:** Homepage carousels  
**Parent:** ListingCollectionInlineFixedScrollHeader

**Primitives:**
- Image (instance swap)

**Props:**
```javascript
{
  imageUrl: string | null = null
}
```

**Layout:**
| Property | Value |
|---|---|
| Max Width | 140px |
| Max Height | 70px |
| Padding | 8px |
| Border Radius | 4px |
| Background | #A77AD7 (placeholder) |
| Content | Logo or badge image (instance swap) |

**Usage Context:**  
Optional image slot within ListingCollectionInlineFixedScrollHeader. Typically displays brand logos or promotional badges.

---

## COMPONENT_SPEC: ListingCollectionInlineFixedScrollHeader

**Node:** `28460:121139`  
**Type:** Molecule (Sub-Component)  
**Surface:** Homepage carousels  
**Composed Root:** ListingCollectionCarousel

**Primitives:**
- TextHeading (Section Title)
- TextBody (Paragraph)
- TextAction (Paragraph, underline)
- Sponsored
- ListingCollectionInlineHeaderImage

**Props:**
```javascript
{
  title: string = "Title",
  subtitle: string = "Subtitle",
  showSubtitle: boolean = true,
  showSponsored: boolean = true,
  showCta: boolean = true,
  showImage: boolean = true,
  backgroundColor: "None" | "Light Gray" | "Light Brand" = "None",
  horizontalAlignment: "Left" | "Center" = "Left",
  verticalAlignment: "Center" | "Top" | "Bottom" = "Center",
  imageNode: ReactNode = null
}
```

**Layout:**
| Property | Value |
|---|---|
| Height | 380px (fixed) |
| Layout | Flex column, gap 16px |
| Background Color | None (transparent), Light Gray (#F5F5F5, borderRadius 8px), Light Brand (#F8F3FA, borderRadius 8px) |
| Horizontal Alignment | Left, Center |
| Vertical Alignment | Top, Center, Bottom |
| Padding | 16px (when background), 0 16px 0 0 (no background) |
| Title | TextHeading Section |
| Subtitle | TextBody Paragraph |
| CTA | TextAction "See all" |
| Sponsored | TextBody Caption, bottom-positioned |

**Header Variant Slot:**  
This is the alternate header for ListingCollectionCarousel. Scrolls alongside the card row rather than sitting above it. Supports background color, alignment controls, and optional logo image.

---

## COMPONENT_SPEC: CardRow

**Node:** `28501:80903`  
**Type:** Molecule (Layout Container)  
**Surface:** All listing collection carousels  
**Composed Root:** ListingCollectionCarousel

**Primitives:**
- (Slot accepts any card component, typically ListingCardVertical)

**Props:**
```javascript
{
  cardCount: number = 4,
  cardRenderer: (index: number) => ReactNode = null
}
```

**Layout:**
| Property | Value |
|---|---|
| Layout | Flex row, gap 16px |
| Leading Padding | 16px (page margin) |
| Overflow | Horizontal scroll |
| Children | Card instances (each flex 1 0 0) |
| Card Width | 164px (mobile), flexible at larger breakpoints |

**Card Row Slot:**  
Accepts any card component. Default is a placeholder card with image and product name. In production, typically receives ListingCardVertical instances with full product data (image, flag, favorite button, pricing, review stars, shipping widget).

**Usage Context:**  
Horizontal scrolling container for product cards. Used within ListingCollectionCarousel and as standalone component.

---

## COMPONENT_SPEC: ListingCollectionCarousel

**Node:** `14577:20318`  
**Type:** Molecule (Composed Root)  
**Surface:** Homepage, PLP, Category Landing  
**Container widths:** 375px, 800px, 1440px

**Primitives:**
- ListingCollectionTopHeader
- ListingCollectionInlineFixedScrollHeader
- CardRow
- (All primitives inherited from subcomponents)

**Props:**
```javascript
{
  header: "Top" | "Inline Scroll" = "Top",
  containerWidth: number = 375,
  showHeader: boolean = true,
  headerProps: object = {},
  cardCount: number = 4,
  cardRenderer: (index: number) => ReactNode = null
}
```

**Layout Structure:**
```
Listing Collection Carousel
+-- Header (swappable)
|   +-- Top Header (sits above card row)
|   +-- Inline Fixed Scroll Header (scrolls alongside cards)
+-- Content (horizontal scroll)
    +-- Card Row (flex row, gap 16px, paddingLeft 16px)
        +-- Listing Card Vertical x N (flex 1 0 0)
```

**Header Variant Slot:**  
- `header="Top"` → ListingCollectionTopHeader (sits above card row)
- `header="Inline Scroll"` → ListingCollectionInlineFixedScrollHeader (scrolls alongside cards)

**Card Row Slot:**  
Accepts custom card renderer function. Default renders placeholder cards. In production, pass ListingCardVertical with full product data.

**Usage Context:**  
Primary horizontal scroll layout for product listings. Configurable header pattern supports both static top headers and inline scrolling headers with background treatments.

---

## COMPONENT_SPEC: ListingCollectionCondensedGridDisplay

**Node:** `28158:15695`  
**Type:** Molecule  
**Surface:** Homepage, Category Landing  
**Container width:** 343px

**Primitives:**
- TextHeading (Section Title)
- TextBody (Paragraph)
- Image (borderRadius Medium 8px)
- Arrow CTA Right icon (24x24, #211E22)
- Flag (Sale, bottom-left of images)
- FavoriteButton (top-right of images)

**Props:**
```javascript
{
  title: string = "Title",
  subtitle: string = "Subtitle",
  showTitle: boolean = true,
  showSubtitle: boolean = true,
  titlePosition: "top" | "bottom" = "top",
  gridItems: ReactNode = null
}
```

**Layout:**
| Property | Value |
|---|---|
| Container Width | 343px |
| Title Section | Top or bottom position |
| Title + Arrow | Flex row, gap 2px |
| Subtitle | TextBody Paragraph |
| Grid | Flex wrap, gap 2px, borderRadius 8px, overflow hidden |
| Grid Layout | 2x2 (4 cards total) |
| Card Size | Flex 1 0 calc(50% - 1px), min-width 215px |

**Card Row Slot:**  
Accepts 4 card instances via `gridItems` prop. Default renders 2x2 image-only placeholders. In production, typically receives product images with Flag and FavoriteButton overlays.

**Usage Context:**  
2x2 image-only grid preview with title + arrow CTA. Tapping the title arrow opens ListingCollectionCondensedGridCTAOverlay (Bottom Sheet) containing full Listing Collection Grid.

---

## COMPONENT_SPEC: ListingCollectionCondensedGridCTAOverlay

**Node:** `28875:152835`  
**Type:** Molecule (Bottom Sheet)  
**Surface:** Modal overlay triggered from Condensed Grid Display  
**Container height:** 812px

**Primitives:**
- Bottom Sheet container
- Drag Indicator (40x4px, #D1D1D6, borderRadius 4px)
- TextHeading (Page Title)
- Dismiss icon (24x24, × glyph)
- (Grid content slot accepts listing cards)

**Props:**
```javascript
{
  isOpen: boolean = true,
  title: string = "Title",
  onClose: function = null,
  gridContent: ReactNode = null
}
```

**Layout:**
| Property | Value |
|---|---|
| Container | Bottom Sheet (812px height, top corners borderRadius 8px) |
| Veil | rgba(77, 74, 79, 0.5) behind sheet |
| Drag Indicator | 40x4px, #D1D1D6, borderRadius 4px, 10px vertical padding |
| Dismiss | Button/Tertiary with dismiss icon (×), 48px tap target |
| Heading | TextHeading Page (27.126px/32.55px Bold), 8px top / 24px bottom padding |
| Body Content | Listing Collection Grid (2-col, gap 16px, scrollable) |
| Max rows | 3 rows visible (6 cards), scrollable for more |

**Grid Content Slot:**  
Accepts full Listing Collection Grid via `gridContent` prop. Default renders 2-column grid of placeholder cards. In production, receives full product cards with pricing, reviews, and CTAs.

**Usage Context:**  
Bottom sheet overlay that opens when user taps the title arrow on ListingCollectionCondensedGridDisplay. Provides full-screen browsing of the collection.

---

## COMPONENT_SPEC: MediaTrayCarousel

**Node:** `2668:320209`  
**Type:** Molecule  
**Surface:** PDP, Room Scenes, Marketing content  
**Container dimensions:** 375x375px (1:1 aspect ratio)

**Primitives:**
- Image (instance swap, 375x375px slots)
- Image Stepper (dot indicators + counter)

**Props:**
```javascript
{
  imageCount: number = 4,
  images: string[] | null = null
}
```

**Layout:**
| Property | Value |
|---|---|
| Slot Size | 375 x 375px (screen width, 1:1) |
| Default Slot Count | 4 (always visible) |
| Max Slot Count | 8 (imageCount prop) |
| Layout | Flex row, horizontal scroll |
| Navigation | Swipe (native) + dot indicators |
| Dot Indicators | Bottom 12px, 6px diameter (20px when active) |
| Image Counter | Bottom-right, veil bg, "N/Total" format |
| Slot Content | Instance swap — accepts any image URL |

**Image Slot:**  
Accepts array of image URLs via `images` prop. Each slot is 375x375px. Default renders placeholder icons with labels. In production, receives product images, room scenes, or marketing content.

**Usage Context:**  
Full-width image carousel with instance swap slots. Used on PDP for product images, room scenes, lifestyle photography. Supports 4-8 images with swipe navigation and visual progress indicators.

---

## COMPONENT_SPEC: ValueProp

**Node:** `24631:8850`  
**Type:** Molecule (Sub-Component)  
**Surface:** PDP, Collection pages, Feature callouts  
**Parent:** ValuePropList

**Primitives:**
- Check icon (24x24, stroke #211E22)
- TextBody (Paragraph or Caption)

**Props:**
```javascript
{
  text: string = "Value prop text",
  size: "Paragraph" | "Caption" = "Paragraph"
}
```

**Layout:**
| Property | Paragraph | Caption |
|---|---|---|
| Layout | Flex row, gap 8px, align-items flex-start |
| Icon | Check (24x24, stroke #211E22, strokeWidth 1.5) |
| Text | TextBody, fills remaining width (flex 1 0 0) |
| Width | 305px (Paragraph), fills parent (Caption) |

**Usage Context:**  
Single checklist item. Always used within ValuePropList. Supports 2-line text maximum.

---

## COMPONENT_SPEC: ValuePropList

**Node:** `24631:8932`  
**Type:** Molecule (Composed)  
**Surface:** PDP, Collection pages, Feature callouts  
**Container width:** 343px

**Primitives:**
- TextHeading (Subsection Title: 17.5px/24.5px Bold)
- ValueProp (check icon + text)
- TextAction (underline, Paragraph or Caption)

**Props:**
```javascript
{
  title: string = "Title",
  showTitle: boolean = true,
  showLink: boolean = true,
  propCount: number = 5,
  size: "Paragraph" | "Caption" = "Paragraph",
  linkText: string = "Plain Text CTA",
  valueProps: ReactNode[] = null
}
```

**Layout:**
| Property | Paragraph | Caption |
|---|---|---|
| Container Width | 343px | 343px |
| Container Gap | 8px (title to props group) | 8px |
| Props Group Gap | 12px | 16px |
| Check-to-Text Gap | 8px | 8px |
| Max Items | 5 (2 always visible, 3 optional) | 5 |
| CTA Link Color | #211E22 (base, not primary) | #211E22 |

**Value Prop Slot:**  
Accepts array of ValueProp instances via `valueProps` prop. Default renders placeholder text. In production, receives specific benefit/feature statements.

**Usage Context:**  
Checklist-style value propositions with optional title and CTA link. Supports both Paragraph (16/24) and Caption (13/19.5) sizes. CTA link intentionally uses base color (#211E22) rather than primary purple.

---

## COMPONENT_SPEC: Sponsored

**Node:** `29701:90305`  
**Type:** Molecule (Micro-Molecule)  
**Surface:** Listing Collection headers, Listing Cards  
**Usage:** FTC disclosure label

**Primitives:**
- TextBody (Caption, locked props)

**Props:**
```javascript
{
  // No props — fully locked component
}
```

**Spec:**
| Property | Value |
|---|---|
| Font | Sofia Pro Regular 13px/19.5px |
| Color | #4D4A4F (label.baseSubtle) |
| Content | "Sponsored" (string literal) |
| Layout | Inline, no padding, no background |

**Primitive Lockdowns:**
- TextBody: `size=Caption`, `color=label.baseSubtle`, `fontStyle=Regular` — all props fully locked

**Usage Context:**  
FTC-required disclosure label. Used within:
- ListingCollectionTopHeader (below subtitle)
- ListingCollectionInlineFixedScrollHeader (bottom-positioned)
- ListingCardVertical (below shipping widget, optional via `showSponsoredText`)

Wraps TextBody primitive with all props locked. No configuration options.

---

## COMPONENT_SPEC: FAQ

**Node:** `32534:14576`  
**Type:** Molecule (Sub-Component)  
**Surface:** PDP, Help pages, Category landing  
**Parent:** FAQList

**Primitives:**
- TextHeading (Bold Body: 16px/20px Bold)
- TextBody (Paragraph: 16px/24px Regular)
- Chevron Down icon (24x24, rotates on expand)
- TextReveal (collapse/expand wrapper, iOS only)

**Props:**
```javascript
{
  question: string = "A question goes here?",
  answer: string = "Lorem ipsum dolor sit amet...",
  defaultOpen: boolean = false
}
```

**Layout:**
| Property | Value |
|---|---|
| Layout | Flex column, gap 4px, width 343px |
| Question | TextHeading Body (16px/20px Bold, #211E22) |
| Answer | TextReveal > TextBody Paragraph (16px/24px Regular, #211E22) |
| Tap Target | Full question row |
| Chevron | 24x24, chevronDown (collapsed) / rotate 180° (expanded) |
| Question-to-Answer Gap | 4px |

**Usage Context:**  
Single expandable question/answer pair. Always used within FAQList. Chevron rotates 180° on expand. TextReveal primitive handles collapse/expand animation (iOS only).

---

## COMPONENT_SPEC: FAQList

**Node:** `32534:14676`  
**Type:** Molecule (Composed)  
**Surface:** PDP, Help pages, Category landing  
**Container width:** 343px

**Primitives:**
- TextHeading (Subsection Title: 17.5px/24.5px Bold)
- FAQ (question/answer pairs)
- TextReveal (iOS only)

**Props:**
```javascript
{
  title: string = "Frequently Asked Questions",
  faqCount: number = 5,
  faqs: Array<{q: string, a: string}> = null
}
```

**Layout:**
| Property | Value |
|---|---|
| Container Width | 343px |
| Title-to-FAQs Gap | 8px |
| Between FAQs Gap | 12px |
| Question Font | Sofia Pro Bold 16px/20px, #211E22 |
| Answer Font | Sofia Pro Regular 16px/24px, #211E22 |
| List Title Font | Sofia Pro Bold 17.5px/24.5px, #211E22 |
| Min FAQs | 2 (FAQ 1+2 always visible) |
| Max FAQs | 5 (FAQ 3/4/5 togglable) |

**FAQ Slot:**  
Accepts array of FAQ data via `faqs` prop. Each entry must include `q` (question) and `a` (answer). Default provides 5 sample FAQs. First FAQ defaults to open state.

**Usage Context:**  
Expandable question/answer list. 2-5 FAQs per list. Uses TextReveal primitive for collapse/expand behavior (currently iOS only). First FAQ defaults to expanded state for discoverability.

---

## Shared Subcomponents Referenced

### Listing Card Vertical
**Node:** `20608:63917`  
Layout container for individual listing cards within carousels and grids. Contains slots for: Available Choices, Product Name, Manufacturer Name, Pricing, Review Stars, Shipping Widget, Sponsored Text, Add to Cart Button. All child slots use Batch 1 primitives (TextBody, Flag, Image, FavoriteButton, ReviewStars, Infobadge, Button).

*Not extracted in this batch — referenced as card renderer for CardRow and grid display components.*

---

## Component Composition Summary

### Header Variant Patterns
ListingCollectionCarousel supports two header variants:
1. **Top Header** (`header="Top"`) — ListingCollectionTopHeader sits above card row
2. **Inline Scroll Header** (`header="Inline Scroll"`) — ListingCollectionInlineFixedScrollHeader scrolls alongside cards

### Card Row Slots
Components that accept card renderers:
- **CardRow** — `cardRenderer` prop accepts function: `(index) => ReactNode`
- **ListingCollectionCarousel** — inherits CardRow's `cardRenderer` prop
- **ListingCollectionCondensedGridDisplay** — `gridItems` prop accepts 4 card instances
- **ListingCollectionCondensedGridCTAOverlay** — `gridContent` prop accepts full grid layout

### Image Slots
Components with instance swap image slots:
- **ListingCollectionInlineHeaderImage** — `imageUrl` prop (logo/badge)
- **MediaTrayCarousel** — `images` array prop (4-8 product images)

### Value Prop Slots
- **ValuePropList** — `valueProps` prop accepts array of ValueProp instances

### FAQ Slots
- **FAQList** — `faqs` prop accepts array of `{q: string, a: string}` objects

---

## Primitive Usage Summary

### Primitives Referenced Across Batch 3
| Primitive | Used In | Props Locked |
|---|---|---|
| **TextHeading** | TopHeader, InlineHeader, ValuePropList, FAQList, CTAOverlay | Section Title (21.88/28.44), Subsection Title (17.5/24.5), Page Title (27.126/32.55), Bold Body (16/20) |
| **TextBody** | TopHeader, InlineHeader, ValueProp, FAQ, Sponsored | Paragraph (16/24), Caption (13/19.5) |
| **TextAction** | TopHeader, InlineHeader, ValuePropList | Underlined link, Paragraph + Caption |
| **TextReveal** | FAQ (iOS only) | Collapse/expand for answers |
| **Image** | MediaTrayCarousel, CondensedGrid, InlineHeaderImage | Instance swap, 1:1 aspect, 8px radius |
| **Check icon** | ValueProp | 24x24, stroke #211E22 |
| **Chevron Down icon** | FAQ | 24x24, rotates on expand |
| **Arrow CTA Right icon** | CondensedGrid | 24x24, #211E22 |
| **Dismiss icon** | CTAOverlay | 24x24, × glyph |
| **Flag** | (Referenced in card slots) | Sale variant, corner rounding |
| **FavoriteButton** | (Referenced in card slots) | Heart icon, semi-transparent bg |
| **ReviewStars** | (Referenced in card slots) | Small 16px, non-interactive |

---

*End of Batch 3 manifest. 13 molecule components extracted. All components are production-ready with proper primitive composition, slot-based extensibility, and Homebase token adherence.*
