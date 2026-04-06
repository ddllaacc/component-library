# Molecules Batch 7 — Shipping Widget + Services List

**Source:** Figma HB V2 SF App Components (`jjLXa6QT9O4FD45VdekQwi`)  
**Extracted:** April 2026  
**Font:** Sofia Pro primary, Poppins fallback  
**Total Components:** 15 molecules

---

## Component Index

### Delivery Promise Badge Components
1. [DeliveryPromiseBadgeSpeed](#1-deliveryPromiseBadgeSpeed) — Node: 14563:15320
2. [DeliveryPromiseBadgePremium](#2-deliveryPromiseBadgePremium) — Node: 27473:62322
3. [DeliveryPromiseBadgePlain](#3-deliveryPromiseBadgePlain) — Node: 27477:62019
4. [DeliveryPromise](#4-deliveryPromise) — Node: 1752:71021

### Shipping Information Components
5. [PaidShippingMessage](#5-paidShippingMessage) — Node: 1752:71032
6. [DeliveryMethod](#6-deliveryMethod) — Node: 1752:71039
7. [EstArrival](#7-estArrival) — Node: 1752:71044
8. [ZipCode](#8-zipCode) — Node: 1752:71049
9. [ZipCodeUpdateButton](#9-zipCodeUpdateButton) — Node: 5504:327
10. [ScheduledDeliveryInCheckout](#10-scheduledDeliveryInCheckout) — Node: 17071:12475
11. [ZipCodeInput](#11-zipCodeInput) — Node: 3232:341373
12. [EstArrivalZip](#12-estArrivalZip) — Node: 8521:2321

### Root Composition
13. [ShippingWidget](#13-shippingWidget) — Node: 8500:224

### Service Components
14. [AddOnService](#14-addOnService) — Node: 26436:6539
15. [ServicesList](#15-servicesList) — Node: 26436:6599

---

## Component Specifications

### 1. DeliveryPromiseBadgeSpeed

**Node:** `14563:15320`  
**Type:** Molecule  
**Purpose:** Indicates fast/expedited shipping with green visual emphasis

#### Props

| Prop | Type | Default | Options |
|------|------|---------|---------|
| `label` | string | `"FREE Fast Delivery"` | `"FREE Fast Delivery"`, `"FREE 1-Day Delivery"`, `"FREE 2-Day Delivery"`, `"FREE 3-Day Delivery"` |

#### Primitives Used

- TextBody (caption/bold: 13px/19.5px, weight 700)
- `background.speedShipping` (`#EDF7EC`)
- `label.speedShipping` (`#247139`)

#### Layout

| Property | Value |
|----------|-------|
| Height | 20px (overflow: hidden) |
| Padding | 0 4px |
| Font | Sofia Pro Bold, 13px/19.5px |
| Background | `#EDF7EC` (green tint) |
| Text Color | `#247139` (green) |

#### Semantic Notes

Green communicates speed and positive outcome. Used for expedited shipping callouts.

---

### 2. DeliveryPromiseBadgePremium

**Node:** `27473:62322`  
**Type:** Molecule  
**Purpose:** Indicates premium/white-glove delivery service

#### Props

| Prop | Type | Default | Options |
|------|------|---------|---------|
| `label` | string | `"FREE Full Service Delivery"` | `"FREE Full Service Delivery"`, `"Premium Delivery"` |

#### Primitives Used

- TextBody (caption/bold: 13px/19.5px, weight 700)
- `background.premiumShipping` (`#F8F3FA`)
- `label.premiumShipping` (`#7B189F`)

#### Layout

| Property | Value |
|----------|-------|
| Height | 20px (overflow: hidden) |
| Padding | 0 4px |
| Font | Sofia Pro Bold, 13px/19.5px |
| Background | `#F8F3FA` (purple tint) |
| Text Color | `#7B189F` (purple) |

#### Semantic Notes

Purple aligns with brand's premium tier and signals elevated service level.

---

### 3. DeliveryPromiseBadgePlain

**Node:** `27477:62019`  
**Type:** Molecule  
**Purpose:** Standard/generic delivery promise without visual emphasis

#### Props

| Prop | Type | Default | Options |
|------|------|---------|---------|
| `label` | string | `"Free Delivery"` | Any string |
| `size` | string | `"paragraph"` | `"paragraph"`, `"caption"` |

#### Primitives Used

- TextBody (paragraph: 16px/24px OR caption: 13px/19.5px)
- `label.base` (`#211E22`)

#### Layout

| Property | Value |
|----------|-------|
| Background | transparent (none) |
| Font Weight | Regular (400) |
| Text Color | `#211E22` (base) |

#### Semantic Notes

No visual emphasis. Integrates with body text flow. Size variant adapts to parent density.

---

### 4. DeliveryPromise

**Node:** `1752:71021`  
**Type:** Molecule (Composed)  
**Purpose:** Composed row that displays appropriate badge variant based on shipping tier

#### Props

| Prop | Type | Default | Options |
|------|------|---------|---------|
| `shippingSpeed` | string | `"Fast Delivery"` | `"Fast Delivery"`, `"Free 1-Day"`, `"Free 2-Day"`, `"Free 3-Day"`, `"Free Delivery"` |
| `fast` | boolean | `true` | — |
| `freeFullService` | boolean | `false` | — |
| `size` | string | `"default"` | `"default"`, `"condensed"` |

#### Primitives Used

- DeliveryPromiseBadgeSpeed
- DeliveryPromiseBadgePremium
- DeliveryPromiseBadgePlain

#### Composes

- DeliveryPromiseBadgeSpeed
- DeliveryPromiseBadgePremium
- DeliveryPromiseBadgePlain

#### Layout

| Property | Value |
|----------|-------|
| Display | flex |
| Flex Wrap | wrap |
| Gap | 4px |
| Align Items | flex-start |

#### Logic

- If `freeFullService` → show Premium badge
- If `fast` → show appropriate Speed badge based on `shippingSpeed`
- If `!fast` → show Plain badge

---

### 5. PaidShippingMessage

**Node:** `1752:71032`  
**Type:** Molecule  
**Purpose:** Displays free shipping threshold messaging

#### Props

| Prop | Type | Default |
|------|------|---------|
| `message` | string | `"Orders over $35 ship free"` |
| `size` | string | `"paragraph"` |

#### Primitives Used

- TextBody (paragraph or caption)

#### Layout

| Property | Value |
|----------|-------|
| Width | 255px |
| Text | Flex: 1 0 0 |

---

### 6. DeliveryMethod

**Node:** `1752:71039`  
**Type:** Molecule  
**Purpose:** Displays delivery placement method

#### Props

| Prop | Type | Default |
|------|------|---------|
| `method` | string | `"Outside Your Front Door"` |
| `size` | string | `"paragraph"` |

#### Primitives Used

- TextBody (paragraph or caption)

#### Layout

| Property | Value |
|----------|-------|
| Width | 255px |
| Text | Flex: 1 0 0 |

---

### 7. EstArrival

**Node:** `1752:71044`  
**Type:** Molecule  
**Purpose:** Displays estimated arrival date

#### Props

| Prop | Type | Default |
|------|------|---------|
| `date` | string | `"Tue. Mar 14"` |
| `size` | string | `"paragraph"` |

#### Primitives Used

- TextBody

#### Output Format

`"Get it by {date}"`

---

### 8. ZipCode

**Node:** `1752:71049`  
**Type:** Molecule  
**Purpose:** Displays delivery location and zip code

#### Props

| Prop | Type | Default |
|------|------|---------|
| `location` | string | `"Beverly Hills"` |
| `zipCode` | string | `"90210"` |
| `size` | string | `"paragraph"` |

#### Primitives Used

- TextBody

#### Output Format

`"to {location} - {zipCode}"`

---

### 9. ZipCodeUpdateButton

**Node:** `5504:327`  
**Type:** Molecule  
**Purpose:** Fixed width primary CTA for zip code update

#### Props

| Prop | Type | Default |
|------|------|---------|
| `onClick` | function | — |

#### Primitives Used

- HBButton (primary variation)

#### Composes

- HBButton

#### Layout

| Property | Value |
|----------|-------|
| Width | 132px (fixed) |
| Label | "Update" |
| Variation | primary |
| Full Width | true (within 132px container) |

---

### 10. ScheduledDeliveryInCheckout

**Node:** `17071:12475`  
**Type:** Molecule  
**Purpose:** Fixed label for scheduled delivery option

#### Props

| Prop | Type | Default |
|------|------|---------|
| `size` | string | `"paragraph"` |

#### Primitives Used

- TextBody

#### Output

`"Or choose a date at checkout"`

---

### 11. ZipCodeInput

**Node:** `3232:341373`  
**Type:** Molecule (Composed)  
**Purpose:** Composes TextInput + ZipCodeUpdateButton for zip code entry

#### Props

| Prop | Type | Default | Options |
|------|------|---------|---------|
| `zipValue` | string | `""` | — |
| `onZipChange` | function | — | — |
| `onUpdate` | function | — | — |
| `inputState` | string | `"active"` | `"idle"`, `"active"`, `"error"`, `"disabled"` |

#### Primitives Used

- TextInput
- ZipCodeUpdateButton

#### Composes

- TextInput
- ZipCodeUpdateButton

#### Layout

| Property | Value |
|----------|-------|
| Direction | column |
| Gap | 8px |
| Width | 255px |

---

### 12. EstArrivalZip

**Node:** `8521:2321`  
**Type:** Molecule (Composed)  
**Purpose:** Combines arrival info, location, scheduled delivery option, urgency message, and zip input

#### Props

| Prop | Type | Default |
|------|------|---------|
| `date` | string | `"Tue. Mar 14"` |
| `location` | string | `"Beverly Hills"` |
| `zipCode` | string | `"90210"` |
| `urgencyMsg` | string | `"(Order within 2 hrs 15 mins)"` |
| `density` | string | `"default"` |
| `showZipInput` | boolean | `true` |
| `zipValue` | string | `""` |
| `onZipChange` | function | — |
| `onUpdate` | function | — |

#### Primitives Used

- EstArrival
- ZipCode
- ZipCodeUpdateButton
- ZipCodeInput
- ScheduledDeliveryInCheckout

#### Composes

- EstArrival
- ZipCode
- ZipCodeUpdateButton
- ZipCodeInput
- ScheduledDeliveryInCheckout

#### Layout

| Property | Default Density | Condensed Density |
|----------|----------------|-------------------|
| Gap between text lines | 2px | 0px |
| Est Arrival + Zip wrap gap | 0 4px | 0 4px |
| Font size | 16px/24px | 13px/19.5px |

#### Composition Tree

```
EstArrivalZip
├── Text Block (gap: 2px default, 0px condensed)
│   ├── Row: EstArrival + ZipCode (flex-wrap, gap: 0 4px)
│   ├── ScheduledDeliveryInCheckout
│   └── UrgencyMsg (conditional)
└── ZipCodeInput (conditional, gap: 8px)
    ├── TextInput
    └── ZipCodeUpdateButton
```

---

### 13. ShippingWidget

**Node:** `8500:224`  
**Type:** Molecule (Root Composition)  
**Purpose:** Most deeply nested molecule in the system — composes all shipping information into single widget

#### Props

| Prop | Type | Default | Options |
|------|------|---------|---------|
| `density` | string | `"default"` | `"default"`, `"condensed"` |
| `showErrorMsg` | boolean | `false` | — |
| `showDeliveryPromise` | boolean | `true` | — |
| `showPaidMsg` | boolean | `true` | — |
| `showDeliveryMethod` | boolean | `true` | — |
| `showEstArrival` | boolean | `true` | — |
| `shippingSpeed` | string | `"Fast Delivery"` | — |
| `fast` | boolean | `true` | — |
| `freeFullService` | boolean | `false` | — |
| `paidMsg` | string | `"Orders over $35 ship free"` | — |
| `deliveryMethod` | string | `"Outside Your Front Door"` | — |
| `date` | string | `"Tue. Mar 14"` | — |
| `location` | string | `"Beverly Hills"` | — |
| `zipCode` | string | `"90210"` | — |
| `urgencyMsg` | string | `"(Order within 2 hrs 15 mins)"` | — |
| `showZipInput` | boolean | `true` | — |
| `errorMsg` | string | `"This item can't be shipped to your postal code..."` | — |
| `zipValue` | string | — | — |
| `onZipChange` | function | — | — |
| `onUpdate` | function | — | — |

#### Primitives Used

- DeliveryPromise
- PaidShippingMessage
- DeliveryMethod
- EstArrivalZip

#### Composes

- DeliveryPromise
- PaidShippingMessage
- DeliveryMethod
- EstArrivalZip

#### Layout

| Property | Value |
|----------|-------|
| Direction | column |
| Gap | 2px between slots |
| Width | Content-driven (slots default to 255px) |

#### Full Composition Tree

```
ShippingWidget (8500:224)
├── slot1: DeliveryPromise (1752:71021)
│   ├── DeliveryPromiseBadgePremium (27473:62322)
│   │   └── Text (caption/bold) — bg:#F8F3FA, text:#7B189F
│   ├── DeliveryPromiseBadgeSpeed (14563:15320)
│   │   └── Text (caption/bold) — bg:#EDF7EC, text:#247139
│   └── DeliveryPromiseBadgePlain (27477:62019)
│       └── TextBody (paragraph|caption/regular) — bg:none, text:#211E22
│
├── slot2: PaidShippingMessage (1752:71032)
│   └── TextBody [paragraph|caption] — "Orders over $35 ship free"
│
├── slot3: DeliveryMethod (1752:71039)
│   └── TextBody [paragraph|caption] — "Outside Your Front Door"
│
├── slot4: EstArrivalZip (8521:2321)
│   ├── Text Block (gap: 2px default, 0px condensed)
│   │   ├── Row: EstArrival + ZipCode (flex-wrap, gap: 0 4px)
│   │   │   ├── EstArrival (1752:71044) → TextBody "Get it by {date}"
│   │   │   └── ZipCode (1752:71049) → TextBody "to {location} - {zip}"
│   │   ├── ScheduledDeliveryInCheckout (17071:12475)
│   │   │   └── TextBody "Or choose a date at checkout"
│   │   └── UrgencyMsg → TextBody "(Order within 2 hrs 15 mins)"
│   │
│   └── ZipCodeInput (3232:341373) — gap: 8px
│       ├── TextInput (state=active)
│       │   ├── Float Label: "Zip Code" (13px, #4D4A4F)
│       │   ├── User Value: 16px, #211E22
│       │   └── Divider: 1px, #5C1277 (active state)
│       └── ZipCodeUpdateButton (5504:327)
│           └── Button (primary, label="Update", width=132px)
│
└── ErrorMsg (conditional)
    └── TextBody [color=negative/#9B1000]
```

#### Slot System

Each slot can be toggled via boolean props:
- `showDeliveryPromise` → slot1
- `showPaidMsg` → slot2
- `showDeliveryMethod` → slot3
- `showEstArrival` → slot4

Density controls font size throughout: Default = Paragraph (16/24), Condensed = Caption (13/19.5)

---

### 14. AddOnService

**Node:** `26436:6539`  
**Type:** Molecule  
**Purpose:** Single service row with checkbox, icon, label, price, and details link

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `service` | object | `SERVICE_OPTIONS[0]` | Service object with `id`, `label`, `price` |
| `selected` | boolean | `false` | Checkbox selection state |
| `onToggle` | function | — | Callback with `service.id` |
| `onDetails` | function | — | Callback with `service.id` |

#### Primitives Used

- MultiSelect (20×20, radius 2px, border 1.5px)
- HBIcon (24×24)
- TextBody (caption: 13px/19.5px)
- TextAction (caption, underline)

#### Composes

- MultiSelect
- HBIcon
- TextBody
- TextAction

#### Layout

| Property | Value |
|----------|-------|
| Background | `#F5F5F5` (surface.neutralSubtle) |
| Height | 48px |
| Padding | 12px all sides |
| Border Radius | 8px |
| Width | 343px (fills parent) |

#### Internal Layout

```
AddOnService
├─ Service Row (flex, space-between, align-center)
│  ├─ Left Group (flex, gap: 4px, align-center)
│  │  ├─ MultiSelect (20×20, radius 2px, border 1.5px)
│  │  └─ Service & Price (flex, gap: 2px, align-center)
│  │     ├─ Icon (24×24, swap per service type)
│  │     └─ TextBody (caption) — "{Service Name} - {Price}"
│  └─ Right: TextAction (caption) — "Details" (#7B189F, underline)
```

#### Icon Mapping

| Service Type | Icon |
|-------------|------|
| Protection Plans | `protection` (shield) |
| Assembly / Installation / Parts | `installation` (wrench) |
| Haul Away / Move Room | `shipping` (truck) |

---

### 15. ServicesList

**Node:** `26436:6599`  
**Type:** Molecule (Composed)  
**Purpose:** Column layout of multiple AddOnService rows

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `services` | array | `SERVICE_OPTIONS.slice(0, 2)` | Array of service objects |
| `selectedIds` | array | `[]` | Array of selected service IDs |
| `onToggle` | function | — | Callback with service ID |
| `onDetails` | function | — | Callback with service ID |

#### Primitives Used

- AddOnService

#### Composes

- AddOnService × N

#### Layout

| Property | Value |
|----------|-------|
| Direction | column |
| Gap | 8px between service rows |
| Width | 343px |

#### Service Options

| Service | Icon | Price |
|---------|------|-------|
| 5 Year Protection Plan | protection | $56.99 |
| 3 Year Protection Plan | protection | $46.99 |
| 10 Year Protection Plan | protection | $99.99 |
| Professional Assembly | installation | $95.99 |
| Professional Installation | installation | $99.99 |
| Installation & Parts | installation | $99.99 |
| Required Parts | installation | $19.99 |
| Haul Away | shipping | $39.99 |
| Move to Another Room | shipping | $34.99 |

---

## Token Reference

### Colors

| Token | Value | Usage |
|-------|-------|-------|
| `brand.primary` | `#7B189F` | Primary buttons, selected states |
| `label.base` | `#211E22` | Primary text |
| `label.baseSubtle` | `#4D4A4F` | Secondary text |
| `label.inverse` | `#FFFFFF` | Text on dark backgrounds |
| `label.negative` | `#9B1000` | Error text |
| `label.speedShipping` | `#247139` | Speed shipping text |
| `label.premiumShipping` | `#7B189F` | Premium shipping text |
| `background.speedShipping` | `#EDF7EC` | Speed badge background |
| `background.premiumShipping` | `#F8F3FA` | Premium badge background |
| `background.neutralSubtle` | `#F5F5F5` | Service row background |
| `border.tertiaryIdle` | `#4D4A4F` | Checkbox border (unselected) |
| `border.secondaryActive` | `#5C1277` | Input divider (active) |
| `surface.neutralSubtle` | `#F5F5F5` | Card backgrounds |

### Typography

| Size | Font Size | Line Height | Usage |
|------|-----------|-------------|-------|
| Paragraph | 16px | 24px | Default body text |
| Caption | 13px | 19.5px | Condensed text, small labels |

### Spacing

| Token | Value |
|-------|-------|
| `spacing.500` | 4px |
| `spacing.1000` | 8px |
| `spacing.2000` | 16px |

### Border Radius

| Token | Value |
|-------|-------|
| `radius.small` | 4px |
| `radius.medium` | 8px |
| `radius.button` | 50px |

---

## Import Usage

```jsx
import {
  // Badge components
  DeliveryPromiseBadgeSpeed,
  DeliveryPromiseBadgePremium,
  DeliveryPromiseBadgePlain,
  DeliveryPromise,

  // Shipping info components
  PaidShippingMessage,
  DeliveryMethod,
  EstArrival,
  ZipCode,
  ZipCodeUpdateButton,
  ScheduledDeliveryInCheckout,
  ZipCodeInput,
  EstArrivalZip,

  // Root shipping widget
  ShippingWidget,

  // Service components
  AddOnService,
  ServicesList,
  SERVICE_OPTIONS,
} from "./molecules-batch-7-components";
```

---

## Usage Examples

### Basic Shipping Widget

```jsx
<ShippingWidget
  shippingSpeed="Fast Delivery"
  fast={true}
  date="Tue. Mar 14"
  location="Beverly Hills"
  zipCode="90210"
/>
```

### Condensed Density

```jsx
<ShippingWidget
  density="condensed"
  showZipInput={false}
/>
```

### With Error State

```jsx
<ShippingWidget
  showErrorMsg={true}
  errorMsg="This item can't be shipped to your postal code."
/>
```

### Services List

```jsx
const [selectedServices, setSelectedServices] = useState([]);

<ServicesList
  services={SERVICE_OPTIONS.slice(0, 4)}
  selectedIds={selectedServices}
  onToggle={(id) => {
    setSelectedServices(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  }}
  onDetails={(id) => console.log("Details for:", id)}
/>
```

---

## Composition Hierarchy

**Complexity Level:** Deep nesting (4 levels)

**Hierarchy:**
```
ShippingWidget (Root)
├── DeliveryPromise (Level 1)
│   └── Badge Variants (Level 2)
├── PaidShippingMessage (Level 1)
├── DeliveryMethod (Level 1)
└── EstArrivalZip (Level 1)
    ├── EstArrival (Level 2)
    ├── ZipCode (Level 2)
    ├── ScheduledDeliveryInCheckout (Level 2)
    └── ZipCodeInput (Level 2)
        ├── TextInput (Level 3)
        └── ZipCodeUpdateButton (Level 3)
            └── HBButton (Level 4)
```

**Key Insight:** ShippingWidget is the most deeply nested molecule in the Homebase system, demonstrating advanced composability patterns.

---

## Notes

- All molecules include `primitives` field in COMPONENT_SPEC
- Density system propagates through entire widget tree
- Icon mapping is dynamic based on service type
- All text uses Sofia Pro (Poppins fallback)
- 2px gap between slots in ShippingWidget creates tight vertical rhythm
- ZipCodeInput gap (8px) creates visual separation between text info and interactive input

**End of Manifest**
