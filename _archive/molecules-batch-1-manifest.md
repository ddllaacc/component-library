# Molecules Batch 1 — Component Manifest

**Source:** Figma SF App Components Library (`jjLXa6QT9O4FD45VdekQwi`)  
**Type:** Molecule Components (composed from Homebase Primitives)  
**Date:** April 2026  
**File:** `molecules-batch-1-components.jsx`

This batch contains 13 molecule components that compose Homebase primitives into reusable UI patterns for the Wayfair iOS app.

---

## Components Overview

| # | Component | Type | Node | Composition Level |
|---|-----------|------|------|-------------------|
| 1 | CollectionHeading | Sub-Component | 20141:1899 | Molecule |
| 2 | ResponsiveImageCard | Sub-Component | 1381:98374 | Molecule |
| 3 | CompactImageCard | Sub-Component | 1381:99288 | Molecule |
| 4 | CollectionCarousel | Sub-Component | 28813:20938 | Molecule Container |
| 5 | CollectionGrid | Sub-Component | 1381:100713 | Molecule Container |
| 6 | Collection | **Composed Root** | 1381:102248 | Organism |
| 7 | CollectionCallout | Component | 5287:188458 | Molecule |
| 8 | EditorialMedia | Sub-Component | 24442:4744 | Molecule |
| 9 | EditorialText | Sub-Component | 24442:4750 | Molecule |
| 10 | Editorial | **Composed Root** | 24442:4825 | Organism |
| 11 | CustomerPhotosCarousel | Component | 12586:78938 | Molecule |
| 12 | Testimonial | Sub-Component | 24631:7765 | Molecule |
| 13 | TestimonialList | **Composed Root** | 24631:7791 | Organism |

---

## 1. CollectionHeading

**Type:** SF App Sub-Component · **Node:** `20141:1899`

### Primitives Used

```javascript
{
  TextHeading: { size: "Section Title", weight: "Bold", note: "21.88/28.44 title" },
  TextBody: { size: "Paragraph", color: "Label", note: "16/24 subtitle" },
  Button: { variation: "Primary", state: "Idle", note: "CTA slot, 48px height, pill radius" },
}
```

### Variants

- **alignment:** Left | Center | Right
- **hasTitle:** true | false
- **hasSubtitle:** true | false
- **hasCtaLink:** true | false

### Slots

- `title` — Section title text
- `subtitle` — Optional subtitle text
- `ctaButton` — Optional primary CTA button

### Key Tokens

- `label.base` #211E22 (title, subtitle)
- `brand.primary` #7B189F (CTA bg)
- `label.inverse` #FFFFFF (CTA text)
- `spacing.500` 4px (title/subtitle gap, heading/CTA gap)
- `radius.button` 50px (CTA pill)

### Layout

- Container width: 343px (fills parent)
- Title/Subtitle gap: 4px
- Heading-to-CTA gap: 4px
- Alignment controls text-align + flex alignment

### Notes

Section header for Collection components. Text alignment propagates to all text elements. CTA button optional.

---

## 2. ResponsiveImageCard

**Type:** SF App Sub-Component · **Node:** `1381:98374`

### Primitives Used

```javascript
{
  Image: { borderRadius: "Large", aspect: "1:1", note: "12px radius, fills card width (90px or 74px if White bg)" },
  TextBody_Eyebrow: { size: "Paragraph", color: "Muted", fontStyle: "Regular", note: "16/24 #4D4A4F" },
  TextBody_Title: { size: "Paragraph", color: "Label", fontStyle: "Bold", note: "16/24 Bold #211E22" },
  TextBody_Subtitle: { size: "Paragraph", color: "Label", fontStyle: "Regular", note: "16/24 #211E22" },
}
```

### Variants

- **textAlignment:** Left | Center | Right
- **bgColor:** Default | White
- **hasEyebrow:** true | false
- **hasTitle:** true | false
- **hasSubtitle:** true | false

### Slots

- `image` — 1:1 aspect ratio image (any aspect supported)
- `eyebrow` — Optional muted label above title
- `title` — Bold primary text
- `subtitle` — Regular body text

### Key Tokens

- `label.base` #211E22 (title, subtitle)
- `label.baseSubtle` #4D4A4F (eyebrow)
- `background.base` #FFFFFF (White bg variant)
- `spacing.500` 4px (text stacking gap)
- `radius.medium` 8px (White bg container)
- `radius.large` 12px (image corners)

### Layout

- Default width: 90px (flexible, fills carousel column)
- Image aspect: 1:1 (any aspect ratio supported per docs)
- Content gap: 4px between all text elements
- Bottom padding (Default bg): 4px
- White BG padding: 8px all sides
- White BG radius: 8px

### Notes

Flexible image card for carousels/grids. Default width 90px. White bg adds 8px padding + 8px radius. Eyebrow typically hidden in carousel contexts.

---

## 3. CompactImageCard

**Type:** SF App Sub-Component · **Node:** `1381:99288`

### Primitives Used

```javascript
{
  Image: { borderRadius: "None", size: "64×64px", note: "Fixed square, no rounding, no overlay" },
  TextBody_Title: { size: "Paragraph", color: "Label", fontStyle: "Bold", note: "16/24 Bold #211E22" },
  TextBody_Subtitle: { size: "Paragraph", color: "Label", fontStyle: "Regular", note: "16/24 #211E22" },
}
```

### Variants

- **textAlignment:** Left | Center | Right
- **bgColor:** White | Transparent
- **hasTitle:** true | false
- **hasSubtitle:** true | false

### Slots

- `image` — 64×64px fixed square image
- `title` — Bold primary text
- `subtitle` — Regular body text

### Key Tokens

- `label.base` #211E22 (title, subtitle)
- `background.base` #FFFFFF (White bg variant)
- `spacing.500` 4px (text stacking gap)
- `spacing.2000` 16px (image-to-text gap)
- `radius.medium` 8px (White bg container)

### Layout

- Width (Left align): 167px
- Width (Center/Right): 212px
- Layout: Horizontal (image left, text right)
- Image-to-Text gap: 16px
- Text vertical gap: 4px
- White BG padding: 8px
- White BG radius: 8px

### Notes

Horizontal layout card: image left, text right. Width 167px (Left align) or 212px (Center/Right). White bg adds 8px padding.

---

## 4. CollectionCarousel

**Type:** SF App Sub-Component · **Node:** `28813:20938`

### Primitives Used

```javascript
{
  Carousel: { spacingSize: "Large", paddingLead: "16px", note: "Horizontal scroll container" },
  ResponsiveImageCard: { hasEyebrow: "false", note: "Eyebrow typically hidden in carousel" },
}
```

### Variants

- **cardCount:** number (default 4)

### Slots

- `cards` — ResponsiveImageCard × N

### Key Tokens

- `spacing.2000` 16px (card gap)

### Layout

- Layout: Horizontal scroll
- Card gap: 16px
- Container width: Fills parent
- Overflow: Hidden with scroll
- Card child: ResponsiveImageCard (hasEyebrow=false default)

### Notes

Horizontal scrolling container for ResponsiveImageCards. 16px gap between cards. Fills parent width (343px).

---

## 5. CollectionGrid

**Type:** SF App Sub-Component · **Node:** `1381:100713`

### Primitives Used

```javascript
{
  ResponsiveImageCard: { hasEyebrow: "false", note: "Eyebrow typically hidden in grid. Cards fill grid cells." },
}
```

### Variants

- **cardCount:** number (default 4)

### Slots

- `cards` — ResponsiveImageCard × N

### Key Tokens

- `spacing.1500` 12px (grid gap)

### Layout

- Layout: 2-column CSS grid
- Gap: 12px
- Container width: 343px (fills parent)
- Card child: ResponsiveImageCard (hasEyebrow=false default)

### Notes

2-column CSS grid for ResponsiveImageCards. 12px gap. 343px container width.

---

## 6. Collection (Composed Root)

**Type:** SF App Component (Composed) · **Node:** `1381:102248`

### Primitives Used

```javascript
{
  CollectionHeading: { alignment: "Left", note: "Optional section header" },
  CollectionCarousel: { note: "Horizontal scroll layout" },
  CollectionGrid: { note: "2-column grid layout" },
  ResponsiveImageCard: { note: "Card children in carousel/grid" },
}
```

### Composition Structure

```
Collection
├── CollectionHeading (optional)
│   ├── TextHeading (Section Title)
│   ├── TextBody (Paragraph subtitle)
│   └── Button (Primary CTA, optional)
└── CollectionCarousel OR CollectionGrid
    └── ResponsiveImageCard × N
        ├── Image (Fixed Aspect Ratio, borderRadius=Large)
        ├── TextBody (eyebrow, optional)
        ├── TextBody (title, Bold)
        └── TextBody (subtitle)
```

### Variants

- **layout:** Carousel | Grid
- **hasHeading:** true | false

### Slots

- `heading` — CollectionHeading (optional)
- `content` — CollectionCarousel or CollectionGrid

### Key Tokens

- `spacing.1000` 8px (heading-to-content gap)
- `spacing.1500` 12px (grid gap)
- `spacing.2000` 16px (carousel gap)

### Layout

- Container width: 343px (fills parent)
- Heading-to-Content gap: 8px
- Sub-components: CollectionHeading + (CollectionCarousel OR CollectionGrid)

### Notes

Composed root component: heading + carousel or grid. 343px width. 8px gap between heading and content.

---

## 7. CollectionCallout

**Type:** SF App Component · **Node:** `5287:188458`

### Primitives Used

```javascript
{
  TextHeading: { size: "Subsection Title", weight: "Bold", note: "17.5/24.5 heading" },
  TextBody: { size: "Paragraph", color: "Label", note: "16/24 subtitle" },
  TextLink: { color: "Primary", textDecoration: "underline", note: "16/20 #7B189F link" },
  Icon_Information: { size: "24×24", color: "#4D4A4F", note: "Information icon, 1.5px stroke" },
  WF_Accent_Illustration: { size: "64×64", note: "Instance swap slot for Wayfair accent illustrations" },
}
```

### Variants

- **orientation:** Vertical | Horizontal Middle | Horizontal Top
- **hasIllustration:** true | false
- **heading:** true | false
- **subtitle:** true | false
- **link:** true | false
- **infoIcon:** true | false

### Slots

- `illustration` — 64×64px WF Accent Illustration (instance swap)
- `heading` — Subsection Title text
- `subtitle` — Paragraph body text
- `link` — Primary colored link text
- `infoIcon` — Information icon

### Key Tokens

- `label.base` #211E22 (heading, subtitle)
- `label.baseSubtle` #4D4A4F (info icon)
- `label.primary` #7B189F (link color)
- `spacing.500` 4px (heading/subtitle gap)
- `spacing.1500` 12px (text-to-link gap, link-to-icon gap)
- `spacing.2000` 16px (illustration-to-text gap)

### Layout

- Vertical width: 150px
- Horizontal width: 230px
- Illustration size: 64×64px
- Illustration-to-Content gap: 16px
- Heading-to-Subtitle gap: 4px
- Text Block-to-Link gap: 12px
- Link-to-Icon gap: 12px

### Notes

Callout card with illustration, heading, subtitle, link, and info icon. Vertical (150px) or Horizontal (230px) layouts. Horizontal supports Middle or Top alignment.

---

## 8. EditorialMedia

**Type:** SF Web Sub-Component · **Node:** `24442:4744`

### Primitives Used

```javascript
{
  Image: { borderRadius: "Medium", fit: "cover", note: "8px radius, no overlay, fills container" },
}
```

### Variants

- **type:** Image | Video (Image only in scope)
- **width:** number (determined by parent)
- **height:** number (determined by parent)

### Slots

- `media` — Image with 8px radius

### Key Tokens

- `radius.medium` 8px (image corners)

### Layout

- Container: Fills parent width
- Image primitive: Image with borderRadius=Medium (8px)
- Aspect ratio: Determined by parent context
- Image fit: object-fit: cover

### Notes

Media container for Editorial component. Image-only (video out of scope). Aspect ratio determined by parent context.

---

## 9. EditorialText

**Type:** SF Web Sub-Component · **Node:** `24442:4750`

### Primitives Used

```javascript
{
  TextBody_Eyebrow: { size: "Paragraph", color: "Muted", note: "16/24 #4D4A4F eyebrow" },
  TextHeading_Title: { size: "Section Title", weight: "Bold", note: "21.88/28.44 mobile (25/36 desktop custom)" },
  TextBody_Subtitle: { size: "Paragraph", color: "Label", note: "16/24 #211E22 subtitle" },
  Button_CTA: { variation: "Primary", state: "Idle", note: "48px height, pill, primary fill" },
}
```

### Variants

- **centered:** true | false

### Slots

- `eyebrow` — Muted paragraph text
- `title` — Section title heading (21.88/28.44 mobile, 25/36 desktop)
- `subtitle` — Paragraph body text
- `cta` — Primary button

### Key Tokens

- `label.base` #211E22 (title, subtitle)
- `label.baseSubtle` #4D4A4F (eyebrow)
- `label.inverse` #FFFFFF (CTA text)
- `brand.primary` #7B189F (CTA bg)
- `spacing.500` 4px (mobile text gaps)
- `radius.button` 50px (CTA pill)

### Layout

- Max width: 382px
- Text block gap (desktop): 16px
- Title-to-Subtitle gap (desktop): 8px
- Text-to-CTA gap (desktop): 24px
- Text-to-CTA gap (mobile): 4px

### Notes

Text block for Editorial: eyebrow + title + subtitle + CTA. Max width 382px. Mobile: centered, 4px gaps. Desktop: left-aligned, 24px text-to-CTA gap, 16px text block gap.

---

## 10. Editorial (Composed Root)

**Type:** SF App/Web Component (Composed) · **Node:** `24442:4825`

### Primitives Used

```javascript
{
  EditorialMedia: { note: "Image container, 8px radius" },
  EditorialText: { centered: "true (mobile), false (desktop)", note: "Text block with CTA" },
  Image: { borderRadius: "Medium", note: "Media slot image" },
  TextBody: { note: "Eyebrow (Muted) + Subtitle (Label)" },
  TextHeading: { note: "Title (Section Title mobile, custom 25/36 desktop)" },
  Button: { variation: "Primary", note: "CTA button" },
}
```

### Composition Structure

```
Editorial
├── EditorialMedia
│   └── Image (borderRadius=Medium)
└── EditorialText
    ├── TextBody (eyebrow, Muted)
    ├── TextHeading (title)
    ├── TextBody (subtitle)
    └── Button (Primary CTA)
```

### Variants

- **device:** ≤959 (mobile) | ≥960 (desktop)
- **mediaPosition:** Top (mobile only) | Left-side | Right-side
- **mediaRatio:** 1/2 | 2/3 | 3/4 | Mobile
- **wrapper:** Default | Full Bleed

### Slots

- `media` — EditorialMedia (image with 8px radius)
- `text` — EditorialText (eyebrow + title + subtitle + CTA)

### Key Tokens

- `radius.medium` 8px (media corners)
- `spacing.1000` 8px (mobile top padding after media)

### Layout

| Property | Mobile (≤959) | Desktop (≥960) |
|---|---|---|
| Default Width | 375px | 1440px |
| Min Width | 320px | 960px |
| Max Width | 959px | 1780px |
| Default Margin | 11.25px | 72px |
| Full Bleed Margin | 0px | 0px (one side) |

### Media Ratios (Desktop)

| Ratio | Media Width (Default 1296px content) |
|---|---|
| 1/2 | 648px |
| 2/3 | 864px |
| 3/4 | 972px |

### Responsive Behavior

- **Mobile:** mediaPosition=Top only; media stacks above text, text centered
- **Desktop:** mediaPosition=Left|Right; side-by-side layout
- **Full Bleed:** removes margin on the media side

### Notes

Responsive editorial layout. Mobile (≤959): media top, text centered, 375px default width. Desktop (≥960): side-by-side, 1440px default width. Media ratios 1/2, 2/3, 3/4 control media width. Full Bleed removes margin on media side.

---

## 11. CustomerPhotosCarousel

**Type:** SF App Component · **Node:** `12586:78938`

### Primitives Used

```javascript
{
  Image: { borderRadius: "None", size: "148×148", note: "Fixed square, no rounding, no overlay" },
  Carousel: { spacingSize: "Small", gap: "8px", note: "Horizontal scroll container" },
}
```

### Variants

- **imageCount:** number (default 5, max 9)
- **showImage6:** true | false
- **showImage7:** true | false
- **showImage8:** true | false
- **showImage9:** true | false

### Slots

- `images` — Image × 5-9 (148×148px each)

### Key Tokens

- `spacing.1000` 8px (image gap)

### Layout

- Image size: 148×148px (fixed)
- Image radius: 0px (borderRadius.none)
- Gap: 8px
- Layout: Horizontal scroll
- Default count: 5 images (4 visible + peek)
- Max count: 9 images (toggle 6–9)

### Notes

Horizontal scrolling customer photos. 148×148px fixed square images, 0px radius. 8px gap. Default 5 images (4 visible + peek). Toggleable images 6–9 for up to 9 total.

---

## 12. Testimonial

**Type:** Base Sub-Component · **Node:** `24631:7765`

### Primitives Used

```javascript
{
  TextBody_Quote: { size: "Paragraph", color: "Label", fontStyle: "Regular", note: "16/24 quote text" },
  TextBody_Name: { size: "Caption", color: "Label", fontStyle: "Italic", note: "13/19.5 customer name" },
}
```

### Variants

- (No boolean variants, accepts string props)

### Slots

- `quoteText` — Customer quote text (string)
- `customerName` — Customer name (string)

### Key Tokens

- `label.base` #211E22 (quote, name)
- `spacing.500` 4px (quote-to-name gap)

### Layout

- Container width: 328px
- Quote-to-Name gap: 4px

### Notes

Single testimonial: quote + customer name. 328px width. Quote ~4 lines max recommended.

---

## 13. TestimonialList (Composed Root)

**Type:** SF App Component (Composed) · **Node:** `24631:7791`

### Primitives Used

```javascript
{
  TextHeading_Title: { size: "20/28.8", weight: "Bold", note: "Custom subsection size (closest to Subsection Title)" },
  Testimonial: { note: "Sub-component, see Testimonial.SPEC" },
  TextBody_Quote: { size: "Paragraph", note: "16/24 quote (via Testimonial)" },
  TextBody_Name: { size: "Caption", fontStyle: "Italic", note: "13/19.5 name (via Testimonial)" },
}
```

### Composition Structure

```
TestimonialList
├── TextHeading (title, optional)
└── Testimonial × 1-5
    ├── TextBody (quote, Paragraph)
    └── TextBody (name, Caption Italic)
```

### Variants

- **hasTitle:** true | false
- **testimonialCount:** number (1-5, default 3)
- **hasTestimonial2:** true | false
- **hasTestimonial3:** true | false
- **hasTestimonial4:** true | false
- **hasTestimonial5:** true | false

### Slots

- `title` — Optional heading
- `testimonials` — Testimonial × 1-5

### Key Tokens

- `label.base` #211E22 (title, quotes, names)
- `spacing.500` 4px (quote-to-name gap within testimonial)
- `spacing.1000` 8px (title-to-list gap)
- `spacing.1500` 12px (testimonial-to-testimonial gap)

### Layout

- Container width: 328px
- Title-to-List gap: 8px
- Testimonial-to-Testimonial gap: 12px
- Testimonial count: 1–5 (testimonial 1 always shown, 2–5 toggleable)

### Notes

Testimonial list with optional title. 328px width. Testimonial 1 always shown, 2–5 toggleable. 12px gap between testimonials. Title uses custom 20/28.8 Bold (not a standard TextHeading size).

---

## Token Cross-Reference

All components in this batch use the following shared tokens:

| Token | Value | Components Using |
|---|---|---|
| `label.base` | #211E22 | All (primary text) |
| `label.baseSubtle` | #4D4A4F | Eyebrows, info icon, subtitle (Editorial) |
| `label.primary` | #7B189F | Links, CTA button text on secondary |
| `label.inverse` | #FFFFFF | Button text on primary fills |
| `brand.primary` | #7B189F | CTA backgrounds, link color |
| `spacing.500` | 4px | Text stacking gaps |
| `spacing.1000` | 8px | Carousel image gap, heading-content gap |
| `spacing.1500` | 12px | Grid gap, link-icon gap, testimonial gap |
| `spacing.2000` | 16px | Carousel card gap, illustration-text gap |
| `borderRadius.medium` | 8px | Editorial images, white card backgrounds |
| `borderRadius.large` | 12px | Collection image cards |
| `borderRadius.button` | 50px | CTA buttons |

---

## Composition Hierarchies

### Collection Family

```
Collection (organism)
├── CollectionHeading (molecule)
│   ├── TextHeading primitive
│   ├── TextBody primitive
│   └── Button primitive
└── CollectionCarousel OR CollectionGrid (molecule container)
    └── ResponsiveImageCard × N (molecule)
        ├── Image primitive
        ├── TextBody primitive (eyebrow)
        ├── TextBody primitive (title)
        └── TextBody primitive (subtitle)
```

### Editorial Family

```
Editorial (organism)
├── EditorialMedia (molecule)
│   └── Image primitive
└── EditorialText (molecule)
    ├── TextBody primitive (eyebrow)
    ├── TextHeading primitive (title)
    ├── TextBody primitive (subtitle)
    └── Button primitive (CTA)
```

### Testimonial Family

```
TestimonialList (organism)
├── TextHeading primitive (title)
└── Testimonial × 1-5 (molecule)
    ├── TextBody primitive (quote)
    └── TextBody primitive (name, italic)
```

### Standalone Molecules

- **CollectionCallout** — TextHeading + TextBody + TextLink + Icon + Illustration slot
- **CustomerPhotosCarousel** — Image primitive × 5-9 in horizontal scroll
- **CompactImageCard** — Image + TextBody (horizontal layout)

---

## Import Usage

```javascript
import {
  // Composed Roots (Organisms)
  Collection,
  Editorial,
  TestimonialList,
  
  // Sub-Components (Molecules)
  CollectionHeading,
  ResponsiveImageCard,
  CompactImageCard,
  CollectionCarousel,
  CollectionGrid,
  CollectionCallout,
  EditorialMedia,
  EditorialText,
  CustomerPhotosCarousel,
  Testimonial,
  
  // Utilities
  tokens as T,
  ICONS,
  Icon,
  PlaceholderImg,
  PlaceholderIllustration,
} from "./molecules-batch-1-components.jsx";
```

---

## Primitives Summary

**Most Frequently Used Primitives:**

1. **TextBody** (Paragraph, Bold, Muted, Caption, Italic) — 13/13 components
2. **Image** (Large, Medium, None radius) — 9/13 components
3. **TextHeading** (Section Title, Subsection Title) — 7/13 components
4. **Button** (Primary variation) — 3/13 components
5. **TextLink** — 1/13 component
6. **Icon** (Information) — 1/13 component
7. **Carousel** (layout primitive) — 2/13 components

**Key Primitive Lockdowns:**

- **Image borderRadius variants:** Large (12px), Medium (8px), None (0px)
- **TextBody size variants:** Paragraph (16/24), Caption (13/19.5)
- **TextBody color variants:** Label (#211E22), Muted (#4D4A4F)
- **TextBody fontStyle variants:** Regular, Bold, Italic
- **TextHeading size variants:** Section Title (21.88/28.44), Subsection Title (17.5/24.5), Custom (20/28.8)
- **Button variation:** Primary (all CTA slots)

---

## File Stats

- **Total Components:** 13
- **Composed Roots (Organisms):** 3 (Collection, Editorial, TestimonialList)
- **Sub-Components (Molecules):** 10
- **Lines of Code:** ~820
- **Shared Tokens:** 40+ design tokens
- **Inlined Icons:** 2 (information, chevronRightIOS)
- **Placeholder Utilities:** 2 (PlaceholderImg, PlaceholderIllustration)

---

**End of Manifest**
