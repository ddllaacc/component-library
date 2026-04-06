# Batch 2 Component Specs — Structural Components

Extracted from Figma file `mN0VlXdyPJ8XLn5BOotiGm` (HB V2 App Components).
All values are exact from `get_design_context` calls with `disableCodeConnect: true`.

---

## 1. Accordion

**Figma Nodes:** `37486:1589` (base/accordion), `34133:1611` (Accordion)

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `expandedState` | `"Collapsed" \| "Expanded"` | `"Collapsed"` | Controls expanded/collapsed state |
| `hasDivider` | `boolean` | `true` | Show horizontal divider below row |
| `active` | `boolean` | `false` | Press/active state overlay |
| `showIcon` | `boolean` | `true` | Show optional left icon |
| `leftElement` | `"Icon" \| "Multi Select"` | `"Icon"` | Type of left element (base variant) |
| `swapContent` | `ReactNode` | `null` | Content slot (expanded state) |

### Specs

| Property | Value |
|---|---|
| Container Width | 343px (flexible, fills parent) |
| Container Background | transparent (`#FFFFFF00`) |
| Title Row Height | 56px (16px vertical padding × 2 + 24px line height) |
| Title Padding Left | 16px |
| Title Padding Vertical | 16px top and bottom |
| Title Font | Sofia Pro Regular, 16px / 24px line height |
| Title Color | `#211E22` (color/label/Base) |
| Left Icon Size | 24 × 24px |
| Left Icon Gap | 8px from title text |
| Chevron Padding | 16px all sides |
| Chevron Icon (Collapsed) | `chevronDown` — path: `M 17 10.5 L 12 15.5 L 7 10.5` |
| Chevron Icon (Expanded) | `chevronUp` — path: `M 7.03 13.5 L 12.03 8.5 L 17.03 13.5` |
| Divider | 1px height, `#D1D1D6` (color/background/NeutralSubtle), 16px horizontal inset |
| Content Padding | 8px top, 16px left/right/bottom |
| Active Overlay | `#211E22` at 20% opacity, covers full title row |
| Multi Select Variant | Checkbox (20px, `#7B189F` fill, 1.5px border, 2px radius) + tap target 48px |

### Slot: `swapContent`

The content area in the expanded state is an **instance swap placeholder**. It accepts any child component. In Figma this is shown as a dashed purple rectangle with a diamond icon. Common children: text blocks, product details, specification tables, form elements.

---

## 2. Content Card

**Figma Node:** `30878:827`

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `emphasis` | `"Subtle" \| "Prominent"` | `"Subtle"` | Visual weight variant |
| `interactive` | `boolean` | `false` | Shows arrow CTA, enables active state |
| `size` | `"Default" \| "Condensed"` | `"Default"` | Padding variant |
| `state` | `"Idle" \| "Active" \| "n/a"` | `"n/a"` | Interaction state |
| `slot1` | `boolean` | `true` | Show first content slot |
| `slot2` | `boolean` | `true` | Show second content slot (Default only) |
| `slot3` | `boolean` | `true` | Show third content slot (Default only) |
| `slot1Content` / `slot2Content` / `slot3Content` | `ReactNode` | `null` | Content for each slot |

### Specs

| Property | Value |
|---|---|
| Border Radius | 4px (`$border-radius--medium`) |
| **Subtle** Background | `#FFFFFF` (color/background/Base) |
| **Subtle** Border | 1px solid `#D1D1D6` (color/border/Base) |
| **Prominent** Background | `#F5F5F5` (color/background/DisabledSubtle) |
| **Prominent** Border | none |
| Default Padding | 24px all sides |
| Condensed Padding | 12px vertical, 24px horizontal |
| Slot Gap | 4px between slots |
| Interactive Gap | 16px between content and arrow |
| Arrow Icon | `chevronRightFilled` — path: `M 9 17 L 14 12 L 9 7 L 9 17 Z` |
| Arrow Color | `#4D4A4F` (color/label/SecondaryIdle) |
| Active Scale | 0.95× (computed from Figma: 325.85/343) |
| Active Overlay | `#211E22` at 20% opacity |
| Slot Default Height | 48px per slot |

### Slots: `slot1` / `slot2` / `slot3`

Each slot is an **instance swap placeholder** (dashed purple rectangle). Condensed size only shows `slot1`. Default size shows all three. Slots accept any child component: text labels, product rows, delivery info, price blocks, etc.

---

## 3. Tabs

**Figma Nodes:** `21728:28750` (base/tabs/segment), `21728:28821` (Tabs)

### Segment Props (base)

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` | `"Label"` | Tab label text |
| `selected` | `boolean` | `true` | Selected state |

### Tabs Props (composed)

| Prop | Type | Default | Description |
|---|---|---|---|
| `resizing` | `"Fixed" \| "Scrollable"` | `"Fixed"` | Layout mode |
| `showTab3` | `boolean` | `true` | Show segment 3 |
| `showTab4` | `boolean` | `true` | Show segment 4 |
| `showTab5` | `boolean` | `true` | Show segment 5 |

### Specs

| Property | Value |
|---|---|
| Segment Height | 48px |
| Segment Padding Top | 12px |
| Segment Padding Horizontal | 16px |
| Background | `#FFFFFF` (color/background/Base) |
| **Selected** Border Bottom | 2px solid `#7B189F` (color/border/PrimaryIdle) |
| **Unselected** Border Bottom | 1px solid `#D1D1D6` (color/border/Base) |
| **Selected** Font | Sofia Pro Bold, 16px / 24px, `#7B189F` (color/label/PrimaryIdle) |
| **Unselected** Font | Sofia Pro Regular, 16px / 24px, `#4D4A4F` (color/label/SecondaryIdle) |
| **Fixed** Layout | `flex: 1 0 0` per segment (equal width distribution) |
| **Scrollable** Layout | `flex: 0 0 auto` (shrink-to-fit content width) |
| Min Segments | 2 (Segment 1 + Segment 2 always visible) |
| Max Segments | 5 (3–5 toggled via showTab3/4/5) |
| Container Radius | 50px (`$border-radius--button`, on container only) |
| White Space | `nowrap` on label text |

---

## 4. Carousel

**Figma Node:** `21697:28628`

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `spacingSize` | `"Large" \| "Small"` | `"Large"` | Gap size between items |
| `paddingLead` | `boolean` | `true` | Leading padding on container |
| `showPeek` | `boolean` | `false` | Show peek element at end |
| `showRow2` | `boolean` | `false` | Show second row |
| `showRow3` | `boolean` | `false` | Show third row |
| `showRow1Column3–7` | `boolean` | varies | Toggle columns 3–7 per row |
| `swapRow{N}Column{M}Content` | `ReactNode` | `null` | Content for each cell |
| `swapRow{N}PeekContent` | `ReactNode` | `null` | Content for peek cell |

### Specs

| Property | Value |
|---|---|
| Container Height | 176px |
| Container Width | 568px (in Figma, fills parent in practice) |
| **Large** Gap | 16px between items |
| **Large** Leading Padding | 16px |
| **Large** Peek Width | 200px |
| **Small** Gap | 8px between items |
| **Small** Leading Padding | 8px |
| **Small** Peek Width | 32px |
| Column Layout | `flex: 1 0 0` (equal width per column) |
| Row Layout | `flex: 1 0 0` with gap matching spacingSize |
| Rows | 1–3 (Row 2/3 toggled via showRow2/showRow3) |
| Columns per Row | 2–7 (Columns 3–7 toggled individually) |
| Row Gap | Matches column gap (16px Large / 8px Small) |

### Slots

Every cell is an **instance swap placeholder**. Each row has 2 always-visible columns + up to 5 togglable columns + optional peek. Typical children: product cards, category thumbnails, promotion tiles, image cards.

---

## 5. Image

**Figma Nodes:** `22180:137074` (base/image), `21318:13395` (Image)

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `borderRadius` | `"None" \| "Small" \| "Medium" \| "Large" \| "Round" \| "Top Only"` | `"None"` | Corner radius variant |
| `showOverlay` | `boolean` | `false` | Dark overlay for contrast |
| `swapImage` | `ReactNode` | `null` | Image content slot |

### Specs

| Property | Value |
|---|---|
| Default Size | 150 × 150px |
| Aspect Ratio | 1:1 (maintained via internal aspect ratio keeper mechanism) |
| **None** Radius | 0px |
| **Small** Radius | 2px (`$border-radius--small`) |
| **Medium** Radius | 4px (`$border-radius--medium`) |
| **Large** Radius | 8px (`$border-radius--large`) |
| **Round** Radius | 50px (`$border-radius--button`) |
| **Top Only** Radius | 8px top-left + 8px top-right, 0px bottom (`$corner-top-left--large`, `$corner-top-right--large`) |
| Overlay Color | `#211E22` at 3% opacity |
| Overlay Z-Index | 2 (above image) |
| Image Fit | `object-fit: cover` |
| Overflow | `hidden` on container |

### Slot: `swapImage`

The image content is an **instance swap**. The base layer includes an aspect-ratio keeper mechanism (rotated auto-layout hack in Figma). The swap replaces the default placeholder image. Typical children: product photos, lifestyle images, category thumbnails.

### Aspect Ratio Keeper (Figma internals)

The base/image uses a complex nested rotation trick to maintain 1:1 aspect ratio:
- Outer container: `flex items-start overflow-clip`
- Image container: grid with `grid-rows-[max-content]`
- Aspect ratio div: contains a 45° rotated auto-layout with a further 24.47° rotated child
- This forces the container height to match its width regardless of content

---

## 6. Image Stepper

**Figma Nodes:** `27417:6633` (base/image stepper), `27006:6680` (Image Stepper)

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `maxValue` | `boolean` | `false` | Truncate total to "99+" |

### Specs

| Property | Value |
|---|---|
| Font | Sofia Pro Regular, 13px / 19.5px (`$font-size--500`) |
| Text Color | `#FFFFFF` (color/label/Inverse) |
| Background | `rgba(77,74,79,0.5)` (`$veil-1000`) |
| Border Radius | 50px (`$border-radius-round--fixed`) |
| Padding Horizontal | 8px |
| Padding Top | 3px |
| Padding Bottom | 1px |
| Backdrop Filter | `blur(5px)` (iOS/blur effect, Figma value: radius 5) |
| Standard Format | `{current}/{total}` (e.g., "1/99") |
| Max Value Format | `{current}/99+` (e.g., "1/99+") |
| Container | `overflow: hidden`, `backdrop-filter: blur(2.5px)` |
| Background Z-Index | 1 |
| Text Z-Index | 2 |

### Base Template (for documentation)

The base/image stepper template (`27417:6633`) is a documentation frame showing the component boundary as a dashed rectangle. It uses Inter Bold 30px for the label "`.Base / ImageStepper`" on a `#D3D8E7` background. This is not a rendered component — it's a Figma documentation template.

---

## Token Reference (Cross-Batch)

| Token | Value | Usage |
|---|---|---|
| `color/label/Base` | `#211E22` | Primary text |
| `color/label/SecondaryIdle` | `#4D4A4F` | Subtle text, unselected tabs |
| `color/label/PrimaryIdle` | `#7B189F` | Selected tab text, links |
| `color/label/Inverse` | `#FFFFFF` | Text on dark backgrounds |
| `color/label/Disabled` | `#93939A` | Disabled text |
| `color/background/Base` | `#FFFFFF` | Surface base |
| `color/background/DisabledSubtle` | `#F5F5F5` | Prominent card fill |
| `color/background/PrimaryIdle` | `#7B189F` | Primary purple fill |
| `color/border/Base` | `#D1D1D6` | Default borders, dividers |
| `color/border/PrimaryIdle` | `#7B189F` | Selected tab border |
| `$border-radius--small` | `2px` | Image Small |
| `$border-radius--medium` | `4px` | Content Card, Image Medium |
| `$border-radius--large` | `8px` | Image Large, Top Only corners |
| `$border-radius--button` | `50px` | Image Round, Tabs container, Image Stepper |
| `$font-size--1000` | Sofia Pro Regular 16/24 | Body text, tab labels, accordion titles |
| `$font-size--500` | Sofia Pro Regular 13/19.5 | Small labels, image stepper |
| `$veil-1000` | `rgba(77,74,79,0.5)` | Image stepper background |
