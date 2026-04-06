# Primitives Batch 4: Overlay Components — Extraction Manifest

**Source:** Figma HB V2 App Components (`mN0VlXdyPJ8XLn5BOotiGm`)  
**Extraction Date:** 2026-04-05  
**Version:** 2.2.0  
**Output File:** `primitives-batch-4-components.jsx`

---

## Components Extracted

### 1. BottomSheet
**Figma Node:** `21651:3026`  
**Type:** Modal Container  
**Export Name:** `BottomSheet`

**Description:**  
Modal container anchored to bottom of viewport with veil overlay. Supports two scroll modes: nav header with inline heading (scroll=false) or sticky nav header with scrollable body (scroll=true).

**Props:**
- `height` (string): "auto" | "max" — Content-driven or max (740px on mobile)
- `showHeading` (boolean): Show heading text
- `heading` (string): Heading text
- `showDismiss` (boolean): Show dismiss button
- `showDragIndicator` (boolean): Show drag indicator at top
- `scroll` (boolean): Enable scroll mode
- `children` (node): Body content slot
- `onDismiss` (function): Dismiss callback

**Slots:**
- **Header:** Navigation header with optional drag indicator, centered heading (scroll mode only), and dismiss button
- **Body:** Content slot. In no-scroll mode, includes non-sticky heading. In scroll mode, body is scrollable.
- **Footer:** Not included. Use `StickyFooter` sub-component if needed.

**Key Tokens:**
- Veil: `rgba(77,74,79,0.5)` — #4D4A4F @ 50%
- Background: `surface.base` (#FFFFFF)
- Border Radius: 8px (top corners only)
- Nav Header Height: 48px
- Nav Heading Font: 17.5px / 700 / 24.5px LH
- Non-Sticky Heading Font: 27.126px / 700 / 32.55px LH
- Body Padding: 16px
- Drag Indicator: 40 x 4px, r4, #D1D1D6
- Shadow: elevation.sky (0px 7px 14px rgba(33,30,34,0.2))

**Notes:**
- Veil is full viewport overlay with 50% opacity
- Sheet is anchored to bottom, width: 100% (max-width 375px on mobile)
- No-scroll mode: heading appears inside body, body overflow hidden
- Scroll mode: heading appears in nav header (centered), body overflow auto
- Dismiss icon color: label.baseSubtle (#4D4A4F)

---

### 2. StickyFooter
**Figma Node:** `43957:7821`  
**Type:** Sub-Component  
**Export Name:** `StickyFooter`

**Description:**  
Sticky footer for BottomSheet and FullSheet. Supports primary CTA and optional secondary action.

**Props:**
- `primaryLabel` (string): Primary button label
- `secondaryLabel` (string): Secondary button label (optional)
- `showSecondary` (boolean): Show secondary button
- `onPrimary` (function): Primary button click handler
- `onSecondary` (function): Secondary button click handler

**Key Tokens:**
- Width: 375px (full sheet width)
- Padding: 16px top, 16px L/R, 24px bottom
- Border Top: 1px solid #DFD6C2
- Button Height: 48px
- Button Radius: 50px (pill)
- Primary Bg: background.primary (#7B189F)
- Secondary Border: border.primary (#7B189F)
- Gap: 16px

---

### 3. FullSheet
**Figma Node:** `43957:1856`  
**Type:** Modal Container  
**Export Name:** `FullSheet`

**Description:**  
Full-screen modal with status bar, nav header, body content, and optional sticky footer. No veil overlay.

**Props:**
- `scroll` (boolean): Enable scroll mode
- `showFooter` (boolean): Show sticky footer
- `heading` (string): Heading text
- `children` (node): Body content slot
- `footer` (node): Custom footer component (defaults to StickyFooter)
- `onDismiss` (function): Dismiss callback

**Slots:**
- **Status Bar:** 24px height, displays time (9:41)
- **Header:** Navigation header with centered heading (scroll mode only) and dismiss button
- **Body:** Content slot. In no-scroll mode, includes non-sticky heading. In scroll mode, body is scrollable.
- **Footer:** Optional sticky footer (StickyFooter component). 88px spacer prevents content from hiding behind it.

**Key Tokens:**
- Dimensions: 375 x 812px (mobile)
- Status Bar Height: 24px
- Nav Header Height: 48px
- Nav Heading Font: 17.5px / 700 / 24.5px LH
- Non-Sticky Heading Font: 27.126px / 700 / 32.55px LH
- Body Padding: 16px
- Background: surface.base (#FFFFFF)

**Notes:**
- No veil overlay (unlike BottomSheet)
- Full-screen takeover
- No-scroll mode: heading inside body, body overflow auto
- Scroll mode: heading in nav header (centered), body overflow auto
- Footer space holder (88px) prevents content from hiding behind absolute-positioned sticky footer

---

### 4. Banner
**Figma Node:** `21950:4923`  
**Type:** Feedback Component  
**Export Name:** `Banner`

**Description:**  
Inline messaging component for contextual feedback. Supports muted, success, error, and warning variations with optional icon, title, and action row.

**Props:**
- `variation` (string): "muted" | "success" | "error" | "warning"
- `showIcon` (boolean): Show leading icon
- `showTitle` (boolean): Show title text (bold)
- `title` (string): Title text
- `description` (string): Description text (always shown)
- `showActions` (boolean): Show action row
- `onPrimary` (function): Primary button click handler
- `onSecondary` (function): Secondary link click handler

**Variations:**
- **muted:** Background #D1D1D6 (neutralSubtle), icon "information", text #211E22
- **success:** Background #B3DBB3 (positiveSubtle), icon "success", text #211E22
- **error:** Background #F8C4C4 (negativeSubtle), icon "alert", text #211E22
- **warning:** Background #FFC494 (warningSubtle), icon "warning", text #211E22

**Key Tokens:**
- Width: 343px
- Border Radius: 8px
- Padding: 16px
- Icon Gap: 12px (icon to text)
- Title Font: 16px / 700 / 24px
- Description Font: 16px / 400 / 24px
- Action Gap: 16px
- Primary Button Height: 32px
- Primary Button Padding: 0 12px
- Primary Button Radius: 50px
- Primary Button Border: 1px solid #211E22
- Secondary Link: 16px, underline

**Notes:**
- Text color is label.base (#211E22) for all non-deprecated variations
- Primary button border color is border.secondary (#211E22)

---

### 5. Alert
**Figma Node:** `21987:23949`  
**Type:** Modal Dialog  
**Export Name:** `Alert`

**Description:**  
Modal dialog for critical decisions. Centered layout with optional hero image, heading, details, primary action, and tertiary link. Standard and destructive variations.

**Props:**
- `variation` (string): "standard" | "destructive"
- `showImage` (boolean): Show hero image slot
- `image` (node): Custom image component (defaults to placeholder)
- `heading` (string): Heading text
- `details` (string): Details text
- `showTertiary` (boolean): Show tertiary link button
- `primaryLabel` (string): Primary button label
- `tertiaryLabel` (string): Tertiary link label
- `onPrimary` (function): Primary button click handler
- `onTertiary` (function): Tertiary link click handler

**Variations:**
- **standard:** Primary bg #7B189F (background.primary)
- **destructive:** Primary bg #9B1000 (negative.primary)

**Key Tokens:**
- Width: 375px
- Border Radius: 8px (top corners only)
- Background: surface.base (#FFFFFF)
- Image Height: 160px
- Heading Font: 27.126px / 700 / 32.55px
- Details Font: 16px / 400 / 24px
- Titles Padding: 32px top, 32px L/R
- Titles Gap: 8px
- Content Gap: 32px (between titles and actions)
- Actions Gap: 8px
- Primary Button Height: 48px
- Primary Button Padding: 0 32px
- Primary Button Radius: 50px
- Tertiary Color: label.primary (#7B189F)
- Tertiary Decoration: underline

**Notes:**
- Image slot accepts full-width Image component
- Text alignment is center
- Tertiary button is a text link with underline, not a bordered button

---

### 6. Snackbar
**Figma Node:** `22061:31888`  
**Type:** Feedback Component  
**Export Name:** `Snackbar`

**Description:**  
Transient feedback bar anchored to the bottom of the viewport. Dark inverse background with label, optional image/icon, primary action link, and secondary action link.

**Props:**
- `label` (string): Label text
- `showAction` (boolean): Show primary action link (right-aligned)
- `showSecondary` (boolean): Show secondary action link (below label)
- `showImage` (boolean): Show image/icon slot
- `image` (node): Custom image/icon component (defaults to placeholder)
- `onAction` (function): Primary action click handler
- `onSecondary` (function): Secondary action click handler

**Key Tokens:**
- Width: 342px
- Border Radius: 8px
- Padding: 8px 12px
- Background: background.inverseProminent (#211E22)
- Shadow: mid (0px 3px 6px rgba(33,30,34,0.2))
- Image Size: 40 x 40px
- Image Radius: 4px (small)
- Icon Gap: 12px
- Label Font: 16px / 400 / 24px
- Label Color: label.inverse (#FFFFFF)
- Action Font: 16px / underline
- Action Color: label.inverse (#FFFFFF)
- Action Max Width: 80px

**Notes:**
- Image/icon slot is 40x40px with 4px border radius
- Action link is right-aligned with max-width 80px
- Secondary action appears below label text (not in action row)

---

### 7. Tooltip
**Figma Node:** `21887:5314`  
**Type:** Popover  
**Export Name:** `Tooltip`

**Description:**  
Dark contextual popover with directional caret. Supports top/bottom/left/right positioning with start/center/end alignment. Default and condensed spacing densities.

**Props:**
- `text` (string): Tooltip text
- `caretPosition` (string): "top" | "bottom" | "left" | "right"
- `caretAlignment` (string): "start" | "center" | "end"
- `density` (string): "default" | "condensed"

**Key Tokens:**
- Background: background.inverseProminent (#211E22)
- Border Radius: 4px
- Shadow: mid (0px 3px 6px rgba(33,30,34,0.2))
- Text Font: 13px / 400 / 19.5px
- Text Color: label.inverse (#FFFFFF)
- Text Align: center
- Padding Default: 16px
- Padding Condensed: 8px
- Caret Size: 8px (triangle dimension on pointing axis)

**Notes:**
- Caret is rendered as a CSS triangle using transparent borders
- Alignment values (start/center/end) map to absolute positioning offsets
- iOS platform uses native TipKit with backdrop-filter blur

---

### 8. ActionSheet
**Figma Node:** `22067:11954`  
**Type:** Modal List  
**Export Name:** `ActionSheet`

**Description:**  
List of labeled actions with icons that slides up from the bottom. Each row has a leading icon and primary-colored label. Always includes a Cancel button at the bottom.

**Props:**
- `actions` (array): Array of action objects: `{ icon: string, label: string, onClick: function }`. Max 5 rows.
- `onCancel` (function): Cancel button click handler

**Key Tokens:**
- Width: 375px
- Border Radius: 8px (top corners only)
- Background: surface.base (#FFFFFF)
- Row Height: 57px
- Row Padding: 16px
- Row Gap: 12px (icon to label)
- Row Border: border-bottom 1px solid border.base (#D1D1D6)
- Icon Size: 24x24px
- Icon Color: label.primary (#7B189F)
- Label Font: 16px / 400 / 24px
- Label Color: label.primary (#7B189F)
- Cancel Font: 16px / underline
- Cancel Color: label.primary (#7B189F)

**Notes:**
- Max 5 action rows
- Cancel row is always shown at bottom
- All labels and icons use primary color (#7B189F)

---

### 9. ActionSheetRow
**Figma Node:** `22067:11954` (base component)  
**Type:** Sub-Component  
**Export Name:** `ActionSheetRow`

**Description:**  
Single action row for ActionSheet. Leading icon and label, both in primary color.

**Props:**
- `icon` (string): Icon name from ICON_PATHS
- `label` (string): Action label
- `onClick` (function): Row click handler

---

### 10. LoadingComponent
**Figma Node:** `21530:3388`  
**Type:** Indicator  
**Export Name:** `LoadingComponent`

**Description:**  
Animated loading indicators. Custom Wayfair pinwheel and native platform spinners in primary, white, and disabled color variants. Large and small sizes with optional label.

**Props:**
- `size` (string): "large" | "small"
- `color` (string): "primary" | "white" | "disabled"
- `appearance` (string): "wayfair" | "native"
- `showLabel` (boolean): Show label below spinner
- `label` (string): Label text

**Key Tokens:**
- Spinner Large: 37px
- Spinner Small: 20px
- Label Large Font: 16px / 400 / 24px
- Label Small Font: 13px / 400 / 19.5px
- Primary Color: brand.primary (#7B189F)
- White Color: label.inverse (#FFFFFF)
- Disabled Color: label.disabled (#93939A)
- Gap: 4px (spinner to label)

**Notes:**
- Wayfair appearance: 4-lozenge pinwheel with incremental opacity (0.25, 0.5, 0.75, 1.0), ease-in-out 1.2s animation
- Native appearance: circular spinner (Android style), linear 0.8s animation
- Label color matches spinner color for primary/disabled, uses inverse for white

---

## Shared Utilities

### Icon
**Export Name:** `Icon`  
**Props:** `name`, `color`, `size`, `strokeWidth`  
**Description:** Renders inline SVG from ICON_PATHS map. Supports stroke and fill paths.

### DragIndicator
**Export Name:** `DragIndicator`  
**Description:** 40 x 4px rounded bar, used in modal navigation headers.

### Divider
**Export Name:** `Divider`  
**Props:** `color`  
**Description:** 1px horizontal divider, default color is border.base (#D1D1D6).

---

## Icons Inlined

The following icons are inlined in `ICON_PATHS`:

- `dismiss` — × glyph for close/dismiss actions
- `information` — ℹ icon for muted banner
- `success` — ✓ in circle for success banner
- `warning` — △ with ! for warning banner
- `alert` — ⚠ for error banner
- `check` — ✓ for action sheet default

All icons are 24×24px viewBox, stroke weight 1.5, round linecaps/joins.

---

## Token Summary

**Colors:**
- Brand Primary: #7B189F
- Negative Primary: #9B1000
- Label Base: #211E22
- Label Base Subtle: #4D4A4F
- Label Inverse: #FFFFFF
- Label Primary: #7B189F
- Label Disabled: #93939A
- Background Primary: #7B189F
- Background Inverse Prominent: #211E22
- Background Positive Subtle: #B3DBB3
- Background Negative Subtle: #F8C4C4
- Background Warning Subtle: #FFC494
- Background Neutral Subtle: #D1D1D6
- Border Base: #D1D1D6
- Border Primary: #7B189F
- Border Secondary: #211E22
- Surface Base: #FFFFFF
- Veil: #4D4A4F @ 50%

**Typography:**
- Font Stack: 'Poppins', -apple-system, BlinkMacSystemFont, sans-serif
- Nav Heading: 17.5px / 700 / 24.5px
- Non-Sticky Heading: 27.126px / 700 / 32.55px
- Body Text: 16px / 400 / 24px
- Caption Text: 13px / 400 / 19.5px

**Spacing:**
- 500: 4px
- 1000: 8px
- 1500: 12px
- 2000: 16px
- 2500: 20px
- 3000: 24px
- 4000: 32px

**Border Radius:**
- Small: 4px
- Medium: 8px
- Large: 12px
- Button: 50px

**Shadows:**
- Mid: 0px 3px 6px 0px rgba(33,30,34,0.2)
- Sky: 0px 7px 14px 0px rgba(33,30,34,0.2)

---

## Modal Container Architecture

BottomSheet, FullSheet, and ActionSheet are **container shells**. Their COMPONENT_SPEC.slots field documents:

- **Header slot:** Navigation header with drag indicator (BottomSheet only), heading (scroll mode), and dismiss button
- **Content/Body slot:** Instance-swap slot for body content. Constraints: In no-scroll mode, includes non-sticky heading. In scroll mode, body is scrollable.
- **Footer slot:** Optional sticky footer (BottomSheet/FullSheet). Not included by default; use StickyFooter sub-component.

**Overlay/backdrop behavior:**
- BottomSheet: Full viewport veil with `rgba(77,74,79,0.5)` (50% opacity), z-index 1000
- FullSheet: No veil, full-screen takeover, z-index 1000
- ActionSheet: Typically used within BottomSheet or as standalone with veil
- Alert: Typically used within BottomSheet or with custom overlay

---

## Usage Notes

1. **Modals are containers:** BottomSheet, FullSheet, ActionSheet, and Alert define structure but accept children for body content. Use the `children` prop to inject your content.

2. **Scroll modes:** BottomSheet and FullSheet support two scroll behaviors:
   - `scroll={false}`: Heading appears inside body (non-sticky), body overflow hidden
   - `scroll={true}`: Heading appears in nav header (sticky), body overflow auto

3. **Footer composition:** StickyFooter is a standalone sub-component. Pass it as `footer` prop to FullSheet or render it inside BottomSheet's children.

4. **Banner variations:** Use semantic variations (muted, success, error, warning) for consistent icon/color mapping. Avoid the deprecated "important" variation.

5. **Icons:** All icon names reference the `ICON_PATHS` map. Add custom icons by extending this object.

6. **Animations:** LoadingComponent includes inline `@keyframes hb-spin`. Ensure no naming conflicts if multiple instances exist.

7. **Accessibility:** Add ARIA labels, roles, and keyboard handlers as needed. These components are visual-only extractions and do not include semantic markup.

---

## File Structure

```
primitives-batch-4-components.jsx
├── Shared Tokens (tokens object)
├── Icon Data (ICON_PATHS object)
├── Icon Component
├── Shared Utilities (DragIndicator, Divider)
├── BottomSheet + COMPONENT_SPEC
├── StickyFooter + COMPONENT_SPEC
├── FullSheet + COMPONENT_SPEC
├── Banner + COMPONENT_SPEC
├── Alert + COMPONENT_SPEC
├── Snackbar + COMPONENT_SPEC
├── Tooltip + COMPONENT_SPEC
├── ActionSheet + COMPONENT_SPEC
├── ActionSheetRow + COMPONENT_SPEC
└── LoadingComponent + COMPONENT_SPEC
```

Each component includes a `COMPONENT_SPEC` object with name, version, figmaNode, description, props, tokens, and notes.

---

**End of Manifest**
