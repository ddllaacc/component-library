import { useState, useEffect } from "react";

// Homebase Pricing System — Batch 4 Component Library
// Extracted from Figma SF App Components Library (jjLXa6QT9O4FD45VdekQwi)
// Composition: Listing Pricing > Pricing Group > Pricing Variations + promotional overlays

// Load Poppins (Sofia Pro fallback for prototyping)
const fl = document.createElement("link");
fl.href = "https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap";
fl.rel = "stylesheet";
if (!document.querySelector('link[href*="Poppins"]')) document.head.appendChild(fl);

// === ICON PATH DATA (from homebase-icons.js) ===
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

// === LAYOUT HELPERS ===
const Section = ({ title, nodeId, description, children }) => (
  <div style={{ marginBottom: 56 }}>
    <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 4 }}>
      <h2 style={{ fontSize: 22, fontWeight: 700, fontFamily: T.font, color: T.color.base, margin: 0 }}>{title}</h2>
      <span style={{ fontSize: 11, color: T.color.disabled, fontFamily: T.font, fontWeight: 500 }}>{nodeId}</span>
    </div>
    {description && <p style={{ fontSize: 13, color: T.color.subtle, fontFamily: T.font, margin: "4px 0 16px", lineHeight: 1.5, maxWidth: 640 }}>{description}</p>}
    {!description && <div style={{ height: 16 }} />}
    {children}
  </div>
);

const SubSection = ({ title, children }) => (
  <div style={{ marginBottom: 24 }}>
    <div style={{ fontSize: 11, fontWeight: 600, color: T.color.disabled, textTransform: "uppercase", letterSpacing: "0.06em", fontFamily: T.font, marginBottom: 10 }}>{title}</div>
    {children}
  </div>
);

const Card = ({ children, label, dark = false, inline = false }) => (
  <div style={{ display: inline ? "inline-flex" : "flex", flexDirection: "column", gap: 0 }}>
    {label && <div style={{ fontSize: 10, fontWeight: 600, color: T.color.disabled, textTransform: "uppercase", letterSpacing: "0.06em", fontFamily: T.font, marginBottom: 6 }}>{label}</div>}
    <div style={{ background: dark ? T.color.base : "#FFF", borderRadius: 12, padding: "20px 24px", border: `1px solid ${T.color.border}30`, minWidth: inline ? "auto" : undefined }}>{children}</div>
  </div>
);

const Row = ({ children, gap = 16, wrap = false, align = "flex-start" }) => (
  <div style={{ display: "flex", gap, flexWrap: wrap ? "wrap" : "nowrap", alignItems: align }}>{children}</div>
);

// ========================
// PRIMITIVE: Pro Icon
// Nodes: 4575:185030
// Primitives used: SVG raster asset, sized per context
// ========================
const ProIcon = ({ size = "pdp" }) => {
  const w = size === "pdp" ? 23 : 17;
  const h = size === "pdp" ? 29 : 21.4;
  return (
    <svg width={w} height={h} viewBox="0 0 23 29" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M11.5 0L14.2 10.2H23L16.4 16.5L18.9 27L11.5 20.5L4.1 27L6.6 16.5L0 10.2H8.8L11.5 0Z" fill="#7B189F"/>
      <text x="11.5" y="18" textAnchor="middle" fontSize="8" fontWeight="700" fill="#FFFFFF" fontFamily="Poppins, sans-serif">P</text>
    </svg>
  );
};

// ========================
// MOLECULE: Pricing Variation / Listing Card
// Node: 2760:323666
// Primitives: Text Body (Bold, 17.5/20, base or sale)
// Props: sale (bool), priceFormat (Fixed|Range)
// ========================
const ListingCardPrice = ({ price = "$999.99", endPrice = "$1,499.99", sale = false, priceFormat = "Fixed" }) => (
  <div style={{ display: "flex", alignItems: "baseline", fontFamily: T.font, fontWeight: 700, fontSize: 17.5, lineHeight: "20px", color: sale ? T.color.sale : T.color.base, whiteSpace: "nowrap" }}>
    <span>{price}</span>
    {priceFormat === "Range" && <><span style={{ margin: "0 1px" }}>{"\u2013"}</span><span>{endPrice}</span></>}
  </div>
);

// ========================
// MOLECULE: Pricing Variation / PDP
// Node: 2873:323549
// Primitives: Text Body (Bold, 27.34/32, base or sale)
// Props: sale (bool)
// ========================
const PDPPrice = ({ price = "$999.99", sale = false }) => (
  <div style={{ display: "flex", alignItems: "baseline", fontFamily: T.font, fontWeight: 700, fontSize: 27.34, lineHeight: "32px", color: sale ? T.color.sale : T.color.base, whiteSpace: "nowrap" }}>
    <span>{price}</span>
  </div>
);

// ========================
// MOLECULE: Prefix
// Node: 7946:1595
// Primitives: Text Body (Bold, inherits size from context, base or sale)
// ========================
const Prefix = ({ text = "From", sale = false, size = "compact" }) => (
  <span style={{ fontFamily: T.font, fontWeight: 700, fontSize: size === "compact" ? 17.5 : 27.34, lineHeight: size === "compact" ? "20px" : "32px", color: sale ? T.color.sale : T.color.base, whiteSpace: "nowrap" }}>
    {text}
  </span>
);

// ========================
// MOLECULE: Suffix
// Node: 4575:183900
// Primitives: Text Body (Bold, inherits size from context)
// Props: suffix (sq ft | per roll | per box), size (Compact|Full), sale
// ========================
const Suffix = ({ suffix = "/sq. ft.", sale = false, size = "compact" }) => {
  const text = suffix === "per roll" ? " per roll" : suffix === "per box" ? " per box" : "/sq. ft.";
  return (
    <span style={{ fontFamily: T.font, fontWeight: 700, fontSize: size === "compact" ? 17.5 : 27.34, lineHeight: size === "compact" ? "20px" : "32px", color: sale ? T.color.sale : T.color.base, whiteSpace: "nowrap" }}>
      {text}
    </span>
  );
};

// ========================
// MOLECULE: Pricing Variation / Previous
// Node: 2760:323710
// Primitives: Text Body (Regular, strikethrough), optional % off in sale color
// Props: large (bool), showPercentageOff, showPrefix, showSuffix
// ========================
const PreviousPrice = ({ price = "$9,999.99", large = false, percentOff = "50% off", showPercentageOff = false, showPrefix = false, prefixText = "Was", showSuffix = false, suffixText = "/ea" }) => (
  <div style={{ display: "flex", gap: 4, alignItems: "baseline", fontFamily: T.font, fontWeight: 400, fontSize: large ? 16 : 13, lineHeight: large ? "16px" : "19.5px", color: T.color.subtle, whiteSpace: "nowrap" }}>
    {showPrefix && <span>{prefixText}</span>}
    <span style={{ textDecoration: "line-through" }}>{price}</span>
    {showSuffix && <span>{suffixText}</span>}
    {showPercentageOff && <span style={{ color: T.color.sale, lineHeight: "20px" }}>{percentOff}</span>}
  </div>
);

// ========================
// MOLECULE: Pricing Variation / Secondary (per-item)
// Node: 2760:323749
// Primitives: Text Body (Regular, 13/19.5 caption, subtle)
// ========================
const SecondaryPrice = ({ price = "$149.99", label = "per item", large = false }) => (
  <div style={{ display: "flex", gap: 2, alignItems: "baseline", fontFamily: T.font, fontWeight: 400, fontSize: large ? 16 : 13, lineHeight: large ? "24px" : "19.5px", color: T.color.subtle, whiteSpace: "nowrap" }}>
    <span>{price}</span>
    <span>{label}</span>
  </div>
);

// ========================
// MOLECULE: Promo Message
// Node: 4575:185520
// Primitives: Text Body (Bold, 16/20)
// Props: label (Pro Price | Sale | Pro Price + Sale | Open Box)
// ========================
const PromoMessage = ({ label = "Pro Price" }) => {
  const isSaleType = label === "Sale" || label === "Pro Price + Sale" || label === "Open Box";
  return (
    <div style={{ display: "flex", alignItems: "baseline" }}>
      <span style={{ fontFamily: T.font, fontWeight: 700, fontSize: 16, lineHeight: "20px", color: isSaleType ? T.color.sale : T.color.base, whiteSpace: "nowrap" }}>
        {label === "Open Box" ? "Open Box Price" : label}
      </span>
    </div>
  );
};

// ========================
// MOLECULE: Flash Deal / Percentage Off
// Node: 31986:199230
// Primitives: Infobadge (Sale/Prominent) — 13/19.5 inverse on sale bg, radius 2
// ========================
const FlashDealPercentOff = ({ text = "50% off" }) => (
  <div style={{ display: "inline-flex", position: "relative", overflow: "hidden", borderRadius: 2 }}>
    <div style={{ background: T.color.sale, padding: "2px 8px" }}>
      <span style={{ fontFamily: T.font, fontWeight: 400, fontSize: 13, lineHeight: "19.5px", color: T.color.inverse, whiteSpace: "nowrap", position: "relative", zIndex: 2 }}>{text}</span>
    </div>
  </div>
);

// ========================
// MOLECULE: Flash Deal / Event & Timer Badge
// Node: 33437:2177
// Primitives: Infobadge (Sale/Prominent, multi-line) — event name (SemiBold 13), timer (Regular 13)
// ========================
const FlashDealEventTimer = ({ eventText = "Event Text", timer = "09:42:42" }) => (
  <div style={{ display: "flex", overflow: "hidden", borderRadius: 2, position: "relative" }}>
    <div style={{ background: T.color.sale, padding: "2px 8px", display: "flex", flexDirection: "column" }}>
      <span style={{ fontFamily: T.font, fontWeight: 600, fontSize: 13, lineHeight: "19.5px", color: T.color.inverse, whiteSpace: "nowrap", position: "relative", zIndex: 2 }}>{eventText} </span>
      <span style={{ fontFamily: T.font, fontWeight: 400, fontSize: 13, lineHeight: "19.5px", color: T.color.inverse, whiteSpace: "nowrap", position: "relative", zIndex: 2 }}>Ends in {timer}</span>
    </div>
  </div>
);

// ========================
// MOLECULE: VAT Pricing Message
// Node: 31964:171529
// Primitives: Text Body (Regular, Caption, 13/19.5, base)
// ========================
const VatPricingMessage = ({ text = "incl. VAT, excl. delivery" }) => (
  <span style={{ fontFamily: T.font, fontWeight: 400, fontSize: 13, lineHeight: "19.5px", color: T.color.base }}>{text}</span>
);

// ========================
// MOLECULE: Pricing Message
// Node: 2760:323754
// Primitives: Text Body (Regular, Caption, 13/19.5, subtle)
// Props: type (Bulk % Off | Bulk Price)
// ========================
const PricingMessage = ({ type = "Bulk % Off", text }) => (
  <span style={{ fontFamily: T.font, fontWeight: 400, fontSize: 13, lineHeight: "19.5px", color: T.color.subtle }}>
    {text || (type === "Bulk Price" ? "$99.99 when you buy 20+" : "Up to 5% off with bulk pricing")}
  </span>
);

// ========================
// MOLECULE: Open Box Price
// Node: 34020:66963
// Primitives: Text Body (Regular, Caption, 13/19.5, sale)
// ========================
const OpenBoxPrice = ({ price = "$120.15" }) => (
  <div style={{ display: "flex", gap: 4, alignItems: "baseline", fontFamily: T.font, fontWeight: 400, fontSize: 13, lineHeight: "19.5px", color: T.color.sale, whiteSpace: "nowrap", flexWrap: "wrap" }}>
    <span>Open Box:</span>
    <span>{price}</span>
  </div>
);

// ========================
// MOLECULE: Brand New Price
// Node: 34020:66974
// Primitives: Text Body (Regular, Caption, 13/19.5, base) + underlined link price
// ========================
const BrandNewPrice = ({ price = "$499.99" }) => (
  <div style={{ display: "flex", gap: 4, alignItems: "baseline", fontFamily: T.font, fontWeight: 400, fontSize: 13, lineHeight: "19.5px", color: T.color.base, whiteSpace: "nowrap", flexWrap: "wrap" }}>
    <span>Buy New:</span>
    <span style={{ textDecoration: "underline", cursor: "pointer" }}>{price}</span>
  </div>
);

// ========================
// MOLECULE: Error State (Listing Card only)
// Node: 12279:29642
// Primitives: HBIcon (alert), Text Body (Regular, 16/24, negative), Text Action (underline)
// ========================
const PricingError = () => (
  <div style={{ display: "flex", gap: 4, alignItems: "center", overflow: "hidden", borderRadius: 8 }}>
    <HBIcon name="alert" color={T.color.negative} size={24} />
    <div style={{ display: "flex", gap: 4, alignItems: "center", flexWrap: "wrap" }}>
      <span style={{ fontFamily: T.font, fontSize: 16, lineHeight: "24px", color: T.color.negative }}>Price failed to load.</span>
      <span style={{ fontFamily: T.font, fontSize: 16, lineHeight: "24px", color: T.color.base, textDecoration: "underline", cursor: "pointer" }}>Retry</span>
    </div>
  </div>
);

// ========================
// MOLECULE: Pricing Context Message (Pro / Member)
// ========================
const PricingContextMessage = ({ type = "pro", originalPrice = "$999.99" }) => (
  <span style={{ fontFamily: T.font, fontWeight: 400, fontSize: 16, lineHeight: "24px", color: T.color.sale }}>
    {type === "pro" ? `Pro savings applied. Consumers pay ${originalPrice}` : `Member savings applied! Non members pay ${originalPrice}`}
  </span>
);

// ========================
// COMPOSED: Pricing Group (Compact / Listing Card)
// Node: implied from Listing Pricing structure
// Composes: ProIcon + Prefix + ListingCardPrice + Suffix + SecondaryPrice + PreviousPrice + FlashDealPercentOff
// Layout: flexbox, baseline-aligned, wrapping, gap 4px
// ========================
const PricingGroupCompact = ({ sale = false, proPricing = false, prefix = false, suffix = false, pricePerItem = false, showPrevious = true, flashDeal = false, priceFormat = "Fixed" }) => (
  <div style={{ display: "flex", flexWrap: "wrap", gap: "0px 4px", alignItems: "baseline" }}>
    {proPricing && <div style={{ alignSelf: "center", marginRight: 2 }}><ProIcon size="compact" /></div>}
    {prefix && <Prefix sale={sale} size="compact" />}
    <ListingCardPrice sale={sale} priceFormat={priceFormat} />
    {suffix && <Suffix sale={sale} size="compact" />}
    {pricePerItem && <SecondaryPrice />}
    {showPrevious && <PreviousPrice />}
    {flashDeal && <FlashDealPercentOff />}
  </div>
);

// ========================
// COMPOSED: Pricing Group (Full / PDP)
// Composes: ProIcon + PDPPrice + Suffix + SecondaryPrice + PreviousPrice (large, with % off on sale) + FlashDealPercentOff
// Layout: flexbox, baseline-aligned, wrapping, gap 8px
// ========================
const PricingGroupPDP = ({ sale = false, proPricing = false, suffix = false, pricePerItem = false, showPrevious = true, flashDeal = false }) => (
  <div style={{ display: "flex", flexWrap: "wrap", gap: "0px 8px", alignItems: "baseline" }}>
    <div style={{ display: "flex", gap: 4, alignItems: "baseline" }}>
      {proPricing && <div style={{ alignSelf: "center", marginRight: 2 }}><ProIcon size="pdp" /></div>}
      <PDPPrice sale={sale} />
      {suffix && <Suffix sale={sale} size="pdp" />}
    </div>
    {pricePerItem && <SecondaryPrice large />}
    {showPrevious && <PreviousPrice large showPercentageOff={sale} />}
    {flashDeal && <FlashDealPercentOff />}
  </div>
);

// ========================
// ROOT COMPOSED: Listing Pricing
// Node: 3422:341765
// Props: size, sale, error, prefix, suffix, proPricing, pricePerItem, flashDeal, vatMessageUkIe, openBoxPrice, openBoxLabel, bulkPricing, loyaltyPricing, financingPriceTransformation, specialOffers
// Composes: PricingGroupCompact | PricingGroupPDP + VatPricingMessage + PromoMessage + FlashDealEventTimer + PricingMessage + OpenBoxPrice + BrandNewPrice + PricingContextMessage + FinancingSideBySide + SpecialOffers + PricingError
// ========================
const ListingPricing = ({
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
}) => {
  if (error && size === "compact") return <PricingError />;

  if (size === "compact") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <PricingGroupCompact sale={sale} proPricing={proPricing} prefix={prefix} suffix={suffix} pricePerItem={pricePerItem} flashDeal={flashDeal && !sale} />
        {vatMessageUkIe && <VatPricingMessage />}
        {flashDeal && sale && <FlashDealEventTimer />}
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
          <PricingGroupPDP sale={sale} proPricing={proPricing} suffix={suffix} pricePerItem={pricePerItem} flashDeal={flashDeal} />
          {vatMessageUkIe && <VatPricingMessage />}
          {openBoxLabel && !sale && <BrandNewPrice />}
          {sale && <PromoMessage label={openBoxLabel ? "Open Box" : "Sale"} />}
          {sale && openBoxLabel && <PromoMessage label="Open Box" />}
          {flashDeal && sale && <FlashDealEventTimer />}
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
              <span style={{ fontFamily: T.font, fontWeight: 400, fontSize: 13, lineHeight: "19.5px", color: T.color.base }}>suggested payments with the{"\n"}Wayfair Credit Card</span>
              <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 2 }}>
                <div style={{ width: 23, height: 14, borderRadius: 4, border: `0.34px solid ${T.color.border}`, background: "#DDD", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontSize: 5, fontWeight: 700, color: T.color.base, fontFamily: T.font }}>W</span>
                </div>
                <span style={{ fontFamily: T.font, fontWeight: 400, fontSize: 13, lineHeight: "19.5px", color: T.color.primary, textDecoration: "underline", cursor: "pointer" }}>Apply now</span>
              </div>
            </div>
            <div style={{ marginLeft: 4, cursor: "pointer" }}><HBIcon name="information" color={T.color.subtle} size={18} /></div>
          </div>
        )}
      </div>
      {proPricing && <PricingContextMessage type="pro" />}
      {loyaltyPricing && <PricingContextMessage type="member" />}
      {bulkPricing && <PricingMessage />}
    </div>
  );
};


// ========================
// INTERACTIVE LIBRARY VIEW
// ========================
export default function PricingLibrary() {
  const [activeTab, setActiveTab] = useState("overview");
  const [pdpSale, setPdpSale] = useState(false);
  const [pdpPro, setPdpPro] = useState(false);
  const [pdpFlash, setPdpFlash] = useState(false);
  const [pdpVat, setPdpVat] = useState(false);
  const [pdpSuffix, setPdpSuffix] = useState(false);
  const [pdpPerItem, setPdpPerItem] = useState(false);
  const [pdpOpenBox, setPdpOpenBox] = useState(false);
  const [pdpBulk, setPdpBulk] = useState(false);
  const [pdpFinancing, setPdpFinancing] = useState(true);
  const [pdpLoyalty, setPdpLoyalty] = useState(false);

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "atoms", label: "Atoms" },
    { id: "molecules", label: "Molecules" },
    { id: "composed", label: "Composed" },
    { id: "playground", label: "Playground" },
  ];

  const Toggle = ({ label, value, onChange }) => (
    <label style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: T.font, fontSize: 13, color: T.color.base, cursor: "pointer", userSelect: "none" }}>
      <div onClick={() => onChange(!value)} style={{ width: 36, height: 20, borderRadius: 10, background: value ? T.color.primary : T.color.border, position: "relative", cursor: "pointer", transition: "background 0.15s" }}>
        <div style={{ width: 16, height: 16, borderRadius: 8, background: "#FFF", position: "absolute", top: 2, left: value ? 18 : 2, transition: "left 0.15s", boxShadow: "0 1px 2px rgba(0,0,0,0.2)" }} />
      </div>
      {label}
    </label>
  );

  return (
    <div style={{ fontFamily: T.font, background: "#FAFAFA", minHeight: "100vh", padding: "40px 24px", color: T.color.base }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: 32 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
            <span style={{ fontSize: 13, color: T.color.subtle }}>Core App Components</span>
            <span style={{ fontSize: 11, background: T.color.surfacePrimarySubtle, color: T.color.primary, padding: "2px 8px", borderRadius: 9999, fontWeight: 600 }}>Batch 4</span>
          </div>
          <h1 style={{ fontSize: 32, fontWeight: 700, lineHeight: 1.2, margin: "0 0 8px" }}>Pricing System</h1>
          <p style={{ fontSize: 14, color: T.color.subtle, lineHeight: 1.5, maxWidth: 640, margin: 0 }}>
            Hierarchical pricing composition system. Listing Pricing is the root component, containing Pricing Groups
            with contextual variations for Listing Cards (compact) and PDP (full), plus promotional overlays for sales,
            flash deals, open box, and pro pricing.
          </p>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 0, borderBottom: `1px solid ${T.color.border}`, marginBottom: 32 }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setActiveTab(t.id)} style={{
              padding: "12px 20px", border: "none", background: "none", fontFamily: T.font, fontSize: 15, fontWeight: activeTab === t.id ? 700 : 400,
              color: activeTab === t.id ? T.color.primary : T.color.subtle, cursor: "pointer",
              borderBottom: activeTab === t.id ? `2px solid ${T.color.primary}` : "2px solid transparent", marginBottom: -1,
            }}>
              {t.label}
            </button>
          ))}
        </div>

        {/* OVERVIEW TAB */}
        {activeTab === "overview" && (
          <div>
            <Section title="Composition Tree" description="The pricing system is deeply hierarchical. Listing Pricing is the root; it composes Pricing Groups which in turn compose Pricing Variations. Promotional overlays (Flash Deal, Promo Message, Open Box) attach conditionally.">
              <Card>
                <div style={{ fontFamily: T.font, fontSize: 13, lineHeight: 2, color: T.color.base }}>
                  <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 8 }}>Listing Pricing <span style={{ fontWeight: 400, color: T.color.disabled }}>(root)</span></div>
                  <div style={{ paddingLeft: 20, borderLeft: `2px solid ${T.color.border}` }}>
                    <div style={{ fontWeight: 600 }}>Pricing Group <span style={{ fontWeight: 400, color: T.color.disabled }}>(context-aware)</span></div>
                    <div style={{ paddingLeft: 20, borderLeft: `2px solid ${T.color.primarySubtle}` }}>
                      <div>Pro Icon <span style={{ color: T.color.disabled }}>- conditional</span></div>
                      <div>Prefix <span style={{ color: T.color.disabled }}>- "From" (conditional)</span></div>
                      <div style={{ fontWeight: 600, color: T.color.primary }}>Listing Card / Pricing Variation <span style={{ fontWeight: 400, color: T.color.disabled }}>- 17.5px bold, Fixed or Range</span></div>
                      <div style={{ fontWeight: 600, color: T.color.primary }}>PDP / Pricing Variation <span style={{ fontWeight: 400, color: T.color.disabled }}>- 27.34px bold</span></div>
                      <div>Suffix <span style={{ color: T.color.disabled }}>- "/sq. ft." | " per roll" | " per box"</span></div>
                      <div>Pricing Variation / Secondary <span style={{ color: T.color.disabled }}>- "$149.99 per item"</span></div>
                      <div>Pricing Variation / Previous <span style={{ color: T.color.disabled }}>- strikethrough, optional % off</span></div>
                    </div>
                    <div style={{ fontWeight: 600, marginTop: 8 }}>Promotional Overlays</div>
                    <div style={{ paddingLeft: 20, borderLeft: `2px solid ${T.color.saleSubtle}` }}>
                      <div>Flash Deal / Percentage Off <span style={{ color: T.color.disabled }}>- Infobadge Sale Prominent</span></div>
                      <div>Flash Deal / Event & Timer Badge <span style={{ color: T.color.disabled }}>- multi-line Infobadge</span></div>
                      <div>Promo Message <span style={{ color: T.color.disabled }}>- "Sale" | "Pro Price" | "Open Box"</span></div>
                    </div>
                    <div style={{ fontWeight: 600, marginTop: 8 }}>Supporting Elements</div>
                    <div style={{ paddingLeft: 20, borderLeft: `2px solid ${T.color.neutralSubtle}` }}>
                      <div>VAT Pricing Message <span style={{ color: T.color.disabled }}>- UK/IE markets</span></div>
                      <div>Pricing Message <span style={{ color: T.color.disabled }}>- bulk pricing copy</span></div>
                      <div>Open Box Price <span style={{ color: T.color.disabled }}>- sale-colored alt price</span></div>
                      <div>Brand New Price <span style={{ color: T.color.disabled }}>- underlined link to new price</span></div>
                      <div>Pricing Context Message <span style={{ color: T.color.disabled }}>- Pro/Member savings</span></div>
                      <div>Financing Price Transformation <span style={{ color: T.color.disabled }}>- PDP only, side-by-side</span></div>
                      <div>Error State <span style={{ color: T.color.disabled }}>- Listing Card only</span></div>
                    </div>
                  </div>
                </div>
              </Card>
            </Section>

            <Section title="Context Differences" description="Pricing Group adapts its typography, layout density, and available features based on whether it's in a Listing Card (compact) or PDP (full) context.">
              <Row gap={24} wrap>
                <Card label="Listing Card (Compact)">
                  <div style={{ fontSize: 13, lineHeight: 1.8, color: T.color.subtle, fontFamily: T.font, maxWidth: 280 }}>
                    <div>Price: <strong style={{ color: T.color.base }}>17.5px Bold</strong></div>
                    <div>Previous: <strong style={{ color: T.color.base }}>13px Regular</strong></div>
                    <div>Secondary: <strong style={{ color: T.color.base }}>13px Regular</strong></div>
                    <div>Pricing Group gap: <strong style={{ color: T.color.base }}>4px</strong></div>
                    <div>Layout: <strong style={{ color: T.color.base }}>inline wrap, baseline</strong></div>
                    <div>Financing: <strong style={{ color: T.color.disabled }}>Not available</strong></div>
                    <div>Special Offers: <strong style={{ color: T.color.disabled }}>Not available</strong></div>
                    <div>Error state: <strong style={{ color: T.color.base }}>Available</strong></div>
                  </div>
                </Card>
                <Card label="PDP (Full)">
                  <div style={{ fontSize: 13, lineHeight: 1.8, color: T.color.subtle, fontFamily: T.font, maxWidth: 280 }}>
                    <div>Price: <strong style={{ color: T.color.base }}>27.34px Bold</strong></div>
                    <div>Previous: <strong style={{ color: T.color.base }}>16px Regular</strong></div>
                    <div>Secondary: <strong style={{ color: T.color.base }}>16px Regular</strong></div>
                    <div>Pricing Group gap: <strong style={{ color: T.color.base }}>8px</strong></div>
                    <div>Layout: <strong style={{ color: T.color.base }}>column stack, 343px width</strong></div>
                    <div>Financing: <strong style={{ color: T.color.base }}>Side-by-side with "or" divider</strong></div>
                    <div>Special Offers: <strong style={{ color: T.color.base }}>Expandable list</strong></div>
                    <div>Error state: <strong style={{ color: T.color.disabled }}>Not available</strong></div>
                  </div>
                </Card>
              </Row>
            </Section>
          </div>
        )}

        {/* ATOMS TAB */}
        {activeTab === "atoms" && (
          <div>
            <Section title="Pro Icon" nodeId="4575:185030" description="Star-shaped icon with 'P' glyph indicating Professional pricing. Sized contextually: 17x21px on listing cards, 23x29px on PDP.">
              <Row gap={32} align="center">
                <Card label="Compact (17x21)" inline><ProIcon size="compact" /></Card>
                <Card label="PDP (23x29)" inline><ProIcon size="pdp" /></Card>
              </Row>
            </Section>

            <Section title="Prefix" nodeId="7946:1595" description="'From' label before price in range scenarios. Inherits font size and color from pricing context.">
              <Row gap={16} wrap>
                <Card label="Compact / Default" inline><Prefix /></Card>
                <Card label="Compact / Sale" inline><Prefix sale /></Card>
                <Card label="PDP / Default" inline><Prefix size="pdp" /></Card>
                <Card label="PDP / Sale" inline><Prefix size="pdp" sale /></Card>
              </Row>
            </Section>

            <Section title="Suffix" nodeId="4575:183900" description="Unit label after price. Three variants: /sq. ft., per roll, per box. Inherits sizing from context.">
              <Row gap={16} wrap>
                <Card label="sq ft (compact)" inline><Suffix /></Card>
                <Card label="per roll (compact)" inline><Suffix suffix="per roll" /></Card>
                <Card label="per box (compact)" inline><Suffix suffix="per box" /></Card>
                <Card label="sq ft (PDP)" inline><Suffix size="pdp" /></Card>
              </Row>
            </Section>

            <Section title="VAT Pricing Message" nodeId="31964:171529" description="UK/IE regional message. Caption-sized body text in base color.">
              <Card inline><VatPricingMessage /></Card>
            </Section>

            <Section title="Pricing Message" nodeId="2760:323754" description="Bulk pricing promotional copy. Subtle color, caption size. Two type variants.">
              <Row gap={16} wrap>
                <Card label="Bulk % Off" inline><PricingMessage type="Bulk % Off" /></Card>
                <Card label="Bulk Price" inline><PricingMessage type="Bulk Price" /></Card>
              </Row>
            </Section>
          </div>
        )}

        {/* MOLECULES TAB */}
        {activeTab === "molecules" && (
          <div>
            <Section title="Listing Card / Pricing Variation" nodeId="2760:323666" description="Primary price display for listing cards. 17.5px Bold. Supports Fixed and Range formats. Color switches to sale red when sale=true.">
              <Row gap={16} wrap>
                <Card label="Fixed / Default"><ListingCardPrice /></Card>
                <Card label="Fixed / Sale"><ListingCardPrice sale /></Card>
                <Card label="Range / Default"><ListingCardPrice priceFormat="Range" /></Card>
                <Card label="Range / Sale"><ListingCardPrice priceFormat="Range" sale /></Card>
              </Row>
            </Section>

            <Section title="PDP / Pricing Variation" nodeId="2873:323549" description="Primary price display for PDP. 27.34px Bold. Larger scale for detail page prominence.">
              <Row gap={16} wrap>
                <Card label="Default"><PDPPrice /></Card>
                <Card label="Sale"><PDPPrice sale /></Card>
              </Row>
            </Section>

            <Section title="Pricing Variation / Previous" nodeId="2760:323710" description="Strikethrough previous price. Small (13px) in compact, Large (16px) in PDP. Sale context adds '50% off' in sale red. Optional prefix/suffix.">
              <Row gap={16} wrap>
                <Card label="Small (Compact)"><PreviousPrice /></Card>
                <Card label="Large (PDP)"><PreviousPrice large /></Card>
                <Card label="Large + % Off"><PreviousPrice large showPercentageOff /></Card>
                <Card label="With Prefix"><PreviousPrice showPrefix /></Card>
              </Row>
            </Section>

            <Section title="Pricing Variation / Secondary" nodeId="2760:323749" description="Per-item price for multi-packs. Subtle color, caption-sized in compact context, paragraph-sized in PDP.">
              <Row gap={16} wrap>
                <Card label="Caption (Compact)"><SecondaryPrice /></Card>
                <Card label="Paragraph (PDP)"><SecondaryPrice large /></Card>
              </Row>
            </Section>

            <Section title="Promo Message" nodeId="4575:185520" description="Contextual pricing label. Bold 16px. 'Pro Price' uses base color; 'Sale', 'Pro Price + Sale', and 'Open Box' use sale red.">
              <Row gap={16} wrap>
                {["Pro Price", "Sale", "Pro Price + Sale", "Open Box"].map(l => (
                  <Card label={l} key={l} inline><PromoMessage label={l} /></Card>
                ))}
              </Row>
            </Section>

            <Section title="Flash Deal / Percentage Off" nodeId="31986:199230" description="Composes an Infobadge primitive (Sale/Prominent emphasis). Sale red background, 2px radius, inverse text at 13px.">
              <Row gap={16} wrap>
                <Card label="Default"><FlashDealPercentOff /></Card>
                <Card label="Custom"><FlashDealPercentOff text="30% off" /></Card>
                <Card label="Large"><FlashDealPercentOff text="75% off" /></Card>
              </Row>
            </Section>

            <Section title="Flash Deal / Event & Timer Badge" nodeId="33437:2177" description="Multi-line Infobadge. Event name in SemiBold, timer in Regular. Both 13px on sale red background. Width adapts to content (112px default in Figma).">
              <Row gap={16} wrap>
                <Card label="Default"><FlashDealEventTimer /></Card>
                <Card label="Custom event"><FlashDealEventTimer eventText="Way Day" timer="02:15:30" /></Card>
              </Row>
            </Section>

            <Section title="Open Box Price" nodeId="34020:66963" description="Sale-colored alternative price for open box items. Caption-sized, wrapping allowed.">
              <Card inline><OpenBoxPrice /></Card>
            </Section>

            <Section title="Brand New Price" nodeId="34020:66974" description="Link to new item price when viewing open box. Base color with underlined price. Caption-sized.">
              <Card inline><BrandNewPrice /></Card>
            </Section>

            <Section title="Error State" description="Listing Card only. Alert icon + error text + retry action link.">
              <Card><PricingError /></Card>
            </Section>
          </div>
        )}

        {/* COMPOSED TAB */}
        {activeTab === "composed" && (
          <div>
            <Section title="Listing Pricing — Compact (Listing Card)" nodeId="3422:341765" description="Root pricing composition for listing cards and grids. Vertical stack with 4px gap.">
              <SubSection title="Default (no sale)">
                <Row gap={24} wrap>
                  <Card label="Minimal"><ListingPricing size="compact" /></Card>
                  <Card label="With Prefix + Suffix"><ListingPricing size="compact" prefix suffix /></Card>
                  <Card label="With Pro"><ListingPricing size="compact" proPricing /></Card>
                  <Card label="With Per-Item"><ListingPricing size="compact" pricePerItem /></Card>
                  <Card label="With Bulk"><ListingPricing size="compact" bulkPricing /></Card>
                  <Card label="With VAT"><ListingPricing size="compact" vatMessageUkIe /></Card>
                  <Card label="With Open Box"><ListingPricing size="compact" openBoxPrice /></Card>
                </Row>
              </SubSection>
              <SubSection title="Sale State">
                <Row gap={24} wrap>
                  <Card label="Sale Minimal"><ListingPricing size="compact" sale /></Card>
                  <Card label="Sale + Flash"><ListingPricing size="compact" sale flashDeal /></Card>
                  <Card label="Sale + Bulk"><ListingPricing size="compact" sale bulkPricing /></Card>
                  <Card label="Sale + Open Box"><ListingPricing size="compact" sale openBoxPrice /></Card>
                  <Card label="Sale + Everything"><ListingPricing size="compact" sale flashDeal bulkPricing openBoxPrice prefix suffix /></Card>
                </Row>
              </SubSection>
              <SubSection title="Error State">
                <Card label="Error"><ListingPricing size="compact" error /></Card>
              </SubSection>
            </Section>

            <Section title="Listing Pricing — Full (PDP)" nodeId="3422:341765" description="Root pricing composition for PDP. 343px width, vertical stack, optional financing side-by-side.">
              <SubSection title="Default (no sale)">
                <Row gap={24} wrap>
                  <Card label="Minimal"><ListingPricing size="pdp" /></Card>
                  <Card label="With Financing"><ListingPricing size="pdp" financingPriceTransformation /></Card>
                  <Card label="Pro + Financing"><ListingPricing size="pdp" proPricing financingPriceTransformation /></Card>
                  <Card label="With VAT"><ListingPricing size="pdp" vatMessageUkIe /></Card>
                  <Card label="Open Box Context"><ListingPricing size="pdp" openBoxLabel /></Card>
                </Row>
              </SubSection>
              <SubSection title="Sale State">
                <Row gap={24} wrap>
                  <Card label="Sale + Financing"><ListingPricing size="pdp" sale financingPriceTransformation /></Card>
                  <Card label="Sale + Flash + Financing"><ListingPricing size="pdp" sale flashDeal financingPriceTransformation /></Card>
                  <Card label="Sale + Open Box"><ListingPricing size="pdp" sale openBoxLabel /></Card>
                </Row>
              </SubSection>
              <SubSection title="Pro / Loyalty">
                <Row gap={24} wrap>
                  <Card label="Pro Pricing"><ListingPricing size="pdp" proPricing /></Card>
                  <Card label="Loyalty Pricing"><ListingPricing size="pdp" loyaltyPricing /></Card>
                  <Card label="Bulk Pricing"><ListingPricing size="pdp" bulkPricing /></Card>
                </Row>
              </SubSection>
            </Section>
          </div>
        )}

        {/* PLAYGROUND TAB */}
        {activeTab === "playground" && (
          <div>
            <Section title="Interactive PDP Pricing" description="Toggle props to see how the Listing Pricing root component composes on PDP.">
              <div style={{ display: "flex", gap: 40, flexWrap: "wrap" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 12, minWidth: 200 }}>
                  <div style={{ fontSize: 11, fontWeight: 600, color: T.color.disabled, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 4 }}>Toggle Props</div>
                  <Toggle label="Sale" value={pdpSale} onChange={setPdpSale} />
                  <Toggle label="Pro Pricing" value={pdpPro} onChange={setPdpPro} />
                  <Toggle label="Flash Deal" value={pdpFlash} onChange={setPdpFlash} />
                  <Toggle label="VAT Message (UK/IE)" value={pdpVat} onChange={setPdpVat} />
                  <Toggle label="Suffix" value={pdpSuffix} onChange={setPdpSuffix} />
                  <Toggle label="Price Per Item" value={pdpPerItem} onChange={setPdpPerItem} />
                  <Toggle label="Open Box" value={pdpOpenBox} onChange={setPdpOpenBox} />
                  <Toggle label="Bulk Pricing" value={pdpBulk} onChange={setPdpBulk} />
                  <Toggle label="Financing" value={pdpFinancing} onChange={setPdpFinancing} />
                  <Toggle label="Loyalty Pricing" value={pdpLoyalty} onChange={setPdpLoyalty} />
                </div>
                <div style={{ flex: 1, minWidth: 360 }}>
                  <Card label="PDP Preview">
                    <ListingPricing
                      size="pdp"
                      sale={pdpSale}
                      proPricing={pdpPro}
                      flashDeal={pdpFlash}
                      vatMessageUkIe={pdpVat}
                      suffix={pdpSuffix}
                      pricePerItem={pdpPerItem}
                      openBoxLabel={pdpOpenBox}
                      bulkPricing={pdpBulk}
                      financingPriceTransformation={pdpFinancing}
                      loyaltyPricing={pdpLoyalty}
                    />
                  </Card>
                  <div style={{ marginTop: 24 }}>
                    <Card label="Listing Card Preview (same props)">
                      <ListingPricing
                        size="compact"
                        sale={pdpSale}
                        proPricing={pdpPro}
                        flashDeal={pdpFlash}
                        vatMessageUkIe={pdpVat}
                        suffix={pdpSuffix}
                        pricePerItem={pdpPerItem}
                        openBoxPrice={pdpOpenBox}
                        bulkPricing={pdpBulk}
                        prefix={pdpSuffix}
                      />
                    </Card>
                  </div>
                </div>
              </div>
            </Section>
          </div>
        )}
      </div>
    </div>
  );
}
