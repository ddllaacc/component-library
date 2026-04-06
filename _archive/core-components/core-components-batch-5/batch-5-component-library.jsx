import { useState, useEffect } from "react";

// Homebase Core Components — Batch 5: Pricing Addons, Banner, Add to Cart, Inventory
// Source: Figma SF App Components Library (jjLXa6QT9O4FD45VdekQwi)

// Load Poppins from Google Fonts (Sofia Pro fallback for prototyping)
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
    label: { base: "#211E22", baseSubtle: "#4D4A4F", inverse: "#FFFFFF", primary: "#7B189F", disabled: "#93939A", sale: "#990E35", positive: "#245728", negative: "#9B1000", warning: "#BD5500" },
    background: { primary: "#7B189F", disabled: "#93939A", disabledSubtle: "#F5F5F5", neutralSubtle: "#D1D1D6", positiveSubtle: "#B3DBB3", negativeSubtle: "#F8C4C4", warningSubtle: "#FFC494", secondaryIdle: "#FFFFFF", speedShipping: "#EDF7EC" },
    border: { base: "#D1D1D6", primary: "#7B189F", secondaryIdle: "#4D4A4F", disabled: "#93939A", tertiaryIdleSubtle: "#93939A" },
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
  alert: [
    { d: "M 12 3 L 24.73 3 L 24.73 15.73 L 12 15.73 L 12 3 Z", stroke: true },
    { d: "M 12 12.99 L 12 7.99", stroke: true },
    { d: "M 12 15.99 L 12 15.99", stroke: true },
  ],
  success: [
    { d: "M 21 12 C 21 16.97 16.97 21 12 21 C 7.03 21 3 16.97 3 12 C 3 7.03 7.03 3 12 3 C 16.97 3 21 7.03 21 12 Z", stroke: true },
    { d: "M 16 8.46 L 11.24 15.54 L 8 12.24", stroke: true },
  ],
  warning: [
    { d: "M 12 4 L 3 19.31 L 21 19.31 L 12 4 Z", stroke: true },
    { d: "M 12 13.61 L 12 9.32", stroke: true },
    { d: "M 12 16.01 L 12 16", stroke: true },
  ],
  shipping: [
    { d: "M 7.62 16.5 C 7.62 17.33 6.95 18 6.12 18 C 5.29 18 4.62 17.33 4.62 16.5 C 4.62 15.67 5.29 15 6.12 15 C 6.95 15 7.62 15.67 7.62 16.5 Z", fill: true, stroke: true },
    { d: "M 19.23 16.5 C 19.23 17.33 18.56 18 17.73 18 C 16.9 18 16.23 17.33 16.23 16.5 C 16.23 15.67 16.9 15 17.73 15 C 18.56 15 19.23 15.67 19.23 16.5 Z", fill: true, stroke: true },
    { d: "M 3 5 L 13 5 L 13 15 L 3 15 L 3 5 Z", stroke: true },
    { d: "M 16.34 7 L 13 7 L 13 15 L 21 15 L 21 11.65 L 16.34 7 Z", stroke: true },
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

// ─── Spinner (reused from Button) ────────────────────────────────────────────
const Spinner = ({ color = "#FFFFFF", size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ animation: "spin 1s linear infinite" }}>
    <circle cx="12" cy="12" r="10" stroke={color} strokeWidth="2.5" opacity="0.25"/>
    <path d="M12 2a10 10 0 019.8 8" stroke={color} strokeWidth="2.5" strokeLinecap="round"/>
  </svg>
);

// Wayfair Pinwheel Loading Mark
const WayfairPinwheel = ({ color = "#FFFFFF", size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" style={{ animation: "spin 1.2s ease-in-out infinite" }}>
    <path d="M10 2C10 2 12.5 5.5 10 10C7.5 5.5 10 2 10 2Z" fill={color} opacity="0.9"/>
    <path d="M18 10C18 10 14.5 12.5 10 10C14.5 7.5 18 10 18 10Z" fill={color} opacity="0.7"/>
    <path d="M10 18C10 18 7.5 14.5 10 10C12.5 14.5 10 18 10 18Z" fill={color} opacity="0.5"/>
    <path d="M2 10C2 10 5.5 7.5 10 10C5.5 12.5 2 10 2 10Z" fill={color} opacity="0.3"/>
  </svg>
);

// ═══════════════════════════════════════════════════════════════════════════════
// COMPONENT 1: Custom Badge
// Primitives: Text Body (Caption), Divider
// Node: 33437-108432
// ═══════════════════════════════════════════════════════════════════════════════
function CustomBadge({ label = "Extra 25% off with Code", badgeColor = "#C8FFCD", borderColor = "#4DA35D" }) {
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

// ═══════════════════════════════════════════════════════════════════════════════
// COMPONENT 2: Special Promotional Offer Type
// Primitives: Custom Badge, Text Body (Caption), Multi Select (checkbox), Text Action, Divider
// Node: 34006-66755
// ═══════════════════════════════════════════════════════════════════════════════
function SpecialPromotionalOfferType({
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

// ═══════════════════════════════════════════════════════════════════════════════
// COMPONENT 3: Special Offers (Collapsed / Expanded container)
// Primitives: Special Promotional Offer Type, Text Action, Divider, Chevron icons
// Node: 34006-67261
// ═══════════════════════════════════════════════════════════════════════════════
function SpecialOffers({ state = "Collapsed", offerCount = 2 }) {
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

// ═══════════════════════════════════════════════════════════════════════════════
// COMPONENT 4: Financing Price Transformation Message (FPTM)
// Primitives: Text Heading (Subsection), Text Body, Text Action, Divider, Credit Card icon, Information icon
// Nodes: 31508-97989, 31462-470, 31462-455, 31508-97891, 31477-4307
// ═══════════════════════════════════════════════════════════════════════════════
function FPTMDivider() {
  return (
    <div style={{ display: "flex", alignItems: "center", width: 60, height: 16 }}>
      <div style={{ flex: 1, height: 1, background: T.color.border.base }} />
      <span style={{ fontSize: 13, lineHeight: "19.5px", color: T.color.neutral[70], padding: "0 4px", fontFamily: T.font }}>or</span>
      <div style={{ flex: 1, height: 1, background: T.color.border.base }} />
    </div>
  );
}

function FPTMCreditCard({ size = 26 }) {
  return (
    <svg width={size} height={size * 0.98} viewBox="0 0 26 26" fill="none">
      <rect x="2" y="5" width="22" height="16" rx="2" fill={T.color.brand.primary} opacity="0.15"/>
      <rect x="2" y="5" width="22" height="16" rx="2" stroke={T.color.brand.primary} strokeWidth="1.5"/>
      <line x1="2" y1="11" x2="24" y2="11" stroke={T.color.brand.primary} strokeWidth="1.5"/>
      <rect x="5" y="14" width="8" height="2" rx="1" fill={T.color.brand.primary} opacity="0.4"/>
    </svg>
  );
}

function FinancingMessage({
  config = "None", // None | Filled
  title = "Title",
  subtitle = "Subtitle",
  linkText = "Link",
  showCreditCard = true,
  showInfoIcon = true,
  showSubtitle = true,
  showLink = true,
  filledTitle = "$44/mo. suggested payments w/12 mo. financing\u00B9",
  filledSubtitle = "financing with suggested payments\u00B9",
  filledLinkText = "Apply Now",
}) {
  const isFilled = config === "Filled";
  const displayTitle = isFilled ? filledTitle : title;
  const displaySubtitle = isFilled ? filledSubtitle : subtitle;
  const displayLink = isFilled ? filledLinkText : linkText;

  return (
    <div style={{ display: "flex", flexDirection: "column", fontFamily: T.font, width: isFilled ? 343 : "auto" }}>
      <FPTMDivider />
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
              {showCreditCard && <FPTMCreditCard size={26} />}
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

// ═══════════════════════════════════════════════════════════════════════════════
// COMPONENT 5: Banner (Promotional Image Banner)
// Primitives: Image (HB)
// Node: 1381-99118
// ═══════════════════════════════════════════════════════════════════════════════
function PromoBanner({ isFullBleed = false, height = 100, imageSrc = null }) {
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

// ═══════════════════════════════════════════════════════════════════════════════
// COMPONENT 6: Add to Cart Button
// Primitives: Button (HB), Loading Component (HB), Tap Target
// Node: 2613-319725
// ═══════════════════════════════════════════════════════════════════════════════
function AddToCartButton({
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

// ═══════════════════════════════════════════════════════════════════════════════
// COMPONENT 7: Inventory Widget
// Primitives: Infobadge (Neutral Subtle), Text Body
// Node: 2386-318864
// ═══════════════════════════════════════════════════════════════════════════════
function InventoryWidget({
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

// ═══════════════════════════════════════════════════════════════════════════════
// LIBRARY VIEW
// ═══════════════════════════════════════════════════════════════════════════════

const SectionTitle = ({ children }) => (
  <h2 style={{ fontSize: 20, fontWeight: 700, margin: "0 0 16px 0", color: T.color.label.base, fontFamily: T.font }}>{children}</h2>
);

const SubTitle = ({ children }) => (
  <h3 style={{ fontSize: 13, fontWeight: 600, color: T.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em", margin: "0 0 12px 0", fontFamily: T.font }}>{children}</h3>
);

const Card = ({ children, style: extraStyle }) => (
  <div style={{
    background: "#FFFFFF", borderRadius: 16,
    border: `1px solid ${T.color.border.secondaryIdle}15`,
    padding: 24, ...extraStyle,
  }}>
    {children}
  </div>
);

const SpecLabel = ({ label, value }) => (
  <tr>
    <td style={{ color: T.color.label.baseSubtle, fontSize: 14, lineHeight: "28px", paddingRight: 16 }}>{label}</td>
    <td style={{ fontWeight: 600, fontSize: 14, fontVariantNumeric: "tabular-nums" }}>{value}</td>
  </tr>
);

const RowLabel = ({ children }) => (
  <div style={{ fontSize: 12, fontWeight: 600, color: T.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8, fontFamily: T.font }}>
    {children}
  </div>
);

const ShowcaseRow = ({ label, children, bg }) => (
  <div style={{ marginBottom: 20 }}>
    <RowLabel>{label}</RowLabel>
    <div style={{
      display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center",
      padding: 16, borderRadius: 8,
      background: bg || "#FAFAFA",
    }}>
      {children}
    </div>
  </div>
);

export default function Batch5Library() {
  const [activeSection, setActiveSection] = useState("promo");

  const sections = [
    { id: "promo", label: "Special Promotional Offer" },
    { id: "financing", label: "Financing Message" },
    { id: "banner", label: "Banner" },
    { id: "atc", label: "Add to Cart Button" },
    { id: "inventory", label: "Inventory Widget" },
  ];

  return (
    <div style={{
      fontFamily: T.font, background: "#FAFAFA", minHeight: "100vh", padding: 40,
      color: T.color.label.base,
    }}>
      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>

      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: 40 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
            <span style={{ fontSize: 14, color: T.color.label.baseSubtle }}>SF App Components Library</span>
            <span style={{
              fontSize: 11, background: T.color.surface.primarySubtle, color: T.color.brand.primary,
              padding: "2px 8px", borderRadius: 9999, fontWeight: 600,
            }}>Batch 5</span>
          </div>
          <h1 style={{ fontSize: 32, fontWeight: 700, lineHeight: 1.2, marginBottom: 8, margin: 0 }}>
            Core Components: Pricing, Cart & Inventory
          </h1>
          <p style={{ fontSize: 14, color: T.color.label.baseSubtle, lineHeight: 1.5, maxWidth: 700, margin: "8px 0 0 0" }}>
            Promotional pricing addons, financing transformation messages, promotional banners, Add to Cart button, and inventory status widgets.
            These molecules compose from Homebase primitives (Infobadge, Text Body, Button, Image, Text Action, Divider, Multi Select).
          </p>
        </div>

        {/* Section Nav */}
        <div style={{
          display: "flex", gap: 8, marginBottom: 32, padding: 12,
          background: "#FFFFFF", borderRadius: 12, border: `1px solid ${T.color.border.secondaryIdle}20`,
          flexWrap: "wrap",
        }}>
          {sections.map(s => (
            <button key={s.id} onClick={() => setActiveSection(s.id)} style={{
              padding: "6px 14px", borderRadius: 9999, border: "none",
              fontSize: 13, fontWeight: 500, fontFamily: T.font, cursor: "pointer",
              background: activeSection === s.id ? T.color.brand.primary : "#F5F5F5",
              color: activeSection === s.id ? "#FFFFFF" : T.color.label.base,
              transition: "all 0.15s ease", whiteSpace: "nowrap",
            }}>
              {s.label}
            </button>
          ))}
        </div>

        {/* ── SECTION: Special Promotional Offer ──────────────────────────── */}
        {activeSection === "promo" && (
          <div>
            <SectionTitle>Special Promotional Offer</SectionTitle>
            <p style={{ fontSize: 14, color: T.color.label.baseSubtle, marginBottom: 24, lineHeight: 1.5 }}>
              Composable promotional offer system with Custom Badge, coupon selections, tiered pricing, and expand/collapse.
              Attaches as a child of Listing Pricing or renders standalone within the pricing block on PDP.
            </p>

            {/* Custom Badge variants */}
            <Card style={{ marginBottom: 24 }}>
              <SubTitle>Custom Badge</SubTitle>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center" }}>
                <CustomBadge label="Coupon" />
                <CustomBadge label="Extra 25% off with Code" />
                <CustomBadge label="Bundle & Save" />
                <CustomBadge label="Flash Deal" badgeColor="#FFE0E0" borderColor={T.color.sale.primary} />
              </div>
            </Card>

            {/* Offer Type variants */}
            <Card style={{ marginBottom: 24 }}>
              <SubTitle>Special Promotional Offer Type</SubTitle>
              <ShowcaseRow label="Default (with coupon checkbox)">
                <SpecialPromotionalOfferType offerType="Default" coupon={true} badgeLabel="Coupon" secondaryText="Click for 20% off in cart" />
              </ShowcaseRow>
              <ShowcaseRow label="Default (no coupon)">
                <SpecialPromotionalOfferType offerType="Default" coupon={false} badgeLabel="Bundle & Save" secondaryText="Buy 3 eligible items, get 20% off in cart" />
              </ShowcaseRow>
              <ShowcaseRow label="Tiered">
                <SpecialPromotionalOfferType offerType="Tiered" coupon={false} badgeLabel="Extra 25% off with Code" />
              </ShowcaseRow>
            </Card>

            {/* Composed: Special Offers */}
            <Card>
              <SubTitle>Special Offers (Composed)</SubTitle>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
                <div>
                  <RowLabel>Collapsed</RowLabel>
                  <div style={{ padding: 16, background: "#FAFAFA", borderRadius: 8 }}>
                    <SpecialOffers state="Collapsed" />
                  </div>
                </div>
                <div>
                  <RowLabel>Expanded</RowLabel>
                  <div style={{ padding: 16, background: "#FAFAFA", borderRadius: 8 }}>
                    <SpecialOffers state="Expanded" />
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* ── SECTION: Financing Message ──────────────────────────────────── */}
        {activeSection === "financing" && (
          <div>
            <SectionTitle>Financing Price Transformation Message</SectionTitle>
            <p style={{ fontSize: 14, color: T.color.label.baseSubtle, marginBottom: 24, lineHeight: 1.5 }}>
              Shows financing options below the price. Includes an "or" divider, title, subtitle, credit card illustration,
              apply link, and disclosure icon. Attaches below Listing Pricing as a child of the pricing block on PDP.
            </p>

            {/* Subcomponents */}
            <Card style={{ marginBottom: 24 }}>
              <SubTitle>Subcomponents</SubTitle>
              <ShowcaseRow label="Divider">
                <FPTMDivider />
              </ShowcaseRow>
              <ShowcaseRow label="Credit Card Illustration">
                <FPTMCreditCard size={26} />
                <FPTMCreditCard size={40} />
              </ShowcaseRow>
              <ShowcaseRow label="Title (Subsection)">
                <div style={{ fontFamily: T.font, fontWeight: 700, fontSize: 17.5, lineHeight: "24.5px", color: T.color.label.base }}>Title</div>
              </ShowcaseRow>
            </Card>

            {/* Composed */}
            <Card>
              <SubTitle>Financing Message Configurations</SubTitle>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
                <div>
                  <RowLabel>Config: None (Base)</RowLabel>
                  <div style={{ padding: 16, background: "#FAFAFA", borderRadius: 8 }}>
                    <FinancingMessage config="None" />
                  </div>
                </div>
                <div>
                  <RowLabel>Config: Filled</RowLabel>
                  <div style={{ padding: 16, background: "#FAFAFA", borderRadius: 8 }}>
                    <FinancingMessage config="Filled" />
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* ── SECTION: Banner ─────────────────────────────────────────────── */}
        {activeSection === "banner" && (
          <div>
            <SectionTitle>Banner</SectionTitle>
            <p style={{ fontSize: 14, color: T.color.label.baseSubtle, marginBottom: 24, lineHeight: 1.5 }}>
              Full-width promotional image banner. Supports full-bleed (edge-to-edge) and padded (16px margin) layouts.
              Renders as a standalone block on any surface (PDP, Homepage, PLP).
            </p>

            <Card>
              <SubTitle>Variants</SubTitle>
              <ShowcaseRow label="Padded (isFullBleed: false)">
                <PromoBanner isFullBleed={false} />
              </ShowcaseRow>
              <ShowcaseRow label="Full Bleed (isFullBleed: true)">
                <PromoBanner isFullBleed={true} />
              </ShowcaseRow>
            </Card>
          </div>
        )}

        {/* ── SECTION: Add to Cart Button ─────────────────────────────────── */}
        {activeSection === "atc" && (
          <div>
            <SectionTitle>Add to Cart Button</SectionTitle>
            <p style={{ fontSize: 14, color: T.color.label.baseSubtle, marginBottom: 24, lineHeight: 1.5 }}>
              Critical conversion element. Supports Primary/Secondary prominence, Default/Condensed treatment,
              and Static/Adding/Added/Disabled/Out of Stock states. Uses the Wayfair pinwheel as the loading indicator.
            </p>

            {/* State Matrix: Primary */}
            <Card style={{ marginBottom: 24 }}>
              <SubTitle>Primary Prominence</SubTitle>
              <div style={{ display: "grid", gridTemplateColumns: "140px repeat(5, 1fr)", borderBottom: "1px solid #F0F0F0", background: "#FAFAFA", borderRadius: "8px 8px 0 0" }}>
                <div style={{ padding: "14px 16px", fontSize: 11, fontWeight: 600, color: T.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em" }}>Treatment</div>
                {["Static", "Adding", "Added", "Disabled", "OutOfStock"].map(s => (
                  <div key={s} style={{ padding: "14px 8px", fontSize: 11, fontWeight: 600, color: T.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em", textAlign: "center" }}>
                    {s === "OutOfStock" ? "Out of Stock" : s}
                  </div>
                ))}
              </div>
              {["Default", "Condensed"].map((tr, ti) => (
                <div key={tr} style={{
                  display: "grid", gridTemplateColumns: "140px repeat(5, 1fr)", alignItems: "center",
                  borderBottom: ti === 0 ? "1px solid #F0F0F0" : "none",
                }}>
                  <div style={{ padding: "16px", fontSize: 14, fontWeight: 600 }}>{tr}</div>
                  {["Static", "Adding", "Added", "Disabled", "OutOfStock"].map(st => (
                    <div key={st} style={{ padding: "16px 8px", display: "flex", justifyContent: "center" }}>
                      <AddToCartButton prominence="Primary" state={st} treatment={tr} />
                    </div>
                  ))}
                </div>
              ))}
            </Card>

            {/* State Matrix: Secondary */}
            <Card style={{ marginBottom: 24 }}>
              <SubTitle>Secondary Prominence</SubTitle>
              <div style={{ display: "grid", gridTemplateColumns: "140px repeat(5, 1fr)", borderBottom: "1px solid #F0F0F0", background: "#FAFAFA", borderRadius: "8px 8px 0 0" }}>
                <div style={{ padding: "14px 16px", fontSize: 11, fontWeight: 600, color: T.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em" }}>Treatment</div>
                {["Static", "Adding", "Added", "Disabled", "OutOfStock"].map(s => (
                  <div key={s} style={{ padding: "14px 8px", fontSize: 11, fontWeight: 600, color: T.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em", textAlign: "center" }}>
                    {s === "OutOfStock" ? "Out of Stock" : s}
                  </div>
                ))}
              </div>
              {["Default", "Condensed"].map((tr, ti) => (
                <div key={tr} style={{
                  display: "grid", gridTemplateColumns: "140px repeat(5, 1fr)", alignItems: "center",
                  borderBottom: ti === 0 ? "1px solid #F0F0F0" : "none",
                }}>
                  <div style={{ padding: "16px", fontSize: 14, fontWeight: 600 }}>{tr}</div>
                  {["Static", "Adding", "Added", "Disabled", "OutOfStock"].map(st => (
                    <div key={st} style={{ padding: "16px 8px", display: "flex", justifyContent: "center" }}>
                      <AddToCartButton prominence="Secondary" state={st} treatment={tr} />
                    </div>
                  ))}
                </div>
              ))}
            </Card>

            {/* Specs */}
            <Card>
              <SubTitle>Specs</SubTitle>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
                <div>
                  <table style={{ fontSize: 14, lineHeight: "28px", width: "100%" }}>
                    <tbody>
                      <SpecLabel label="Height (Default)" value="48px" />
                      <SpecLabel label="Height (Condensed)" value="32px" />
                      <SpecLabel label="Padding (Default Primary)" value="24px" />
                      <SpecLabel label="Padding (Default Secondary)" value="32px" />
                      <SpecLabel label="Padding (Condensed)" value="12px" />
                      <SpecLabel label="Border Radius" value="50px (pill)" />
                      <SpecLabel label="Border (Secondary)" value="1px solid" />
                    </tbody>
                  </table>
                </div>
                <div>
                  <table style={{ fontSize: 14, lineHeight: "28px", width: "100%" }}>
                    <tbody>
                      <SpecLabel label="Font" value="Sofia Pro Regular" />
                      <SpecLabel label="Font Size" value="16px" />
                      <SpecLabel label="Line Height" value="24px" />
                      <SpecLabel label="Font Weight" value="400" />
                      <SpecLabel label="Loading Spinner" value="Wayfair Pinwheel" />
                      <SpecLabel label="Tap Target (Condensed)" value="48px" />
                    </tbody>
                  </table>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* ── SECTION: Inventory Widget ───────────────────────────────────── */}
        {activeSection === "inventory" && (
          <div>
            <SectionTitle>Inventory Widget</SectionTitle>
            <p style={{ fontSize: 14, color: T.color.label.baseSubtle, marginBottom: 24, lineHeight: 1.5 }}>
              Displays product availability status. Uses Infobadge (Neutral Subtle) for out-of-stock badge
              and Text Body for inline status messages. Renders within the pricing block on PDP.
            </p>

            <Card style={{ marginBottom: 24 }}>
              <SubTitle>Status Types</SubTitle>
              {[
                { type: "Out of Stock", desc: "Badge only" },
                { type: "Out of Stock + Date", desc: "Badge + estimated restock date" },
                { type: "Low Stock", desc: "Text-only urgency signal" },
                { type: "Low Stock + Qty", desc: "Text with remaining quantity" },
                { type: "Backordered", desc: "Text-only status" },
              ].map(({ type, desc }) => (
                <ShowcaseRow key={type} label={`${type} — ${desc}`}>
                  <InventoryWidget statusType={type} date="Sep 1, 2023" remainingQty={3} />
                </ShowcaseRow>
              ))}
            </Card>

            <Card>
              <SubTitle>Specs</SubTitle>
              <table style={{ fontSize: 14, lineHeight: "28px", width: "100%" }}>
                <tbody>
                  <SpecLabel label="Badge Font" value="13px / 19.5px (Caption)" />
                  <SpecLabel label="Badge Padding" value="2px vert, 8px horiz" />
                  <SpecLabel label="Badge Radius" value="2px" />
                  <SpecLabel label="Badge Background" value="#D1D1D6 (Neutral Subtle)" />
                  <SpecLabel label="Text Font" value="16px / 24px (Paragraph)" />
                  <SpecLabel label="Text Color" value="#211E22 (Label Base)" />
                  <SpecLabel label="Date Gap" value="8px" />
                </tbody>
              </table>
            </Card>
          </div>
        )}

        {/* Primitives Reference */}
        <div style={{ marginTop: 48, padding: 24, background: "#FFFFFF", borderRadius: 16, border: `1px solid ${T.color.border.secondaryIdle}15` }}>
          <SubTitle>Primitive Composition Reference</SubTitle>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24, fontSize: 13, lineHeight: 1.8, color: T.color.label.baseSubtle }}>
            <div>
              <div style={{ fontWeight: 600, color: T.color.label.base, marginBottom: 4 }}>Custom Badge</div>
              <div>Text Body (Caption 13/19.5)</div>
              <div>SVG chevron tail</div>
              <div>border-radius: 4px (small)</div>
            </div>
            <div>
              <div style={{ fontWeight: 600, color: T.color.label.base, marginBottom: 4 }}>Special Promotional Offer</div>
              <div>Custom Badge</div>
              <div>Multi Select (checkbox)</div>
              <div>Text Action (link, underline)</div>
              <div>Divider (1px, #D1D1D6)</div>
              <div>Chevron Down/Up icons</div>
            </div>
            <div>
              <div style={{ fontWeight: 600, color: T.color.label.base, marginBottom: 4 }}>Financing Message</div>
              <div>Text Heading (Subsection 17.5/24.5)</div>
              <div>Text Body (Paragraph 16/24)</div>
              <div>Text Action (link)</div>
              <div>FPTM Divider ("or")</div>
              <div>Credit Card Illustration</div>
              <div>Information icon (24x24)</div>
            </div>
            <div>
              <div style={{ fontWeight: 600, color: T.color.label.base, marginBottom: 4 }}>Banner</div>
              <div>Image (HB primitive)</div>
              <div>border-radius: none</div>
              <div>100px height default</div>
            </div>
            <div>
              <div style={{ fontWeight: 600, color: T.color.label.base, marginBottom: 4 }}>Add to Cart Button</div>
              <div>Button (HB primitive)</div>
              <div>Loading Component (pinwheel)</div>
              <div>Tap Target (48px condensed)</div>
              <div>border-radius: 50px (pill)</div>
            </div>
            <div>
              <div style={{ fontWeight: 600, color: T.color.label.base, marginBottom: 4 }}>Inventory Widget</div>
              <div>Infobadge (Neutral Subtle)</div>
              <div>Text Body (Paragraph 16/24)</div>
              <div>border-radius: 2px</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
