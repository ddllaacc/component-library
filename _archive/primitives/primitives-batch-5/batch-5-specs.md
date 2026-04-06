# Batch 5 Component Specs — Navigation & Utility

Extracted from Figma HB V2 App Components (`mN0VlXdyPJ8XLn5BOotiGm`)
Font: Sofia Pro primary, Poppins fallback

---

## 1. Top Navigation Icon Button/General
**Node:** `22052:11019` · **Version:** Homebase App v1.0

### Props
| Prop | Type | Default | Options |
|---|---|---|---|
| type | enum | General | General, Notifications |
| swapIcon | slot | Cart icon | Any 24×24 icon |
| showActive | boolean | false | Badge visibility (Notifications only) |
| number | string | "#" | Badge count text |

### Specs
| Property | Value |
|---|---|
| Container | 48×48px |
| Background | Circular, inset 10.42%/10.42%/8.33%/8.33%, #FFFFFF, elevation.low shadow |
| Icon | 24×24px, centered, color: label.baseSubtle (#4D4A4F) |
| Tap Target | 48×48px (.🛠 Tap Target helper frame) |
| Notification Badge | 22×22px, borderRadius: 100px, bg: brand.primary (#7B189F), text: label.inverse, font: Sofia Pro Regular 13px/19.5px, positioned top-right (50%+13px offset) |

---

## 2. Top Navigation Bar
**Node:** `22052:9628` · **Version:** Homebase App v1.0

### Props
| Prop | Type | Default | Options |
|---|---|---|---|
| platform | enum | Android | Android, iOS |
| variation | enum | Page Title | Page Title |
| title | string | "Title" | — |
| showBackButton | boolean | true | — |
| showIconButton2 | boolean | false | — |
| showIconButton3 | boolean | false | — |

### Specs
| Property | iOS | Android |
|---|---|---|
| Background | #FFFFFF | #FFFFFF |
| Padding | 8px top, 12px bottom, 8px left, 72px right | 8px top, 12px bottom, 8px h |
| Layout gap | 16px | 0 |
| Title | Sofia Pro Bold 16px/24px, #211E22, center-aligned | Sofia Pro Bold 16px/24px, #211E22, left-aligned |
| Back arrow | iOS: arrowCTALeftIOS (chevron) | Android: arrowCTALeftAndroidAndWeb (arrow + line) |
| Search input | N/A on iOS variant | 40px height, border: 1px solid #4D4A4F, borderRadius: 8px, pl: 16px |
| Search placeholder | — | Sofia Pro Regular 16px, #4D4A4F |
| Search icons | — | search (left), camera (right, from node 48658:76) |
| Right icons | Up to 3 icon buttons | Up to 3 icon buttons |

---

## 3. (iOS26) Bottom Navigation
**Node:** `48486:854` · **Documentation:** [Apple HIG: Tab Bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars)

### Props
| Prop | Type | Default | Options |
|---|---|---|---|
| tabs | enum | 5 | 5 |
| separateSearch | boolean | false | Separates search into its own pill |
| minimized | boolean | false | Collapses to single active icon |

### Specs
| Property | Value |
|---|---|
| Container width | 402px |
| Padding | 25px horizontal, 25px bottom (safe area), 16px top (expanded), 30px top (minimized) |
| Background | Frosted glass pill: borderRadius 296px, layered: Blur (opacity 0.67, 20px backdrop-blur, hard-light blend) + Fill (#F7F7F7 gradient + white 50% overlay) + Glass Effect layer |
| BG inset | -4px from content bounds |
| Tab button | 72px wide, 54px tall, 8px h padding, 6px top + 7px bottom padding |
| Icon size | 30×30px (custom iOS26 icon set) |
| Label font | Sofia Pro Semi Bold 10px (selected), Sofia Pro Regular 10px (idle) |
| Selected label color | brand.primary / `var(--vars.colors.labelPrimary, #7B189F)` |
| Idle label color | `var(--labels---vibrant---controls/primary, #404040)` |
| Selection indicator | Absolute fill, borderRadius 100px, bg: `var(--fills---vibrant/tertiary, #EDEDED)` |
| Separate search pill | Icon: 34×34px search icon, padding-right 10px |
| Gap (separate mode) | 16px between tab pill and search pill |

### ⚠ iOS26 Conflicts with Existing Nav
- **Icon set:** iOS26 uses custom `_Navigation Icons - iOS26` (node 48518:533), NOT the standard Homebase system icons
- **Background model:** Frosted glass with backdrop-blur vs. existing flat white/transparent tab bar
- **Typography:** Uses `Sofia Pro Semi Bold` at 10px for selected labels — existing uses Regular 400
- **Selection state:** Uses fill pill (#EDEDED) vs. existing bottom-border indicator
- **Safe area:** Hardcoded 25px bottom vs. existing 34px safe area bottom

---

## 4. Navigation Icons (iOS26)
**Node:** `48518:533`

### Props
| Prop | Type | Default | Options |
|---|---|---|---|
| icon | enum | Home | Home, Discover, Account, Lists, Cart, Employee |
| selected | boolean | false | — |
| itemsInCart | boolean | false | Cart badge overlay |

### Specs
| Property | Value |
|---|---|
| Container | 30×30px |
| Unselected | Outline stroke, #404040-family |
| Selected | Filled variant, brand.primary (#7B189F) |
| Cart badge | bg: brand.primary, font: Sofia Pro Regular 10px, white |

---

## 5. Tab Bar Button with Text
**Node:** `48486:839`

### Specs
| Property | Light | Dark |
|---|---|---|
| Container | 72×54px | 72×54px |
| Selected BG | #EDEDED, r100 | rgba(18,18,18,0.3), r100, mix-blend: plus-lighter |
| Selected font | Sofia Pro Semi Bold 10px, #7B189F | Same |
| Idle font | Sofia Pro Regular 10px, #404040 | Sofia Pro Regular 10px, #BFBFBF |

---

## 6. Tab Bar Button Search (Separated)
**Node:** `48486:828`

| Property | Value |
|---|---|
| Container | 54×54px |
| Icon size | 34×34px (larger than standard 30px tab icons) |
| No label | Search is icon-only in separated mode |

---

## 7. (iOS26) Status Bar
**Node:** `48489:558`

| Property | Pro / Max | Standard |
|---|---|---|
| Width | 390.5px | 390.5px |
| Padding | 21px top, 19px bottom, 16px h | 11px v, 16px h |
| Time font | SF Pro Semibold 17px/22px, wght 590 | Same |
| Dynamic Island | None (154px gap) | 125×37px, r100, black |

---

## 8. (iOS26) Top Buttons
**Node:** `48620:1722`

| Property | Standard | Prominent |
|---|---|---|
| Height | 44px | 44px |
| Border radius | 296px | 296px |
| BG (standard) | Frosted glass | — |
| BG (prominent) | — | #0091FF + shadow |
| Symbol size | 24×24px | 36×36px |
| Text | SF Pro Medium 17px, wght 510, #404040 | SF Pro Medium 17px, white |

---

## 9. (iOS26) Top Toolbar
**Node:** `48620:1551` · **Documentation:** [Apple HIG: Navigation Bars](https://developer.apple.com/design/human-interface-guidelines/navigation-bars)

| Style | Title Font | Position |
|---|---|---|
| Default | SF Pro Semibold 17px/-0.43 tracking | Centered |
| Compact Large | SF Pro Bold 34px/0.4 tracking | Left-aligned |
| Large Title | SF Pro Bold 34px/0.4 tracking | Left, below controls |
| Title 2 Line | SF Pro Semibold 15px/-0.23 tracking | Centered |
| Title 2 Line Left | SF Pro Semibold 15px/-0.23 tracking | Left-aligned |

---

## 10. Divider
**Node:** `21291:15204` · **Version:** Homebase App v1.1.0

| Property | Value |
|---|---|
| Height | 1px |
| Color | #D1D1D6 (background.NeutralSubtle) |
| Insets | None (0), Left (16px), Full (16px both) |

---

## 11. Drag Indicator
**Node:** `21461:4032` · **Version:** Homebase App v1.0

| Variant | Dimensions |
|---|---|
| Horizontal/Small | 40×4px |
| Horizontal/Large | 80×4px |
| Vertical/Small | 4×40px |
| Vertical/Large | 4×80px |

Color: #D1D1D6, borderRadius: 4px

---

## 12. Notification Badge
**Node:** `21872:4743` · **Version:** Homebase App v1.0

| Property | Primary | White |
|---|---|---|
| Background | #7B189F | #FFFFFF |
| Text color | #FFFFFF | #211E22 |
| Font | Sofia Pro Regular 13px/19.5px | Same |
| Border radius | 16px | 16px |
| Padding | 1px v, 6px h | Same |
| Max value | "99+" (split nodes) | Same |

---

## 13. Strikethrough
**Node:** `38048:154` · **Version:** Homebase App v1.0.0

Fixed -45° angle, 1px bar (#93939A) + 1px white border, borderRadius 50px.

| Dimension | Slash Height |
|---|---|
| 24px | 32px |
| 36px | 50px |
| 48px | 67px |
| 64px | 90px |
| 100px | 140px |
| 150px | 210px |

---

## 14. Text Action (Link)
**Node:** `27261:6934` · **Version:** Homebase App v1.3.0

| Property | Paragraph | Caption |
|---|---|---|
| Font | Sofia Pro Regular 16px/24px | Sofia Pro Regular 13px/19.5px |
| Decoration | underline (always) | underline (always) |
| Primary | #7B189F | Same |
| Label | #211E22 | Same |
| Disabled | #93939A | Same |
| Active overlay | 20% opacity #211E22 | Same |

---

## 15. Text Reveal
**Node:** `27481:6755` · **Version:** Homebase App v1.0.0 · iOS only

| Property | Value |
|---|---|
| Width | 343px |
| Body font | Sofia Pro Regular 16px/24px, #211E22 |
| Toggle link | label.base (#211E22), underline, absolute bottom-right |
| States | Collapsed (truncated + "More") / Expanded (full + "Less") |

---

## Cross-Component Diagnostic Summary

### 1. iOS26 vs. Existing Navigation — Fundamental Conflict
The iOS26 components use Apple's design language (SF Pro, frosted glass, #0091FF blue, #EDEDED selection pills). The existing Homebase nav uses Sofia Pro, solid backgrounds, #7B189F purple, and border-based selection. These are two different systems sharing one file. Recommendation: Scope iOS26 as explicit platform overrides with clear documentation about where Wayfair tokens (brand.primary for tab labels) have been applied on top of Apple defaults.

### 2. Token Naming — Three Names for #D1D1D6
Divider uses `color/background/NeutralSubtle`, Drag Indicator uses `color/background/InverseSubtle`, and the primitives doc calls it `border.base`. All three resolve to #D1D1D6. This creates ambiguity for implementers. Recommend consolidating or adding a comment-level mapping.

### 3. Search Input Border Radius Mismatch
Top Nav Bar search background node description says `$border-radius--large` (12px) but renders at 8px (`$border-radius--button`). Verify which is correct.

### 4. Notification Badge — Split Text Nodes
The maxValue variant uses two separate text nodes ("99" + "+") instead of one string. This is a Figma structural pattern, not necessarily an implementation concern, but worth noting for component contracts.

### 5. Text Reveal — Link Color Uses label.base
The More/Less toggle uses label.base (#211E22) instead of label.primary (#7B189F). Low discoverability but appears intentional (Label variant of Text Action).

### 6. Tab Label Weight vs. Button Weight
Tab labels use Semi Bold (600) when selected, but button text is Regular (400). Tab labels are visually heavier than primary CTAs — unusual hierarchy that may be intentional for the smaller 10px size.

### 7. iOS26 Top Buttons — Apple Blue, Not Wayfair Purple
Prominent buttons use #0091FF (Apple system blue), not #7B189F (Wayfair brand.primary). This is correct for iOS26 native feel but creates a color conflict within the same component file.

### 8. Safe Area Discrepancy
iOS26 Bottom Nav uses 25px bottom padding. Design primitives doc specifies 34px safe area bottom. The 9px difference could cause clipping on some devices.
