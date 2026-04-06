# Primitives Batch 2 — Structural Components Manifest

**Source:** Figma HB V2 App Components (`mN0VlXdyPJ8XLn5BOotiGm`)  
**Extraction Date:** April 2026  
**File:** `primitives-batch-2-components.jsx`

These are **container and layout components** — components whose primary purpose is to organize, structure, and display other components. Each has **slot** semantics (instance swap placeholders in Figma).

---

## Components Extracted

### 1. HBAccordion
**Figma Node:** `34133:1611` (base: `37486:1589`)

Expandable/collapsible row component with optional left icon and flexible content slot.

**Props:**
- `title` (string, default: `"Title"`) — Accordion title text
- `expanded` (boolean, default: `false`) — Controls expanded/collapsed state
- `hasDivider` (boolean, default: `true`) — Show horizontal divider below row
- `showIcon` (boolean, default: `false`) — Show optional left icon
- `leftIcon` (ReactNode, default: `null`) — Custom left icon (defaults to tool icon)
- `children` (ReactNode, default: `null`) — Content displayed when expanded
- `onToggle` (function, default: `null`) — Callback fired when title row is clicked

**Slots:**
- **`children`**: Accepts any component. Full width, rendered in content padding area when expanded. Examples: text blocks, product details, specification tables, form elements.
- **`leftIcon`**: Accepts SVG icon component, 24×24px, rendered when `showIcon=true`. Examples: settings icon, info icon, custom brand icons.

**Key Specs:**
- Title row height: 56px (16px vertical padding × 2 + 24px line height)
- Title font: Sofia Pro Regular, 16px / 24px, #211E22
- Left icon size: 24 × 24px, 8px gap from title
- Chevron: `chevronDown` (collapsed) / `chevronUp` (expanded)
- Divider: 1px height, #D1D1D6, 16px horizontal inset
- Content padding: 8px top, 16px left/right/bottom

**Tokens Used:** `color/label/Base`, `color/border/Base`, `spacing/1000`, `spacing/2000`

---

### 2. HBContentCard
**Figma Node:** `30878:827`

Flexible container component with up to 3 slots. Supports Subtle (bordered) and Prominent (filled) emphasis, interactive and condensed variants.

**Props:**
- `emphasis` (`"Subtle" | "Prominent"`, default: `"Subtle"`) — Visual weight variant
- `interactive` (boolean, default: `false`) — Shows arrow CTA, enables active state
- `size` (`"Default" | "Condensed"`, default: `"Default"`) — Padding variant
- `active` (boolean, default: `false`) — Active/pressed state overlay
- `children` (ReactNode, default: `null`) — Card content (any components)

**Slots:**
- **`children`**: Accepts any component(s). Stacked vertically with 4px gap. Condensed size reduces vertical space. Examples: product rows, delivery info blocks, price displays, text labels, custom layouts.

**Key Specs:**
- Border radius: 4px (medium)
- Default padding: 24px all sides
- Condensed padding: 12px vertical, 24px horizontal
- **Subtle**: #FFFFFF background, 1px solid #D1D1D6 border
- **Prominent**: #F5F5F5 background, no border
- Slot gap: 4px between child elements
- Arrow icon: `chevronRightFilled` (24px, #4D4A4F)
- Active state: 0.95× scale, #211E22 at 20% opacity overlay

**Tokens Used:** `color/surface/base`, `color/surface/neutralSubtle`, `color/border/base`, `color/label/baseSubtle`, `spacing/500`, `spacing/2000`, `radius/medium`

---

### 3. HBTabs
**Figma Node:** `21728:28821` (base segment: `21728:28750`)

Segmented tab bar component. Fixed mode distributes tabs equally; Scrollable mode fits content width.

**Props:**
- `labels` (string[], default: `["Label", "Label", "Label"]`) — Array of tab label strings
- `selectedIndex` (number, default: `0`) — Index of currently selected tab
- `resizing` (`"Fixed" | "Scrollable"`, default: `"Fixed"`) — Layout mode
- `onSelect` (function, default: `null`) — Callback fired when tab is clicked (receives index)

**Slots:**
- None (labels passed as string array prop)

**Key Specs:**
- Segment height: 48px
- Padding: 12px top, 16px horizontal per segment
- Background: #FFFFFF (surface.base)
- **Selected**: 2px solid #7B189F border bottom, Sofia Pro Bold 16/24, #7B189F
- **Unselected**: 1px solid #D1D1D6 border bottom, Sofia Pro Regular 16/24, #4D4A4F
- **Fixed layout**: `flex: 1 0 0` per segment (equal width distribution)
- **Scrollable layout**: `flex: 0 0 auto` (shrink-to-fit content width)
- Min segments: 2, Max segments: 5 (in Figma)
- White space: `nowrap` on label text

**Tokens Used:** `color/surface/base`, `color/border/primary`, `color/border/base`, `color/label/primary`, `color/label/baseSubtle`, `spacing/2000`

---

### 4. HBCarousel
**Figma Node:** `21697:28628`

Horizontally scrolling slot container. Supports 1–3 rows, large/small spacing, optional peek element and leading padding.

**Props:**
- `items` (number, default: `3`) — Number of items per row (2–7)
- `spacingSize` (`"Large" | "Small"`, default: `"Large"`) — Gap size between items
- `paddingLead` (boolean, default: `true`) — Leading padding on container
- `showPeek` (boolean, default: `false`) — Show peek element at end
- `rows` (number, default: `1`) — Number of rows (1–3)
- `children` (ReactNode, default: `null`) — Custom carousel content (overrides default slots)

**Slots:**
- **`children`**: Each cell is an instance swap placeholder. Minimum 2 columns per row, up to 7 columns. Rows stack vertically with same gap as column gap. Examples: product cards, category thumbnails, promotion tiles, image cards.

**Key Specs:**
- Container height: 176px
- Container width: fills parent (568px in Figma)
- **Large**: 16px gap between items, 16px leading padding, 200px peek width
- **Small**: 8px gap between items, 8px leading padding, 32px peek width
- Column layout: `flex: 1 0 0` (equal width per column)
- Row layout: `flex: 1 0 0` with gap matching spacingSize
- Min columns: 2, Max columns: 7
- Min rows: 1, Max rows: 3

**Tokens Used:** `spacing/1000`, `spacing/2000`

---

### 5. HBImage
**Figma Node:** `21318:13395` (base: `22180:137074`)

Aspect-ratio preserving image container with 6 border radius variants and optional overlay.

**Props:**
- `borderRadius` (`"None" | "Small" | "Medium" | "Large" | "Round" | "Top Only"`, default: `"None"`) — Corner radius variant
- `showOverlay` (boolean, default: `false`) — Dark overlay for contrast
- `size` (number, default: `150`) — Width and height (1:1 aspect ratio)
- `src` (string, default: `null`) — Image source URL

**Slots:**
- **`src`**: Accepts image URL string. 1:1 aspect ratio maintained. Image uses `object-fit: cover`. Examples: product photos, lifestyle images, category thumbnails.

**Key Specs:**
- Default size: 150 × 150px
- Aspect ratio: 1:1 (maintained via container dimensions)
- **None**: 0px
- **Small**: 2px ($border-radius--small)
- **Medium**: 4px ($border-radius--medium)
- **Large**: 8px ($border-radius--large)
- **Round**: 50px ($border-radius--button)
- **Top Only**: 8px top-left + top-right, 0px bottom
- Overlay: #211E22 at 3% opacity
- Image fit: `object-fit: cover`
- Overflow: `hidden` on container

**Tokens Used:** `color/label/base`, `radius/small`, `radius/medium`, `radius/large`, `radius/round`

---

### 6. HBImageStepper
**Figma Node:** `27006:6680` (base: `27417:6633`)

Frosted glass page indicator pill for media trays. Shows current/total count with optional 99+ max-value truncation.

**Props:**
- `current` (number, default: `1`) — Current image index
- `total` (number, default: `99`) — Total image count
- `maxValue` (boolean, default: `false`) — Truncate total to '99+' when true

**Slots:**
- None (displays formatted count string)

**Key Specs:**
- Font: Sofia Pro Regular, 13px / 19.5px (#500 scale)
- Text color: #FFFFFF (label.inverse)
- Background: rgba(77,74,79,0.5) ($veil-1000)
- Border radius: 50px (round)
- Padding: 8px horizontal, 3px top, 1px bottom
- Backdrop filter: `blur(2.5px)`
- Standard format: `{current}/{total}` (e.g., "1/99")
- Max value format: `{current}/99+` (e.g., "1/99+")
- Z-index: background 1, text 2

**Tokens Used:** `color/label/inverse`, `color/background/veil`, `spacing/1000`, `radius/button`

---

## Icons Inlined

The following icon paths from `homebase-icons.js` are inlined as standalone components:

- **ChevronDownIcon** — `M 17 10.5 L 12 15.5 L 7 10.5`
- **ChevronUpIcon** — `M 7.03 13.5 L 12.03 8.5 L 17.03 13.5`
- **ChevronRightFilledIcon** — `M 9 17 L 14 12 L 9 7 L 9 17 Z` (fill + stroke)

All icons are 24×24 viewBox, `stroke-linecap="round"`, `stroke-linejoin="round"`, `strokeWidth="1.5"`.

---

## COMPONENT_SPEC Exports

Each component is accompanied by a corresponding `COMPONENT_SPEC` constant:

- `ACCORDION_SPEC`
- `CONTENTCARD_SPEC`
- `TABS_SPEC`
- `CAROUSEL_SPEC`
- `IMAGE_SPEC`
- `IMAGESTEPPER_SPEC`

Each spec contains:
- `name` — Component function name
- `figmaNode` — Primary Figma node ID
- `baseNode` — Base/template node ID (if applicable)
- `description` — One-line summary
- `props` — Full prop schema with types, defaults, descriptions
- `slots` — Detailed slot documentation (accepts, constraints, examples)
- `specs` — Exact measurements, colors, fonts, and layout values from Figma
- `tokens` — Design token references used by the component

---

## Usage

```jsx
import { HBAccordion, HBContentCard, HBTabs, HBCarousel, HBImage, HBImageStepper } from "./primitives-batch-2-components.jsx";

// Accordion example
<HBAccordion title="Product Details" expanded={true} hasDivider={true} onToggle={() => {}}>
  <p>Detailed product information goes here.</p>
</HBAccordion>

// Content Card example
<HBContentCard emphasis="Subtle" interactive={true}>
  <div>Product Name</div>
  <div>Brand Name</div>
</HBContentCard>

// Tabs example
<HBTabs labels={["Details", "Reviews", "Q&A"]} selectedIndex={0} resizing="Fixed" onSelect={(i) => {}} />

// Carousel example
<HBCarousel items={4} spacingSize="Large" paddingLead={true} rows={1} />

// Image example
<HBImage borderRadius="Medium" size={150} src="/path/to/image.jpg" showOverlay={false} />

// Image Stepper example
<HBImageStepper current={2} total={8} maxValue={false} />
```

---

## Notes

- **Slot semantics**: All components with `children` or custom content props use **instance swap** semantics from Figma. The slot accepts any child component.
- **No demo scaffolding**: This extraction contains only production-ready components, no example harnesses or demo sections.
- **Shared tokens**: All components reference a shared `tokens` object for colors, spacing, radii, and fonts.
- **Icons inlined**: Icon paths are extracted from `homebase-icons.js` and rendered as inline SVG components.
- **SPEC format**: Each component has a companion `COMPONENT_SPEC` constant documenting props, slots, specs, and tokens.

---

## Component Contract Alignment

These components align with the **Homebase Component Contract** (Part 1: Design Tokens, Part 2: Component Specs) from `component-contract.md`. All token references match the canonical token file. All measurements are exact from Figma `get_design_context` calls with `disableCodeConnect: true`.
