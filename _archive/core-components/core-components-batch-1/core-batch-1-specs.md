# Core Batch 1 — Component Specs

**Source:** Figma SF App Components Library (`jjLXa6QT9O4FD45VdekQwi`)
**Batch:** Core Molecules (composed from Homebase Primitives)
**Date:** April 2026

This document covers the core "molecule" components that compose Homebase primitives (Batch 1 atoms) into reusable UI patterns for the Wayfair iOS app. Merge into `component-contract.md` Part 2 after Batch 2 Structural Components.

---

## Core 1: Collection Heading

**Node:** `20141:1899` · **Type:** SF App Sub-Component

**Props:** `alignment` (Left | Center | Right), `hasTitle` (bool), `hasSubtitle` (bool), `hasCtaLink` (bool)

| Property | Value |
|---|---|
| Container Width | 343px (fills parent) |
| Title/Subtitle Gap | 4px |
| Heading-to-CTA Gap | 4px |
| Alignment | Controls text-align + flex alignment |

### Typography

| Element | Primitive | Font | Size/LH | Weight | Color |
|---|---|---|---|---|---|
| Title | TextHeading (Section Title) | Sofia Pro Bold | 21.88px / 28.44px | 700 | `#211E22` |
| Subtitle | TextBody (Paragraph) | Sofia Pro Regular | 16px / 24px | 400 | `#211E22` |

### CTA Slot

| Property | Value |
|---|---|
| Primitive Used | Button (Primary variation) |
| Height | 48px |
| Padding | 32px horizontal |
| Radius | 50px (pill) |
| Background | `#7B189F` |
| Label | Sofia Pro Regular, 16/24, `#FFFFFF` |

### Homebase Primitive Lockdowns

- **TextHeading:** `size=Section Title`, `alignment={alignment}` — locked to 21.88/28.44 Bold
- **TextBody:** `size=Paragraph`, `color=Label`, `alignment={alignment}` — locked to 16/24 Regular
- **Button:** `variation=Primary`, `state=Idle` — full primary CTA, no icon slots exposed

---

## Core 2: Responsive Image Card

**Node:** `1381:98374` · **Type:** SF App Sub-Component

**Props:** `textAlignment` (Left | Center | Right), `bgColor` (Default | White), `hasEyebrow` (bool), `hasTitle` (bool), `hasSubtitle` (bool)

| Property | Value |
|---|---|
| Default Width | 90px (flexible, fills carousel column) |
| Image Aspect | 1:1 (any aspect ratio supported per docs) |
| Content Gap | 4px between all text elements |
| Bottom Padding (Default bg) | 4px |
| White BG Padding | 8px all sides |
| White BG Radius | 8px (borderRadius.medium) |

### Typography

| Element | Primitive | Font | Size/LH | Weight | Color |
|---|---|---|---|---|---|
| Eyebrow | TextBody (Paragraph, Muted) | Sofia Pro Regular | 16px / 24px | 400 | `#4D4A4F` |
| Title | TextBody (Paragraph, Bold) | Sofia Pro Bold | 16px / 24px | 700 | `#211E22` |
| Subtitle | TextBody (Paragraph) | Sofia Pro Regular | 16px / 24px | 400 | `#211E22` |

### Image Slot

| Property | Value |
|---|---|
| Primitive | Image (Fixed Aspect Ratio) |
| Border Radius | 12px (borderRadius.large) |
| Aspect Ratio | 1:1 default |
| Sizing | Fill width of card |
| Overlay | 3% opacity `#211E22` (from Image primitive) |

### Homebase Primitive Lockdowns

- **Image:** `borderRadius=Large` (12px), `showOverlay=true` — aspect ratio determined by parent
- **TextBody (eyebrow):** `size=Paragraph`, `color=Muted`, `fontStyle=Regular`
- **TextBody (title):** `size=Paragraph`, `color=Label`, `fontStyle=Bold`
- **TextBody (subtitle):** `size=Paragraph`, `color=Label`, `fontStyle=Regular`

---

## Core 3: Compact Image Card

**Node:** `1381:99288` · **Type:** SF App Sub-Component

**Props:** `textAlignment` (Left | Center | Right), `bgColor` (White | Transparent), `hasTitle` (bool), `hasSubtitle` (bool)

| Property | Value |
|---|---|
| Width (Left align) | 167px |
| Width (Center/Right) | 212px |
| Layout | Horizontal (image left, text right) |
| Image-to-Text Gap | 16px |
| Text Vertical Gap | 4px |
| White BG Padding | 8px |
| White BG Radius | 8px (borderRadius.medium) |

### Image Slot

| Property | Value |
|---|---|
| Primitive | Image |
| Size | 64×64px (fixed) |
| Border Radius | 0px (borderRadius.none) |
| Aspect | 1:1 |

### Typography

| Element | Primitive | Font | Size/LH | Weight | Color |
|---|---|---|---|---|---|
| Title | TextBody (Paragraph, Bold) | Sofia Pro Bold | 16px / 24px | 700 | `#211E22` |
| Subtitle | TextBody (Paragraph) | Sofia Pro Regular | 16px / 24px | 400 | `#211E22` |

### Homebase Primitive Lockdowns

- **Image:** `borderRadius=None`, fixed 64×64 — no overlay
- **TextBody (title):** `size=Paragraph`, `color=Label`, `fontStyle=Bold`
- **TextBody (subtitle):** `size=Paragraph`, `color=Label`, `fontStyle=Regular`

---

## Core 4: Collection Carousel (Sub-Component)

**Node:** `28813:20938` · **Type:** SF App Sub-Component

**Props:** `cardCount` (number of ResponsiveImageCards)

| Property | Value |
|---|---|
| Layout | Horizontal scroll |
| Card Gap | 16px (spacing.2000) |
| Container Width | Fills parent |
| Overflow | Hidden with scroll |
| Card Child | ResponsiveImageCard (hasEyebrow=false default) |

### Homebase Primitive Lockdowns

- **Carousel:** `spacingSize=Large` (16px gap), `paddingLead=true` (16px)
- **ResponsiveImageCard:** standard props, eyebrow typically hidden in carousel context

---

## Core 5: Collection Grid (Sub-Component)

**Node:** `1381:100713` · **Type:** SF App Sub-Component

**Props:** `cardCount` (number of ResponsiveImageCards)

| Property | Value |
|---|---|
| Layout | 2-column CSS grid |
| Gap | 12px (spacing.1500) |
| Container Width | 343px (fills parent) |
| Card Child | ResponsiveImageCard (hasEyebrow=false default) |

### Homebase Primitive Lockdowns

- **ResponsiveImageCard:** fills grid cell, eyebrow typically hidden

---

## Core 6: Collection (Composed)

**Node:** `1381:102248` · **Type:** SF App Component

**Props:** `layout` (Carousel | Grid), `hasHeading` (bool), plus all CollectionHeading props

| Property | Value |
|---|---|
| Container Width | 343px (fills parent) |
| Heading-to-Content Gap | 8px (spacing.1000) |
| Sub-components | CollectionHeading + (CollectionCarousel OR CollectionGrid) |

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

---

## Core 7: Collection Callout

**Node:** `5287:188458` · **Type:** SF App Component

**Props:** `orientation` (Vertical | Horizontal Middle | Horizontal Top), `hasIllustration` (bool), `heading` (bool), `subtitle` (bool), `link` (bool), `infoIcon` (bool), `illustration` (ReactNode, instance swap)

| Property | Value |
|---|---|
| Vertical Width | 150px |
| Horizontal Width | 230px |
| Illustration Size | 64×64px |
| Illustration-to-Content Gap | 16px (spacing.2000) |
| Heading-to-Subtitle Gap | 4px (spacing.500) |
| Text Block-to-Link Gap | 12px (spacing.1500) |
| Link-to-Icon Gap | 12px (spacing.1500) |

### Typography

| Element | Primitive | Font | Size/LH | Weight | Color |
|---|---|---|---|---|---|
| Heading | TextHeading (Subsection Title) | Sofia Pro Bold | 17.5px / 24.5px | 700 | `#211E22` |
| Subtitle | TextBody (Paragraph) | Sofia Pro Regular | 16px / 24px | 400 | `#211E22` |
| Link | TextLink | Sofia Pro Regular | 16px / 20px | 400 | `#7B189F` underline |

### Icon Slot

| Property | Value |
|---|---|
| Icon | Information (from homebase-icons.js) |
| Size | 24×24px |
| Color | `#4D4A4F` |
| Stroke Width | 1.5px |

### Illustration Slot

| Property | Value |
|---|---|
| Type | Instance swap (WF Accent Illustration) |
| Default | Generic Placeholder (64px circle) |
| Customization | Replace via instance swap in Figma |

### Homebase Primitive Lockdowns

- **TextHeading:** `size=Subsection Title` (17.5/24.5 Bold)
- **TextBody:** `size=Paragraph`, `color=Label`
- **TextLink:** unlabeled primitive, `color=Primary` (#7B189F), `textDecoration=underline`
- **Icon (Information):** `property1=Default`, fixed 24×24, `#4D4A4F`
- **Illustration:** slot accepts any WF Accent Illustration instance

---

## Core 8: Editorial Media (Sub-Component)

**Node:** `24442:4744` · **Type:** SF Web Sub-Component

**Props:** `type` (Image | Video — Image only in scope)

| Property | Value |
|---|---|
| Container | Fills parent width |
| Image Primitive | Image with `borderRadius=Medium` (8px) |
| Aspect Ratio | Determined by parent context |
| Image Fit | `object-fit: cover` |

### Homebase Primitive Lockdowns

- **Image:** `borderRadius=Medium` (8px), `showOverlay=false`

---

## Core 9: Editorial Text (Sub-Component)

**Node:** `24442:4750` · **Type:** SF Web Sub-Component

**Props:** `eyebrowTitle` (string), `title` (string), `subtitle` (string), `ctaText` (string), `centered` (bool, mobile only)

| Property | Value |
|---|---|
| Max Width | 382px |
| Text Block Gap (desktop) | 16px |
| Title-to-Subtitle Gap (desktop) | 8px |
| Text-to-CTA Gap (desktop) | 24px |
| Text-to-CTA Gap (mobile) | 4px |

### Typography

| Element | Primitive | Desktop | Mobile | Color |
|---|---|---|---|---|
| Eyebrow | TextBody (Paragraph, Muted) | 16px / 24px Regular | 16px / 24px Regular | `#4D4A4F` |
| Title | TextHeading | 25px / 36px Bold | 21.88px / 28.44px Bold | `#211E22` |
| Subtitle | TextBody (Paragraph) | 16px / 24px Regular | 16px / 24px Regular | `#211E22` |
| CTA Button | Button (Primary) | Standard primary | Standard primary | `#7B189F` bg, `#FFFFFF` text |

### Homebase Primitive Lockdowns

- **TextBody (eyebrow):** `size=Paragraph`, `color=Muted`, locked to Regular
- **TextHeading (title):** desktop uses custom 25/36 size; mobile uses `size=Section Title` (21.88/28.44)
- **TextBody (subtitle):** `size=Paragraph`, `color=Label`
- **Button (CTA):** `variation=Primary`, `state=Idle`

---

## Core 10: Editorial (Composed)

**Node:** `24442:4825` · **Type:** SF App/Web Component

**Props:** `device` (≤959 | ≥960), `mediaPosition` (Top mobile only | Left-side | Right-side), `mediaRatio` (1/2 | 2/3 | 3/4 | Mobile), `wrapper` (Default | Full Bleed)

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

### Responsive Behavior

- Mobile: `mediaPosition=Top` only; media stacks above text, text centered
- Desktop: `mediaPosition=Left|Right`; side-by-side layout
- Full Bleed removes margin on the media side

---

## Core 11: Customer Photos Carousel

**Node:** `12586:78938` · **Type:** SF App Component

**Props:** `showImage6` (bool), `showImage7` (bool), `showImage8` (bool), `showImage9` (bool)

| Property | Value |
|---|---|
| Image Size | 148×148px (fixed) |
| Image Radius | 0px (borderRadius.none) |
| Gap | 8px (spacing.1000) |
| Layout | Horizontal scroll |
| Default Count | 5 images (4 visible + peek) |
| Max Count | 9 images (toggle 6–9) |

### Homebase Primitive Lockdowns

- **Image:** `borderRadius=None`, 148×148 fixed, `showOverlay=false`
- Uses **Carousel** primitive pattern with `spacingSize=Small` (8px gap)

### Composition Structure

```
CustomerPhotosCarousel
└── Image × 5-9
    └── Image (borderRadius=None, 148×148)
```

---

## Core 12: Testimonial (Sub-Component)

**Node:** `24631:7765` · **Type:** Base Sub-Component

**Props:** `quoteText` (string), `customerName` (string)

| Property | Value |
|---|---|
| Container Width | 328px |
| Quote-to-Name Gap | 4px (spacing.500) |

### Typography

| Element | Primitive | Font | Size/LH | Weight | Style | Color |
|---|---|---|---|---|---|---|
| Quote | TextBody (Paragraph) | Sofia Pro Regular | 16px / 24px | 400 | Normal | `#211E22` |
| Customer Name | TextBody (Caption, Italic) | Sofia Pro Regular Italic | 13px / 19.5px | 400 | Italic | `#211E22` |

### Homebase Primitive Lockdowns

- **TextBody (quote):** `size=Paragraph`, `color=Label`, `fontStyle=Regular`
- **TextBody (name):** `size=Caption`, `color=Label`, `fontStyle=Italic`

---

## Core 13: Testimonial List (Composed)

**Node:** `24631:7791` · **Type:** SF App Component

**Props:** `hasTitle` (bool), `hasTestimonial2-5` (bool × 4)

| Property | Value |
|---|---|
| Container Width | 328px |
| Title-to-List Gap | 8px (spacing.1000) |
| Testimonial-to-Testimonial Gap | 12px (spacing.1500) |
| Testimonial Count | 1–5 (testimonial 1 always shown, 2–5 toggleable) |

### Title

| Property | Value |
|---|---|
| Primitive | TextHeading |
| Font | Sofia Pro Bold, 20px / 28.8px |
| Weight | 700 |
| Color | `#211E22` |

Note: This heading uses a size (20/28.8) that doesn't match the standard TextHeading sizes (27.126, 21.88, 17.5). This appears to be a desktop-specific variant or custom override. For mobile app use, map to Subsection Title (17.5/24.5) or use as-is.

### Composition Structure

```
TestimonialList
├── TextHeading (title, optional)
└── Testimonial × 1-5
    ├── TextBody (quote, Paragraph)
    └── TextBody (name, Caption Italic)
```

### Homebase Primitive Lockdowns

- **TextHeading:** custom 20/28.8 Bold (closest to Subsection Title)
- **Testimonial:** composed sub-component, see Core 12

---

## Token Cross-Reference

All components in this batch use the following shared tokens:

| Token | Value | Components Using |
|---|---|---|
| `label.base` | `#211E22` | All (primary text) |
| `label.baseSubtle` | `#4D4A4F` | Eyebrows, info icon, subtitle (Editorial) |
| `label.primary` | `#7B189F` | Links, CTA button text on secondary |
| `label.inverse` | `#FFFFFF` | Button text on primary fills |
| `brand.primary` | `#7B189F` | CTA backgrounds, link color |
| `spacing.500` | `4px` | Text stacking gaps |
| `spacing.1000` | `8px` | Carousel image gap, heading-content gap |
| `spacing.1500` | `12px` | Grid gap, link-icon gap, testimonial gap |
| `spacing.2000` | `16px` | Carousel card gap, illustration-text gap |
| `borderRadius.medium` | `8px` | Editorial images, white card backgrounds |
| `borderRadius.large` | `12px` | Collection image cards |
| `borderRadius.button` | `50px` | CTA buttons |
