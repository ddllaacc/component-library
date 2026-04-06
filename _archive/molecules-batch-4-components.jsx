import { useState } from "react";

// Homebase Pricing System — Batch 4 Molecules
// Extracted from Figma SF App Components Library (jjLXa6QT9O4FD45VdekQwi)
// Deeply hierarchical composition: ListingPricing > PricingGroup > variations + overlays

// Load Poppins (Sofia Pro fallback for prototyping)
const fl = document.createElement("link");
fl.href = "https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap";
fl.rel = "stylesheet";
if (!document.querySelector('link[href*="Poppins"]')) document.head.appendChild(fl);

// === ICON PATH DATA (subset from homebase-icons.js) ===
const ICON_PATHS = {
  information: [
    { d: "M 21 12 C 21 16.97 16.97 21 12 21 C 7.03 21 3 16.97 3 12 C 3 7.03 7.03 3 12 3 C 16.97 3 21 7.03 21 12 Z", stroke: true },
    { d: "M 12 11.54 L 12 15.54", stroke: true },
    { d: "M 12 8.5 L 12 8.5", stroke: true },
  ],
  tag: [
    { d: "M 11.77 4.22 L 4.23 4 L 4 11.54 L 12.2 20.24 L 19.96 12.93 L 11.77 4.22 Z", stroke: true },
    { d: "M 9.48 9.23 C 9.48 9.51 9.26 9.73 8.98 9.73 C 8.7 9.73 8.48 9.51 8.48 9.23 C 8.48 8.95 8.7 8.73 8.98 8.73 C 9.26 8.73 9.48 8.95 9.48 9.23 Z", fill: true, stroke: true },
  ],
  timer: [
    { d: "M 11.5 8 L 11.5 12.5 L 16 12.5", stroke: true },
    { d: "M 21 12 C 21 16.97 16.97 21 12 21 C 7.03 21 3 16.97 3 12 C 3 7.03 7.03 3 12 3 C 16.97 3 21 7.03 21 12 Z", stroke: true },
  ],
  alert: [
    { d: "M 12 3 L 21.5 19 L 2.5 19 Z", stroke: true },
    { d: "M 12 12.99 L 12 7.99", stroke: true },
    { d: "M 12 15.99 L 12 15.99", stroke: true },
  ],
  chevronDown: [
    { d: "M 17 10.5 L 12 15.5 L 7 10.5", stroke: true },
  ],
};

const HBIcon = ({ name, color = "#211E22", size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    {(ICON_PATHS[name] || []).map((p, i) => (
      <path key={i} d={p.d}
        stroke={p.stroke ? color : undefined}
        fill={p.fill ? color : "none"}
        strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
      />
    ))}
  </svg>
);

// === DESIGN TOKENS ===
const T = {
  color: {
    base: "#211E22", subtle: "#4D4A4F", disabled: "#93939A", inverse: "#FFFFFF",
    primary: "#7B189F", sale: "#990E35", negative: "#9B1000", positive: "#245728",
    border: "#D1D1D6", neutralSubtle: "#F5F5F5", surfacePrimarySubtle: "#F8F3FA",
    primarySubtle: "#E5D1EC", saleSubtle: "#F2D0D9",
  },
  font: "'Poppins', -apple-system, BlinkMacSystemFont, sans-serif",
};

// ========================
// MOLECULE: Pro Icon
// ========================
export function ProIcon({ size = "pdp" }) {
  const w = size === "pdp" ? 23 : 17;
  const h = size === "pdp" ? 29 : 21.4;
  return (
    <svg width={w} height={h} viewBox="0 0 23 29" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M11.5 0L14.2 10.2H23L16.4 16.5L18.9 27L11.5 20.5L4.1 27L6.6 16.5L0 10.2H8.8L11.5 0Z" fill="#7B189F"/>
      <text x="11.5" y="18" textAnchor="middle" fontSize="8" fontWeight="700" fill="#FFFFFF" fontFamily="Poppins, sans-serif">P</text>
    </svg>
  );
}

ProIcon.SPEC = {
  figmaNode: "4575:185030",
  type: "molecule",
  primitives: ["SVG raster asset"],
  description: "Star-shaped icon with 'P' glyph indicating Professional pricing. Sized contextually: 17x21px on listing cards, 23x29px on PDP.",
  props: {
    size: { type: "string", values: ["compact", "pdp"], default: "pdp" },
  },
  notes: "Not composed from text primitives. This is a vector asset with brand.primary fill (#7B189F)."
};

// ========================
// MOLECULE: Pricing Prefix
// ========================
export function PricingPrefix({ text = "From", sale = false, size = "compact" }) {
  return (
    <span style={{
      fontFamily: T.font,
      fontWeight: 700,
      fontSize: size === "compact" ? 17.5 : 27.34,
      lineHeight: size === "compact" ? "20px" : "32px",
      color: sale ? T.color.sale : T.color.base,
      whiteSpace: "nowrap"
    }}>
      {text}
    </span>
  );
}

PricingPrefix.SPEC = {
  figmaNode: "7946:1595",
  type: "molecule",
  primitives: ["Text Body (Bold)"],
  description: "'From' label before price in range scenarios. Inherits font size and color from pricing context.",
  props: {
    text: { type: "string", default: "From" },
    sale: { type: "boolean", default: false },
    size: { type: "string", values: ["compact", "pdp"], default: "compact" },
  },
  notes: "Inherits size from context (17.5 or 27.34). Inherits color from context (base or sale)."
};

// ========================
// MOLECULE: Pricing Suffix
// ========================
export function PricingSuffix({ suffix = "/sq. ft.", sale = false, size = "compact" }) {
  const text = suffix === "per roll" ? " per roll" : suffix === "per box" ? " per box" : "/sq. ft.";
  return (
    <span style={{
      fontFamily: T.font,
      fontWeight: 700,
      fontSize: size === "compact" ? 17.5 : 27.34,
      lineHeight: size === "compact" ? "20px" : "32px",
      color: sale ? T.color.sale : T.color.base,
      whiteSpace: "nowrap"
    }}>
      {text}
    </span>
  );
}

PricingSuffix.SPEC = {
  figmaNode: "4575:183900",
  type: "molecule",
  primitives: ["Text Body (Bold)"],
  description: "Unit label after price. Three variants: /sq. ft., per roll, per box. Inherits sizing from context.",
  props: {
    suffix: { type: "string", values: ["/sq. ft.", "per roll", "per box"], default: "/sq. ft." },
    sale: { type: "boolean", default: false },
    size: { type: "string", values: ["compact", "pdp"], default: "compact" },
  },
  notes: "Inherits size (17.5/20 or 27.34/32) and color (base or sale) from parent pricing context."
};

// ========================
// MOLECULE: Pricing Variation Listing Card
// ========================
export function PricingVariationListingCard({ price = "$999.99", endPrice = "$1,499.99", sale = false, priceFormat = "Fixed" }) {
  return (
    <div style={{
      display: "flex",
      alignItems: "baseline",
      fontFamily: T.font,
      fontWeight: 700,
      fontSize: 17.5,
      lineHeight: "20px",
      color: sale ? T.color.sale : T.color.base,
      whiteSpace: "nowrap"
    }}>
      <span>{price}</span>
      {priceFormat === "Range" && (
        <>
          <span style={{ margin: "0 1px" }}>{"\u2013"}</span>
          <span>{endPrice}</span>
        </>
      )}
    </div>
  );
}

PricingVariationListingCard.SPEC = {
  figmaNode: "2760:323666",
  type: "molecule",
  primitives: ["Text Body (Bold, 17.5/20)"],
  description: "Primary price display for listing cards. 17.5px Bold. Supports Fixed and Range formats. Color switches to sale red when sale=true.",
  props: {
    price: { type: "string", default: "$999.99" },
    endPrice: { type: "string", default: "$1,499.99" },
    sale: { type: "boolean", default: false },
    priceFormat: { type: "string", values: ["Fixed", "Range"], default: "Fixed" },
  },
  notes: "Custom size 17.5/20 (matches $font-size--2000 weight but uses 20px LH instead of 24.5px). Color: label.base (#211E22) default, label.sale (#990E35) when sale=true."
};

// ========================
// MOLECULE: Pricing Variation PDP
// ========================
export function PricingVariationPDP({ price = "$999.99", sale = false }) {
  return (
    <div style={{
      display: "flex",
      alignItems: "baseline",
      fontFamily: T.font,
      fontWeight: 700,
      fontSize: 27.34,
      lineHeight: "32px",
      color: sale ? T.color.sale : T.color.base,
      whiteSpace: "nowrap"
    }}>
      <span>{price}</span>
    </div>
  );
}

PricingVariationPDP.SPEC = {
  figmaNode: "2873:323549",
  type: "molecule",
  primitives: ["Text Body (Bold, 27.34/32)"],
  description: "Primary price display for PDP. 27.34px Bold. Larger scale for detail page prominence. Fixed format only.",
  props: {
    price: { type: "string", default: "$999.99" },
    sale: { type: "boolean", default: false },
  },
  notes: "Custom 27.34/32 size (matches $font-size--4000 scale but uses Figma fractional value). Color: label.base or label.sale."
};

// ========================
// MOLECULE: Pricing Variation Previous
// ========================
export function PricingVariationPrevious({
  price = "$9,999.99",
  large = false,
  percentOff = "50% off",
  showPercentageOff = false,
  showPrefix = false,
  prefixText = "Was",
  showSuffix = false,
  suffixText = "/ea"
}) {
  return (
    <div style={{
      display: "flex",
      gap: 4,
      alignItems: "baseline",
      fontFamily: T.font,
      fontWeight: 400,
      fontSize: large ? 16 : 13,
      lineHeight: large ? "16px" : "19.5px",
      color: T.color.subtle,
      whiteSpace: "nowrap"
    }}>
      {showPrefix && <span>{prefixText}</span>}
      <span style={{ textDecoration: "line-through" }}>{price}</span>
      {showSuffix && <span>{suffixText}</span>}
      {showPercentageOff && <span style={{ color: T.color.sale, lineHeight: "20px" }}>{percentOff}</span>}
    </div>
  );
}

PricingVariationPrevious.SPEC = {
  figmaNode: "2760:323710",
  type: "molecule",
  primitives: ["Text Body (Regular, Caption or Paragraph)"],
  description: "Strikethrough previous price. Small (13px) in compact, Large (16px) in PDP. Sale context adds % off in sale red. Optional prefix/suffix.",
  props: {
    price: { type: "string", default: "$9,999.99" },
    large: { type: "boolean", default: false },
    percentOff: { type: "string", default: "50% off" },
    showPercentageOff: { type: "boolean", default: false },
    showPrefix: { type: "boolean", default: false },
    prefixText: { type: "string", default: "Was" },
    showSuffix: { type: "boolean", default: false },
    suffixText: { type: "string", default: "/ea" },
  },
  notes: "Small: 13/19.5, Large: 16/16. Color: label.baseSubtle (#4D4A4F). Percentage off uses label.sale (#990E35)."
};

// ========================
// MOLECULE: Pricing Variation Secondary
// ========================
export function PricingVariationSecondary({ price = "$149.99", label = "per item", large = false }) {
  return (
    <div style={{
      display: "flex",
      gap: 2,
      alignItems: "baseline",
      fontFamily: T.font,
      fontWeight: 400,
      fontSize: large ? 16 : 13,
      lineHeight: large ? "24px" : "19.5px",
      color: T.color.subtle,
      whiteSpace: "nowrap"
    }}>
      <span>{price}</span>
      <span>{label}</span>
    </div>
  );
}

PricingVariationSecondary.SPEC = {
  figmaNode: "2760:323749",
  type: "molecule",
  primitives: ["Text Body (Regular, Caption or Paragraph)"],
  description: "Per-item price for multi-packs. Subtle color, caption-sized in compact context, paragraph-sized in PDP.",
  props: {
    price: { type: "string", default: "$149.99" },
    label: { type: "string", default: "per item" },
    large: { type: "boolean", default: false },
  },
  notes: "Gap between price and label: 2px. Compact: 13/19.5, PDP: 16/24. Color: label.baseSubtle (#4D4A4F)."
};

// ========================
// MOLECULE: Promo Message
// ========================
export function PromoMessage({ label = "Pro Price" }) {
  const isSaleType = label === "Sale" || label === "Pro Price + Sale" || label === "Open Box";
  return (
    <div style={{ display: "flex", alignItems: "baseline" }}>
      <span style={{
        fontFamily: T.font,
        fontWeight: 700,
        fontSize: 16,
        lineHeight: "20px",
        color: isSaleType ? T.color.sale : T.color.base,
        whiteSpace: "nowrap"
      }}>
        {label === "Open Box" ? "Open Box Price" : label}
      </span>
    </div>
  );
}

PromoMessage.SPEC = {
  figmaNode: "4575:185520",
  type: "molecule",
  primitives: ["Text Body (Bold, 16/20)"],
  description: "Contextual pricing label. Bold 16px. 'Pro Price' uses base color; 'Sale', 'Pro Price + Sale', and 'Open Box' use sale red.",
  props: {
    label: { type: "string", values: ["Pro Price", "Sale", "Pro Price + Sale", "Open Box"], default: "Pro Price" },
  },
  notes: "Label variant determines both text content and color. Only 'Pro Price' uses label.base; all others use label.sale (#990E35)."
};

// ========================
// MOLECULE: Flash Deal Percentage Off
// ========================
export function FlashDealPercentageOff({ text = "50% off" }) {
  return (
    <div style={{ display: "inline-flex", position: "relative", overflow: "hidden", borderRadius: 2 }}>
      <div style={{ background: T.color.sale, padding: "2px 8px" }}>
        <span style={{
          fontFamily: T.font,
          fontWeight: 400,
          fontSize: 13,
          lineHeight: "19.5px",
          color: T.color.inverse,
          whiteSpace: "nowrap",
          position: "relative",
          zIndex: 2
        }}>
          {text}
        </span>
      </div>
    </div>
  );
}

FlashDealPercentageOff.SPEC = {
  figmaNode: "31986:199230",
  type: "molecule",
  primitives: ["Infobadge (Sale variation, Prominent emphasis)"],
  description: "Infobadge primitive with sale background and inverse text. 13/19.5 Regular on sale red bg, 2px radius.",
  props: {
    text: { type: "string", default: "50% off" },
  },
  notes: "Locked-down Infobadge composition. Background: background.sale (#990E35), Text: label.inverse (#FFFFFF), Radius: borderRadius.small (2px). No other emphasis or variation should be used."
};

// ========================
// MOLECULE: Flash Deal Event Timer Badge
// ========================
export function FlashDealEventTimerBadge({ eventText = "Event Text", timer = "09:42:42" }) {
  return (
    <div style={{ display: "flex", overflow: "hidden", borderRadius: 2, position: "relative" }}>
      <div style={{ background: T.color.sale, padding: "2px 8px", display: "flex", flexDirection: "column" }}>
        <span style={{
          fontFamily: T.font,
          fontWeight: 600,
          fontSize: 13,
          lineHeight: "19.5px",
          color: T.color.inverse,
          whiteSpace: "nowrap",
          position: "relative",
          zIndex: 2
        }}>
          {eventText}{" "}
        </span>
        <span style={{
          fontFamily: T.font,
          fontWeight: 400,
          fontSize: 13,
          lineHeight: "19.5px",
          color: T.color.inverse,
          whiteSpace: "nowrap",
          position: "relative",
          zIndex: 2
        }}>
          Ends in {timer}
        </span>
      </div>
    </div>
  );
}

FlashDealEventTimerBadge.SPEC = {
  figmaNode: "33437:2177",
  type: "molecule",
  primitives: ["Infobadge (Sale variation, Prominent emphasis, multi-line)"],
  description: "Multi-line Infobadge. Event name in SemiBold, timer in Regular. Both 13px on sale red background. Width adapts to content (112px default in Figma).",
  props: {
    eventText: { type: "string", default: "Event Text" },
    timer: { type: "string", default: "09:42:42" },
  },
  notes: "Extended Infobadge primitive with two-line layout. Line 1: Semi Bold (600), Line 2: Regular (400). Background: background.sale, Text: label.inverse, Radius: 2px."
};

// ========================
// MOLECULE: VAT Pricing Message
// ========================
export function VatPricingMessage({ text = "incl. VAT, excl. delivery" }) {
  return (
    <span style={{
      fontFamily: T.font,
      fontWeight: 400,
      fontSize: 13,
      lineHeight: "19.5px",
      color: T.color.base
    }}>
      {text}
    </span>
  );
}

VatPricingMessage.SPEC = {
  figmaNode: "31964:171529",
  type: "molecule",
  primitives: ["Text Body (Regular, Caption, base color)"],
  description: "UK/IE regional message. Caption-sized body text in base color.",
  props: {
    text: { type: "string", default: "incl. VAT, excl. delivery" },
  },
  notes: "Font: Regular, 13/19.5. Color: label.base (#211E22)."
};

// ========================
// MOLECULE: Pricing Message
// ========================
export function PricingMessage({ type = "Bulk % Off", text }) {
  return (
    <span style={{
      fontFamily: T.font,
      fontWeight: 400,
      fontSize: 13,
      lineHeight: "19.5px",
      color: T.color.subtle
    }}>
      {text || (type === "Bulk Price" ? "$99.99 when you buy 20+" : "Up to 5% off with bulk pricing")}
    </span>
  );
}

PricingMessage.SPEC = {
  figmaNode: "2760:323754",
  type: "molecule",
  primitives: ["Text Body (Regular, Caption, Muted color)"],
  description: "Bulk pricing promotional copy. Subtle color, caption size. Two type variants.",
  props: {
    type: { type: "string", values: ["Bulk % Off", "Bulk Price"], default: "Bulk % Off" },
    text: { type: "string", optional: true },
  },
  notes: "Font: Regular, 13/19.5. Color: label.baseSubtle (#4D4A4F). Type 'Bulk % Off': 'Up to 5% off with bulk pricing'. Type 'Bulk Price': '$99.99 when you buy 20+'."
};

// ========================
// MOLECULE: Open Box Price
// ========================
export function OpenBoxPrice({ price = "$120.15" }) {
  return (
    <div style={{
      display: "flex",
      gap: 4,
      alignItems: "baseline",
      fontFamily: T.font,
      fontWeight: 400,
      fontSize: 13,
      lineHeight: "19.5px",
      color: T.color.sale,
      whiteSpace: "nowrap",
      flexWrap: "wrap"
    }}>
      <span>Open Box:</span>
      <span>{price}</span>
    </div>
  );
}

OpenBoxPrice.SPEC = {
  figmaNode: "34020:66963",
  type: "molecule",
  primitives: ["Text Body (Regular, Caption, Sale color)"],
  description: "Sale-colored alternative price for open box items. Caption-sized, wrapping allowed.",
  props: {
    price: { type: "string", default: "$120.15" },
  },
  notes: "Font: Regular, 13/19.5. Color: label.sale (#990E35). Gap: 4px. Layout: inline flex-wrap, baseline-aligned."
};

// ========================
// MOLECULE: Brand New Price
// ========================
export function BrandNewPrice({ price = "$499.99" }) {
  return (
    <div style={{
      display: "flex",
      gap: 4,
      alignItems: "baseline",
      fontFamily: T.font,
      fontWeight: 400,
      fontSize: 13,
      lineHeight: "19.5px",
      color: T.color.base,
      whiteSpace: "nowrap",
      flexWrap: "wrap"
    }}>
      <span>Buy New:</span>
      <span style={{ textDecoration: "underline", cursor: "pointer" }}>{price}</span>
    </div>
  );
}

BrandNewPrice.SPEC = {
  figmaNode: "34020:66974",
  type: "molecule",
  primitives: ["Text Body (Regular, Caption, base)", "Link Small (underline)"],
  description: "Link to new item price when viewing open box. Base color with underlined price. Caption-sized.",
  props: {
    price: { type: "string", default: "$499.99" },
  },
  notes: "Font: Regular, 13/19.5. Color: label.base (#211E22). Price has text-decoration: underline. Gap: 4px."
};

// ========================
// MOLECULE: Pricing Group
// ========================
export function PricingGroup({
  size = "compact",
  sale = false,
  proPricing = false,
  prefix = false,
  suffix = false,
  pricePerItem = false,
  showPrevious = true,
  flashDeal = false,
  priceFormat = "Fixed"
}) {
  if (size === "compact") {
    return (
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0px 4px", alignItems: "baseline" }}>
        {proPricing && <div style={{ alignSelf: "center", marginRight: 2 }}><ProIcon size="compact" /></div>}
        {prefix && <PricingPrefix sale={sale} size="compact" />}
        <PricingVariationListingCard sale={sale} priceFormat={priceFormat} />
        {suffix && <PricingSuffix sale={sale} size="compact" />}
        {pricePerItem && <PricingVariationSecondary />}
        {showPrevious && <PricingVariationPrevious />}
        {flashDeal && <FlashDealPercentageOff />}
      </div>
    );
  }

  // PDP (Full)
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "0px 8px", alignItems: "baseline" }}>
      <div style={{ display: "flex", gap: 4, alignItems: "baseline" }}>
        {proPricing && <div style={{ alignSelf: "center", marginRight: 2 }}><ProIcon size="pdp" /></div>}
        <PricingVariationPDP sale={sale} />
        {suffix && <PricingSuffix sale={sale} size="pdp" />}
      </div>
      {pricePerItem && <PricingVariationSecondary large />}
      {showPrevious && <PricingVariationPrevious large showPercentageOff={sale} />}
      {flashDeal && <FlashDealPercentageOff />}
    </div>
  );
}

PricingGroup.SPEC = {
  figmaNode: "implied from Listing Pricing structure",
  type: "molecule",
  primitives: [
    "ProIcon",
    "PricingPrefix",
    "PricingVariationListingCard",
    "PricingVariationPDP",
    "PricingSuffix",
    "PricingVariationSecondary",
    "PricingVariationPrevious",
    "FlashDealPercentageOff"
  ],
  description: "Context-aware inline layout composing pricing variations. Compact (Listing Card): 4px gap, baseline-aligned, wrapping. Full (PDP): 8px gap, larger scale.",
  props: {
    size: { type: "string", values: ["compact", "pdp"], default: "compact" },
    sale: { type: "boolean", default: false },
    proPricing: { type: "boolean", default: false },
    prefix: { type: "boolean", default: false },
    suffix: { type: "boolean", default: false },
    pricePerItem: { type: "boolean", default: false },
    showPrevious: { type: "boolean", default: true },
    flashDeal: { type: "boolean", default: false },
    priceFormat: { type: "string", values: ["Fixed", "Range"], default: "Fixed" },
  },
  notes: "Compact: flexbox baseline-aligned, 4px gap, wraps. PDP: 8px gap, larger typography. ProIcon renders at start if proPricing=true. FlashDealPercentageOff renders inline when flashDeal=true."
};

// ========================
// ROOT MOLECULE: Listing Pricing
// ========================
export function ListingPricing({
  size = "compact",
  sale = false,
  error = false,
  prefix = false,
  suffix = false,
  proPricing = false,
  pricePerItem = false,
  flashDeal = false,
  vatMessageUkIe = false,
  openBoxPrice = false,
  openBoxLabel = false,
  bulkPricing = false,
  loyaltyPricing = false,
  financingPriceTransformation = false,
}) {
  // Error state (Compact only)
  if (error && size === "compact") {
    return (
      <div style={{ display: "flex", gap: 4, alignItems: "center", overflow: "hidden", borderRadius: 8 }}>
        <HBIcon name="alert" color={T.color.negative} size={24} />
        <div style={{ display: "flex", gap: 4, alignItems: "center", flexWrap: "wrap" }}>
          <span style={{ fontFamily: T.font, fontSize: 16, lineHeight: "24px", color: T.color.negative }}>
            Price failed to load.
          </span>
          <span style={{ fontFamily: T.font, fontSize: 16, lineHeight: "24px", color: T.color.base, textDecoration: "underline", cursor: "pointer" }}>
            Retry
          </span>
        </div>
      </div>
    );
  }

  // Compact (Listing Card)
  if (size === "compact") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <PricingGroup
          size="compact"
          sale={sale}
          proPricing={proPricing}
          prefix={prefix}
          suffix={suffix}
          pricePerItem={pricePerItem}
          flashDeal={flashDeal && !sale}
        />
        {vatMessageUkIe && <VatPricingMessage />}
        {flashDeal && sale && <FlashDealEventTimerBadge />}
        {bulkPricing && <PricingMessage />}
        {openBoxPrice && <OpenBoxPrice />}
      </div>
    );
  }

  // PDP (Full)
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4, width: 343 }}>
      <div style={{ display: "flex", justifyContent: sale ? "space-between" : "flex-start", gap: 4, alignItems: "flex-start", width: "100%" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 4, flex: "1 0 0", minWidth: 0 }}>
          <PricingGroup
            size="pdp"
            sale={sale}
            proPricing={proPricing}
            suffix={suffix}
            pricePerItem={pricePerItem}
            flashDeal={flashDeal}
          />
          {vatMessageUkIe && <VatPricingMessage />}
          {openBoxLabel && !sale && <BrandNewPrice />}
          {sale && <PromoMessage label={openBoxLabel ? "Open Box" : "Sale"} />}
          {sale && openBoxLabel && <PromoMessage label="Open Box" />}
          {flashDeal && sale && <FlashDealEventTimerBadge />}
          {sale && vatMessageUkIe && <VatPricingMessage />}
          {sale && openBoxLabel && <BrandNewPrice />}
        </div>
        {financingPriceTransformation && (
          <div style={{ display: "flex", alignItems: "flex-start", flexShrink: 0 }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: 35, padding: "0 4px" }}>
              <div style={{ flex: 1, width: 1, background: T.color.border }} />
              <span style={{ fontFamily: T.font, fontSize: 13, lineHeight: "15px", color: "#363438", textAlign: "center", padding: "2px 0" }}>or</span>
              <div style={{ flex: 1, width: 1, background: T.color.border }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0 1px", alignItems: "flex-end" }}>
                <span style={{ fontFamily: T.font, fontWeight: 700, fontSize: 17.5, lineHeight: "24.5px", color: T.color.base, paddingRight: 4 }}>$10/mo.</span>
                <span style={{ fontFamily: T.font, fontWeight: 700, fontSize: 17.5, lineHeight: "24.5px", color: T.color.base }}>for 48 mos.</span>
              </div>
              <span style={{ fontFamily: T.font, fontWeight: 400, fontSize: 13, lineHeight: "19.5px", color: T.color.base }}>
                suggested payments with the{"\n"}Wayfair Credit Card
              </span>
              <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 2 }}>
                <div style={{ width: 23, height: 14, borderRadius: 4, border: `0.34px solid ${T.color.border}`, background: "#DDD", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontSize: 5, fontWeight: 700, color: T.color.base, fontFamily: T.font }}>W</span>
                </div>
                <span style={{ fontFamily: T.font, fontWeight: 400, fontSize: 13, lineHeight: "19.5px", color: T.color.primary, textDecoration: "underline", cursor: "pointer" }}>Apply now</span>
              </div>
            </div>
            <div style={{ marginLeft: 4, cursor: "pointer" }}>
              <HBIcon name="information" color={T.color.subtle} size={18} />
            </div>
          </div>
        )}
      </div>
      {proPricing && (
        <span style={{ fontFamily: T.font, fontWeight: 400, fontSize: 16, lineHeight: "24px", color: T.color.sale }}>
          Pro savings applied. Consumers pay $999.99
        </span>
      )}
      {loyaltyPricing && (
        <span style={{ fontFamily: T.font, fontWeight: 400, fontSize: 16, lineHeight: "24px", color: T.color.sale }}>
          Member savings applied! Non members pay $999.99
        </span>
      )}
      {bulkPricing && <PricingMessage />}
    </div>
  );
}

ListingPricing.SPEC = {
  figmaNode: "3422:341765",
  type: "molecule",
  primitives: [
    "PricingGroup",
    "PromoMessage",
    "FlashDealEventTimerBadge",
    "VatPricingMessage",
    "PricingMessage",
    "OpenBoxPrice",
    "BrandNewPrice",
    "HBIcon (alert, information)"
  ],
  description: "Root pricing composition. Orchestrates all sub-components based on boolean props and size prop. Compact: Listing Card context. Full: PDP context with 343px width and optional financing side-by-side.",
  props: {
    size: { type: "string", values: ["compact", "pdp"], default: "compact" },
    sale: { type: "boolean", default: false },
    error: { type: "boolean", default: false },
    prefix: { type: "boolean", default: false },
    suffix: { type: "boolean", default: false },
    proPricing: { type: "boolean", default: false },
    pricePerItem: { type: "boolean", default: false },
    flashDeal: { type: "boolean", default: false },
    vatMessageUkIe: { type: "boolean", default: false },
    openBoxPrice: { type: "boolean", default: false },
    openBoxLabel: { type: "boolean", default: false },
    bulkPricing: { type: "boolean", default: false },
    loyaltyPricing: { type: "boolean", default: false },
    financingPriceTransformation: { type: "boolean", default: false },
  },
  notes: `COMPOSITION TREE & MUTUAL EXCLUSIVITY:

Listing Pricing (root: 3422:341765)
├── Error State (Compact only, overrides all pricing if error=true)
├── Pricing Group (context-aware inline layout, gap 4px compact / 8px PDP)
│   ├── Pro Icon — conditional (proPricing)
│   ├── Prefix — conditional (prefix), "From"
│   ├── Listing Card Price (17.5px) OR PDP Price (27.34px) — mutually exclusive by size
│   ├── Suffix — conditional (suffix), "/sq. ft." | " per roll" | " per box"
│   ├── Secondary Price — conditional (pricePerItem), per-item pricing
│   ├── Previous Price — strikethrough, shows % off on PDP when sale=true
│   └── Flash Deal Percentage Off — inline when flashDeal=true AND sale=false (Compact)
├── Promotional Overlays (stack below Pricing Group)
│   ├── Promo Message — "Sale" | "Pro Price" | "Open Box" (sale-colored except Pro Price)
│   ├── Flash Deal Event Timer Badge — when flashDeal=true AND sale=true
│   └── Open Box Price / Brand New Price — openBoxPrice (Compact) or openBoxLabel (PDP)
├── Supporting Elements
│   ├── VAT Pricing Message — UK/IE markets (vatMessageUkIe)
│   ├── Pricing Message — bulk pricing copy (bulkPricing)
│   ├── Pricing Context Message — Pro / Member savings (proPricing / loyaltyPricing, PDP only)
│   └── Financing Price Transformation — PDP only, side-by-side with "or" divider (financingPriceTransformation)

RENDERING ORDER & CONTEXT DIFFERENCES:

Compact (Listing Card):
- Direction: column, gap 4px
- Pricing Group: inline flex-wrap, baseline-aligned, gap 4px, wraps parent width
- Error state replaces entire pricing block
- Flash Deal: Percentage Off inline when !sale, Event Timer Badge below when sale
- Open Box: renders as OpenBoxPrice line below group

Full (PDP):
- Direction: column, gap 4px, width 343px
- Top row: Pricing + Financing side-by-side (if enabled), otherwise stacked
- Pricing sub-column: flex column, gap 4px
- Flash Deal: Percentage Off inline in group, Event Timer Badge below promo message when sale
- Open Box: renders as "Open Box Price" promo message + "Buy New: $xxx" link
- Context messages (Pro, Loyalty) follow below pricing column
- Financing appears to right with vertical "or" divider

MUTUALLY EXCLUSIVE STATES:
- Listing Card Price vs PDP Price: determined by size prop
- Flash Deal inline vs stacked: inline when !sale, stacked when sale
- OpenBoxPrice (Compact) vs OpenBoxLabel (PDP): different rendering strategies
- Error state (Compact only) overrides all pricing

STACKABLE ELEMENTS (can appear together):
- proPricing + sale + flashDeal + bulkPricing (all compatible)
- vatMessageUkIe + any other state
- suffix + prefix + pricePerItem (all compatible)
- loyaltyPricing + proPricing (rare but technically allowed in implementation)

CONDITIONAL RENDERING LOGIC:
1. Compact: error=true → render Error State only, skip everything else
2. sale=true → all pricing text uses #990E35; Flash Deal Event Timer appears below Pricing Group
3. sale=false → Flash Deal Percentage Off appears inline in Pricing Group
4. proPricing adds Pro Icon inline at start of Pricing Group + context message (PDP only)
5. openBoxPrice (Compact) renders Open Box Price line below group
6. openBoxLabel (PDP) renders "Open Box Price" promo + "Buy New" link
7. bulkPricing renders Pricing Message below
8. vatMessageUkIe renders VAT message below Pricing Group
9. financingPriceTransformation (PDP only) renders side-by-side with vertical divider`
};
