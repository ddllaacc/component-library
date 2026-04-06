# Core Batch 7 Specs — Shipping Widget + Services List

**Source:** Figma HB V2 SF App Components (`jjLXa6QT9O4FD45VdekQwi`)
**Extracted:** April 2026
**Font:** Sofia Pro primary, Poppins fallback

---

## 1. Shipping Widget

**Root Node:** `8500:224`
**SF App Component**

### 1.1 Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `density` | `Default \| Condensed` | `Default` | Controls font size: Default = Paragraph (16/24), Condensed = Caption (13/19.5) |
| `showErrorMsg` | `boolean` | `false` | Shows error message below all slots |
| `slot1` | `boolean` | `true` | Show Delivery Promise badges |
| `slot2` | `boolean` | `true` | Show Paid Shipping Message |
| `slot3` | `boolean` | `true` | Show Delivery Method |
| `slot4` | `boolean` | `true` | Show Est Arrival + Zip section |

Each slot accepts custom content via `slot{N}Content` (Default density) or `slot{N}CContent` (Condensed density).

### 1.2 Layout

| Property | Value |
|---|---|
| Direction | Column (flex-direction: column) |
| Gap | 2px between slots |
| Width | Content-driven (slots default to 255px) |

### 1.3 Full Composition Tree

```
ShippingWidget (8500:224)
├─ slot1: DeliveryPromise (1752:71021)
│  ├─ DeliveryPromiseBadgePremium (27473:62322)
│  │  └─ Text (caption/bold) — bg:#F8F3FA, text:#7B189F
│  ├─ DeliveryPromiseBadgeSpeed (14563:15320)
│  │  └─ Text (caption/bold) — bg:#EDF7EC, text:#247139
│  └─ DeliveryPromiseBadgePlain (27477:62019)
│     └─ TextBody (paragraph|caption/regular) — bg:none, text:#211E22
│
├─ slot2: PaidShippingMessage (1752:71032)
│  └─ TextBody [paragraph|caption] — "Orders over $35 ship free"
│
├─ slot3: DeliveryMethod (1752:71039)
│  └─ TextBody [paragraph|caption] — "Outside Your Front Door"
│
├─ slot4: EstArrivalZip (8521:2321)
│  ├─ Text Block (gap: 2px default, 0px condensed)
│  │  ├─ Row: EstArrival + ZipCode (flex-wrap, gap: 0 4px)
│  │  │  ├─ EstArrival (1752:71044) → TextBody "Get it by {date}"
│  │  │  └─ ZipCode (1752:71049) → TextBody "to {location} - {zip}"
│  │  ├─ ScheduledDeliveryInCheckout (17071:12475)
│  │  │  └─ TextBody "Or choose a date at checkout"
│  │  └─ UrgencyMsg → TextBody "(Order within 2 hrs 15 mins)"
│  │
│  └─ ZipCodeInput (3232:341373) — gap: 8px
│     ├─ TextInput (state=active)
│     │  ├─ Float Label: "Zip Code" (13px, #4D4A4F)
│     │  ├─ User Value: 16px, #211E22
│     │  └─ Divider: 1px, #5C1277 (active state)
│     └─ ZipCodeUpdateButton (5504:327)
│        └─ Button (primary, label="Update", width=132px)
│
└─ ErrorMsg (conditional)
   └─ TextBody [color=negative/#9B1000]
```

### 1.4 Primitives Used

| Primitive | Token Reference | Usage |
|---|---|---|
| TextBody | `$font-size--1000` (16/24) or `$font-size--500` (13/19.5) | All text in Default vs Condensed |
| TextInput | `border.secondaryActive` (#5C1277) | Active divider color |
| Button | `background.primary` (#7B189F), `label.inverse` (#FFF) | Zip Update CTA |
| Divider | `border.secondaryActive` (#5C1277) | Under text input in active state |

---

## 2. Delivery Promise Badges

Three badge types representing different shipping tiers. All share the same structural frame (20px height, overflow clip, 4px horizontal padding) but differ in color semantics.

### 2.1 Badge Type: Speed

**Node:** `14563:15320`

| Property | Value |
|---|---|
| Background | `background.speedShipping` (`#EDF7EC`) |
| Text Color | `label.speedShipping` (`#247139`) |
| Font | Sofia Pro Bold, 13px/19.5px |
| Height | 20px (overflow: hidden) |
| Padding | 0 4px |

**Semantic meaning:** Indicates fast/expedited shipping (FREE Fast Delivery, FREE 1-Day, FREE 2-Day, FREE 3-Day). Green communicates speed and positive outcome.

**Label variants:** `FREE Fast Delivery`, `FREE 1-Day Delivery`, `FREE 2-Day Delivery`, `FREE 3-Day Delivery`

### 2.2 Badge Type: Premium

**Node:** `27473:62322`

| Property | Value |
|---|---|
| Background | `background.premiumShipping` (`#F8F3FA`) |
| Text Color | `label.premiumShipping` (`#7B189F`) |
| Font | Sofia Pro Bold, 13px/19.5px |
| Height | 20px (overflow: hidden) |
| Padding | 0 4px |

**Semantic meaning:** Indicates premium/white-glove delivery service. Purple aligns with brand's premium tier and signals elevated service level.

**Label variants:** `FREE Full Service Delivery`, `Premium Delivery`

### 2.3 Badge Type: Plain

**Node:** `27477:62019`

| Property | Value |
|---|---|
| Background | transparent (none) |
| Text Color | `label.base` (`#211E22`) |
| Font | Sofia Pro Regular, 16px/24px (Paragraph) or 13px/19.5px (Caption) |
| Height | Auto |
| Padding | None |

**Semantic meaning:** Standard/generic delivery promise. No visual emphasis, integrates with body text flow.

**Size variants:** `Paragraph` (16/24), `Caption` (13/19.5)

### 2.4 Visual Comparison

| Badge | BG | Text | Weight | Purpose |
|---|---|---|---|---|
| Speed | `#EDF7EC` (green tint) | `#247139` (green) | Bold | Fast shipping callout |
| Premium | `#F8F3FA` (purple tint) | `#7B189F` (purple) | Bold | White-glove delivery |
| Plain | transparent | `#211E22` (base) | Regular | Standard delivery |

---

## 3. Est Arrival + Zip Section

**Node:** `8521:2321`

### 3.1 Interactive Sub-Components

#### 3.1.1 Zip Code Input (3232:341373)

**Composes:** TextInput primitive + ZipCodeUpdateButton

| Property | Value |
|---|---|
| Container Gap | 8px (between input and button) |
| Width | 255px |

**TextInput States:**

| State | Float Label Color | Divider Color | User Value Color |
|---|---|---|---|
| Idle | `#4D4A4F` | `#4D4A4F` | `#211E22` |
| Active | `#4D4A4F` | `#5C1277` | `#211E22` |
| Error | `#9B1000` | `#9B1000` | `#211E22` |
| Disabled | `#93939A` | `#93939A` | `#93939A` |

**Interaction flow:**
1. User taps zip code area to focus → state transitions to Active
2. Divider becomes `#5C1277` (brand active)
3. Float label remains visible at 13px
4. User enters zip code value
5. Taps "Update" button → triggers zip update callback
6. If invalid → state transitions to Error (divider and label become `#9B1000`)

#### 3.1.2 Zip Code Update Button (5504:327)

**Composes:** Button primitive (primary variation)

| Property | Value |
|---|---|
| Width | 132px (fixed) |
| Height | 48px |
| Label | "Update" |
| Background | `#7B189F` (background.primary) |
| Text | `#FFFFFF` (label.inverse) |
| Border Radius | 50px (pill) |
| Font | Sofia Pro Regular, 16px/24px |

### 3.2 Text Block Layout

| Property | Default Density | Condensed Density |
|---|---|---|
| Gap between text lines | 2px | 0px |
| Est Arrival + Zip wrap gap | 0 4px | 0 4px |
| Font size | 16px/24px | 13px/19.5px |

---

## 4. Services List

**Node:** `26436:6599`

### 4.1 Composed Layout

| Property | Value |
|---|---|
| Direction | Column |
| Gap | 8px between service rows |
| Width | 343px |

### 4.2 Add-On Service (unit)

**Node:** `26436:6539`

| Property | Value |
|---|---|
| Background | `#F5F5F5` (neutral.$neutral-color--10) |
| Height | 48px |
| Padding | 12px all sides |
| Border Radius | 8px |
| Width | 343px (fills parent) |

### 4.3 Internal Layout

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

### 4.4 Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `service` | enum | `5 yr Protection` | One of 9 service options |
| `state` | `Default \| Attached` | `Default` | Controls checkbox selection state |

### 4.5 Service Options

| Service | Icon | Price |
|---|---|---|
| 5 Year Protection Plan | `protection` (shield) | $56.99 |
| 3 Year Protection Plan | `protection` (shield) | $46.99 |
| 10 Year Protection Plan | `protection` (shield) | $99.99 |
| Professional Assembly | `installation` (wrench) | $95.99 |
| Professional Installation | `installation` (wrench) | $99.99 |
| Installation & Parts | `installation` (wrench) | $99.99 |
| Required Parts | `installation` (wrench) | $19.99 |
| Haul Away | `shipping` (truck) | $39.99 |
| Move to Another Room | `shipping` (truck) | $34.99 |

### 4.6 State Behavior

| State | Checkbox | Visual |
|---|---|---|
| Default | Unselected (transparent bg, `#4D4A4F` border) | Idle row |
| Attached | Selected (`#7B189F` fill, white checkmark) | Active row |

### 4.7 Primitives Used

| Primitive | Token Reference | Usage |
|---|---|---|
| MultiSelect | `border.tertiaryIdle` (#4D4A4F) idle, `background.primaryIdle` (#7B189F) selected | Checkbox control |
| TextBody | `$font-size--500` (13/19.5) | Service label + price |
| TextAction | `label.primary` (#7B189F) | "Details" link |
| HBIcon | `label.base` (#211E22) | Service category icon |
| Surface | `$neutral-color--10` (#F5F5F5) | Row background |

---

## 5. Figma Node Reference

| Component | Node ID |
|---|---|
| Shipping Widget (root) | `8500:224` |
| Paid Shipping Message | `1752:71032` |
| Delivery Method | `1752:71039` |
| Est Arrival + Zip | `8521:2321` |
| .Est Arrival | `1752:71044` |
| .Zip Code | `1752:71049` |
| .Zip Code Update Button | `5504:327` |
| .Scheduled Delivery in Checkout | `17071:12475` |
| .Zip Code Input | `3232:341373` |
| Delivery Promise | `1752:71021` |
| Delivery Promise Badge Type Speed | `14563:15320` |
| Delivery Promise Badge Type Premium | `27473:62322` |
| Delivery Promise Badge Type Plain | `27477:62019` |
| Add-On Service | `26436:6539` |
| Services List (composed) | `26436:6599` |
