import { useState } from "react";

// ═══════════════════════════════════════════════════════════════════════════════
// HOMEBASE MOLECULES — BATCH 5: PRICING EXTENSIONS, CART & INVENTORY
// ═══════════════════════════════════════════════════════════════════════════════
// Extracted from: Figma SF App Components Library (jjLXa6QT9O4FD45VdekQwi)
// Primitives Source: Homebase App Components (mN0VlXdyPJ8XLn5BOotiGm)
// Version: Batch 5 — April 2026
//
// Components in this file:
// - CustomBadge
// - SpecialPromotionalOfferType
// - SpecialOffers (composed)
// - FinancingDivider
// - FinancingTitle (embedded in FinancingMessage)
// - CreditCardIllustration
// - FinancingMessage (composed, aka FinancingPriceTransformationMessage)
// - Banner
// - AddToCartButton
// - InventoryWidget

// Load Poppins (Sofia Pro fallback for prototyping)
const fontLink = document.createElement("link");
fontLink.href = "https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap";
fontLink.rel = "stylesheet";
if (!document.querySelector('link[href*="Poppins"]')) {
  document.head.appendChild(fontLink);
}

// ─── Design Tokens ───────────────────────────────────────────────────────────
const T = {
  color: {
    brand: { primary: "#7B189F", hover: "#893CAA", active: "#5C1277" },
    sale: { primary: "#990E35", subtle: "#F2D0D9" },
    green: { 30: "#4DA35D" },
    label: {
      base: "#211E22", baseSubtle: "#4D4A4F", inverse: "#FFFFFF",
      primary: "#7B189F", disabled: "#93939A", sale: "#990E35",
      positive: "#245728", negative: "#9B1000", warning: "#BD5500"
    },
    background: {
      primary: "#7B189F", disabled: "#93939A", disabledSubtle: "#F5F5F5",
      neutralSubtle: "#D1D1D6", positiveSubtle: "#B3DBB3", negativeSubtle: "#F8C4C4",
      warningSubtle: "#FFC494", secondaryIdle: "#FFFFFF", speedShipping: "#EDF7EC"
    },
    border: {
      base: "#D1D1D6", primary: "#7B189F", secondaryIdle: "#4D4A4F",
      disabled: "#93939A", tertiaryIdleSubtle: "#93939A"
    },
    surface: { primarySubtle: "#F8F3FA", neutralSubtle: "#F5F5F5" },
    neutral: { 70: "#363438" },
  },
  spacing: { 500: 4, 1000: 8, 1500: 12, 2000: 16, 2500: 20, 3000: 24, 4000: 32 },
  radius: { small: 4, medium: 8, large: 12, button: 50, round: 9999 },
  font: "'Poppins', -apple-system, BlinkMacSystemFont, sans-serif",
};

// ─── Icon SVG Paths (from homebase-icons.js) ─────────────────────────────────
const ICON_PATHS = {
  check: [{ d: "M 17 7 L 10.45 16.74 L 6 12.2", stroke: true }],
  chevronDown: [{ d: "M 17 10.5 L 12 15.5 L 7 10.5", stroke: true }],
  chevronUp: [{ d: "M 7.03 13.5 L 12.03 8.5 L 17.03 13.5", stroke: true }],
  information: [
    { d: "M 21 12 C 21 16.97 16.97 21 12 21 C 7.03 21 3 16.97 3 12 C 3 7.03 7.03 3 12 3 C 16.97 3 21 7.03 21 12 Z", stroke: true },
    { d: "M 12 11.54 L 12 15.54", stroke: true },
    { d: "M 12 8.5 L 12 8.5", stroke: true },
  ],
  creditCard: [
    { d: "M 4 6 L 20 6 C 20.55 6 21 6.45 21 7 L 21 17 C 21 17.55 20.55 18 20 18 L 4 18 C 3.45 18 3 17.55 3 17 L 3 7 C 3 6.45 3.45 6 4 6 Z", stroke: true },
    { d: "M 3 10.37 L 21 10.37", stroke: true },
  ],
  cart: [
    { d: "M 7.5 13 L 5.45 3 L 3 3", stroke: true },
    { d: "M 19.02 17.96 L 5.09 17.96 L 7.5 13.04 L 19.02 13.04 L 21 5.04 L 6.45 5.04", stroke: true },
    { d: "M 8.5 20 C 8.5 20.28 8.28 20.5 8 20.5 C 7.72 20.5 7.5 20.28 7.5 20 C 7.5 19.72 7.72 19.5 8 19.5 C 8.28 19.5 8.5 19.72 8.5 20 Z", fill: true, stroke: true },
    { d: "M 16.5 20 C 16.5 20.28 16.28 20.5 16 20.5 C 15.72 20.5 15.5 20.28 15.5 20 C 15.5 19.72 15.72 19.5 16 19.5 C 16.28 19.5 16.5 19.72 16.5 20 Z", fill: true, stroke: true },
  ],
  tag: [
    { d: "M 11.77 4.22 L 4.23 4 L 4 11.54 L 12.2 20.24 L 19.96 12.93 L 11.77 4.22 Z", stroke: true },
    { d: "M 9.48 9.23 C 9.48 9.51 9.26 9.73 8.98 9.73 C 8.7 9.73 8.48 9.51 8.48 9.23 C 8.48 8.95 8.7 8.73 8.98 8.73 C 9.26 8.73 9.48 8.95 9.48 9.23 Z", fill: true, stroke: true },
  ],
};

function Icon({ name, size = 24, color = T.color.label.base, style: extraStyle }) {
  const paths = ICON_PATHS[name];
  if (!paths) return null;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={extraStyle}>
      {paths.map((p, i) => (
        <path key={i} d={p.d}
          stroke={p.stroke ? color : "none"}
          strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
          fill={p.fill ? color : "none"} />
      ))}
    </svg>
  );
}

// Wayfair Pinwheel Loading Mark (for AddToCartButton)
const WayfairPinwheel = ({ color = "#FFFFFF", size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" style={{ animation: "spin 1.2s ease-in-out infinite" }}>
    <path d="M10 2C10 2 12.5 5.5 10 10C7.5 5.5 10 2 10 2Z" fill={color} opacity="0.9"/>
    <path d="M18 10C18 10 14.5 12.5 10 10C14.5 7.5 18 10 18 10Z" fill={color} opacity="0.7"/>
    <path d="M10 18C10 18 7.5 14.5 10 10C12.5 14.5 10 18 10 18Z" fill={color} opacity="0.5"/>
    <path d="M2 10C2 10 5.5 7.5 10 10C5.5 12.5 2 10 2 10Z" fill={color} opacity="0.3"/>
  </svg>
);

// ═══════════════════════════════════════════════════════════════════════════════
// COMPONENT_SPEC: CustomBadge
// ═══════════════════════════════════════════════════════════════════════════════
// Node: 33437:108432
// Type: Molecule
// Primitives: Text Body (Caption 13/19.5), SVG chevron tail
//
// Description:
// Pennant-shaped badge with colored background, left-rounded corners, and chevron tail on right.
// Used within Special Promotional Offer Type for coupon/promotion indicators.
//
// Props:
// - label: string (default: "Extra 25% off with Code")
// - badgeColor: color (default: "#C8FFCD" - light green)
// - borderColor: color (default: "#4DA35D" - Green/30)
//
// Dimensions:
// - Border: 1.5px solid (left, top, bottom only)
// - Border Radius: 4px (top-left, bottom-left corners only)
// - Padding: 8px left, 4px right
// - Font: Sofia Pro Regular 13/19.5
// - Text Color: #211E22 (label.base)
// - Chevron Tail: ~11px wide SVG, same fill/stroke as badge
// ═══════════════════════════════════════════════════════════════════════════════

export function CustomBadge({
  label = "Extra 25% off with Code",
  badgeColor = "#C8FFCD",
  borderColor = "#4DA35D"
}) {
  return (
    <div style={{ display: "inline-flex", alignItems: "center", borderRadius: T.radius.small }}>
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "center",
        background: badgeColor,
        borderLeft: `1.5px solid ${borderColor}`,
        borderTop: `1.5px solid ${borderColor}`,
        borderBottom: `1.5px solid ${borderColor}`,
        borderTopLeftRadius: T.radius.small,
        borderBottomLeftRadius: T.radius.small,
        paddingLeft: 8, paddingRight: 4,
        fontFamily: T.font, fontSize: 13, lineHeight: "19.5px", fontWeight: 400,
        color: T.color.label.base, whiteSpace: "nowrap",
      }}>
        {label}
      </div>
      {/* Chevron tail */}
      <svg width="11" height="100%" viewBox="0 0 11 24" style={{ display: "block", flexShrink: 0 }}>
        <path d="M0 0 L0 24 L11 12 Z" fill={badgeColor} stroke={borderColor} strokeWidth="1.5"
          strokeLinejoin="round" strokeLinecap="round" />
      </svg>
    </div>
  );
}

// COMPONENT_SPEC for CustomBadge
export const CUSTOM_BADGE_SPEC = {
  name: "CustomBadge",
  node: "33437:108432",
  type: "molecule",
  primitives: ["Text Body (Caption)", "SVG chevron tail"],
  props: {
    label: { type: "string", default: "Extra 25% off with Code" },
    badgeColor: { type: "color", default: "#C8FFCD" },
    borderColor: { type: "color", default: "#4DA35D" },
  },
  dimensions: {
    border: "1.5px solid (left, top, bottom)",
    borderRadius: "4px (left corners only)",
    padding: "8px left, 4px right",
    font: "Sofia Pro Regular 13/19.5",
    textColor: "#211E22",
    chevronWidth: "~11px",
  },
  notes: "Pennant-shaped badge. Asymmetric design with chevron tail on right. Used in promotional offers."
};

// ═══════════════════════════════════════════════════════════════════════════════
// COMPONENT_SPEC: SpecialPromotionalOfferType
// ═══════════════════════════════════════════════════════════════════════════════
// Node: 34006:66755
// Type: Molecule
// Primitives: Custom Badge, Multi Select (checkbox), Text Body (Caption), Text Action, Divider
//
// Description:
// Single promotional offer line. Can be Default (with optional coupon checkbox) or Tiered
// (with quantity breakpoints and savings).
//
// Props:
// - offerType: "Default" | "Tiered" (default: "Default")
// - coupon: boolean (default: true) - shows checkbox for Default type
// - badgeLabel: string (default: "Coupon")
// - secondaryText: string (default: "Click for 20% off in cart")
// - showSecondaryText: boolean (default: true)
// - showLink: boolean (default: true)
// - linkText: string (default: "Shop all eligible items")
// - tiers: array of {qty, savings} objects for Tiered type
//
// Dimensions:
// - Container Gap: 4px vertical
// - Row Gap: 8px horizontal (between badge and text)
// - Checkbox: 24×24px cropped container, 20×20px control
// - Tiered Tier Gap: 12px horizontal, 4px between tier rows
// - Tier Divider: 1px vertical, #D1D1D6, 39px tall
// ═══════════════════════════════════════════════════════════════════════════════

export function SpecialPromotionalOfferType({
  offerType = "Default", // Default | Tiered
  coupon = true,
  badgeLabel = "Coupon",
  secondaryText = "Click for 20% off in cart",
  showSecondaryText = true,
  showLink = true,
  linkText = "Shop all eligible items",
  tiers = [
    { qty: "Buy 2", savings: "Save $200" },
    { qty: "Buy 3", savings: "Save $600" },
    { qty: "Buy 4+", savings: "Save $1,000" },
  ],
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4, fontFamily: T.font }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 }}>
        {offerType === "Default" && coupon && (
          <div style={{ width: 24, height: 24, overflow: "hidden", position: "relative", flexShrink: 0 }}>
            {/* Cropped Multi Select checkbox */}
            <div style={{
              width: 20, height: 20, background: T.color.brand.primary, border: `1.5px solid ${T.color.brand.primary}`,
              borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center",
              position: "absolute", top: 2, left: 2,
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M 17 7 L 10.45 16.74 L 6 12.2" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        )}
        <CustomBadge label={badgeLabel} />
        {showSecondaryText && offerType === "Default" && (
          <span style={{ fontSize: 13, lineHeight: "19.5px", color: T.color.label.base, whiteSpace: "nowrap" }}>
            {secondaryText}
          </span>
        )}
      </div>
      {showSecondaryText && offerType === "Tiered" && (
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "4px 12px" }}>
          {tiers.map((tier, i) => (
            <div key={i} style={{ display: "contents" }}>
              <div style={{ fontSize: 13, lineHeight: "19.5px", color: T.color.label.base }}>
                <span>{tier.qty}</span><br/>
                <span style={{ fontWeight: 600 }}>{tier.savings}</span>
              </div>
              {i < tiers.length - 1 && (
                <div style={{ width: 0, height: 39, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div style={{ width: 1, height: 39, background: T.color.border.base, transform: "rotate(0deg)" }} />
                </div>
              )}
            </div>
          ))}
        </div>
      )}
      {showLink && (
        <span style={{
          fontSize: 13, lineHeight: "19.5px", color: T.color.label.base,
          textDecoration: "underline", cursor: "pointer",
        }}>
          {linkText}
        </span>
      )}
    </div>
  );
}

// COMPONENT_SPEC for SpecialPromotionalOfferType
export const SPECIAL_PROMOTIONAL_OFFER_TYPE_SPEC = {
  name: "SpecialPromotionalOfferType",
  node: "34006:66755",
  type: "molecule",
  primitives: ["CustomBadge", "Multi Select (checkbox)", "Text Body (Caption)", "Text Action", "Divider"],
  props: {
    offerType: { type: "enum", options: ["Default", "Tiered"], default: "Default" },
    coupon: { type: "boolean", default: true },
    badgeLabel: { type: "string", default: "Coupon" },
    secondaryText: { type: "string", default: "Click for 20% off in cart" },
    showSecondaryText: { type: "boolean", default: true },
    showLink: { type: "boolean", default: true },
    linkText: { type: "string", default: "Shop all eligible items" },
    tiers: { type: "array", default: "[{qty, savings}...]" },
  },
  notes: "Two variants: Default (simple badge + text) and Tiered (quantity breakpoints with savings)."
};

// ═══════════════════════════════════════════════════════════════════════════════
// COMPONENT_SPEC: SpecialOffers
// ═══════════════════════════════════════════════════════════════════════════════
// Node: 34006:67261
// Type: Molecule (Composed)
// Primitives: SpecialPromotionalOfferType, Text Action, Divider, Chevron icons
//
// Description:
// Expandable container holding multiple SpecialPromotionalOfferType instances with
// expand/collapse functionality. Renders as a sibling block below Listing Pricing on PDP.
// On PLP, shows condensed version (single offer line, no expand/collapse).
//
// Props:
// - state: "Collapsed" | "Expanded" (default: "Collapsed")
// - offerCount: number (default: 2) - count shown in "Show more offers (N)"
//
// Layout:
// - Width: 354px
// - Gap: 8px (Collapsed), 12px (Expanded)
// - Show/Hide Link: Text Action 16/24, underline, #7B189F + chevron icon
// - Dividers: 1px full-width, #D1D1D6 between offers when expanded
//
// Attachment:
// Renders as sibling block below Listing Pricing within pricing section on PDP.
// Shares same 16px page margins as Listing Pricing. Not a child of Listing Pricing.
// ═══════════════════════════════════════════════════════════════════════════════

export function SpecialOffers({ state = "Collapsed", offerCount = 2 }) {
  const [expanded, setExpanded] = useState(state === "Expanded");
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: expanded ? 12 : 8, width: 354, fontFamily: T.font }}>
      {/* Primary offer (always visible) */}
      <SpecialPromotionalOfferType offerType="Default" coupon={true} badgeLabel="Coupon" secondaryText="Click for 20% off in cart" />

      {!expanded && (
        <div onClick={() => setExpanded(true)} style={{ display: "flex", alignItems: "center", cursor: "pointer" }}>
          <span style={{ fontSize: 16, lineHeight: "24px", color: T.color.label.primary, textDecoration: "underline" }}>
            Show more offers ({offerCount})
          </span>
          <Icon name="chevronDown" size={24} color={T.color.label.primary} />
        </div>
      )}

      {expanded && (
        <>
          {/* Divider */}
          <div style={{ height: 1, background: T.color.border.base, width: "100%" }} />
          {/* Tiered offer */}
          <SpecialPromotionalOfferType offerType="Tiered" coupon={false} badgeLabel="Extra 25% off with Code" showLink={true} />
          {/* Divider */}
          <div style={{ height: 1, background: T.color.border.base, width: "100%" }} />
          {/* Bundle offer */}
          <SpecialPromotionalOfferType offerType="Default" coupon={false} badgeLabel="Bundle & Save" secondaryText="Buy 3 eligible items, get 20% off in cart" />

          <div onClick={() => setExpanded(false)} style={{ display: "flex", alignItems: "center", cursor: "pointer" }}>
            <span style={{ fontSize: 16, lineHeight: "24px", color: T.color.label.primary, textDecoration: "underline" }}>
              Show less
            </span>
            <Icon name="chevronUp" size={24} color={T.color.label.primary} />
          </div>
        </>
      )}
    </div>
  );
}

// COMPONENT_SPEC for SpecialOffers
export const SPECIAL_OFFERS_SPEC = {
  name: "SpecialOffers",
  node: "34006:67261",
  type: "molecule",
  composed: true,
  primitives: ["SpecialPromotionalOfferType", "Text Action (Paragraph)", "Chevron Down/Up icons", "Divider"],
  props: {
    state: { type: "enum", options: ["Collapsed", "Expanded"], default: "Collapsed" },
    offerCount: { type: "number", default: 2 },
  },
  layout: {
    width: "354px",
    gapCollapsed: "8px",
    gapExpanded: "12px",
  },
  notes: "Renders as sibling block below Listing Pricing on PDP (not a child). Shares 16px page margins. Condensed version on PLP shows single offer without expand/collapse."
};

// ═══════════════════════════════════════════════════════════════════════════════
// COMPONENT_SPEC: FinancingDivider
// ═══════════════════════════════════════════════════════════════════════════════
// Node: 31462:455
// Type: Molecule (Subcomponent)
// Primitives: Divider (1px), Text Body (Caption 13/19.5)
//
// Description:
// "or" divider that separates cash price from financing option. Two horizontal lines
// flanking centered text.
//
// Dimensions:
// - Width: 60px
// - Height: 16px
// - Text: "or"
// - Line Color: #D1D1D6
// - Text Color: #363438 (Neutral/70)
// ═══════════════════════════════════════════════════════════════════════════════

export function FinancingDivider() {
  return (
    <div style={{ display: "flex", alignItems: "center", width: 60, height: 16 }}>
      <div style={{ flex: 1, height: 1, background: T.color.border.base }} />
      <span style={{ fontSize: 13, lineHeight: "19.5px", color: T.color.neutral[70], padding: "0 4px", fontFamily: T.font }}>or</span>
      <div style={{ flex: 1, height: 1, background: T.color.border.base }} />
    </div>
  );
}

// COMPONENT_SPEC for FinancingDivider
export const FINANCING_DIVIDER_SPEC = {
  name: "FinancingDivider",
  node: "31462:455",
  type: "molecule",
  primitives: ["Divider", "Text Body (Caption)"],
  dimensions: {
    width: "60px",
    height: "16px",
    lineColor: "#D1D1D6",
    textColor: "#363438",
  },
  notes: "Visual separator between cash price and financing option. Shows 'or' between two divider lines."
};

// ═══════════════════════════════════════════════════════════════════════════════
// COMPONENT_SPEC: FinancingTitle
// ═══════════════════════════════════════════════════════════════════════════════
// Node: 31508:97891
// Type: Molecule (Subcomponent)
// Primitives: Text Heading (Subsection Title 17.5/24.5 Bold)
//
// Description:
// Title text for financing message. In Filled config uses Body Bold (16/24) instead of
// Subsection. Character count prop affects sizing.
//
// Props:
// - characterCount: "≤29" | "30+" (affects font size in some configs)
//
// Note: This is embedded within FinancingMessage component. Not exported separately
// in the original implementation.
// ═══════════════════════════════════════════════════════════════════════════════

// FinancingTitle is embedded in FinancingMessage, not a separate export

export const FINANCING_TITLE_SPEC = {
  name: "FinancingTitle",
  node: "31508:97891",
  type: "molecule",
  primitives: ["Text Heading (Subsection Title)", "Text Body (Bold)"],
  props: {
    characterCount: { type: "enum", options: ["≤29", "30+"], default: "≤29" },
  },
  notes: "Embedded in FinancingMessage. Base: Subsection Title 17.5/24.5 Bold. Filled: Body Bold 16/24."
};

// ═══════════════════════════════════════════════════════════════════════════════
// COMPONENT_SPEC: CreditCardIllustration
// ═══════════════════════════════════════════════════════════════════════════════
// Node: 31477:4307
// Type: Molecule (Icon/Illustration)
// Primitives: Custom SVG illustration
//
// Description:
// Wayfair-branded credit card illustration. Custom SVG with purple branding.
//
// Dimensions:
// - Default: 26×25.6px
// - Scalable via size prop
// ═══════════════════════════════════════════════════════════════════════════════

export function CreditCardIllustration({ size = 26 }) {
  return (
    <svg width={size} height={size * 0.98} viewBox="0 0 26 26" fill="none">
      <rect x="2" y="5" width="22" height="16" rx="2" fill={T.color.brand.primary} opacity="0.15"/>
      <rect x="2" y="5" width="22" height="16" rx="2" stroke={T.color.brand.primary} strokeWidth="1.5"/>
      <line x1="2" y1="11" x2="24" y2="11" stroke={T.color.brand.primary} strokeWidth="1.5"/>
      <rect x="5" y="14" width="8" height="2" rx="1" fill={T.color.brand.primary} opacity="0.4"/>
    </svg>
  );
}

// COMPONENT_SPEC for CreditCardIllustration
export const CREDIT_CARD_ILLUSTRATION_SPEC = {
  name: "CreditCardIllustration",
  node: "31477:4307",
  type: "molecule",
  primitives: ["Custom SVG"],
  props: {
    size: { type: "number", default: 26 },
  },
  dimensions: {
    default: "26×25.6px",
  },
  notes: "Wayfair-branded credit card illustration. Purple (#7B189F) color scheme."
};

// ═══════════════════════════════════════════════════════════════════════════════
// COMPONENT_SPEC: FinancingMessage (aka FinancingPriceTransformationMessage)
// ═══════════════════════════════════════════════════════════════════════════════
// Node: 31508:97989 (composed), 31462:470 (base message)
// Type: Molecule (Composed)
// Primitives: Text Heading (Subsection/Body Bold), Text Body, Text Action, FinancingDivider,
//             CreditCardIllustration, Information icon
//
// Description:
// Shows financing options below the price. Includes "or" divider, title, subtitle, credit
// card illustration, apply link, and disclosure icon. Attaches below Listing Pricing as a
// direct child within the pricing block on PDP.
//
// Props:
// - config: "None" | "Filled" (default: "None")
//   - None: Shows placeholder Title/Subtitle/Link
//   - Filled: Shows real content with 343px locked width
// - title: string (used when config="None")
// - subtitle: string (used when config="None")
// - linkText: string (used when config="None")
// - showCreditCard: boolean (default: true)
// - showInfoIcon: boolean (default: true)
// - showSubtitle: boolean (default: true)
// - showLink: boolean (default: true)
// - filledTitle: string (used when config="Filled")
// - filledSubtitle: string (used when config="Filled")
// - filledLinkText: string (used when config="Filled")
//
// Layout:
// - Padding: 12px vertical
// - Subtitle max-width: 178px (base), full-width (filled)
// - Illustration + Link gap: 4px
// - Link + Icon gap: 8px
// - Width: auto (None), 343px (Filled)
//
// Attachment:
// Renders as direct child appended below Listing Pricing. The "or" divider visually
// connects cash price above to financing option below. Shares same container width
// as Listing Pricing (343px on mobile).
// ═══════════════════════════════════════════════════════════════════════════════

export function FinancingMessage({
  config = "None", // None | Filled
  title = "Title",
  subtitle = "Subtitle",
  linkText = "Link",
  showCreditCard = true,
  showInfoIcon = true,
  showSubtitle = true,
  showLink = true,
  filledTitle = "$44/mo. suggested payments w/12 mo. financing¹",
  filledSubtitle = "financing with suggested payments¹",
  filledLinkText = "Apply Now",
}) {
  const isFilled = config === "Filled";
  const displayTitle = isFilled ? filledTitle : title;
  const displaySubtitle = isFilled ? filledSubtitle : subtitle;
  const displayLink = isFilled ? filledLinkText : linkText;

  return (
    <div style={{ display: "flex", flexDirection: "column", fontFamily: T.font, width: isFilled ? 343 : "auto" }}>
      <FinancingDivider />
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "12px 0" }}>
        {/* Title */}
        <div style={{
          fontWeight: isFilled ? 700 : 700, fontSize: isFilled ? 16 : 17.5,
          lineHeight: isFilled ? "24px" : "24.5px", color: T.color.label.base,
        }}>
          {displayTitle}
        </div>
        {/* Subtitle + Link + Icon row */}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: 8, maxWidth: isFilled ? "100%" : 178 }}>
          {showSubtitle && (
            <span style={{ fontSize: 16, lineHeight: "24px", color: T.color.label.base }}>
              {displaySubtitle}
            </span>
          )}
          <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
            <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
              {showCreditCard && <CreditCardIllustration size={26} />}
              {showLink && (
                <span style={{
                  fontSize: 16, lineHeight: "24px", color: T.color.label.primary,
                  textDecoration: "underline", cursor: "pointer", whiteSpace: "nowrap",
                }}>
                  {displayLink}
                </span>
              )}
            </div>
            {showInfoIcon && (
              <Icon name="information" size={24} color={T.color.label.base} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// COMPONENT_SPEC for FinancingMessage
export const FINANCING_MESSAGE_SPEC = {
  name: "FinancingMessage",
  alias: "FinancingPriceTransformationMessage",
  node: "31508:97989",
  type: "molecule",
  composed: true,
  primitives: [
    "FinancingDivider", "FinancingTitle", "CreditCardIllustration",
    "Text Body (Paragraph)", "Text Action", "Information icon"
  ],
  props: {
    config: { type: "enum", options: ["None", "Filled"], default: "None" },
    title: { type: "string", default: "Title" },
    subtitle: { type: "string", default: "Subtitle" },
    linkText: { type: "string", default: "Link" },
    showCreditCard: { type: "boolean", default: true },
    showInfoIcon: { type: "boolean", default: true },
    showSubtitle: { type: "boolean", default: true },
    showLink: { type: "boolean", default: true },
    filledTitle: { type: "string", default: "$44/mo. suggested payments w/12 mo. financing¹" },
    filledSubtitle: { type: "string", default: "financing with suggested payments¹" },
    filledLinkText: { type: "string", default: "Apply Now" },
  },
  layout: {
    padding: "12px vertical",
    subtitleMaxWidth: "178px (base), full-width (filled)",
    illustrationLinkGap: "4px",
    linkIconGap: "8px",
    widthNone: "auto",
    widthFilled: "343px",
  },
  notes: "Renders as direct child below Listing Pricing. The 'or' divider connects cash price to financing option. Shares 343px container width with Listing Pricing on mobile."
};

// ═══════════════════════════════════════════════════════════════════════════════
// COMPONENT_SPEC: Banner
// ═══════════════════════════════════════════════════════════════════════════════
// Node: 1381:99118
// Type: Molecule
// Primitives: Image (Homebase primitive)
//
// Description:
// Full-width promotional image banner. Supports full-bleed (edge-to-edge) and padded
// (16px margin) layouts. Renders as standalone block on any surface (PDP, Homepage, PLP).
//
// Props:
// - isFullBleed: boolean (default: false)
// - height: number (default: 100) - banner height in px
// - imageSrc: string | null (default: null) - image URL
//
// Dimensions:
// - Container Width: 375px
// - Image Height: 100px (default)
// - Padded Margin: 16px left/right
// - Full Bleed Margin: 0
// - Border Radius: None
//
// Relationship to Homebase Primitive Banner:
// This is the SF App Components implementation of a promotional banner. The Homebase
// primitive Banner may differ in implementation details but serves the same purpose.
// This version is specifically designed for app promotional use cases with mobile-first
// dimensions (375px container, 100px height default).
// ═══════════════════════════════════════════════════════════════════════════════

export function Banner({ isFullBleed = false, height = 100, imageSrc = null }) {
  return (
    <div style={{ width: 375, padding: isFullBleed ? 0 : "0 16px", boxSizing: "border-box", fontFamily: T.font }}>
      <div style={{
        width: "100%", height, overflow: "hidden",
        background: imageSrc ? "transparent" : `linear-gradient(135deg, ${T.color.brand.primary}22, ${T.color.sale.subtle})`,
        display: "flex", alignItems: "center", justifyContent: "center",
        position: "relative",
      }}>
        {imageSrc ? (
          <img src={imageSrc} alt="Promotional banner" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        ) : (
          <div style={{ textAlign: "center" }}>
            <Icon name="tag" size={32} color={T.color.label.baseSubtle} />
            <div style={{ fontSize: 13, color: T.color.label.baseSubtle, marginTop: 4 }}>Banner Image Slot</div>
          </div>
        )}
      </div>
    </div>
  );
}

// COMPONENT_SPEC for Banner
export const BANNER_SPEC = {
  name: "Banner",
  node: "1381:99118",
  type: "molecule",
  primitives: ["Image (Homebase)"],
  props: {
    isFullBleed: { type: "boolean", default: false },
    height: { type: "number", default: 100 },
    imageSrc: { type: "string", default: null },
  },
  dimensions: {
    containerWidth: "375px",
    imageHeight: "100px (default)",
    paddedMargin: "16px L/R",
    fullBleedMargin: "0",
    borderRadius: "none",
  },
  notes: "Standalone promotional banner. SF App Components version differs from Homebase primitive Banner in mobile-first sizing (375px, 100px). Renders independently on any surface."
};

// ═══════════════════════════════════════════════════════════════════════════════
// COMPONENT_SPEC: AddToCartButton
// ═══════════════════════════════════════════════════════════════════════════════
// Node: 2613:319725
// Type: Molecule
// Primitives: Button (Homebase), Loading Component (Wayfair Pinwheel), Tap Target
//
// Description:
// Critical conversion element. Primary action button on PDP and PLP product cards.
// Supports Primary/Secondary prominence, Default/Condensed treatment, and five states:
// Static, Adding, Added, Disabled, OutOfStock.
//
// Props:
// - prominence: "Primary" | "Secondary" (default: "Primary")
// - state: "Static" | "Adding" | "Added" | "Disabled" | "OutOfStock" (default: "Static")
// - treatment: "Default" | "Condensed" (default: "Default")
//
// All States:
// - Static: Default resting state, ready for interaction
// - Adding: Processing add-to-cart. Shows Wayfair pinwheel spinner. Non-interactive.
// - Added: Confirmation state after successful add. Same visual as Static (transitions back)
// - Disabled: Present but non-interactive (e.g., variant selection required)
// - OutOfStock: Product unavailable. Shows "Out of Stock" text. Cursor: not-allowed.
//
// Dimensions:
// - Height: 48px (Default), 32px (Condensed)
// - Padding: 24px (Primary Default), 32px (Secondary Default), 12px (Condensed both)
// - Border Radius: 50px (pill)
// - Border: 1px solid (Secondary only)
// - Tap Target: 48×48px (Condensed only)
// - Min Width: 180px (Default), 100px (Condensed)
//
// Typography:
// - Font: Sofia Pro Regular
// - Size: 16px
// - Line Height: 24px
// - Weight: 400
//
// Loading State:
// - Uses Wayfair pinwheel mark (not generic spinner)
// - Primary: white pinwheel on disabled gray
// - Secondary: purple pinwheel on subtle gray
// - Size: 20×20px
// - Animation: rotate 1.2s ease-in-out infinite
//
// Interaction with Inventory Widget:
// - In Stock → Static
// - Low Stock / Low Stock + Qty → Static (with urgency signal above)
// - Out of Stock → OutOfStock
// - Backordered → Disabled or custom "Backorder" label
// - Variant not selected → Disabled
//
// Relationship to Homebase Button Primitive:
// This is a locked variant of the Homebase Button primitive with specific size, label,
// and state patterns for e-commerce cart actions. Key differences:
// - Locked border-radius: 50px (pill)
// - Locked label patterns: "Add to Cart" / "Out of Stock"
// - Custom loading indicator: Wayfair pinwheel instead of generic spinner
// - E-commerce state logic: Adding/Added/OutOfStock states specific to cart actions
// - Treatment variations: Condensed (32px) for PLP cards, Default (48px) for PDP
// ═══════════════════════════════════════════════════════════════════════════════

export function AddToCartButton({
  prominence = "Primary", // Primary | Secondary
  state = "Static", // Static | Adding | Added | Disabled | OutOfStock
  treatment = "Default", // Default | Condensed
}) {
  const isPrimary = prominence === "Primary";
  const isCondensed = treatment === "Condensed";
  const h = isCondensed ? 32 : 48;
  const px = isCondensed ? 12 : isPrimary ? 24 : 32;

  let bg, border, textColor, label;

  switch (state) {
    case "Static":
      bg = isPrimary ? T.color.brand.primary : T.color.background.secondaryIdle;
      border = isPrimary ? "none" : `1px solid ${T.color.border.primary}`;
      textColor = isPrimary ? T.color.label.inverse : T.color.label.primary;
      label = "Add to Cart";
      break;
    case "Adding":
      bg = isPrimary ? T.color.background.disabled : (isCondensed ? T.color.background.disabledSubtle : T.color.background.disabledSubtle);
      border = isPrimary ? "none" : `1px solid ${T.color.border.disabled}`;
      textColor = isPrimary ? T.color.label.inverse : T.color.label.disabled;
      label = null; // show spinner
      break;
    case "Added":
      bg = isPrimary ? T.color.brand.primary : T.color.background.secondaryIdle;
      border = isPrimary ? "none" : `1px solid ${T.color.border.primary}`;
      textColor = isPrimary ? T.color.label.inverse : T.color.label.primary;
      label = "Add to Cart";
      break;
    case "Disabled":
      bg = isPrimary ? T.color.background.disabled : T.color.background.secondaryIdle;
      border = isPrimary ? "none" : `1px solid ${T.color.border.disabled}`;
      textColor = isPrimary ? T.color.label.inverse : T.color.label.disabled;
      label = "Add to Cart";
      break;
    case "OutOfStock":
      bg = T.color.background.disabledSubtle;
      border = `1px solid ${T.color.border.disabled}`;
      textColor = T.color.label.disabled;
      label = "Out of Stock";
      break;
    default:
      bg = T.color.brand.primary;
      border = "none";
      textColor = T.color.label.inverse;
      label = "Add to Cart";
  }

  const spinnerColor = isPrimary ? "#FFFFFF" : T.color.brand.primary;

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "stretch" }}>
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "center", gap: 4,
        height: h, paddingLeft: px, paddingRight: px,
        background: bg, border, borderRadius: T.radius.button,
        fontFamily: T.font, fontSize: 16, lineHeight: "24px", fontWeight: 400,
        color: textColor,
        cursor: state === "Disabled" || state === "OutOfStock" ? "not-allowed" : "pointer",
        boxSizing: "border-box", whiteSpace: "nowrap", overflow: "hidden",
        transition: "all 0.15s ease",
        minWidth: isCondensed ? 100 : 180,
      }}>
        {state === "Adding" ? (
          <WayfairPinwheel color={spinnerColor} size={20} />
        ) : (
          <span>{label}</span>
        )}
      </div>
    </div>
  );
}

// COMPONENT_SPEC for AddToCartButton
export const ADD_TO_CART_BUTTON_SPEC = {
  name: "AddToCartButton",
  node: "2613:319725",
  type: "molecule",
  primitives: ["Button (Homebase)", "Loading Component (Wayfair Pinwheel)", "Tap Target"],
  props: {
    prominence: { type: "enum", options: ["Primary", "Secondary"], default: "Primary" },
    state: { type: "enum", options: ["Static", "Adding", "Added", "Disabled", "OutOfStock"], default: "Static" },
    treatment: { type: "enum", options: ["Default", "Condensed"], default: "Default" },
  },
  states: {
    Static: { description: "Default resting state, ready for interaction", primaryBg: "#7B189F", primaryText: "#FFFFFF", secondaryBorder: "1px #7B189F", secondaryText: "#7B189F" },
    Adding: { description: "Processing add-to-cart. Shows Wayfair pinwheel spinner. Non-interactive.", primaryBg: "#93939A", secondaryBorder: "1px #93939A", spinner: true },
    Added: { description: "Confirmation after successful add. Same visual as Static (transitions back).", primaryBg: "#7B189F", primaryText: "#FFFFFF", secondaryBorder: "1px #7B189F", secondaryText: "#7B189F" },
    Disabled: { description: "Present but non-interactive (e.g., variant selection required).", primaryBg: "#93939A", primaryText: "#FFFFFF", secondaryBorder: "1px #93939A", secondaryText: "#93939A" },
    OutOfStock: { description: "Product unavailable. Shows 'Out of Stock' text. Cursor: not-allowed.", bg: "#F5F5F5", border: "1px #93939A", text: "#93939A" },
  },
  dimensions: {
    heightDefault: "48px",
    heightCondensed: "32px",
    paddingDefaultPrimary: "24px",
    paddingDefaultSecondary: "32px",
    paddingCondensed: "12px",
    borderRadius: "50px (pill)",
    borderSecondary: "1px solid",
    tapTarget: "48×48px (Condensed)",
    minWidthDefault: "180px",
    minWidthCondensed: "100px",
  },
  typography: {
    font: "Sofia Pro Regular",
    size: "16px",
    lineHeight: "24px",
    weight: "400",
  },
  loading: {
    indicator: "Wayfair Pinwheel",
    size: "20×20px",
    animation: "rotate 1.2s ease-in-out infinite",
    colorPrimary: "#FFFFFF",
    colorSecondary: "#7B189F",
  },
  inventoryInteraction: {
    InStock: "Static",
    LowStock: "Static (with urgency signal above)",
    OutOfStock: "OutOfStock",
    Backordered: "Disabled or custom 'Backorder' label",
    VariantNotSelected: "Disabled",
  },
  notes: "Locked variant of Homebase Button primitive. Key differences: locked border-radius (50px), locked labels ('Add to Cart'/'Out of Stock'), Wayfair pinwheel loading indicator, e-commerce-specific states (Adding/Added/OutOfStock). Default (48px) for PDP sticky footer, Condensed (32px) for PLP product cards."
};

// ═══════════════════════════════════════════════════════════════════════════════
// COMPONENT_SPEC: InventoryWidget
// ═══════════════════════════════════════════════════════════════════════════════
// Node: 2386:318864
// Type: Molecule
// Primitives: Infobadge (Neutral Subtle), Text Body (Paragraph 16/24)
//
// Description:
// Displays product availability status using badges and text. Five status types:
// Out of Stock, Out of Stock + Date, Low Stock, Low Stock + Qty, Backordered.
//
// Props:
// - statusType: "Out of Stock" | "Out of Stock + Date" | "Low Stock" | "Low Stock + Qty" | "Backordered"
//   (default: "Out of Stock")
// - date: string (default: "Sep 1, 2023") - used for "Out of Stock + Date"
// - remainingQty: number (default: 3) - used for "Low Stock + Qty"
//
// Status Type Breakdown:
// - Out of Stock: Infobadge (Neutral Subtle) only - "Out of Stock"
// - Out of Stock + Date: Badge + Text Body - "Out of Stock" badge + "Estimated Back in Stock {date}"
// - Low Stock: Text Body (Paragraph) only - "Low Stock"
// - Low Stock + Qty: Text Body (Paragraph) only - "{N} Left in Stock"
// - Backordered: Text Body (Paragraph) only - "Backordered"
//
// Dimensions:
// - Badge Font: 13px / 19.5px (Caption)
// - Badge Padding: 2px vertical, 8px horizontal
// - Badge Radius: 2px
// - Badge Background: #D1D1D6 (background.neutralSubtle)
// - Badge Text: #211E22 (label.base)
// - Text Font: 16px / 24px (Paragraph)
// - Text Color: #211E22 (label.base)
// - Date Row Gap: 8px (badge to text)
//
// Attachment:
// Renders inline within or adjacent to Listing Pricing on PDP. On PLP, Out of Stock
// badge appears within product card. Gates Add to Cart Button state.
// ═══════════════════════════════════════════════════════════════════════════════

export function InventoryWidget({
  statusType = "Out of Stock", // Out of Stock | Out of Stock + Date | Low Stock | Low Stock + Qty | Backordered
  date = "Sep 1, 2023",
  remainingQty = 3,
}) {
  const baseText = { fontFamily: T.font, fontSize: 16, lineHeight: "24px", color: T.color.label.base };
  const badgeStyle = {
    display: "inline-flex", alignItems: "center",
    padding: "2px 8px", borderRadius: 2,
    background: T.color.background.neutralSubtle,
    fontFamily: T.font, fontSize: 13, lineHeight: "19.5px",
    color: T.color.label.base, whiteSpace: "nowrap",
  };

  switch (statusType) {
    case "Out of Stock":
      return <div style={badgeStyle}>Out of Stock</div>;
    case "Out of Stock + Date":
      return (
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "4px 8px" }}>
          <div style={badgeStyle}>Out of Stock</div>
          <span style={baseText}>Estimated Back in Stock {date}</span>
        </div>
      );
    case "Low Stock":
      return <span style={baseText}>Low Stock</span>;
    case "Low Stock + Qty":
      return <span style={baseText}>{remainingQty} Left in Stock</span>;
    case "Backordered":
      return <span style={baseText}>Backordered</span>;
    default:
      return null;
  }
}

// COMPONENT_SPEC for InventoryWidget
export const INVENTORY_WIDGET_SPEC = {
  name: "InventoryWidget",
  node: "2386:318864",
  type: "molecule",
  primitives: ["Infobadge (Neutral Subtle)", "Text Body (Paragraph)"],
  props: {
    statusType: {
      type: "enum",
      options: ["Out of Stock", "Out of Stock + Date", "Low Stock", "Low Stock + Qty", "Backordered"],
      default: "Out of Stock"
    },
    date: { type: "string", default: "Sep 1, 2023" },
    remainingQty: { type: "number", default: 3 },
  },
  statusTypes: {
    "Out of Stock": "Badge only",
    "Out of Stock + Date": "Badge + estimated restock date text",
    "Low Stock": "Text-only urgency signal",
    "Low Stock + Qty": "Text with remaining quantity",
    "Backordered": "Text-only status",
  },
  dimensions: {
    badgeFont: "13px / 19.5px (Caption)",
    badgePadding: "2px vert, 8px horiz",
    badgeRadius: "2px",
    badgeBackground: "#D1D1D6 (Neutral Subtle)",
    badgeText: "#211E22 (Label Base)",
    textFont: "16px / 24px (Paragraph)",
    textColor: "#211E22 (Label Base)",
    dateGap: "8px",
  },
  notes: "Renders inline within/adjacent to Listing Pricing on PDP. On PLP, Out of Stock badge appears in product card. Gates AddToCartButton state."
};

// ═══════════════════════════════════════════════════════════════════════════════
// CSS ANIMATION KEYFRAMES
// ═══════════════════════════════════════════════════════════════════════════════
// Add this to your global styles or inject it:
// @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

export default {
  CustomBadge,
  SpecialPromotionalOfferType,
  SpecialOffers,
  FinancingDivider,
  CreditCardIllustration,
  FinancingMessage,
  Banner,
  AddToCartButton,
  InventoryWidget,
};
