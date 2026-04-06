# Checkout Components Validation Report

**Generated:** 2026-04-05  
**Contract Source:** component-contract.md § Checkout Components (CH.1-CH.5)  
**Implementation:** output/components/cart.jsx

---

## Summary

All 5 checkout components documented in the contract exist as named exports in cart.jsx:
- ✅ CheckoutPayment (CH.1)
- ✅ CheckoutProduct (CH.2)
- ✅ CheckoutService (CH.3)
- ✅ CheckoutOrderSummary (CH.4)
- ✅ CheckoutDonation (CH.5)

However, **all components have issues** with token usage and primitive consistency.

---

## CH.1: CheckoutPayment

**Status:** ⚠️ **PARTIAL PASS** — Props correct, icons from constants, but token and primitive issues

### Props Validation
✅ **PASS** — All props match contract:
- `cardType`, `lastFour`, `expiry`, `name`, `showFinancing` all present with correct types and defaults

### Icon Validation
✅ **PASS** — Uses icon constants:
- `creditCard` from ICON_PATHS (line 2160)
- `arrowCTARightIOS` from ICON_PATHS (line 2169)

### Token Validation
❌ **FAIL** — Multiple magic numbers and hardcoded colors:
- ✅ `tokens.radius.medium` (line 2151, 2152)
- ✅ `tokens.color.surface.neutralSubtle` (line 2152)
- ✅ `tokens.color.border.base` (line 2159, 2177, 2179)
- ❌ Hardcoded `350` for width (should use token or document)
- ❌ Hardcoded `16` for padding (should use `tokens.spacing[2000]`)
- ❌ Hardcoded `4` for gap (should use `tokens.spacing[500]`)
- ❌ Hardcoded `8` for gap (should use `tokens.spacing[1000]`)
- ❌ Hardcoded `55`, `34` for card thumbnail (documented in contract but not tokenized)
- ❌ Hardcoded `"#211E22"` (lines 2160, 2169, 2182, 2183, 2185-2189) — should use `tokens.color.label.base`
- ❌ Hardcoded `"#363438"` (line 2178) — contract notes this is non-standard; closest token is `tokens.color.label.baseSubtle` (#4D4A4F)
- ❌ Hardcoded `25` for paddingTop (line 2168) — not a standard spacing token
- ❌ Hardcoded `13`, `700`, `600` for inline text styling (lines 2182-2189)

### Primitives Validation
⚠️ **PARTIAL** — COMPONENT_SPEC lists TextBody, TextAction, Icon but:
- ✅ Uses TextBody for "Payment Method" (line 2156)
- ✅ Uses TextBody for card number/details (lines 2163-2164)
- ✅ Uses TextAction for financing link (line 2191)
- ✅ Uses Icon primitives
- ❌ Financing partner names (lines 2182-2189) use inline `<span>` elements instead of TextBody primitives
- ❌ Hardcoded `fontFamily`, `fontSize`, `fontWeight`, `color` in spans instead of using primitives

### Issues to Fix
1. Replace hardcoded `#211E22` with `tokens.color.label.base`
2. Replace hardcoded `#363438` with `tokens.color.label.baseSubtle` (closest available)
3. Replace spacing numbers with `tokens.spacing.*`
4. Replace inline `<span>` elements in financing section with TextBody primitives
5. Consider extracting magic numbers (55, 34, 350) as local constants with comments

---

## CH.2: CheckoutProduct

**Status:** ⚠️ **PARTIAL PASS** — Props correct, primitives mostly correct, but token issues

### Props Validation
✅ **PASS** — All contract props present, plus `src` (acceptable addition):
- `productName`, `option`, `qty`, `price`, `showRemove`, `src`

### Icon Validation
✅ **PASS** — Uses Image component (not an icon)

### Token Validation
❌ **FAIL** — Multiple magic numbers:
- ✅ `tokens.color.label.baseSubtle` (lines 2276, 2277)
- ✅ `tokens.color.label.base` (line 2281)
- ✅ `tokens.font` (line 2281)
- ❌ Hardcoded `342` for width (contract: 342px, but not tokenized)
- ❌ Hardcoded `8` for gap (should use `tokens.spacing[1000]`)
- ❌ Hardcoded `262` for width (derived value, should be calculated or documented)
- ❌ Hardcoded `60` for image size (contract: 60×60px, matches but not via tokens)
- ❌ Hardcoded `8` for radius (should use `tokens.radius.medium`)
- ❌ Hardcoded `16`, `24`, `700` in price span (lines 2281)

### Primitives Validation
⚠️ **PARTIAL** — COMPONENT_SPEC lists Image, TextBody, TextAction:
- ✅ Uses Image (line 2273)
- ✅ Uses TextBody for product name, option, qty (lines 2275-2277)
- ✅ Uses TextAction for Remove (line 2282)
- ❌ Price (line 2281) uses hardcoded `<span>` instead of TextBody with bold fontStyle

### Issues to Fix
1. Replace hardcoded `8` (gap) with `tokens.spacing[1000]`
2. Replace hardcoded `8` (radius) with `tokens.radius.medium`
3. Replace price `<span>` with TextBody component using `fontStyle="Bold"` prop
4. Document derived widths (342, 262) as local constants

---

## CH.3: CheckoutService

**Status:** ⚠️ **PARTIAL PASS** — Props correct, icons from constants, but token issues

### Props Validation
✅ **PASS** — All props match contract:
- `service`, `serviceName`, `provider`, `price`, `showRemove` with correct enum and defaults

### Icon Validation
✅ **PASS** — Uses icon constants:
- `protection` from ICON_PATHS (line 2355)
- `installation` from ICON_PATHS (line 2355, conditional)

### Token Validation
❌ **FAIL** — Multiple magic numbers and hardcoded colors:
- ✅ `tokens.color.label.baseSubtle` (line 2358)
- ✅ `tokens.color.label.base` (line 2362)
- ✅ `tokens.font` (line 2362)
- ❌ Hardcoded `"#211E22"` (lines 2355, 2362) — should use `tokens.color.label.base`
- ❌ Hardcoded `282`, `8`, `210`, `24`, `4`, `16` for layout values

### Primitives Validation
⚠️ **PARTIAL** — COMPONENT_SPEC lists Icon, TextBody, TextAction:
- ✅ Uses Icon (line 2355)
- ✅ Uses TextBody for service name, provider (lines 2357, 2358)
- ✅ Uses TextAction for Remove (line 2363)
- ❌ Price (line 2362) uses hardcoded `<span>` instead of TextBody with bold

### Issues to Fix
1. Replace hardcoded `#211E22` with `tokens.color.label.base`
2. Replace spacing numbers with `tokens.spacing.*`
3. Replace price `<span>` with TextBody component
4. Document layout widths as local constants

---

## CH.4: CheckoutOrderSummary

**Status:** ❌ **FAIL** — Hand-drawn SVG icon, extensive hardcoded values

### Props Validation
✅ **PASS** — All props match contract:
- `itemCount`, `showServices`, `showProSavings`, `showBulkSavings`, `showPromoCode`, `showGiftCard`, `showEmployeeDiscount`, `showRewards`

### Icon Validation
❌ **FAIL** — Gem/rewards icon is hand-drawn SVG (lines 2455-2458):
```jsx
<svg width="28" height="28" viewBox="0 0 28 28" fill="none">
  <path d="M14 2L17.5 9.5L26 10.5L20 16.5L21.5 25L14 21L6.5 25L8 16.5L2 10.5L10.5 9.5L14 2Z" fill="#7B189F" opacity="0.3"/>
  <path d="M14 5L16.5 10.5L22.5 11.5L18 15.5L19 21.5L14 18.5L9 21.5L10 15.5L5.5 11.5L11.5 10.5L14 5Z" fill="#7B189F"/>
</svg>
```
**Should use:** Icon constant (appears to be a star/gem variant — check if exists in icon library, or add to ICON_PATHS)

### Token Validation
❌ **FAIL** — Extensive hardcoded values:
- ✅ `tokens.color.surface.primarySubtle` (line 2453)
- ✅ `tokens.color.label.base` (lines 2439, 2440)
- ✅ `tokens.color.label.positive` (lines 2472, 2473)
- ✅ `tokens.font` (lines 2439, 2440, 2460, 2501, 2502, 2505, 2506, 2507)
- ❌ Hardcoded `#211E22` (lines 2460, 2461, 2501, 2502, 2505, 2507) — should use `tokens.color.label.base`
- ❌ Hardcoded `#7B189F` (lines 2456, 2457, 2462) — should use `tokens.color.label.primary`
- ❌ Hardcoded `#247139` (line 2506) — should use `tokens.color.label.speedShipping`
- ❌ Hardcoded spacing: 375, 16, 40, 8, 7, 33, 31, 4, 28, 13, 20 throughout

### Primitives Validation
⚠️ **PARTIAL** — COMPONENT_SPEC lists TextHeading, TextBody, TextAction, Divider:
- ✅ Uses TextHeading (line 2449)
- ✅ Uses TextBody in OrderSummaryLine helper (line 2439)
- ✅ Uses TextAction (lines 2480, 2489)
- ✅ Uses Divider (line 2498)
- ❌ Extensive use of hardcoded `<span>` elements (lines 2440-2442, 2460-2464, 2501-2508)

### Issues to Fix
1. **CRITICAL:** Replace hand-drawn SVG with icon constant (add "gem" or "rewardsStar" to ICON_PATHS if needed)
2. Replace all hardcoded colors with tokens:
   - `#211E22` → `tokens.color.label.base`
   - `#7B189F` → `tokens.color.label.primary`
   - `#247139` → `tokens.color.label.speedShipping`
3. Replace spacing numbers with `tokens.spacing.*`
4. Replace hardcoded `<span>` elements with TextBody primitives where appropriate
5. Extract magic numbers (375, 33, 31, 28) as local constants

---

## CH.5: CheckoutDonation

**Status:** ⚠️ **PARTIAL PASS** — Props correct, icon from constants, but hand-rolled button

### Props Validation
✅ **PASS** — All contract props present, plus `src` (acceptable):
- `org`, `amount`, `showAddToCart`, `src`

### Icon Validation
✅ **PASS** — Uses icon constants:
- `cartAdd` from ICON_PATHS (line 2626)

### Token Validation
⚠️ **PARTIAL** — Some tokens used, some hardcoded:
- ✅ `tokens.color.border.primary` (line 2621)
- ✅ `tokens.radius.button` (line 2622)
- ✅ `tokens.color.label.primary` (lines 2626, 2628)
- ✅ `tokens.font` (line 2627)
- ❌ Hardcoded spacing: 375, 16, 120, 8, 32, 12, 4, 24

### Primitives Validation
❌ **FAIL** — COMPONENT_SPEC lists Button primitive but implementation hand-rolls it:
- ✅ Uses Image (line 2610)
- ✅ Uses TextBody (line 2613)
- ✅ Uses TextInput (line 2614)
- ✅ Uses Icon (line 2626)
- ❌ **Button is hand-rolled** (lines 2618-2630) instead of using Button primitive from primitives.jsx
  - Contract specifies: `Button { variation=Secondary, size=Condensed, leftIcon=cartAdd }`
  - Implementation: Custom div with inline styles

### Issues to Fix
1. **CRITICAL:** Replace hand-rolled button (lines 2618-2630) with Button primitive:
   ```jsx
   <Button variation="secondary" size="condensed" label="Add to Cart" showLeftIcon={true} leftIcon="cartAdd" />
   ```
2. Replace spacing numbers with `tokens.spacing.*`
3. Extract magic numbers (375, 120, 32) as local constants

---

## Cross-Cutting Issues

### 1. Magic Numbers vs Tokens
**Pattern:** All components use hardcoded spacing values instead of `tokens.spacing.*`:
- `4` → `tokens.spacing[500]`
- `8` → `tokens.spacing[1000]`
- `16` → `tokens.spacing[2000]`
- `24` → `tokens.spacing[3000]`
- `32` → `tokens.spacing[4000]`
- `40` → `tokens.spacing[5000]`

Non-standard spacing (25, 7, etc.) should be documented as local constants with contract references.

### 2. Hardcoded Color Values
**Pattern:** All components use hardcoded hex colors instead of token paths:
- `#211E22` → `tokens.color.label.base` (appears 20+ times across components)
- `#7B189F` → `tokens.color.label.primary`
- `#247139` → `tokens.color.label.speedShipping`
- `#363438` → `tokens.color.label.baseSubtle` (closest match, per contract notes)

### 3. Inline Spans vs Primitives
**Pattern:** Price displays and mixed-weight text use inline `<span>` with hardcoded styles instead of TextBody:
- CheckoutPayment: Financing partner text (lines 2182-2189)
- CheckoutProduct: Price display (line 2281)
- CheckoutService: Price display (line 2362)
- CheckoutOrderSummary: Total, savings, rewards text (lines 2440-2442, 2460-2464, 2501-2508)
- CheckoutDonation: Button text (line 2627-2629)

**Recommendation:** Where TextBody doesn't support inline weight variations, either:
- Use separate TextBody calls for each weight segment
- Extend TextBody to accept children or rich text
- Document when inline spans are acceptable (e.g., for mixed-weight inline text)

### 4. Component Size/Width Lockdowns
All components have fixed widths from the contract (350px, 342px, 282px, 375px) that are hardcoded. These are documented in the contract and may be intentional lockdowns. **Recommendation:** Extract as named constants at top of each component with contract references:
```jsx
const CONTAINER_WIDTH = 350; // Contract CH.1: Container Width
```

---

## Priority Fixes

### P0 (Critical — Breaks Contract)
1. **CheckoutOrderSummary:** Replace hand-drawn gem SVG with icon constant
2. **CheckoutDonation:** Replace hand-rolled button with Button primitive

### P1 (High — Token Compliance)
1. Replace all hardcoded `#211E22` with `tokens.color.label.base` (20+ instances)
2. Replace all hardcoded `#7B189F` with `tokens.color.label.primary`
3. Replace all hardcoded `#247139` with `tokens.color.label.speedShipping`
4. Replace all spacing numbers with `tokens.spacing.*`

### P2 (Medium — Primitive Consistency)
1. Replace price `<span>` elements with TextBody in CheckoutProduct, CheckoutService
2. Replace financing partner text spans with TextBody in CheckoutPayment
3. Replace total/savings/rewards spans with TextBody in CheckoutOrderSummary (where feasible)

### P3 (Low — Code Quality)
1. Extract container widths as named constants with contract references
2. Document non-standard spacing values (7px, 25px, etc.)
3. Add comments linking lockdown values to contract sections

---

## Files Requiring Correction

1. **output/components/cart.jsx** — All 5 checkout components need updates (lines 2143-2636)
2. **output/components/tokens.js** — May need to add "gem"/"rewardsStar" icon to ICON_PATHS or verify if it exists in full icon library

---

## Next Steps

1. Add missing icon (gem/rewards star) to ICON_PATHS in cart.jsx (or verify it exists in full icon library)
2. Create corrected version of cart.jsx with P0 and P1 fixes applied
3. Consider extending TextBody primitive to support inline weight variations (separate task)
4. Update contract with recommendations for mixed-weight inline text patterns
