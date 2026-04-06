import { useState } from "react";

// ====================================================================
// HOMEBASE BATCH 2 — EXTRACTED COMPONENTS
// ====================================================================
// Figma Source: jjLXa6QT9O4FD45VdekQwi (SF App Components Library)
// Extracted from: batch-2-component-library.jsx
// Purpose: Clean, importable versions of all Batch 2 commerce molecules
// ====================================================================

// === TOKENS & CONSTANTS ===

const HOMEBASE_FONT = "'Poppins', -apple-system, BlinkMacSystemFont, sans-serif";

const HOMEBASE_COLORS = {
  base: "#211E22",
  subtle: "#4D4A4F",
  disabled: "#93939A",
  inverse: "#FFFFFF",
  primary: "#7B189F",
  primaryActive: "#5C1277",
  sale: "#990E35",
  negative: "#9B1000",
  positive: "#245728",
  warning: "#BD5500",
  border: "#D1D1D6",
  neutralSubtle: "#F5F5F5",
  surfacePrimarySubtle: "#F8F3FA",
  primarySubtle: "#E5D1EC",
  saleSubtle: "#F2D0D9",
  negativeSubtle: "#F8C4C4",
  positiveSubtle: "#B3DBB3",
  warningSubtle: "#FFC494",
  speedShipping: "#247139",
  speedShippingBg: "#EDF7EC",
  premiumShipping: "#7B189F",
  premiumShippingBg: "#F8F3FA",
};

// === ICON PATH DATA ===

const ICON_PATHS = {
  heartUnfilled: [{ d: "M 11.94 20 C 11.81 20 11.69 19.95 11.6 19.86 L 4.21 12.2 C 3.42 11.27 3 10.12 3 8.95 C 3 6.22 5.16 4 7.83 4 C 9.54 4 11.09 4.93 11.94 6.4 C 12.8 4.93 14.35 4 16.05 4 C 18.71 4 20.88 6.22 20.88 8.95 C 20.88 10.12 20.46 11.27 19.69 12.17 L 12.28 19.85 C 12.19 19.95 12 20 11.94 20 Z", stroke: true }],
  heartFilled: [{ d: "M 11.94 20 C 11.81 20 11.69 19.95 11.6 19.86 L 4.21 12.2 C 3.42 11.27 3 10.12 3 8.95 C 3 6.22 5.16 4 7.83 4 C 9.54 4 11.09 4.93 11.94 6.4 C 12.8 4.93 14.35 4 16.05 4 C 18.71 4 20.88 6.22 20.88 8.95 C 20.88 10.12 20.46 11.27 19.69 12.17 L 12.28 19.85 C 12.19 19.94 12.07 20 11.94 20 Z", fill: true, stroke: true }],
  starFilled: [{ d: "M 10 9.5 L 12 3.5 L 14 9.5 L 20.5 9.5 L 15.5 13.5 L 17.5 20 L 12 16 L 6.5 20 L 8.5 13.5 L 3.5 9.5 L 10 9.5 Z", fill: true, stroke: true }],
  starUnfilled: [{ d: "M 10 9.5 L 12 3.5 L 14 9.5 L 20.5 9.5 L 15.5 13.5 L 17.5 20 L 12 16 L 6.5 20 L 8.5 13.5 L 3.5 9.5 L 10 9.5 Z", stroke: true }],
  arrowCTARightAndroidAndWeb: [{ d: "M 5 12 L 19 12", stroke: true }, { d: "M 14 7 L 19 12 L 14 17", stroke: true }],
  image: [{ d: "M 4 4 L 4 20 L 20 20 L 20 4 L 4 4 Z", stroke: true }, { d: "M 4 20 L 10.5 12.5 L 14 15.5 L 17 14.5 L 20 18.5", stroke: true }, { d: "M 16.5 8.8 L 15.8 9.5 L 16.5 10.2 L 17.2 9.5 L 16.5 8.8 Z", fill: true, stroke: true }],
};

const Icon = ({ name, size = 24, color = HOMEBASE_COLORS.base, fillColor }) => {
  const paths = ICON_PATHS[name];
  if (!paths) return null;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {paths.map((p, i) => (
        <path key={i} d={p.d}
          fill={p.fill ? (fillColor || color) : "none"}
          stroke={p.stroke ? color : "none"}
          strokeWidth={p.strokeWidth || 1.5}
          strokeLinecap="round" strokeLinejoin="round" />
      ))}
    </svg>
  );
};

// === PRIMITIVE DEPENDENCIES ===
// These are Batch 1 primitives used by Batch 2 molecules

const Flag = ({ label = "Sale", variant = "sale", corner = "bl-tr" }) => {
  const bgs = { default: HOMEBASE_COLORS.subtle, primary: HOMEBASE_COLORS.primary, sale: HOMEBASE_COLORS.sale, blur: "rgba(77,74,79,0.5)", custom: HOMEBASE_COLORS.base };
  const radii = { "bl-tr": "0 4px 0 8px", "tl-tr": "4px 4px 0 0", "bl-br": "0 0 4px 4px" };
  return (
    <div style={{ display: "inline-flex", padding: 4, background: bgs[variant], borderRadius: radii[corner] || "0 4px 0 8px", fontFamily: HOMEBASE_FONT, fontSize: 13, lineHeight: "19.5px", color: HOMEBASE_COLORS.inverse, ...(variant === "blur" ? { backdropFilter: "blur(5px)" } : {}) }}>
      {label}
    </div>
  );
};

const Infobadge = ({ label = "Label", variation = "primary", emphasis = "subtle" }) => {
  const subtle = { primary: { bg: HOMEBASE_COLORS.primarySubtle, text: HOMEBASE_COLORS.base }, neutral: { bg: HOMEBASE_COLORS.border, text: HOMEBASE_COLORS.base }, negative: { bg: HOMEBASE_COLORS.negativeSubtle, text: HOMEBASE_COLORS.base }, positive: { bg: HOMEBASE_COLORS.positiveSubtle, text: HOMEBASE_COLORS.base }, warning: { bg: HOMEBASE_COLORS.warningSubtle, text: HOMEBASE_COLORS.base }, sale: { bg: HOMEBASE_COLORS.saleSubtle, text: HOMEBASE_COLORS.base } };
  const prominent = { primary: { bg: HOMEBASE_COLORS.primary, text: HOMEBASE_COLORS.inverse }, neutral: { bg: HOMEBASE_COLORS.subtle, text: HOMEBASE_COLORS.inverse }, negative: { bg: HOMEBASE_COLORS.negative, text: HOMEBASE_COLORS.inverse }, positive: { bg: HOMEBASE_COLORS.positive, text: HOMEBASE_COLORS.inverse }, warning: { bg: HOMEBASE_COLORS.warning, text: HOMEBASE_COLORS.inverse }, sale: { bg: HOMEBASE_COLORS.sale, text: HOMEBASE_COLORS.inverse } };
  const s = emphasis === "prominent" ? prominent[variation] : subtle[variation];
  return (
    <div style={{ display: "inline-flex", padding: "2px 8px", borderRadius: 2, background: s.bg, fontFamily: HOMEBASE_FONT, fontSize: 13, lineHeight: "19.5px", color: s.text }}>
      {label}
    </div>
  );
};

const ReviewStars = ({ rating = 3.5, count = 125, size = 16, showCount = true }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) stars.push("full");
    else if (i === Math.ceil(rating) && rating % 1 !== 0) stars.push("half");
    else stars.push("empty");
  }
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, height: 24 }}>
      <div style={{ display: "flex", gap: 4, paddingBottom: 2 }}>
        {stars.map((fill, i) => (
          <svg key={i} width={size} height={size} viewBox="0 0 16 16" fill="none">
            {fill === "full" && <path d="M8 1.5l1.76 3.57 3.94.57-2.85 2.78.67 3.93L8 10.67l-3.52 1.68.67-3.93L2.3 5.64l3.94-.57L8 1.5z" fill={HOMEBASE_COLORS.base} />}
            {fill === "empty" && <path d="M8 1.5l1.76 3.57 3.94.57-2.85 2.78.67 3.93L8 10.67l-3.52 1.68.67-3.93L2.3 5.64l3.94-.57L8 1.5z" stroke={HOMEBASE_COLORS.base} strokeWidth="1" />}
            {fill === "half" && (
              <>
                <path d="M8 1.5l1.76 3.57 3.94.57-2.85 2.78.67 3.93L8 10.67l-3.52 1.68.67-3.93L2.3 5.64l3.94-.57L8 1.5z" stroke={HOMEBASE_COLORS.base} strokeWidth="1" />
                <clipPath id={`hc${i}`}><rect x="0" y="0" width="8" height="16" /></clipPath>
                <path d="M8 1.5l1.76 3.57 3.94.57-2.85 2.78.67 3.93L8 10.67l-3.52 1.68.67-3.93L2.3 5.64l3.94-.57L8 1.5z" fill={HOMEBASE_COLORS.base} clipPath={`url(#hc${i})`} />
              </>
            )}
          </svg>
        ))}
      </div>
      {showCount && <span style={{ fontFamily: HOMEBASE_FONT, fontSize: 13, lineHeight: "19.5px", color: HOMEBASE_COLORS.base }}>{count}</span>}
    </div>
  );
};

const FavoriteButton = ({ selected = false }) => (
  <div style={{ width: 32, height: 32, borderRadius: 50, background: "rgba(255,255,255,0.9)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
    <Icon name={selected ? "heartFilled" : "heartUnfilled"} size={24} color={HOMEBASE_COLORS.primary} fillColor={selected ? HOMEBASE_COLORS.primary : undefined} />
  </div>
);

const TextHeading = ({ text, size = "section", align = "left" }) => {
  const sizes = { page: { fontSize: 27.126, lineHeight: "32.55px", fontWeight: 700 }, section: { fontSize: 21.88, lineHeight: "28.44px", fontWeight: 700 }, subsection: { fontSize: 17.5, lineHeight: "24.5px", fontWeight: 700 } };
  return <div style={{ fontFamily: HOMEBASE_FONT, color: HOMEBASE_COLORS.base, textAlign: align, ...sizes[size] }}>{text}</div>;
};

const HBButton = ({ label = "Label", variation = "secondary", size = "condensed", fullWidth = false }) => {
  const h = size === "condensed" ? 32 : 48;
  const isSecondary = variation === "secondary";
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: h, paddingLeft: 12, paddingRight: 12, width: fullWidth ? "100%" : "auto", background: isSecondary ? HOMEBASE_COLORS.inverse : HOMEBASE_COLORS.primary, border: isSecondary ? `1px solid ${HOMEBASE_COLORS.primary}` : "none", borderRadius: 50, fontFamily: HOMEBASE_FONT, fontSize: 16, lineHeight: "24px", fontWeight: 400, color: isSecondary ? HOMEBASE_COLORS.primary : HOMEBASE_COLORS.inverse, cursor: "pointer", boxSizing: "border-box" }}>
      {label}
    </div>
  );
};

// === BEST VALUE STAMP ASSETS ===
const STAMP_SMALL = "/mnt/user-data/uploads/Small.png";
const STAMP_LARGE_EN = "/mnt/user-data/uploads/Large_English.png";
const STAMP_LARGE_FR = "/mnt/user-data/uploads/Large_French.png";

// ====================================================================
// COMPONENT 1: LISTING CARD IMAGE
// ====================================================================

export const ListingCardImage = ({
  showFlag = true,
  showFavorite = true,
  showBestValue = false,
  flagLabel = "Sale",
  flagVariant = "sale",
  favoriteSelected = false,
  width = 164,
  height = 164
}) => (
  <div style={{
    width,
    height,
    borderRadius: 8,
    overflow: "hidden",
    position: "relative",
    background: "#E8E5E9",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0
  }}>
    <Icon name="image" size={32} color={HOMEBASE_COLORS.disabled} />
    {showBestValue && (
      <div style={{ position: "absolute", top: 0, left: 0 }}>
        <div style={{ padding: 8, overflow: "hidden" }}>
          <img src={STAMP_SMALL} alt="Wayfair Verified" width={32} height={32} style={{ display: "block" }} />
        </div>
      </div>
    )}
    {showFavorite && (
      <div style={{ position: "absolute", top: 8, right: 8 }}>
        <FavoriteButton selected={favoriteSelected} />
      </div>
    )}
    {showFlag && (
      <div style={{ position: "absolute", bottom: 0, left: 0 }}>
        <Flag label={flagLabel} variant={flagVariant} />
      </div>
    )}
  </div>
);

ListingCardImage.COMPONENT_SPEC = {
  name: "ListingCardImage",
  type: "molecule",
  category: "commerce",
  figmaNode: "20608:63917",
  description: "Product listing card image container with overlays for flags, favorite button, and best value stamp. Handles image placeholder and overlay positioning.",
  primitives: ["Image", "Flag", "FavoriteButton"],
  props: {
    showFlag: { type: "boolean", default: true, description: "Show sale/new flag overlay" },
    showFavorite: { type: "boolean", default: true, description: "Show favorite heart button" },
    showBestValue: { type: "boolean", default: false, description: "Show best value stamp" },
    flagLabel: { type: "string", default: "Sale", description: "Text for flag label" },
    flagVariant: { type: "enum", values: ["sale", "primary", "default", "blur", "custom"], default: "sale", description: "Flag color variant" },
    favoriteSelected: { type: "boolean", default: false, description: "Is item favorited" },
    width: { type: "number", default: 164, description: "Image container width in px" },
    height: { type: "number", default: 164, description: "Image container height in px" }
  },
  tokens: {
    borderRadius: "8px (medium)",
    background: "#E8E5E9",
    flagPosition: "bottom-left",
    favoritePosition: "top-right (8px inset)",
    bestValuePosition: "top-left (8px padding)"
  }
};

// ====================================================================
// COMPONENT 2: SELECTED CHOICES
// ====================================================================

const SelectedValueVariants = ({ values = ["Gray", "Queen", "Firm"] }) => (
  <div style={{
    fontFamily: HOMEBASE_FONT,
    fontSize: 13,
    lineHeight: "19.5px",
    color: HOMEBASE_COLORS.subtle,
    display: "flex",
    flexWrap: "wrap"
  }}>
    {values.map((v, i) => (
      <span key={i}>{v}{i < values.length - 1 ? <span style={{ paddingRight: 4 }}>,</span> : null}</span>
    ))}
  </div>
);

export const SelectedChoices = ({ values = ["Gray", "Queen", "Firm"] }) => (
  <div style={{
    fontFamily: HOMEBASE_FONT,
    fontSize: 13,
    lineHeight: "19.5px",
    color: HOMEBASE_COLORS.subtle,
    display: "flex",
    flexWrap: "wrap"
  }}>
    {values.map((v, i) => (
      <span key={i}>{v}{i < values.length - 1 ? <span style={{ paddingRight: 4 }}>,</span> : null}</span>
    ))}
  </div>
);

SelectedChoices.COMPONENT_SPEC = {
  name: "SelectedChoices",
  type: "molecule",
  category: "commerce",
  figmaNode: "20608:63917",
  description: "Displays comma-separated selected product variant choices (e.g., color, size, firmness). Shows current configuration in PDP and cart contexts.",
  primitives: ["TextBody"],
  subComponents: {
    SelectedValueVariants: "Internal component for rendering individual variant values"
  },
  props: {
    values: { type: "array", items: "string", default: ["Gray", "Queen", "Firm"], description: "Array of selected variant values to display" }
  },
  tokens: {
    fontSize: "13px (caption)",
    lineHeight: "19.5px",
    color: "baseSubtle (#4D4A4F)",
    separator: "comma + 4px space"
  }
};

// ====================================================================
// COMPONENT 3: AVAILABLE CHOICES
// ====================================================================

export const AvailableChoices = ({ colors = 5, sizes = 3 }) => (
  <div style={{
    fontFamily: HOMEBASE_FONT,
    fontSize: 13,
    lineHeight: "19.5px",
    color: HOMEBASE_COLORS.subtle
  }}>
    {colors} Colors, {sizes} Sizes
  </div>
);

AvailableChoices.COMPONENT_SPEC = {
  name: "AvailableChoices",
  type: "molecule",
  category: "commerce",
  figmaNode: "20608:63917",
  description: "Displays count of available product choices/variants. Used on listing cards to indicate customization options before user selects.",
  primitives: ["TextBody"],
  props: {
    colors: { type: "number", default: 5, description: "Number of color options available" },
    sizes: { type: "number", default: 3, description: "Number of size options available" }
  },
  tokens: {
    fontSize: "13px (caption)",
    lineHeight: "19.5px",
    color: "baseSubtle (#4D4A4F)",
    format: "{N} Colors, {N} Sizes"
  }
};

// ====================================================================
// COMPONENT 4: LISTING CARD REVIEW STARS
// ====================================================================

export const ListingCardReviewStars = ({ rating = 3.5, count = 125, size = 16, showCount = true }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) stars.push("full");
    else if (i === Math.ceil(rating) && rating % 1 !== 0) stars.push("half");
    else stars.push("empty");
  }
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, height: 24 }}>
      <div style={{ display: "flex", gap: 4, paddingBottom: 2 }}>
        {stars.map((fill, i) => (
          <svg key={i} width={size} height={size} viewBox="0 0 16 16" fill="none">
            {fill === "full" && <path d="M8 1.5l1.76 3.57 3.94.57-2.85 2.78.67 3.93L8 10.67l-3.52 1.68.67-3.93L2.3 5.64l3.94-.57L8 1.5z" fill={HOMEBASE_COLORS.base} />}
            {fill === "empty" && <path d="M8 1.5l1.76 3.57 3.94.57-2.85 2.78.67 3.93L8 10.67l-3.52 1.68.67-3.93L2.3 5.64l3.94-.57L8 1.5z" stroke={HOMEBASE_COLORS.base} strokeWidth="1" />}
            {fill === "half" && (
              <>
                <path d="M8 1.5l1.76 3.57 3.94.57-2.85 2.78.67 3.93L8 10.67l-3.52 1.68.67-3.93L2.3 5.64l3.94-.57L8 1.5z" stroke={HOMEBASE_COLORS.base} strokeWidth="1" />
                <clipPath id={`lchc${i}`}><rect x="0" y="0" width="8" height="16" /></clipPath>
                <path d="M8 1.5l1.76 3.57 3.94.57-2.85 2.78.67 3.93L8 10.67l-3.52 1.68.67-3.93L2.3 5.64l3.94-.57L8 1.5z" fill={HOMEBASE_COLORS.base} clipPath={`url(#lchc${i})`} />
              </>
            )}
          </svg>
        ))}
      </div>
      {showCount && <span style={{ fontFamily: HOMEBASE_FONT, fontSize: 13, lineHeight: "19.5px", color: HOMEBASE_COLORS.base }}>{count}</span>}
    </div>
  );
};

ListingCardReviewStars.COMPONENT_SPEC = {
  name: "ListingCardReviewStars",
  type: "molecule",
  category: "commerce",
  figmaNode: "20608:63917",
  description: "Review stars display for listing cards. Shows 5-star rating visualization with half-star support and optional review count label.",
  primitives: ["ReviewStars", "TextBody"],
  props: {
    rating: { type: "number", default: 3.5, min: 0, max: 5, description: "Star rating value (supports half stars)" },
    count: { type: "number", default: 125, description: "Number of reviews" },
    size: { type: "number", default: 16, description: "Star icon size in px" },
    showCount: { type: "boolean", default: true, description: "Show review count label" }
  },
  tokens: {
    starSize: "16px (small)",
    starGap: "4px",
    starColor: "base (#211E22)",
    countFontSize: "13px (caption)",
    countColor: "base (#211E22)",
    containerGap: "8px",
    interactive: false
  },
  lockedProps: {
    size: "Small (16px)",
    interactive: false,
    color: "Black",
    labelStyle: "Caption"
  }
};

// ====================================================================
// COMPONENT 5: LISTING CARD PRODUCT NAME
// ====================================================================

export const ListingCardProductName = ({ name = "Product Name", maxLines = 2 }) => (
  <div style={{
    fontFamily: HOMEBASE_FONT,
    fontSize: 16,
    lineHeight: "24px",
    color: HOMEBASE_COLORS.base,
    overflow: "hidden",
    display: "-webkit-box",
    WebkitLineClamp: maxLines,
    WebkitBoxOrient: "vertical"
  }}>
    {name}
  </div>
);

ListingCardProductName.COMPONENT_SPEC = {
  name: "ListingCardProductName",
  type: "molecule",
  category: "commerce",
  figmaNode: "20608:63917",
  description: "Product name display for listing cards. Uses line clamping to truncate long names with ellipsis.",
  primitives: ["TextBody"],
  props: {
    name: { type: "string", default: "Product Name", description: "Product name to display" },
    maxLines: { type: "number", default: 2, description: "Maximum lines before truncation" }
  },
  tokens: {
    fontSize: "16px (body)",
    lineHeight: "24px",
    color: "base (#211E22)",
    fontWeight: 400,
    clamp: "2 lines (default)"
  }
};

// ====================================================================
// COMPONENT 6: LISTING CARD MANUFACTURER NAME
// ====================================================================

export const ListingCardManufacturerName = ({ name = "Manufacturer Name" }) => (
  <div style={{
    fontFamily: HOMEBASE_FONT,
    fontSize: 13,
    lineHeight: "19.5px",
    color: HOMEBASE_COLORS.subtle
  }}>
    {name}
  </div>
);

ListingCardManufacturerName.COMPONENT_SPEC = {
  name: "ListingCardManufacturerName",
  type: "molecule",
  category: "commerce",
  figmaNode: "20608:63917",
  description: "Manufacturer/brand name display for listing cards. Shows brand identity below product name.",
  primitives: ["TextBody"],
  props: {
    name: { type: "string", default: "Manufacturer Name", description: "Manufacturer/brand name" }
  },
  tokens: {
    fontSize: "13px (caption)",
    lineHeight: "19.5px",
    color: "baseSubtle (#4D4A4F)",
    fontWeight: 400
  }
};

// ====================================================================
// COMPONENT 7: LISTING CARD SPONSORED TEXT
// ====================================================================

export const ListingCardSponsoredText = () => (
  <span style={{
    fontFamily: HOMEBASE_FONT,
    fontSize: 13,
    lineHeight: "19.5px",
    color: HOMEBASE_COLORS.subtle
  }}>
    Sponsored
  </span>
);

ListingCardSponsoredText.COMPONENT_SPEC = {
  name: "ListingCardSponsoredText",
  type: "molecule",
  category: "commerce",
  figmaNode: "20608:63917",
  description: "Sponsored attribution label for paid listing cards. No props - displays 'Sponsored' text.",
  primitives: ["TextBody"],
  props: {},
  tokens: {
    fontSize: "13px (caption)",
    lineHeight: "19.5px",
    color: "baseSubtle (#4D4A4F)",
    text: "Sponsored (fixed)"
  }
};

// ====================================================================
// COMPONENT 8: LISTING CARD CURRENT ITEM BADGE
// ====================================================================

export const ListingCardCurrentItemBadge = () => (
  <Infobadge label="Current Item" variation="primary" emphasis="subtle" />
);

ListingCardCurrentItemBadge.COMPONENT_SPEC = {
  name: "ListingCardCurrentItemBadge",
  type: "molecule",
  category: "commerce",
  figmaNode: "20608:63917",
  description: "Badge indicating the currently viewed/selected product in a comparison or collection context.",
  primitives: ["Infobadge"],
  props: {},
  tokens: {
    label: "Current Item (fixed)",
    variation: "primary (locked)",
    emphasis: "subtle (locked)"
  },
  lockedProps: {
    variation: "primary",
    emphasis: "subtle"
  }
};

// ====================================================================
// COMPONENT 9: LISTING CARD VERTICAL
// ====================================================================

export const ListingCardVertical = ({
  config = "browse",
  showFlag = true,
  showBestValue = false,
  showFavorite = true,
  showChoices = true,
  showSelectedChoices = false,
  showSponsored = false,
  showCurrentItem = false,
  showInventory = false,
  showATC = true,
  isSale = false,
  showDelivery = true,
  favoriteSelected = false
}) => {
  const w = 164;

  // Helper subcomponents (from original)
  const ProductName = ({ name = "Product Name", maxLines = 2 }) => (
    <div style={{ fontFamily: HOMEBASE_FONT, fontSize: 16, lineHeight: "24px", color: HOMEBASE_COLORS.base, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: maxLines, WebkitBoxOrient: "vertical" }}>
      {name}
    </div>
  );

  const ManufacturerName = ({ name = "Manufacturer Name" }) => (
    <div style={{ fontFamily: HOMEBASE_FONT, fontSize: 13, lineHeight: "19.5px", color: HOMEBASE_COLORS.subtle }}>{name}</div>
  );

  const ListingPricing = ({ price = "$999.99", previousPrice = "$1,299.99", isSale = false, prefix, suffix, perItem, bulkPricing = false, openBox, flashDeal }) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "0 4px" }}>
        {prefix && <span style={{ fontFamily: HOMEBASE_FONT, fontSize: 17.5, lineHeight: "20px", fontWeight: 700, color: isSale ? HOMEBASE_COLORS.sale : HOMEBASE_COLORS.base }}>{prefix}</span>}
        <span style={{ fontFamily: HOMEBASE_FONT, fontSize: 17.5, lineHeight: "20px", fontWeight: 700, color: isSale ? HOMEBASE_COLORS.sale : HOMEBASE_COLORS.base }}>{price}</span>
        {suffix && <span style={{ fontFamily: HOMEBASE_FONT, fontSize: 17.5, lineHeight: "20px", fontWeight: 700, color: isSale ? HOMEBASE_COLORS.sale : HOMEBASE_COLORS.base }}>{suffix}</span>}
        {perItem && <span style={{ fontFamily: HOMEBASE_FONT, fontSize: 13, lineHeight: "19.5px", color: HOMEBASE_COLORS.subtle }}>{perItem} per item</span>}
        {previousPrice && <span style={{ fontFamily: HOMEBASE_FONT, fontSize: 13, lineHeight: "19.5px", color: HOMEBASE_COLORS.subtle, textDecoration: "line-through" }}>{previousPrice}</span>}
        {flashDeal && <Infobadge label={flashDeal} variation="sale" emphasis="prominent" />}
      </div>
      {bulkPricing && <span style={{ fontFamily: HOMEBASE_FONT, fontSize: 13, lineHeight: "19.5px", color: HOMEBASE_COLORS.subtle }}>Up to 5% off with bulk pricing</span>}
      {openBox && <span style={{ fontFamily: HOMEBASE_FONT, fontSize: 13, lineHeight: "19.5px", color: HOMEBASE_COLORS.sale }}>Open Box: {openBox}</span>}
    </div>
  );

  const DeliveryPromise = ({ speed = false, premium = false, freeText, estArrival }) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
        {premium && (
          <span style={{ background: HOMEBASE_COLORS.premiumShippingBg, padding: "0 4px", fontFamily: HOMEBASE_FONT, fontSize: 13, lineHeight: "19.5px", fontWeight: 700, color: HOMEBASE_COLORS.premiumShipping }}>FREE Full Service Delivery</span>
        )}
        {speed && (
          <span style={{ background: HOMEBASE_COLORS.speedShippingBg, padding: "0 4px", fontFamily: HOMEBASE_FONT, fontSize: 13, lineHeight: "19.5px", fontWeight: 700, color: HOMEBASE_COLORS.speedShipping }}>FREE Fast Delivery</span>
        )}
      </div>
      {freeText && <span style={{ fontFamily: HOMEBASE_FONT, fontSize: 13, lineHeight: "19.5px", color: HOMEBASE_COLORS.base }}>{freeText}</span>}
      {estArrival && <span style={{ fontFamily: HOMEBASE_FONT, fontSize: 13, lineHeight: "19.5px", color: HOMEBASE_COLORS.base }}>{estArrival}</span>}
    </div>
  );

  const SponsoredText = () => (
    <span style={{ fontFamily: HOMEBASE_FONT, fontSize: 13, lineHeight: "19.5px", color: HOMEBASE_COLORS.subtle }}>Sponsored</span>
  );

  const CurrentItemBadge = () => <Infobadge label="Current Item" variation="primary" emphasis="subtle" />;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, width: w }}>
      <ListingCardImage
        width={w}
        height={w}
        showFlag={showFlag}
        showBestValue={showBestValue}
        showFavorite={showFavorite}
        flagLabel={isSale ? "Sale" : "New"}
        flagVariant={isSale ? "sale" : "primary"}
        favoriteSelected={favoriteSelected}
      />
      {config !== "none" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {showChoices && <AvailableChoices />}
          <ProductName />
          <ManufacturerName />
          {showSelectedChoices && <SelectedChoices />}
          <ListingPricing isSale={isSale} previousPrice={isSale ? "$1,299.99" : null} flashDeal={isSale ? "50% off" : null} />
          <ReviewStars />
          {showInventory && <Infobadge label="Out of Stock" variation="neutral" emphasis="subtle" />}
          {showDelivery && <DeliveryPromise speed={true} estArrival="Get it by Tue. Mar 14" />}
          {showSponsored && <SponsoredText />}
          {showCurrentItem && <CurrentItemBadge />}
          {showATC && <HBButton label="Add to Cart" variation="secondary" size="condensed" fullWidth />}
        </div>
      )}
    </div>
  );
};

ListingCardVertical.COMPONENT_SPEC = {
  name: "ListingCardVertical",
  type: "molecule",
  category: "commerce",
  figmaNode: "20608:63917",
  description: "Primary commerce card for product listings. Vertically stacks image, metadata, pricing, reviews, shipping, and ATC button. Three config modes: Browse (standard PLP), Full (all subcomponents), None (image only for slot-based composition).",
  primitives: ["ListingCardImage", "Flag", "FavoriteButton", "Infobadge", "ReviewStars", "Button", "TextBody"],
  composition: {
    slots: [
      "Slot 1: ListingCardImage (164x164, borderRadius 8px)",
      "Slot 2: AvailableChoices (conditional)",
      "Slot 3: ProductName (16px/24px, 2-line clamp)",
      "Slot 4: ManufacturerName (13px/19.5px, baseSubtle)",
      "Slot 5: SelectedChoices (conditional)",
      "Slot 6: ListingPricing (17.5px/20px Bold)",
      "Slot 7: ReviewStars (16px, with count)",
      "Slot 8: Inventory badge (conditional)",
      "Slot 9: DeliveryPromise (conditional)",
      "Slot 10: SponsoredText (conditional)",
      "Slot 11: CurrentItemBadge (conditional)",
      "Slot 12: Add to Cart button (condensed, 32px, secondary)"
    ],
    gap: "6px between all slots",
    width: "164px (fixed)"
  },
  props: {
    config: { type: "enum", values: ["browse", "full", "none"], default: "browse", description: "Display configuration preset" },
    showFlag: { type: "boolean", default: true, description: "Show sale/new flag" },
    showBestValue: { type: "boolean", default: false, description: "Show best value stamp" },
    showFavorite: { type: "boolean", default: true, description: "Show favorite button" },
    showChoices: { type: "boolean", default: true, description: "Show available choices count" },
    showSelectedChoices: { type: "boolean", default: false, description: "Show selected variant choices" },
    showSponsored: { type: "boolean", default: false, description: "Show sponsored label" },
    showCurrentItem: { type: "boolean", default: false, description: "Show current item badge" },
    showInventory: { type: "boolean", default: false, description: "Show inventory status badge" },
    showATC: { type: "boolean", default: true, description: "Show Add to Cart button" },
    isSale: { type: "boolean", default: false, description: "Apply sale pricing and flag styling" },
    showDelivery: { type: "boolean", default: true, description: "Show delivery promise" },
    favoriteSelected: { type: "boolean", default: false, description: "Is item favorited" }
  },
  tokens: {
    cardWidth: "164px",
    imageHeight: "164px (1:1 ratio)",
    imageRadius: "8px (borderRadius.medium)",
    slotGap: "6px",
    productNameSize: "16px/24px Regular",
    manufacturerSize: "13px/19.5px Regular, baseSubtle",
    priceSize: "17.5px/20px Bold",
    atcButtonHeight: "32px (condensed)",
    atcButtonRadius: "50px",
    atcButtonVariation: "secondary"
  }
};

// ====================================================================
// COMPONENT 10: LISTING CARD HORIZONTAL
// ====================================================================

export const ListingCardHorizontal = ({
  showSelectedChoices = true,
  showSponsored = true,
  showDelivery = true,
  showATC = true
}) => {
  // Helper subcomponents (from original)
  const ProductName = ({ name = "Product Name", maxLines = 2 }) => (
    <div style={{ fontFamily: HOMEBASE_FONT, fontSize: 16, lineHeight: "24px", color: HOMEBASE_COLORS.base, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: maxLines, WebkitBoxOrient: "vertical" }}>
      {name}
    </div>
  );

  const ManufacturerName = ({ name = "Manufacturer Name" }) => (
    <div style={{ fontFamily: HOMEBASE_FONT, fontSize: 13, lineHeight: "19.5px", color: HOMEBASE_COLORS.subtle }}>{name}</div>
  );

  const ListingPricing = ({ price = "$999.99", previousPrice, isSale = false }) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "0 4px" }}>
        <span style={{ fontFamily: HOMEBASE_FONT, fontSize: 17.5, lineHeight: "20px", fontWeight: 700, color: isSale ? HOMEBASE_COLORS.sale : HOMEBASE_COLORS.base }}>{price}</span>
        {previousPrice && <span style={{ fontFamily: HOMEBASE_FONT, fontSize: 13, lineHeight: "19.5px", color: HOMEBASE_COLORS.subtle, textDecoration: "line-through" }}>{previousPrice}</span>}
      </div>
    </div>
  );

  const DeliveryPromise = ({ speed = false, estArrival }) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
        {speed && (
          <span style={{ background: HOMEBASE_COLORS.speedShippingBg, padding: "0 4px", fontFamily: HOMEBASE_FONT, fontSize: 13, lineHeight: "19.5px", fontWeight: 700, color: HOMEBASE_COLORS.speedShipping }}>FREE Fast Delivery</span>
        )}
      </div>
      {estArrival && <span style={{ fontFamily: HOMEBASE_FONT, fontSize: 13, lineHeight: "19.5px", color: HOMEBASE_COLORS.base }}>{estArrival}</span>}
    </div>
  );

  const SponsoredText = () => (
    <span style={{ fontFamily: HOMEBASE_FONT, fontSize: 13, lineHeight: "19.5px", color: HOMEBASE_COLORS.subtle }}>Sponsored</span>
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, width: 312 }}>
      <div style={{ display: "flex", gap: 8 }}>
        <div style={{ flex: "1 0 0", display: "flex", flexDirection: "column", gap: 6 }}>
          <ListingCardImage width="100%" height={164} showFlag showBestValue showFavorite />
          <AvailableChoices />
        </div>
        <div style={{ flex: "1 0 0", display: "flex", flexDirection: "column", gap: 6, minWidth: 0 }}>
          <ProductName />
          <ManufacturerName />
          {showSelectedChoices && <SelectedChoices />}
          <ListingPricing />
          <ReviewStars />
          {showDelivery && <DeliveryPromise speed estArrival="Get it by Tue. Mar 14" />}
          {showSponsored && <SponsoredText />}
          {showATC && <HBButton label="Add to Cart" variation="secondary" size="condensed" fullWidth />}
        </div>
      </div>
    </div>
  );
};

ListingCardHorizontal.COMPONENT_SPEC = {
  name: "ListingCardHorizontal",
  type: "molecule",
  category: "commerce",
  figmaNode: "30742:1760",
  description: "Horizontal layout listing card with side-by-side zones. Zone A (left): image + choices. Zone B (right): metadata + pricing. Optional Zone C (below) for supplemental content. 1:1 ratio splits evenly at 50/50.",
  primitives: ["ListingCardImage", "Flag", "FavoriteButton", "Infobadge", "ReviewStars", "Button", "TextBody"],
  composition: {
    zones: [
      "Zone A (flex: 1 0 0): ListingCardImage + AvailableChoices",
      "Zone B (flex: 1 0 0): ProductName, ManufacturerName, SelectedChoices, Pricing, ReviewStars, DeliveryPromise, SponsoredText, ATC Button",
      "Zone C (optional): Slot below Zone A + B for supplemental content"
    ],
    layout: "display: flex, gap: 8px",
    cardWidth: "312px",
    zoneGap: "8px",
    zonesVerticalGap: "6px"
  },
  props: {
    showSelectedChoices: { type: "boolean", default: true, description: "Show selected variant choices in Zone B" },
    showSponsored: { type: "boolean", default: true, description: "Show sponsored label" },
    showDelivery: { type: "boolean", default: true, description: "Show delivery promise" },
    showATC: { type: "boolean", default: true, description: "Show Add to Cart button" }
  },
  tokens: {
    cardWidth: "312px",
    zoneABSplit: "flex: 1 0 0 (50/50)",
    zoneGap: "8px",
    zoneAContents: "Image + Choices",
    zoneBContents: "Name, Price, Stars, Ship, ATC",
    zoneCContents: "Optional slot (manual)",
    ratioOptions: "1:1 (default), 1:2 (manual override)"
  }
};

// ====================================================================
// COMPONENT 11: LISTING BEST VALUE STAMP
// ====================================================================

export const ListingBestValueStamp = ({ size = "small", language = "en" }) => {
  const dim = size === "large" ? 70 : 32;
  const src = size === "large" ? (language === "fr" ? STAMP_LARGE_FR : STAMP_LARGE_EN) : STAMP_SMALL;
  return (
    <div style={{ padding: 8, overflow: "hidden" }}>
      <img src={src} alt="Wayfair Verified" width={dim} height={dim} style={{ display: "block" }} />
    </div>
  );
};

ListingBestValueStamp.COMPONENT_SPEC = {
  name: "ListingBestValueStamp",
  type: "molecule",
  category: "commerce",
  figmaNode: "29878:104690",
  description: "Verified badge overlay for listing card images. Two sizes: Small (32px, icon-only) for PLP cards, Large (70px, with text) for PDP. Positioned top-left in image container. PNG assets exported from Figma.",
  primitives: ["Image"],
  assets: {
    small: "Small.png (32x32)",
    largeEn: "Large_English.png (70x70)",
    largeFr: "Large_French.png (70x70)"
  },
  props: {
    size: { type: "enum", values: ["small", "large"], default: "small", description: "Stamp size variant" },
    language: { type: "enum", values: ["en", "fr"], default: "en", description: "Language for large stamp (English/French)" }
  },
  tokens: {
    smallSize: "32px",
    largeSize: "70px",
    padding: "8px",
    position: "top-left (absolute in image container)"
  }
};

// ====================================================================
// COMPONENT 12: CONDENSED GRID SET
// ====================================================================

export const CondensedGridSet = ({ vAlignment = "top", showTitle = true }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: vAlignment === "top" ? 8 : 24, maxWidth: 396, padding: "0 16px" }}>
    {vAlignment === "top" && showTitle && <TextHeading text="Set Title" size="section" />}
    {vAlignment === "top" && (
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 2 }}>
          <TextHeading text="Title" size="section" />
          <Icon name="arrowCTARightAndroidAndWeb" size={24} color={HOMEBASE_COLORS.base} />
        </div>
        <span style={{ fontFamily: HOMEBASE_FONT, fontSize: 16, lineHeight: "24px", color: HOMEBASE_COLORS.base }}>Subtitle</span>
      </div>
    )}
    <div style={{ display: "flex", flexWrap: "wrap", gap: 2, borderRadius: 8, overflow: "hidden" }}>
      {[0, 1, 2, 3].map(i => (
        <div key={i} style={{ flex: "1 0 calc(50% - 1px)", minWidth: 100, aspectRatio: "1 / 1" }}>
          <ListingCardImage width="100%" height="100%" showFlag showFavorite showBestValue={false} />
        </div>
      ))}
    </div>
    {vAlignment === "bottom" && (
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 2 }}>
          <TextHeading text="Title" size="section" />
          <Icon name="arrowCTARightAndroidAndWeb" size={24} color={HOMEBASE_COLORS.base} />
        </div>
        <span style={{ fontFamily: HOMEBASE_FONT, fontSize: 16, lineHeight: "24px", color: HOMEBASE_COLORS.base }}>Subtitle</span>
      </div>
    )}
  </div>
);

CondensedGridSet.COMPONENT_SPEC = {
  name: "CondensedGridSet",
  type: "molecule",
  category: "commerce",
  figmaNode: "28251:88386",
  description: "A collection display showing 4 listing card images in a 2x2 grid with title + arrow CTA. Title can appear above (top) or below (bottom) the grid. Used for category discovery on Homepage.",
  primitives: ["ListingCardImage", "TextHeading", "Icon", "TextBody"],
  composition: {
    structure: "Title (optional) + Grid (2x2) + CTA row",
    gridLayout: "2x2 (4 images), flex-wrap, gap: 2px",
    imageAspectRatio: "1:1",
    titleVariants: ["top", "bottom"]
  },
  props: {
    vAlignment: { type: "enum", values: ["top", "bottom"], default: "top", description: "Title + CTA position relative to grid" },
    showTitle: { type: "boolean", default: true, description: "Show optional set title above title/subtitle" }
  },
  tokens: {
    maxWidth: "396px",
    padding: "0 16px",
    gridGap: "2px",
    borderRadius: "8px (on grid container)",
    titleSize: "section (21.88px/28.44px Bold)",
    titleGap: "top: 8px, bottom: 24px",
    ctaIcon: "arrowCTARightAndroidAndWeb (24px)",
    subtitleSize: "16px/24px"
  }
};

// ====================================================================
// COMPONENT 13: LISTING COLLECTION CTA
// ====================================================================

export const ListingCollectionCTA = ({ location = "header" }) => {
  if (location === "header") {
    return (
      <span style={{
        fontFamily: HOMEBASE_FONT,
        fontSize: 16,
        lineHeight: "24px",
        color: HOMEBASE_COLORS.primary,
        textDecoration: "underline",
        cursor: "pointer"
      }}>
        See all
      </span>
    );
  }
  return <HBButton label="See all" variation="secondary" size="default" />;
};

ListingCollectionCTA.COMPONENT_SPEC = {
  name: "ListingCollectionCTA",
  type: "molecule",
  category: "commerce",
  figmaNode: "21465:43926",
  description: "Shared CTA used across collection components. Header variant is a text link ('See all'). Footer variant is a secondary outlined button. Default copy is 'See all', overridable.",
  primitives: ["TextAction", "Button"],
  props: {
    location: { type: "enum", values: ["header", "footer"], default: "header", description: "CTA position determines styling variant" }
  },
  tokens: {
    headerStyle: "TextAction (16px/24px, primary color, underline)",
    footerStyle: "Button (secondary, 48px height)",
    defaultLabel: "See all"
  },
  lockedProps: {
    header: "TextAction (primary, underline)",
    footer: "Button (secondary, 48px)"
  }
};

// ====================================================================
// COMPONENT 14: LISTING COLLECTION GRID
// ====================================================================

export const ListingCollectionGrid = ({ columns = 2, showCTA = true, ctaLocation = "header" }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 16, padding: "0 16px" }}>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <TextHeading text="Collection Title" size="section" />
      {showCTA && ctaLocation === "header" && <ListingCollectionCTA location="header" />}
    </div>
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${columns}, 1fr)`, gap: 12 }}>
      {[0, 1, 2, 3].map(i => (
        <ListingCardVertical
          key={i}
          config="browse"
          showFlag={i % 2 === 0}
          isSale={i % 2 === 0}
          showBestValue={i === 0}
          showDelivery={false}
          showATC={false}
        />
      ))}
    </div>
    {showCTA && ctaLocation === "footer" && (
      <div style={{ display: "flex", justifyContent: "center" }}>
        <ListingCollectionCTA location="footer" />
      </div>
    )}
  </div>
);

ListingCollectionGrid.COMPONENT_SPEC = {
  name: "ListingCollectionGrid",
  type: "molecule",
  category: "commerce",
  figmaNode: "20659:164457",
  description: "A 2-column product grid with section heading and CTA. Composes Listing Card Vertical instances with Collection CTA in header or footer position. Standard PLP/Homepage layout.",
  primitives: ["ListingCardVertical", "ListingCollectionCTA", "TextHeading"],
  composition: {
    structure: "Header (title + CTA) + Grid (N columns) + Footer CTA (optional)",
    defaultColumns: 2,
    cardVariant: "ListingCardVertical (browse config)"
  },
  props: {
    columns: { type: "number", default: 2, description: "Number of grid columns" },
    showCTA: { type: "boolean", default: true, description: "Show CTA link/button" },
    ctaLocation: { type: "enum", values: ["header", "footer"], default: "header", description: "CTA position" }
  },
  tokens: {
    padding: "0 16px",
    headerGap: "space-between (flex)",
    gridGap: "12px",
    titleSize: "section (21.88px/28.44px Bold)",
    containerGap: "16px (vertical stack)"
  }
};

// ====================================================================
// COMPONENT 15: LISTING COLLECTION CTA OVERLAY
// ====================================================================

export const ListingCollectionCTAOverlay = () => (
  <div style={{
    position: "relative",
    width: 180,
    height: 180,
    borderRadius: 8,
    overflow: "hidden",
    background: "#E8E5E9",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  }}>
    <Icon name="image" size={32} color={HOMEBASE_COLORS.disabled} />
    <div style={{
      position: "absolute",
      inset: 0,
      background: "rgba(33,30,34,0.5)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }}>
      <span style={{
        fontFamily: HOMEBASE_FONT,
        fontSize: 16,
        lineHeight: "24px",
        color: HOMEBASE_COLORS.inverse,
        fontWeight: 700,
        textDecoration: "underline"
      }}>
        See all
      </span>
    </div>
  </div>
);

ListingCollectionCTAOverlay.COMPONENT_SPEC = {
  name: "ListingCollectionCTAOverlay",
  type: "molecule",
  category: "commerce",
  figmaNode: "21465:43926",
  description: "CTA overlay variant for Condensed Grid Set. Displays 'See all' text over a darkened image placeholder. Used as the 4th tile in 2x2 grids to indicate more content.",
  primitives: ["Image", "TextAction"],
  props: {},
  tokens: {
    width: "180px",
    height: "180px",
    borderRadius: "8px",
    overlay: "rgba(33,30,34,0.5) (50% black)",
    textSize: "16px/24px",
    textColor: "inverse (#FFFFFF)",
    textWeight: 700,
    textDecoration: "underline"
  }
};

// ====================================================================
// PRIMITIVES COMPOSITION REFERENCE
// ====================================================================

export const PRIMITIVES_COMPOSITION_MAP = {
  ListingCardImage: {
    primitives: ["Image", "Flag", "FavoriteButton"],
    lockedProps: "Image.radius=medium (8px), Flag.corner=bl-tr, FavBtn positioned top-right"
  },
  ListingPricing: {
    primitives: ["TextBody", "Infobadge"],
    lockedProps: "Price=17.5px Bold, Previous=13px strikethrough, FlashDeal badge=Sale Prominent"
  },
  ListingCardReviewStars: {
    primitives: ["ReviewStars"],
    lockedProps: "size=Small (16px), interactive=false, color=Black, label=Caption"
  },
  ListingCardATC: {
    primitives: ["Button"],
    lockedProps: "variation=secondary, size=condensed (32px), fullWidth, radius=50px"
  },
  DeliveryPromise: {
    primitives: ["TextBody (Bold 13px)"],
    lockedProps: "Speed=green bg+text, Premium=purple bg+text, height=20px per badge"
  },
  ListingCardCurrentItemBadge: {
    primitives: ["Infobadge"],
    lockedProps: "variation=primary, emphasis=subtle"
  },
  ListingCollectionCTA: {
    primitives: ["TextAction", "Button"],
    lockedProps: "Header=TextAction(primary, underline), Footer=Button(secondary, 48px)"
  }
};

// ====================================================================
// LAYOUT SPECS
// ====================================================================

export const LAYOUT_SPECS = {
  ListingCardVertical: {
    cardWidth: "164px (flex in grid)",
    imageHeight: "164px (1:1)",
    imageRadius: "8px (borderRadius.medium)",
    subBlockGap: "6px",
    productName: "16px/24px Regular",
    manufacturer: "13px/19.5px Regular, baseSubtle",
    price: "17.5px/20px Bold",
    atcButton: "32px, secondary, 50px radius"
  },
  ListingCardHorizontal: {
    cardWidth: "312px",
    zoneABSplit: "flex: 1 0 0 (50/50)",
    zoneGap: "8px",
    zoneAContents: "Image + Choices",
    zoneBContents: "Name, Price, Stars, Ship, ATC",
    zoneCContents: "Slot below zones A+B",
    ratioOptions: "1:1, 1:2 (manual)"
  }
};
