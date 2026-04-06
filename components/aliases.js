// Component Aliases — Maps contract names to library exports
// Use this when the contract expects one name but the library uses another

import {
  BottomNavigationIOS26,
  SpecialOffers,
  SpecialPromotionalOfferType,
  FinancingMessage,
  PricingVariationListingCard,
  PricingVariationPDP,
  PricingVariationPrevious,
  PricingVariationSecondary,
  PromoMessage,
  FlashDealPercentageOff,
  FlashDealEventTimerBadge,
  PricingMessage,
  VatPricingMessage,
  PricingPrefix,
  PricingSuffix,
  OpenBoxPrice,
  BrandNewPrice,
} from "./index.js";

// PRIMITIVES
// Section 2.31: Bottom Navigation
export const BottomNavigation = BottomNavigationIOS26;

// MOLECULES - DOMAIN D: PRICING

// Section D.2: Pricing Variation Sub-Components
// The contract describes these as a group, all are implemented
export const PricingVariationSubComponents = {
  ListingCard: PricingVariationListingCard,
  PDP: PricingVariationPDP,
  Previous: PricingVariationPrevious,
  Secondary: PricingVariationSecondary,
};

// Section D.3: Promotional Overlay Components
// The contract describes these as a group, all are implemented
export const PromotionalOverlayComponents = {
  PromoMessage,
  FlashDealPercentageOff,
  FlashDealEventTimerBadge,
};

// Section D.4: Supporting Pricing Elements
// The contract describes these as a group, all are implemented
export const SupportingPricingElements = {
  PricingMessage,
  VatPricingMessage,
  PricingPrefix,
  PricingSuffix,
  OpenBoxPrice,
  BrandNewPrice,
};

// Section D.6: Special Promotional Offer
// The contract name is singular, library has both container and type
export const SpecialPromotionalOffer = SpecialOffers; // Container component
export { SpecialPromotionalOfferType }; // Re-export the type component

// Section D.7: Financing Price Transformation Message
// Contract uses long name, library uses short name
export const FinancingPriceTransformationMessage = FinancingMessage;

// NAMING CONVENTION ALIASES
// Common variations that might be searched for

// Title case variations
export const BasketCard = null; // Not yet implemented — see validation report E.3
export const SavedBasketCard = null; // Not yet implemented — see validation report E.4
export const BasketPricing = null; // Not yet implemented — see validation report E.1
export const BasketCardSubtitle = null; // Not yet implemented — see validation report E.2
export const OrderSummary = null; // Not yet implemented — see validation report E.5
export const ServicesList = null; // Not yet implemented — see validation report E.6

// Documented but not implemented (Collection/Editorial/Shipping domain)
export const CollectionHeading = null; // Not yet implemented — see validation report A.1
export const ResponsiveImageCard = null; // Not yet implemented — see validation report A.2
export const CompactImageCard = null; // Not yet implemented — see validation report A.3
export const CollectionCarousel = null; // Not yet implemented — see validation report A.4
export const CollectionGrid = null; // Not yet implemented — see validation report A.5
export const Collection = null; // Not yet implemented — see validation report A.6
export const CollectionCallout = null; // Not yet implemented — see validation report A.7
export const ListingCardVertical = null; // Not yet implemented — see validation report A.8
export const ListingCardHorizontal = null; // Not yet implemented — see validation report A.9
export const ListingBestValueStamp = null; // Not yet implemented — see validation report A.10
export const ListingCollectionCTA = null; // Not yet implemented — see validation report A.11
export const CondensedGridSet = null; // Not yet implemented — see validation report A.14
export const ListingCollectionGrid = null; // Not yet implemented — see validation report A.15
export const EditorialMedia = null; // Not yet implemented — see validation report A.17
export const EditorialText = null; // Not yet implemented — see validation report A.18
export const Editorial = null; // Not yet implemented — see validation report A.19
export const CustomerPhotosCarousel = null; // Not yet implemented — see validation report A.20
export const Testimonial = null; // Not yet implemented — see validation report B.5
export const ShippingWidget = null; // Not yet implemented — see validation report C.1
export const DeliveryPromiseBadges = null; // Not yet implemented — see validation report C.2
export const ZipCodeInput = null; // Not yet implemented — see validation report C.3
