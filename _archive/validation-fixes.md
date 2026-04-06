# Component Library Validation Fixes

**Generated:** 2026-04-05  
**Based on:** validation-report.md

This document prioritizes all discrepancies found during validation into actionable fix lists.

---

## P0: Missing Critical Primitives (MUST FIX)

These components are documented in the contract and referenced by other components but not implemented. They are blocking full molecule implementation.

### 1. Image (Contract Section 2.12)
**Status:** Missing  
**Priority:** P0 - Highest  
**Referenced by:** BaseVizcon, ReviewCard, InYourCartContent, Banner, ListingCardImage  
**Impact:** ~10 molecules blocked

**Contract Spec:**
```
Props: aspectRatio (1:1 | 16:9 | 3:2 | 4:3 | Free), borderRadius (small | medium | large), src, alt, fit (cover | contain | fill)
Width: fills parent
Height: aspect ratio constrained
Default border radius: medium (8px)
```

**Implementation Notes:**
- Create in primitives.jsx
- Support lazy loading
- Support placeholder/loading state
- Integrate with image stepper for gallery context

**Estimated effort:** 4 hours

---

### 2. Carousel (Contract Section 2.11)
**Status:** Missing  
**Priority:** P0  
**Referenced by:** ReviewCard (photo carousel), ListingCollectionCarousel, Collection system  
**Impact:** 5+ molecules blocked

**Contract Spec:**
```
Props: spacingSize (Large | Small), paddingLead (bool), showPeek (bool), showRow2/Row3 (bool), showRowNColumnM (bool per cell), swapRowNColumnMContent (ReactNode slots)
Gap: 16px (Large) / 8px (Small)
Leading padding: 16px (Large) / 8px (Small)
Peek width: 200px (Large) / 32px (Small)
Rows: 1-3
Columns per row: 2-7 + optional peek
```

**Implementation Notes:**
- Create in primitives.jsx
- Use CSS scroll-snap for native feel
- Support nested carousels (Listing Collection uses this)
- Implement slot-based content (swapContent props)

**Estimated effort:** 8 hours

---

### 3. Accordion (Contract Section 2.8)
**Status:** Missing  
**Priority:** P0  
**Referenced by:** FAQ patterns, product detail sections  
**Impact:** Core interaction pattern missing

**Contract Spec:**
```
Props: expandedState (Collapsed | Expanded), hasDivider (bool), active (bool), showIcon (bool), leftElement (Icon | Multi Select), swapContent (ReactNode)
Container width: fills parent (343px default)
Title row height: 56px
Title font: Sofia Pro Regular 16px/24px
Chevron: 24×24px, rotates 180° on expand
Divider: 1px #D1D1D6, 16px horizontal inset
Content padding: 8px top, 16px L/R/bottom
Active overlay: #211E22 at 20%
Multi Select: 20×20px checkbox, 48px tap target
```

**Implementation Notes:**
- Create in primitives.jsx
- Animate height transition (max-height trick or framer-motion)
- Support controlled (expandedState prop) and uncontrolled (internal state) modes
- Integrate MultiSelect for list selection UX

**Estimated effort:** 6 hours

---

### 4. Content Card (Contract Section 2.9)
**Status:** Missing  
**Priority:** P0  
**Referenced by:** InYourCart, homepage sections  
**Impact:** Cart UI blocked

**Contract Spec:**
```
Props: emphasis (Subtle | Prominent), interactive (bool), size (Default | Condensed), state (Idle | Active | n/a), slot1/2/3 (bool), slot1Content/2/3 (ReactNode)
Border radius: 4px
Subtle: #FFFFFF bg, 1px #D1D1D6 border
Prominent: #F5F5F5 bg, no border
Default padding: 24px all sides
Condensed padding: 12px vertical, 24px horizontal
Slot gap: 4px
Interactive gap: 16px content-to-arrow
Arrow: chevronRightFilled, #4D4A4F
Active scale: 0.95×
Active overlay: #211E22 at 20%
```

**Implementation Notes:**
- Create in primitives.jsx
- Support 3 content slots with instance swap pattern
- Condensed = slot1 only, Default = all 3 slots
- Interactive adds right arrow + tap scale animation

**Estimated effort:** 5 hours

---

### 5. Tabs (Contract Section 2.10)
**Status:** Missing  
**Priority:** P0  
**Referenced by:** PDP sections, review filters, product variant selectors  
**Impact:** Core navigation primitive

**Contract Spec:**
```
Segment Props: label (string), selected (bool)
Tabs Props: resizing (Fixed | Scrollable), showTab3/4/5 (bool)
Segment height: 48px
Padding top: 12px
Padding horizontal: 16px
Background: #FFFFFF
Selected border: 2px solid #7B189F (bottom)
Unselected border: 1px solid #D1D1D6 (bottom)
Selected font: Sofia Pro Bold 16px/24px, #7B189F
Unselected font: Sofia Pro Regular 16px/24px, #4D4A4F
Fixed layout: flex: 1 0 0 per segment
Scrollable layout: flex: 0 0 auto
Container radius: 50px
Segments: 2-5 (Tab 1+2 always visible)
```

**Implementation Notes:**
- Create in primitives.jsx
- Create sub-component TabSegment
- Support controlled selected index
- Fixed mode: equal width distribution
- Scrollable mode: natural width + horizontal scroll
- Animate selected indicator (could use framer-motion or CSS transition)

**Estimated effort:** 6 hours

---

### 6. Image Stepper (Contract Section 2.13)
**Status:** Missing  
**Priority:** P0  
**Referenced by:** PDP media tray, product galleries  
**Impact:** PDP media experience blocked

**Contract Spec:**
```
Props: imageCount (number), currentIndex (number), showDots (bool), showCounter (bool), onNext, onPrev, images (array of src strings)
Container: Full width, aspect ratio 1:1 default
Image: borderRadius.medium (8px)
Dot size: 8×8px circles
Dot gap: 8px
Dot color active: #7B189F
Dot color inactive: #D1D1D6
Counter: "1 / 5" format, 13px Regular, #FFFFFF
Counter bg: rgba(77,74,79,0.5) veil
Counter position: bottom-right, 8px inset
Swipe: Horizontal pan gesture
Navigation arrows: Optional, 32×32px tap targets
```

**Implementation Notes:**
- Create in primitives.jsx
- Use CSS scroll-snap for native swipe feel
- Update dots/counter on scroll event
- Support pinch-to-zoom (optional)
- Lazy load images outside viewport

**Estimated effort:** 8 hours

---

### 7. Bottom Navigation (Contract Section 2.31)
**Status:** Partial (BottomNavigationIOS26 exists but "BottomNavigation" generic doesn't)  
**Priority:** P0 (if platform-agnostic nav is needed)  
**Impact:** Cross-platform navigation patterns

**Contract Spec:**
```
Platform variants: iOS26, Android, Web
Height: 83px (iOS), 56px (Android/Web)
Safe area: 34px (iOS), 0px (Android/Web)
Items: 3-5 tab items
Selected state: icon + label color #7B189F
Unselected state: icon + label color #4D4A4F
Icon size: 24×24px (most), 30×30px (iOS26)
Label: 10px Semi Bold (iOS26), 12px Regular (Android/Web)
```

**Implementation Notes:**
- BottomNavigationIOS26 exists and works for iOS
- Create generic BottomNavigation in primitives.jsx if cross-platform support is needed
- Otherwise, document that iOS26 variant is the only implementation

**Estimated effort:** 4 hours (if creating generic), 0 hours (if iOS26 is sufficient)

---

## P1: Missing States/Variants (SHOULD FIX)

These are components that exist but are missing documented states, variants, or props.

### 1. Button - Missing from Contract Part 2
**Status:** Implemented but undocumented  
**Priority:** P1  
**Impact:** Most-used primitive, needs documentation

**Current Implementation:**
- variation: primary, secondary, tertiary
- state: idle, hover, active, disabled
- size: default, condensed
- fullWidth, iconOnly, showLeftIcon, showRightIcon

**Fix:** Add Button to contract Part 2 (likely Section 2.0 or 2.37a) with full spec.

**Estimated effort:** 2 hours (documentation only)

---

### 2. NumericStepper - Missing size prop
**Status:** Implemented, spec incomplete  
**Priority:** P1  
**Impact:** PDP quantity selectors

**Contract mentions:** "Compact" and "Default" sizes in examples but spec doesn't include size prop.

**Fix:** Add `size: { type: "enum", values: ["Default", "Compact"], default: "Default" }` to COMPONENT_SPEC and update contract Section 2.14.

**Estimated effort:** 1 hour

---

### 3. SearchInput - Missing icon variant
**Status:** Implemented, partial spec  
**Priority:** P1  
**Impact:** Search UX polish

**Contract shows:** Search icon left, optional clear icon right, optional voice icon.

**Current Implementation:** Has icon but not documented in COMPONENT_SPEC.

**Fix:** Add `showClearIcon`, `showVoiceIcon` props to spec and contract.

**Estimated effort:** 1 hour

---

### 4. Pill - Missing icon support
**Status:** Implemented, incomplete  
**Priority:** P1  
**Impact:** Filter chips with icons (Pro badge, etc.)

**Contract mentions:** Pills can have left icon (Pro icon example in pricing).

**Current Implementation:** Text-only.

**Fix:** Add `showLeftIcon`, `iconName` props.

**Estimated effort:** 2 hours

---

### 5. Banner - Missing all variants
**Status:** Implemented in primitives.jsx AND cart.jsx/pdp.jsx/etc (duplicate)  
**Priority:** P1  
**Impact:** Promotional banners need full spec

**Contract Section 2.23 defines:**
- Props: emphasis (Subtle | Prominent), showCloseButton (bool), showIcon (bool), iconName (string), showAction (bool), actionLabel (string)
- Variants: Neutral, Primary, Positive, Negative, Warning

**Current Implementation (primitives.jsx):** Generic overlay banner, incomplete.

**Current Implementation (cart.jsx et al):** Specialized "Banner" for promotional images.

**Fix:** 
1. Rename promotional image Banner to `PromotionalBanner` or `ImageBanner`
2. Implement full Banner primitive per contract Section 2.23
3. Update contract to distinguish Banner (notification) vs. PromotionalBanner (image hero)

**Estimated effort:** 4 hours

---

## P2: Naming Inconsistencies, Documentation Gaps, Style Nits (NICE TO HAVE)

### Documentation Issues

1. **Contract Part 2B sub-sections are titled as components but are actually groupings**
   - Example: "Pricing Variation Sub-Components" is not a component name
   - Fix: Retitle to "Pricing System - Variation Components"
   - Estimated effort: 30 min

2. **Library exports 45 sub-components not documented in contract**
   - These are intentional (implementation details of molecules)
   - Fix: Add "Implementation Notes" sections to contract Part 2B listing sub-components
   - Estimated effort: 3 hours

3. **Contract uses "Bottom Sheet (Modal)" but library uses "BottomSheet"**
   - Inconsistent parenthetical naming
   - Fix: Standardize contract to use code names (BottomSheet, FullSheet) with modal clarification in description
   - Estimated effort: 30 min

4. **COMPONENT_SPEC primitives arrays use descriptive strings not component names**
   - Example: `"Text Body (Caption)"` should be `"TextBody"` with note `size="caption"`
   - This causes false positives in composition validation
   - Fix: Standardize primitive references to use actual component names + document prop requirements separately
   - Estimated effort: 2 hours (refactor all SPECs)

---

### Code Style Issues

1. **Hardcoded SVG paths in 5 files**
   - Status: Acceptable (component-specific decorative elements)
   - Optional improvement: Extract common shapes (chevrons) to icon library
   - Estimated effort: 1 hour (optional)

2. **Button is in primitives.jsx but not in contract Part 2 (primitives section)**
   - Move to primitives section or clarify that primitives.jsx includes common sub-components
   - Estimated effort: 1 hour (documentation)

3. **iOS26 components scattered in primitives.jsx**
   - Could be grouped in ios26-primitives.jsx for clarity
   - Or: Add subsection in contract Part 2: "2.38 iOS26 Platform Components"
   - Estimated effort: 2 hours (refactor) or 30 min (documentation)

4. **Molecule files (listing.jsx, cart.jsx, etc.) have duplicate exports**
   - Example: ContactInfo, ListingTitle, TableList, Vizcon appear in multiple files
   - This is expected (co-location for domain context) but could be noted in index.js
   - Fix: Add comment in index.js explaining intentional duplication
   - Estimated effort: 10 min

---

### Token Issues (Minor)

1. **Font stack uses Poppins instead of Sofia Pro**
   - Status: Known limitation, Sofia Pro not available for prototyping
   - Contract documents this as acceptable
   - No fix needed (or: purchase/license Sofia Pro)
   - Estimated effort: N/A

2. **Contract mentions $layer-20 shadow but tokens.js doesn't export layer names**
   - tokens.js uses `elevation.low/mid/high/sky`
   - Contract Part 1 uses `$layer-20` naming in some places
   - Fix: Standardize contract to use elevation names
   - Estimated effort: 30 min

---

### Icon Issues (Minor)

1. **Icon component not exported**
   - Icons are inlined via `icons` object from tokens.js
   - Molecules reference icons by name string
   - Could create `<Icon name="cart" />` wrapper component for consistency
   - Estimated effort: 1 hour

2. **Some icons use descriptive references like "Information icon"**
   - Should standardize to icon names from homebase-icons.js
   - Fix: Update contract Part 4 to map "Information icon" → "information" (or whatever the actual name is)
   - Estimated effort: 30 min

---

## Summary of Fixes by Priority

### P0 (MUST FIX) - 7 items - ~41 hours
1. Image primitive - 4h
2. Carousel primitive - 8h
3. Accordion primitive - 6h
4. Content Card primitive - 5h
5. Tabs primitive - 6h
6. Image Stepper primitive - 8h
7. Bottom Navigation (if needed) - 4h

### P1 (SHOULD FIX) - 5 items - ~10 hours
1. Button documentation - 2h
2. NumericStepper size prop - 1h
3. SearchInput icon variants - 1h
4. Pill icon support - 2h
5. Banner variants and disambiguation - 4h

### P2 (NICE TO HAVE) - 14 items - ~11.5 hours
1. Contract section retitling - 0.5h
2. Sub-component documentation - 3h
3. Name standardization - 0.5h
4. SPEC primitive references refactor - 2h
5. Hardcoded SVG extraction (optional) - 1h
6. Button documentation placement - 1h
7. iOS26 component grouping - 2h
8. Duplicate export documentation - 0.2h
9. Font stack (no fix needed) - 0h
10. Shadow token naming - 0.5h
11. Icon wrapper component - 1h
12. Icon name standardization - 0.5h

**Total estimated effort:**
- **P0:** 41 hours (~1 week)
- **P1:** 10 hours (~1.5 days)
- **P2:** 11.5 hours (~1.5 days)
- **Grand total:** 62.5 hours (~8 working days)

---

## Recommended Implementation Order

### Week 1: Critical Primitives
**Day 1-2:** Image, Content Card (9h)  
**Day 3-4:** Accordion, Tabs (12h)  
**Day 5:** Carousel (8h)

### Week 2: Remaining P0 + P1
**Day 1:** Image Stepper, NumericStepper fix (9h)  
**Day 2:** Banner refactor, Pill icons (6h)  
**Day 3:** SearchInput, Button documentation (3h)

### Week 3 (Optional): P2 Polish
**Day 1:** Contract documentation updates (4.5h)  
**Day 2:** SPEC refactoring, code cleanup (4h)  
**Day 3:** Final validation, testing (3h)

---

## Validation Checklist

After implementing fixes, re-run validation:

```bash
node validate-contract.js
```

Expected results after P0 fixes:
- ✓ Coverage: Contract-only should drop from 41 to ~34
- ✓ Composition: Issues should drop from 29 to ~7
- ✓ Tokens: Still 0 discrepancies
- ✓ Icons: Still 0 missing icons

Expected results after P1 fixes:
- ✓ Coverage: Contract-only down to ~30
- ✓ All primitives have complete COMPONENT_SPECs
- ✓ Prop validation passes 100%

Expected results after P2 fixes:
- ✓ Coverage: Documentation gap closed
- ✓ Library-only components all documented
- ✓ Naming standardized across contract and code
- ✓ A+ grade on validation

---

## Notes

### Why P0 items are critical:
- **Image:** Referenced by 10+ molecules, blocks composition validation
- **Carousel:** Used in 5+ patterns (reviews, collections, galleries)
- **Accordion:** FAQ, product details, shipping info all need this
- **Content Card:** Cart UI completely blocked
- **Tabs:** PDP variant selection, review filters, content sections
- **Image Stepper:** PDP media experience is core to commerce

### Why P1 items matter:
- Button is used everywhere but not documented
- Size variants improve mobile UX (compact states)
- Icon support improves visual clarity and brand consistency
- Banner disambiguation prevents confusion between notification and promotional use cases

### Why P2 items are nice to have:
- Documentation quality of life
- Easier onboarding for new developers
- Cleaner validation results
- Better code organization
- No functional blockers
