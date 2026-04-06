# Primitives Batch 1 — Component Manifest

Extracted from Figma HB V2 App Components  
Font: Sofia Pro (Poppins fallback for prototyping)  
Components: 7

---

## Chip

**Description:** Dismissible filter chip with × icon

**Props:**

| Prop | Type | Default | Values |
|------|------|---------|--------|
| `label` | string | `"Label"` | Any text |
| `state` | string | `"idle"` | `"idle"` \| `"active"` \| `"disabled"` |

**Usage:**
```jsx
<Chip label="Sectionals" state="idle" />
<Chip label="Sofas" state="active" />
<Chip label="Chairs" state="disabled" />
```

**Notes:** Asymmetric padding (12px left, 2px right). Always includes × dismiss icon at 24×24px. 1px border with 100px border radius (pill shape).

---

## Flag

**Description:** Badge overlay for product images with single-corner rounding

**Props:**

| Prop | Type | Default | Values |
|------|------|---------|--------|
| `label` | string | `"Label"` | Any text |
| `variant` | string | `"default"` | `"default"` \| `"primary"` \| `"sale"` \| `"blur"` \| `"custom"` |
| `corner` | string | `"tr"` | `"tr"` (top right) \| `"tl"` (top left) \| `"br"` (bottom right) \| `"bl"` (bottom left) |

**Usage:**
```jsx
<Flag label="5 Days of Deals" variant="primary" corner="tr" />
<Flag label="Sale" variant="sale" corner="tl" />
<Flag label="New" variant="blur" corner="br" />
```

**Notes:** Single-corner rounding (4px) sits flush against image edges. Blur variant is iOS-specific with `backdrop-blur: 5px`. All text is white (label.inverse).

---

## ReviewStars

**Description:** 5-star rating display with optional count label

**Props:**

| Prop | Type | Default | Values |
|------|------|---------|--------|
| `rating` | number | `3.5` | 0–5 (supports half stars) |
| `size` | string | `"small"` | `"small"` (16×16) \| `"large"` (32×32) |
| `color` | string | `"black"` | `"black"` (non-interactive) \| `"primary"` (interactive purple) |
| `showCount` | boolean | `true` | `true` \| `false` |
| `count` | string | `"121"` | Any text (review count or rating number) |

**Usage:**
```jsx
<ReviewStars rating={4.5} size="small" color="black" count="861" />
<ReviewStars rating={3} size="small" color="primary" count="42" />
<ReviewStars rating={4.1} size="large" color="black" count="4.1" />
```

**Notes:** Stars use 4px gap between them. Half-stars use clip path for left-half fill. Large size displays count at 27.126px/bold. Non-interactive uses black, interactive uses primary purple. 48×48px tap target when interactive.

---

## Infobadge

**Description:** Status or category badge with semantic color variations

**Props:**

| Prop | Type | Default | Values |
|------|------|---------|--------|
| `label` | string | `"Label"` | Any text |
| `variation` | string | `"primary"` | `"primary"` \| `"neutral"` \| `"negative"` \| `"positive"` \| `"warning"` \| `"sale"` |
| `emphasis` | string | `"subtle"` | `"subtle"` (light bg, dark text) \| `"prominent"` (dark bg, white text) |

**Usage:**
```jsx
<Infobadge label="On Sale" variation="sale" emphasis="prominent" />
<Infobadge label="Best Seller" variation="primary" emphasis="subtle" />
<Infobadge label="Low Stock" variation="warning" emphasis="subtle" />
```

**Notes:** 2px border radius. Padding: 2px top/bottom, 8px left/right. Subtle emphasis uses dark text on light background. Prominent uses white text on dark background. Primary subtle uses #E5D1EC (deeper purple tint).

---

## TextHeading

**Description:** Heading component with three size tiers

**Props:**

| Prop | Type | Default | Values |
|------|------|---------|--------|
| `text` | string | `"Heading"` | Any text |
| `size` | string | `"page"` | `"page"` (27.126px) \| `"section"` (21.88px) \| `"subsection"` (17.5px) |
| `align` | string | `"left"` | `"left"` \| `"center"` \| `"right"` |

**Usage:**
```jsx
<TextHeading text="Product Details" size="page" align="left" />
<TextHeading text="Customer Reviews" size="section" align="left" />
<TextHeading text="Specifications" size="subsection" align="left" />
```

**Notes:** All headings are bold (700). Uses fractional font sizes from mobile type scale: 27.126px (page), 21.88px (section), 17.5px (subsection). Color is always label.base (#211E22).

---

## TextBody

**Description:** Body text component with paragraph and caption sizes

**Props:**

| Prop | Type | Default | Values |
|------|------|---------|--------|
| `text` | string | `"Text"` | Any text |
| `size` | string | `"paragraph"` | `"paragraph"` (16px) \| `"caption"` (13px) |
| `color` | string | `"label"` | `"label"` \| `"muted"` \| `"sale"` \| `"error"` \| `"success"` \| `"white"` \| `"primary"` \| `"disabled"` |
| `style` | string | `"regular"` | `"regular"` \| `"bold"` \| `"italic"` |
| `align` | string | `"left"` | `"left"` \| `"center"` \| `"right"` |

**Usage:**
```jsx
<TextBody text="This is body text" size="paragraph" color="label" />
<TextBody text="Free shipping on orders over $35" size="caption" color="success" />
<TextBody text="$299.99" size="paragraph" color="sale" style="bold" />
```

**Notes:** Most combinatorially rich component: 2 sizes × 8 colors × 3 styles × 3 alignments = 144 variants. Paragraph = 16px/24px (fontSize.1000). Caption = 13px/19.5px (fontSize.500).

---

## FavoriteButton

**Description:** Heart icon button for favorites with selected/unselected states

**Props:**

| Prop | Type | Default | Values |
|------|------|---------|--------|
| `selected` | boolean | `false` | `true` (filled heart) \| `false` (outline heart) |

**Usage:**
```jsx
<FavoriteButton selected={false} />
<FavoriteButton selected={true} />
```

**Notes:** 32×32px visible, 48×48px tap target (centered). Semi-transparent white background (90% opacity) for image overlay use. Both states use same purple color (label.primaryIdle) — differentiation is fill vs. outline only. Uses 24×24px heart icon from Homebase icon library.

---

## Token Dependencies

All components use the shared `tokens` object which includes:

- **Colors:** brand, sale, universal, surface, background, label, border
- **Spacing:** 500 (4px), 1000 (8px), 1500 (12px), 2000 (16px), 2500 (20px), 3000 (24px), 4000 (32px), 5000 (40px), 6000 (48px)
- **Radius:** small (4px), medium (8px), large (12px), button (50px), round (9999px)
- **Font:** Poppins fallback for Sofia Pro
- **Font Size:** 500 (13px), 1000 (16px), 2000 (17.5px), 3500 (21.88px), 4000 (27.126px), 5000 (28px), 6000 (32px), 7000 (40px)
- **Line Height:** Matching values for each font size
- **Font Weight:** regular (400), medium (500), semibold (600), bold (700)

## Import

```jsx
import {
  Chip,
  Flag,
  ReviewStars,
  Infobadge,
  TextHeading,
  TextBody,
  FavoriteButton,
  MANIFEST,
} from "./primitives-batch-1-components.jsx";
```

## File Structure

- **Lines 1–176:** Shared setup (font loader, tokens object, icon path constants)
- **Lines 178–243:** Chip component + SPEC
- **Lines 245–297:** Flag component + SPEC
- **Lines 299–413:** ReviewStars component (includes Star sub-component) + SPEC
- **Lines 415–502:** Infobadge component + SPEC
- **Lines 504–559:** TextHeading component + SPEC
- **Lines 561–628:** TextBody component + SPEC
- **Lines 630–672:** FavoriteButton component + SPEC
- **Lines 674–711:** MANIFEST export

Total lines: ~711 (no demo scaffolding, no library navigation)
