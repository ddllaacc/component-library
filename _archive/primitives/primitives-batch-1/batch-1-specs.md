# Batch 1 Component Specs

Extracted from Figma HB V2 App Components (file: mN0VlXdyPJ8XLn5BOotiGm).
Font: Sofia Pro (Poppins fallback for prototyping).

---

## 1. Chip

**Figma Node:** 22181:9664 | Homebase App v2.0.0

**Props:** `label` (string), `state` (Idle | Active | Disabled)

**Specs:**

| Property | Value |
|---|---|
| Height | Auto (content-driven) |
| Padding | 2px top/bottom, 12px left, 2px right |
| Border Radius | 100px (pill) |
| Border | 1px solid (varies by state) |
| Gap (label to dismiss icon) | 0px (icon is 24px dismiss × button) |
| Font | Sofia Pro Regular, 16px/24px |
| Dismiss Icon | 24×24px, × glyph |

**State Tokens:**

| State | Background | Border | Label Color |
|---|---|---|---|
| Idle | `#FFFFFF` (background/TertiaryIdle) | `#4D4A4F` (border/TertiaryIdle) | `#211E22` (label/Base) |
| Active | `#D1D1D6` (background/TertiaryActive) | `#363438` (border/TertiaryActive) | `#211E22` (label/Base) |
| Disabled | `#F5F5F5` (background/DisabledSubtle) | `#93939A` (border/Disabled) | `#93939A` (label/Disabled) |

**Notes:** This is a dismissible chip (always has × icon). Asymmetric padding: 12px left, 2px right (the dismiss icon provides visual right padding). Uses `strokeWeight.small` (1px) border.

---

## 2. Flag

**Figma Node:** 21621:2787 | Homebase App v2.1.0

**Props:** `label` (string), `style` (Default | Primary | Sale | Blur (iOS Only) | Custom), `cornerRounding` (Top Right | Top Left | Bottom Right | Bottom Left)

**Specs:**

| Property | Value |
|---|---|
| Padding | 4px all sides |
| Border Radius | 4px on the specified corner only (others 0) |
| Font | Sofia Pro Regular, 13px/19.5px (scale.500) |
| Text Color | `#FFFFFF` (label/Inverse) for all styles |

**Style Tokens:**

| Style | Background |
|---|---|
| Default | `#4D4A4F` (background/Inverse) |
| Primary | `#7B189F` (background/Primary) |
| Sale | `#990E35` (background/Sale) |
| Blur (iOS Only) | `rgba(77, 74, 79, 0.5)` with 5px background blur |
| Custom | `#211E22` (background/InverseProminent) |

**Notes:** This is the badge overlay component used on product images ("5 Days of Deals", "Sale", "30-Day Low Price"). Corner rounding is single-corner only, which allows it to sit flush against an image edge. The Blur variant is iOS-specific and uses `backdrop-blur`.

---

## 3. Review Stars

**Figma Node:** 21430:3860 | Homebase App v2.1.0

**Props:** `size` (Small | Large), `interactive` (boolean), `state` (Idle | Active | n/a), `labelPosition` (Right | Left), `labelSize` (Paragraph | Caption | n/a), `reviewQuantity` (string)

### Base Review Star Sub-component

**Props:** `size` (Small | Large), `fill` (Full | Empty | Half), `color` (Black | Primary)

| Size | Dimensions |
|---|---|
| Small | 16×16px |
| Large | 32×32px |

| Color | Fill Token |
|---|---|
| Black | `#211E22` (label/Base) — used for non-interactive |
| Primary | `#7B189F` (label/Primary) — used for interactive |

### Composed Review Stars

| Property | Value |
|---|---|
| Star gap | 4px |
| Star-to-label gap | 8px |
| Star row bottom padding | 2px |
| Label font (Paragraph) | Sofia Pro Regular, 16px/24px |
| Label font (Caption) | Sofia Pro Regular, 13px/19.5px |
| Label font (Large rating number) | Sofia Pro Bold, 27.126px/32.55px |
| Label color | `#211E22` (label/Base) |
| Interactive tap target | 48×48px |
| Active state | 20% opacity `#211E22` overlay on full width |

**Notes:** Stars are always 5 in a row. The half-star uses a clip path showing the left half filled. Non-interactive stars use Black color; interactive stars use Primary (purple). The large rating number (27.126px) is an unusual size that appears to be derived from a type scale calculation rather than a standard step. Interactive mode adds a 48px tap target overlay and an active press state.

---

## 4. Infobadge

**Figma Node:** 21519:2813 | Homebase App v2.0.0

**Props:** `label` (string), `variation` (Primary | Neutral | Negative | Positive | Warning | Sale), `emphasis` (Subtle | Prominent)

**Specs:**

| Property | Value |
|---|---|
| Padding | 2px top/bottom, 8px left/right |
| Border Radius | 2px (borderRadius.small minus 2) |
| Font | Sofia Pro Regular, 13px/19.5px (scale.500) |

**Subtle Emphasis Tokens:**

| Variation | Background | Label Color |
|---|---|---|
| Primary | `#E5D1EC` (background/PrimarySubtle) | `#211E22` (label/Base) |
| Neutral | `#D1D1D6` (background/NeutralSubtle) | `#211E22` (label/Base) |
| Negative | `#F8C4C4` (background/NegativeSubtle) | `#211E22` (label/Base) |
| Positive | `#B3DBB3` (background/PositiveSubtle) | `#211E22` (label/Base) |
| Warning | `#FFC494` (background/WarningSubtle) | `#211E22` (label/Base) |
| Sale | `#F2D0D9` (background/SaleSubtle) | `#211E22` (label/Base) |

**Prominent Emphasis Tokens:**

| Variation | Background | Label Color |
|---|---|---|
| Primary | `#7B189F` (background/Primary) | `#FFFFFF` (label/Inverse) |
| Neutral | `#4D4A4F` (background/Neutral) | `#FFFFFF` (label/Inverse) |
| Negative | `#9B1000` (background/Negative) | `#FFFFFF` (label/Inverse) |
| Positive | `#245728` (background/Positive) | `#FFFFFF` (label/Inverse) |
| Warning | `#BD5500` (background/Warning) | `#FFFFFF` (label/Inverse) |
| Sale | `#990E35` (background/Sale) | `#FFFFFF` (label/Inverse) |

**Notes:** Subtle emphasis always uses `label/Base` (dark text on light background). Prominent always uses `label/Inverse` (white text on dark background). Border radius is 2px, which is smaller than `borderRadius.small` (4px) — this may be intentional to differentiate from Flag which uses 4px. The `PrimarySubtle` background is `#E5D1EC`, not `#F8F3FA` (surface/primarySubtle). This is a deeper purple tint.

---

## 5. Text Heading

**Figma Node:** 21275:776 | Homebase App v1.3.0

**Props:** `heading` (string), `size` (Page Title | Section Title | Subsection Title), `alignment` (Left | Center | Right)

**Type Scale:**

| Size | Font | Size/Line Height |
|---|---|---|
| Page Title | Sofia Pro Bold (700) | 27.126px / 32.55px |
| Section Title | Sofia Pro Bold (700) | 21.88px / 28.44px |
| Subsection Title | Sofia Pro Bold (700) | 17.5px / 24.5px |

**Color:** `#211E22` (label/Base) for all sizes.

**Notes:** All headings are Bold (700). The sizes (27.126, 21.88, 17.5) don't align with the token file's `fontSize` scale (11, 14, 16, 20, 24, 28, 32, 40). These appear to be a separate mobile-specific type scale. This is the same 27.126px used in the Review Stars large rating number, confirming it's a deliberate scale step.

**[Diagnostic flag]:** The heading type scale doesn't match the `typography.fontSize` tokens in the design tokens JSON. The token file has clean values (20px, 24px, 28px, 32px) while the Figma components use fractional values (17.5px, 21.88px, 27.126px). This suggests either the token file is aspirational/not yet synced, or the Figma components use a different scale calculation (possibly a modular scale with a specific ratio like 1.25).

---

## 6. Text Body

**Figma Node:** 21258:1753 | Homebase App v1.3.0

**Props:** `text` (string), `size` (Paragraph | Caption), `color` (Label | Muted | Sale | Error | Success | White | Primary | Disabled), `fontStyle` (Regular | Bold | Italic), `alignment` (Left | Center | Right)

**Type Scale:**

| Size | Regular | Bold | Italic |
|---|---|---|---|
| Paragraph | Sofia Pro Regular 16px/24px | Sofia Pro Bold 16px/24px | Sofia Pro Regular Italic 16px/24px |
| Caption | Sofia Pro Regular 13px/19.5px | Sofia Pro Bold 13px/19.5px | Sofia Pro Regular Italic 13px/19.5px |

**Color Tokens:**

| Color Prop | Token | Value |
|---|---|---|
| Label | label/Base | `#211E22` |
| Muted | label/BaseSubtle | `#4D4A4F` |
| Sale | label/Sale | `#990E35` |
| Error | label/Negative | `#9B1000` |
| Success | label/Positive | `#245728` |
| White | label/Inverse | `#FFFFFF` |
| Primary | label/Primary | `#7B189F` |
| Disabled | label/Disabled | `#93939A` |

**Notes:** Text Body is the most combinatorially rich component (2 sizes × 8 colors × 3 styles × 3 alignments = 144 variants). The Paragraph size (16px/24px) maps to `fontSize.1000` / `scale.1000` in the token file. The Caption size (13px/19.5px) maps to `fontSize.500` / `scale.500`. This confirms the token scale naming: `1000` = body, `500` = caption.

---

## 7. Favorite Button

**Figma Node:** 21683:30656 | Homebase App v1.0.0

**Props:** `selected` (boolean)

**Specs:**

| Property | Value |
|---|---|
| Outer size | 32×32px |
| Tap target | 48×48px (centered) |
| Background | `#FFFFFF` at 90% opacity (semi-transparent) |
| Background radius | 50px (pill/circle) |
| Icon size | 24×24px |
| Icon (unselected) | Heart outline, `#7B189F` (label/PrimaryIdle) |
| Icon (selected) | Heart filled, `#7B189F` (label/PrimaryIdle) |

**Notes:** Uses the Button component internally (Tertiary variant, Icon Only mode, Fixed Width, Condensed size). The semi-transparent white background (`opacity: 0.9`) is specifically called out as "for buttons overlayed on images." The 48px tap target is invisible but ensures the minimum tap target is met. Both selected and unselected states use the same purple color — differentiation is fill vs. outline only.
