# Primitives Batch 5 — Component Manifest

**Source File:** `primitives-batch-5-components.jsx`  
**Figma Source:** HB V2 App Components (`mN0VlXdyPJ8XLn5BOotiGm`)  
**Total Components:** 15  
**Category:** Navigation & Utility

---

## Components Extracted

### Navigation Components

#### 1. TopNavigationIconButton
- **Node:** `22052:11019`
- **Version:** Homebase App v1.0
- **Dimensions:** 48×48px tap target, 24×24px icon
- **Variants:** General, Notifications (with badge)
- **Export:** `TopNavigationIconButton`

#### 2. TopNavigationBar
- **Node:** `22052:9628`
- **Version:** Homebase App v1.0
- **Dimensions:** Full width, ~68px height
- **Platform Variants:** iOS (centered title), Android (left-aligned + search)
- **Export:** `TopNavigationBar`

#### 3. NavigationIconIOS26
- **Node:** `48518:533`
- **Version:** iOS26
- **Platform:** iOS26 ONLY — custom icon set
- **Dimensions:** 30×30px
- **Icons:** Home, Discover, Account, Lists, Cart
- **Export:** `NavigationIconIOS26`
- **⚠ Conflict:** Uses custom iOS26 icon set, NOT standard Homebase system icons

#### 4. TabBarButton
- **Node:** `48486:839`
- **Version:** iOS26
- **Platform:** iOS26 Bottom Navigation variant
- **Dimensions:** 72×54px
- **Mode:** Light/Dark
- **Export:** `TabBarButton`
- **⚠ Conflict:** Uses Semi Bold 10px for selected labels vs. existing Regular 400

#### 5. TabBarSearchButton
- **Node:** `48486:828`
- **Version:** iOS26
- **Platform:** iOS26 separated search pill variant
- **Dimensions:** 54×54px (icon 34×34px — larger than standard)
- **Export:** `TabBarSearchButton`

#### 6. BottomNavigationIOS26
- **Node:** `48486:854`
- **Version:** iOS26
- **Platform:** iOS26 ONLY — conflicts with existing Homebase bottom nav
- **Dimensions:** 402px wide, frosted glass pill
- **Documentation:** [Apple HIG: Tab Bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars)
- **Variants:** Standard 5 tabs, Separate search, Minimized
- **Export:** `BottomNavigationIOS26`
- **⚠ Major Conflicts:**
  - Frosted glass pill vs. existing flat white/transparent tab bar
  - #EDEDED selection pill vs. existing bottom-border indicator
  - Safe area: 25px bottom vs. existing 34px
  - Custom iOS26 icon set, not standard Homebase system icons

#### 7. StatusBarIOS26
- **Node:** `48489:558`
- **Version:** iOS26
- **Platform:** iPhone 16 Pro/Max (no island) vs. 16/Plus (dynamic island)
- **Dimensions:** 390px wide, SF Pro 17px/590wt
- **Export:** `StatusBarIOS26`
- **Note:** Uses SF Pro (Apple system font), includes cellular/WiFi/battery SVG icons

#### 8. TopButtonIOS26
- **Node:** `48620:1722`
- **Version:** iOS26
- **Platform:** iOS26 navigation buttons
- **Dimensions:** 44px height, r296 pill
- **Types:** 1 Symbol, Text, Text Primary, Back
- **Export:** `TopButtonIOS26`
- **⚠ Conflict:** Uses #007AFF (Apple blue) for prominent, not #7B189F (Wayfair brand.primary)

#### 9. TopToolbarIOS26
- **Node:** `48620:1551`
- **Version:** iOS26
- **Platform:** iOS Navigation Bars — 5 styles
- **Documentation:** [Apple HIG: Navigation Bars](https://developer.apple.com/design/human-interface-guidelines/navigation-bars)
- **Styles:** Default, Compact Large, Large Title, Title 2 Line, Title 2 Line Left
- **Export:** `TopToolbarIOS26`
- **Note:** Uses SF Pro font family, not Sofia Pro

---

### Utility Components

#### 10. Divider
- **Node:** `21291:15204`
- **Version:** Homebase App v1.1.0
- **Dimensions:** 1px height, full width
- **Inset Options:** None, Left (16px), Full (16px both)
- **Export:** `Divider`
- **Token:** `background.neutralSubtle (#D1D1D6)`

#### 11. DragIndicator
- **Node:** `21461:4032`
- **Version:** Homebase App v1.0
- **Dimensions:** 4px wide bar, variable length
- **Variants:** H/Small (40×4), H/Large (80×4), V/Small (4×40), V/Large (4×80)
- **Export:** `DragIndicator`
- **Token:** `background.inverseSubtle (#D1D1D6)`

#### 12. NotificationBadge
- **Node:** `21872:4743`
- **Version:** Homebase App v1.0
- **Dimensions:** Min 20px height, r16
- **Styles:** Primary (#7B189F), White
- **Max Value:** "99+"
- **Export:** `NotificationBadge`

#### 13. Strikethrough
- **Node:** `38048:154`
- **Version:** Homebase App v1.0.0
- **Dimensions:** Square container, fixed -45° angle
- **Sizes:** 24, 36, 48, 64, 100, 150px
- **Export:** `Strikethrough`
- **Rendering:** 1px bar (#93939A) + 1px white border, heights scale with container

---

### Text Components

#### 14. TextAction
- **Node:** `27261:6934`
- **Version:** Homebase App v1.3.0
- **Dimensions:** Auto width, always underlined
- **Colors:** Primary (#7B189F), Label (#211E22), Disabled (#93939A)
- **Sizes:** Paragraph (16/24), Caption (13/19.5)
- **Alignment:** Left, Center, Right
- **Export:** `TextAction`
- **Note:** Label variant uses label.base, not label.primary. Active overlay at 20% opacity.

#### 15. TextReveal
- **Node:** `27481:6755`
- **Version:** Homebase App v1.0.0
- **Platform:** iOS only
- **Dimensions:** 343px wide, auto height
- **States:** Collapsed (truncated + "More"), Expanded (full + "Less")
- **Export:** `TextReveal`
- **Note:** Toggle link uses label.base (#211E22), not label.primary. Gradient fade behind "More" link.

---

## Import Usage

```jsx
import {
  // Navigation
  TopNavigationIconButton,
  TopNavigationBar,
  NavigationIconIOS26,
  TabBarButton,
  TabBarSearchButton,
  BottomNavigationIOS26,
  StatusBarIOS26,
  TopButtonIOS26,
  TopToolbarIOS26,
  
  // Utility
  Divider,
  DragIndicator,
  NotificationBadge,
  Strikethrough,
  
  // Text
  TextAction,
  TextReveal,
} from './primitives-batch-5-components';
```

---

## iOS26 Platform Notes

**Components using iOS26 patterns:** NavigationIconIOS26, TabBarButton, TabBarSearchButton, BottomNavigationIOS26, StatusBarIOS26, TopButtonIOS26, TopToolbarIOS26

### Key Conflicts with Existing Homebase System

1. **Font Family:**
   - iOS26: SF Pro (Apple system font)
   - Existing: Sofia Pro / Poppins

2. **Navigation Bar Background:**
   - iOS26: Frosted glass pill with gradient + backdrop-blur
   - Existing: Flat white/transparent

3. **Selection Indicators:**
   - iOS26: Fill pill (#EDEDED background)
   - Existing: Bottom border or underline

4. **Color Tokens:**
   - iOS26 Prominent: #007AFF (Apple blue)
   - Existing: #7B189F (Wayfair brand.primary)
   - iOS26 applies Wayfair purple (#7B189F) to selected tab labels

5. **Icon Set:**
   - iOS26: Custom outline/filled variants (30×30px)
   - Existing: Homebase system icons (24×24px)

6. **Safe Area Bottom:**
   - iOS26: 25px
   - Existing primitives spec: 34px

### Recommendation

Scope iOS26 components as **explicit platform overrides** with clear documentation. They represent Apple's native iOS design language adapted for Wayfair, NOT a replacement for the existing Homebase navigation system.

---

## Cross-Component Token Notes

### Three Names for #D1D1D6

Components in this batch reference the same color value with different semantic names:
- `background.neutralSubtle` (Divider)
- `background.inverseSubtle` (DragIndicator)
- `border.base` (spec doc reference)

All resolve to `#D1D1D6`. Consider consolidating or adding mapping comments.

---

## Shared Tokens (included in component file)

```js
const tokens = {
  color: {
    brand: { primary: "#7B189F", hover: "#893CAA", active: "#5C1277" },
    label: { base: "#211E22", baseSubtle: "#4D4A4F", inverse: "#FFFFFF", primary: "#7B189F", disabled: "#93939A" },
    background: { base: "#FFFFFF", disabled: "#93939A", neutralSubtle: "#D1D1D6", inverseSubtle: "#D1D1D6" },
    border: { base: "#D1D1D6", primary: "#7B189F", secondaryIdle: "#4D4A4F" },
    surface: { base: "#FFFFFF", neutralSubtle: "#F5F5F5", primarySubtle: "#F8F3FA" },
  },
  spacing: { 500: 4, 1000: 8, 1500: 12, 2000: 16, 2500: 20, 3000: 24, 4000: 32, 5000: 40 },
  radius: { small: 4, medium: 8, large: 12, button: 8, round: 9999 },
  font: "'Poppins', -apple-system, BlinkMacSystemFont, sans-serif",
  elevation: {
    low: "0px 1px 2px 0px #211E2233",
    mid: "0px 3px 6px 0px #211E2233",
    high: "0px 5px 10px 0px #211E2233",
  },
};
```

---

## Inlined Icons (11 total)

All icons are 24×24 viewBox, inlined as SVG path data:

- `arrowCTALeftIOS` (chevron)
- `arrowCTALeftAndroidAndWeb` (arrow + line)
- `cart`
- `notification`
- `search`
- `heartUnfilled`
- `account`
- `share`
- `more` (3 dots)
- `dragHandle` (6 dots)
- `chevronDown`
- `camera`
- `upload`

Icon component supports `name`, `size`, `color`, `strokeWidth` props.

---

## Testing Notes

1. **iOS26 components** should be tested in isolation or with clear platform flags.
2. **TopNavigationBar** platform prop switches between iOS/Android layout.
3. **TextReveal** is stateful — test collapsed/expanded transitions.
4. **Strikethrough** scaling: verify slash heights match expected ratios.
5. **NotificationBadge** maxValue caps at "99+" — test numeric overflow.
6. **StatusBarIOS26** size prop switches between Pro/Standard variants with/without Dynamic Island.

---

## COMPONENT_SPEC Format

Each component includes a `.COMPONENT_SPEC` object with:
- `figmaNode` — Figma node ID
- `version` — Homebase version or iOS26
- `platform` — Platform constraints (iOS only, iOS26, etc.)
- `props` — Prop definitions with types, defaults, options
- `dimensions` — Size specs
- `tokens` — Referenced design tokens
- `conflicts` — iOS26 conflicts with existing patterns (if applicable)
- `documentation` — External Apple HIG links (iOS26 components)

---

## File Structure

```
primitives-batch-5-components.jsx
├── Design Tokens (shared)
├── Icon Library (11 icons inlined)
├── Icon Component
├── 15 Exported Components
└── Each with .COMPONENT_SPEC
```

---

**Extracted:** 2026-04-05  
**Status:** ✅ Complete — ready for import
