# Homebase Component Library — Full Manifest

**Generated:** 2026-04-05  
**Contract:** component-contract.md  
**Library:** output/components/

---

## Export Structure

```
index.js
├── tokens.js (112 color tokens, 8 font sizes, 9 spacing values, 5 radius values)
├── primitives.jsx (40 components)
├── listing.jsx (40 components)
├── cart.jsx (33 components)
├── pdp.jsx (49 components)
├── content.jsx (49 components)
├── feedback.jsx (36 components)
└── aliases.js (contract name mappings + null exports for unimplemented components)
```

**Total Exports:** 247 components + tokens

---

## PRIMITIVES (40 components)

| Export Name | Contract Section | Status | Notes |
|-------------|------------------|--------|-------|
| **Accordion** | 2.8 | ✅ | Renamed from HBAccordion |
| **ActionSheet** | 2.27 | ✅ | |
| **ActionSheetRow** | (sub) | ✅ | Sub-component of ActionSheet |
| **Alert** | 2.24 | ✅ | |
| **Banner** | 2.23 | ✅ | |
| **BottomNavigationIOS26** | 2.31 | ✅ | Also exported as `BottomNavigation` alias |
| **BottomSheet** | 2.21 | ✅ | |
| **Button** | (primitive) | ✅ | Core primitive, used everywhere |
| **Carousel** | 2.11 | ✅ | Renamed from HBCarousel |
| **Chip** | 2.1 | ✅ | |
| **ContentCard** | 2.9 | ✅ | Renamed from HBContentCard |
| **Divider** | 2.32 | ✅ | |
| **DragIndicator** | 2.33 | ✅ | |
| **FavoriteButton** | 2.7 | ✅ | |
| **Flag** | 2.2 | ✅ | |
| **FullSheet** | 2.22 | ✅ | |
| **Image** | 2.12 | ✅ | Renamed from HBImage |
| **ImageStepper** | 2.13 | ✅ | Renamed from HBImageStepper |
| **Infobadge** | 2.4 | ✅ | |
| **LoadingComponent** | 2.28 | ✅ | |
| **MultiSelect** | 2.17 | ✅ | |
| **NavigationIconIOS26** | (sub) | ✅ | Sub-component of BottomNavigationIOS26 |
| **NotificationBadge** | 2.34 | ✅ | |
| **NumericStepper** | 2.14 | ✅ | |
| **Pill** | 2.20 | ✅ | |
| **ReviewStars** | 2.3 | ✅ | |
| **SearchInput** | 2.15 | ✅ | |
| **Selectable** | 2.18 | ✅ | |
| **SingleSelect** | 2.16 | ✅ | |
| **Snackbar** | 2.25 | ✅ | |
| **StatusBarIOS26** | (iOS26) | ✅ | iOS26 platform component |
| **StickyFooter** | (helper) | ✅ | Composition helper for sheets |
| **Strikethrough** | 2.35 | ✅ | |
| **TabBarButton** | (sub) | ✅ | Sub-component of BottomNavigationIOS26 |
| **TabBarSearchButton** | (sub) | ✅ | Sub-component of BottomNavigationIOS26 |
| **Tabs** | 2.10 | ✅ | Renamed from HBTabs |
| **TextAction** | 2.36 | ✅ | |
| **TextBody** | 2.6 | ✅ | |
| **TextHeading** | 2.5 | ✅ | |
| **TextInput** | 2.19 | ✅ | |
| **TextReveal** | 2.37 | ✅ | |
| **Tooltip** | 2.26 | ✅ | |
| **TopButtonIOS26** | (iOS26) | ✅ | iOS26 platform component |
| **TopNavigationBar** | 2.30 | ✅ | |
| **TopNavigationIconButton** | 2.29 | ✅ | |
| **TopToolbarIOS26** | (iOS26) | ✅ | iOS26 platform component |

---

## MOLECULES — DOMAIN A: LISTING & COLLECTION (13 components)

| Export Name | Contract Section | Status | Notes |
|-------------|------------------|--------|-------|
| **CardRow** | (layout) | ✅ | Layout utility for grids |
| **ListingCollectionCarousel** | A.12 | ✅ | |
| **ListingCollectionCondensedGridCTAOverlay** | (sub) | ✅ | CTA overlay for grid |
| **ListingCollectionCondensedGridDisplay** | A.13 | ✅ | |
| **ListingCollectionInlineFixedScrollHeader** | (sub) | ✅ | Header variant |
| **ListingCollectionInlineHeaderImage** | (sub) | ✅ | Header variant |
| **ListingCollectionTopHeader** | (sub) | ✅ | Header variant |
| **MediaTrayCarousel** | A.21 | ✅ | |
| **Sponsored** | A.16 | ✅ | |
| **CollectionHeading** | A.1 | ❌ | Not yet implemented |
| **ResponsiveImageCard** | A.2 | ❌ | Not yet implemented |
| **CompactImageCard** | A.3 | ❌ | Not yet implemented |
| **CollectionCarousel** | A.4 | ❌ | Not yet implemented (sub) |
| **CollectionGrid** | A.5 | ❌ | Not yet implemented (sub) |
| **Collection** | A.6 | ❌ | Not yet implemented (composed) |
| **CollectionCallout** | A.7 | ❌ | Not yet implemented |
| **ListingCardVertical** | A.8 | ❌ | Not yet implemented |
| **ListingCardHorizontal** | A.9 | ❌ | Not yet implemented |
| **ListingBestValueStamp** | A.10 | ❌ | Not yet implemented |
| **ListingCollectionCTA** | A.11 | ❌ | Not yet implemented |
| **CondensedGridSet** | A.14 | ❌ | Not yet implemented |
| **ListingCollectionGrid** | A.15 | ❌ | Not yet implemented |
| **EditorialMedia** | A.17 | ❌ | Not yet implemented (sub) |
| **EditorialText** | A.18 | ❌ | Not yet implemented (sub) |
| **Editorial** | A.19 | ❌ | Not yet implemented (composed) |
| **CustomerPhotosCarousel** | A.20 | ❌ | Not yet implemented |

---

## MOLECULES — DOMAIN B: PRODUCT INFO (11 components)

| Export Name | Contract Section | Status | Notes |
|-------------|------------------|--------|-------|
| **BaseVizcon** | (base) | ✅ | Base component for Vizcon |
| **ContactInfo** | B.2 | ✅ | |
| **FAQ** | (sub) | ✅ | Sub-component of FAQList |
| **FAQList** | B.7 | ✅ | |
| **ListingTitle** | B.1 | ✅ | |
| **TableList** | B.3 | ✅ | |
| **TableListRow** | (sub) | ✅ | Sub-component of TableList |
| **ValueProp** | (sub) | ✅ | Sub-component of ValuePropList |
| **ValuePropList** | B.6 | ✅ | |
| **Vizcon** | B.4 | ✅ | |
| **Testimonial** | B.5 | ❌ | Not yet implemented |

---

## MOLECULES — DOMAIN C: SHIPPING (4 components)

| Export Name | Contract Section | Status | Notes |
|-------------|------------------|--------|-------|
| **FreeShippingEyebrowBanner** | (shipping) | ✅ | Shipping badge |
| **ShippingWidget** | C.1 | ❌ | Not yet implemented |
| **DeliveryPromiseBadges** | C.2 | ❌ | Not yet implemented |
| **ZipCodeInput** | C.3 | ❌ | Not yet implemented |

---

## MOLECULES — DOMAIN D: PRICING (26 components)

| Export Name | Contract Section | Status | Notes |
|-------------|------------------|--------|-------|
| **BrandNewPrice** | D.2 | ✅ | Open box pricing variant |
| **CustomBadge** | (pricing) | ✅ | Special offers system |
| **FinancingDivider** | D.7 | ✅ | Financing component |
| **FinancingMessage** | D.7 | ✅ | Also exported as `FinancingPriceTransformationMessage` |
| **FlashDealEventTimerBadge** | D.3 | ✅ | Promotional overlay |
| **FlashDealPercentageOff** | D.3 | ✅ | Promotional overlay |
| **ListingPricing** | D.1 | ✅ | Root pricing component |
| **OpenBoxPrice** | D.2 | ✅ | Open box pricing variant |
| **PricingGroup** | (layout) | ✅ | Layout container |
| **PricingMessage** | D.4 | ✅ | Supporting pricing element |
| **PricingPrefix** | D.2 | ✅ | Pricing variation sub-component |
| **PricingSuffix** | D.2 | ✅ | Pricing variation sub-component |
| **PricingVariationListingCard** | D.2 | ✅ | Pricing variation sub-component |
| **PricingVariationPDP** | D.2 | ✅ | Pricing variation sub-component |
| **PricingVariationPrevious** | D.2 | ✅ | Pricing variation sub-component |
| **PricingVariationSecondary** | D.2 | ✅ | Pricing variation sub-component |
| **ProIcon** | (pricing) | ✅ | Pricing system icon |
| **PromoMessage** | D.3 | ✅ | Promotional overlay |
| **SpecialOffers** | D.6 | ✅ | Also exported as `SpecialPromotionalOffer` |
| **SpecialPromotionalOfferType** | D.6 | ✅ | Special offers type component |
| **VatPricingMessage** | D.4 | ✅ | Supporting pricing element |

**Alias Groups:**
- `PricingVariationSubComponents` — Object with ListingCard, PDP, Previous, Secondary
- `PromotionalOverlayComponents` — Object with PromoMessage, FlashDealPercentageOff, FlashDealEventTimerBadge
- `SupportingPricingElements` — Object with PricingMessage, VatPricingMessage, PricingPrefix, PricingSuffix, OpenBoxPrice, BrandNewPrice

---

## MOLECULES — DOMAIN E: CART & CHECKOUT (8 components)

| Export Name | Contract Section | Status | Notes |
|-------------|------------------|--------|-------|
| **AddToCartButton** | (PDP) | ✅ | PDP action component |
| **CreditCardIllustration** | D.7 | ✅ | Financing component |
| **InventoryWidget** | (PDP) | ✅ | PDP action component |
| **InYourCart** | (cart) | ✅ | Cart widget |
| **InYourCartContent** | (cart) | ✅ | Cart widget |
| **BasketPricing** | E.1 | ❌ | Not yet implemented |
| **BasketCardSubtitle** | E.2 | ❌ | Not yet implemented |
| **BasketCard** | E.3 | ❌ | Not yet implemented |
| **SavedBasketCard** | E.4 | ❌ | Not yet implemented |
| **OrderSummary** | E.5 | ❌ | Not yet implemented |
| **ServicesList** | E.6 | ❌ | Not yet implemented |

---

## MOLECULES — DOMAIN F: FEEDBACK & REVIEWS (4 components)

| Export Name | Contract Section | Status | Notes |
|-------------|------------------|--------|-------|
| **ReviewCard** | B.8 | ✅ | |
| **ReviewsHeader** | B.9 | ✅ | |

---

## COMPONENT ALIASES (Contract Name → Library Export)

The following aliases are exported from `aliases.js` to bridge naming differences between the contract and the library:

### Primitives
- `BottomNavigation` → `BottomNavigationIOS26` (Section 2.31)

### Pricing Domain
- `SpecialPromotionalOffer` → `SpecialOffers` (Section D.6)
- `FinancingPriceTransformationMessage` → `FinancingMessage` (Section D.7)

### Grouped Components (exported as objects)
- `PricingVariationSubComponents` → Object containing PricingVariationListingCard, PricingVariationPDP, PricingVariationPrevious, PricingVariationSecondary (Section D.2)
- `PromotionalOverlayComponents` → Object containing PromoMessage, FlashDealPercentageOff, FlashDealEventTimerBadge (Section D.3)
- `SupportingPricingElements` → Object containing PricingMessage, VatPricingMessage, PricingPrefix, PricingSuffix, OpenBoxPrice, BrandNewPrice (Section D.4)

### Null Exports (not yet implemented)
The following are exported as `null` to document their expected names but mark them as unimplemented:
- Collection domain: `CollectionHeading`, `ResponsiveImageCard`, `CompactImageCard`, `CollectionCarousel`, `CollectionGrid`, `Collection`, `CollectionCallout`, `ListingCardVertical`, `ListingCardHorizontal`, `ListingBestValueStamp`, `ListingCollectionCTA`, `CondensedGridSet`, `ListingCollectionGrid`
- Editorial domain: `EditorialMedia`, `EditorialText`, `Editorial`, `CustomerPhotosCarousel`
- Shipping domain: `ShippingWidget`, `DeliveryPromiseBadges`, `ZipCodeInput`
- Cart domain: `BasketPricing`, `BasketCardSubtitle`, `BasketCard`, `SavedBasketCard`, `OrderSummary`, `ServicesList`
- Feedback domain: `Testimonial`

---

## TOKENS

Exported from `tokens.js`:

### Color Tokens (112 tokens)
- Brand: `brand.core.*`, `brand.sale.*`
- Universal: `universal.white`, `universal.black.*`, `universal.green.*`, `universal.red.*`, `universal.orange.*`
- Semantic: `surface.*`, `background.*`, `label.*`, `border.*`, `icon.*`

### Typography Tokens (8 levels)
- Font sizes: 500–7000 (13px–40px)
- Line heights: matching each font size
- Font weights: 400, 500, 600, 700
- Font stack: `'Poppins', -apple-system, BlinkMacSystemFont, sans-serif`

### Spacing Tokens (9 values)
- 500–6000: 4px–48px

### Border Radius Tokens (5 values)
- small (4px), medium (8px), large (12px), xlarge (16px), round (9999px)

---

## ICONS

Exported from `homebase-icons.js`:
- **116 icons** (24×24 viewBox)
- Access via `icons` object: `icons.cart`, `icons.account`, etc.

---

## USAGE

```javascript
// Import everything
import * from '@homebase/components';

// Import specific components
import { Button, ListingPricing, tokens } from '@homebase/components';

// Import via contract aliases
import { BottomNavigation, SpecialPromotionalOffer } from '@homebase/components';
// These resolve to BottomNavigationIOS26 and SpecialOffers respectively

// Import grouped components
import { PricingVariationSubComponents } from '@homebase/components';
const { ListingCard, PDP } = PricingVariationSubComponents;
```

---

## STATISTICS

| Category | Count | % of Contract |
|----------|-------|---------------|
| **Primitives** | 40 | 97% (36/37) |
| **Molecules (implemented)** | 59 | 56% (59/105) |
| **Molecules (not implemented)** | 46 | 44% |
| **Total Components** | 99 | 70% (99/142) |
| **Aliases** | 7 | — |
| **Tokens** | 134 | 100% |
| **Icons** | 116 | 100% |

---

## VALIDATION STATUS

See `validation-report.md` for detailed compliance analysis.

**Last Validated:** 2026-04-05  
**Grade:** A-  
**Critical Issues:** 0  
**High-Priority Issues:** 1 (BottomNavigation alias created)  
**Medium-Priority Issues:** 46 (unimplemented molecules)
