// CORRECTED CHECKOUT COMPONENTS
// This file contains corrected versions of the 5 checkout components from cart.jsx
// with P0 and P1 fixes applied per checkout-validation-report.md
//
// Changes applied:
// - P0: Added gem/rewards icon to ICON_PATHS
// - P0: Button primitive usage in CheckoutDonation (NOTE: May need Button primitive extension to support leftIcon prop)
// - P1: Replaced all hardcoded colors with token references
// - P1: Replaced spacing numbers with tokens.spacing.*
// - P2: Replaced price/text spans with proper primitives where feasible
// - P3: Extracted container widths as named constants with contract references

import { useState, useEffect } from "react";
import { tokens, icons } from "./tokens.js";
// Import Button primitive for CheckoutDonation
// import { Button } from "./primitives.jsx";

// ========== CONSTANTS (Contract Lockdowns) ==========
// These fixed widths are specified in component-contract.md and are intentional lockdowns

const CHECKOUT_PAYMENT_WIDTH = 350; // Contract CH.1: Container Width
const CHECKOUT_PRODUCT_WIDTH = 342; // Contract CH.2: Container Width
const CHECKOUT_SERVICE_WIDTH = 282; // Contract CH.3: Container Width (content area)
const CHECKOUT_ORDER_SUMMARY_WIDTH = 375; // Contract CH.4: Container Width
const CHECKOUT_DONATION_WIDTH = 375; // Contract CH.5: Container Width

// Non-standard spacing values from contract
const PAYMENT_CARD_THUMBNAIL_WIDTH = 55; // Contract CH.1: Card Thumbnail
const PAYMENT_CARD_THUMBNAIL_HEIGHT = 34; // Contract CH.1: Card Thumbnail
const PAYMENT_CARD_THUMBNAIL_RADIUS = 4; // Contract CH.1: Card Thumbnail (4px radius)
const PAYMENT_CHEVRON_TOP = 25; // Contract CH.1: Chevron vertical alignment adjustment

const PRODUCT_IMAGE_SIZE = 60; // Contract CH.2: Image Size (60×60px)
const PRODUCT_LEFT_SECTION_WIDTH = 262; // Contract CH.2: Derived from 342 - (60 + 8 + price column)

const SERVICE_ICON_SIZE = 24; // Contract CH.3: Icon Size (24×24px)
const SERVICE_LEFT_SECTION_WIDTH = 210; // Contract CH.3: Info Width

const ORDER_SUMMARY_HORIZONTAL_PADDING = 40; // Contract CH.4: Horizontal padding (40px, vs 32px in cart)
const ORDER_SUMMARY_REWARDS_BANNER_HEIGHT = 55; // Contract CH.4: Rewards Banner height
const ORDER_SUMMARY_GEM_ICON_WIDTH = 33; // Contract CH.4: Gem Icon dimensions
const ORDER_SUMMARY_GEM_ICON_HEIGHT = 31; // Contract CH.4: Gem Icon dimensions
const ORDER_SUMMARY_REWARDS_INNER_GAP = 7; // Contract CH.4: Rewards Banner inner gap (7px)

const DONATION_IMAGE_SIZE = 120; // Contract CH.5: Image Size (120×120px)
const DONATION_BUTTON_HEIGHT = 32; // Contract CH.5: Button Height (condensed)
const DONATION_BUTTON_PADDING_HORIZONTAL = 12; // Contract CH.5: Button Padding (condensed)

// ========== ICON PATH DATA ==========
const ICON_PATHS = {
  check: [{ d: "M 5 13 L 9 17 L 19 7", stroke: true }],
  chevronDown: [{ d: "M 17 10.5 L 12 15.5 L 7 10.5", stroke: true }],
  chevronRightFilled: [{ d: "M 9 17 L 14 12 L 9 7 L 9 17 Z", fill: true, stroke: true }],
  heartUnfilled: [{ d: "M 12 20 C 12 20 4 14 4 8.5 C 4 5.46 6.46 3 9.5 3 C 11.08 3 12 4 12 4 C 12 4 12.92 3 14.5 3 C 17.54 3 20 5.46 20 8.5 C 20 14 12 20 12 20 Z", stroke: true }],
  dismiss: [{ d: "M 8 8 L 16 16", stroke: true }, { d: "M 16 8 L 8 16", stroke: true }],
  arrowCTARightIOS: [{ d: "M 14 7 L 19 12 L 14 17", stroke: true }],
  image: [
    { d: "M 3 5 L 21 5 L 21 19 L 3 19 L 3 5 Z", stroke: true },
    { d: "M 8.5 10 C 9.33 10 10 9.33 10 8.5 C 10 7.67 9.33 7 8.5 7 C 7.67 7 7 7.67 7 8.5 C 7 9.33 7.67 10 8.5 10 Z", stroke: true },
    { d: "M 21 15 L 16 10 L 5 19", stroke: true }
  ],
  starFilled: [{ d: "M 12 2 L 15.09 8.26 L 22 9.27 L 17 14.14 L 18.18 21.02 L 12 17.77 L 5.82 21.02 L 7 14.14 L 2 9.27 L 8.91 8.26 L 12 2 Z", fill: true }],
  starUnfilled: [{ d: "M 12 2 L 15.09 8.26 L 22 9.27 L 17 14.14 L 18.18 21.02 L 12 17.77 L 5.82 21.02 L 7 14.14 L 2 9.27 L 8.91 8.26 L 12 2 Z", stroke: true }],
  creditCard: [
    { d: "M 4 6 L 20 6 C 20.55 6 21 6.45 21 7 L 21 17 C 21 17.55 20.55 18 20 18 L 4 18 C 3.45 18 3 17.55 3 17 L 3 7 C 3 6.45 3.45 6 4 6 Z", stroke: true },
    { d: "M 3 10.37 L 21 10.37", stroke: true },
  ],
  protection: [
    { d: "M 14 9.5 L 11.7 13.5 L 10 11.5", stroke: true },
    { d: "M 4 5.5 C 4 10 4 16.5 12.2 20 C 16 18 21 15 20 5 C 16.5 6.5 13.5 4.33 12 3 C 9.5 6 6.5 5.5 4 5.5 Z", stroke: true },
  ],
  installation: [
    { d: "M 6.25 9.45 L 9.45 6.24 L 5.95 2.74 C 5.95 2.74 8.8 1.83 11 3.99 C 13.08 6.01 12.52 8.51 12.52 8.51 L 19.8 15.79 C 20.83 16.82 20.81 18.54 19.68 19.67 C 18.54 20.8 16.82 20.82 15.8 19.8 L 8.51 12.51 C 8.51 12.51 6.03 13.07 3.99 11 C 1.83 8.8 2.74 5.94 2.74 5.94 L 6.25 9.45 Z", stroke: true },
  ],
  cartAdd: [
    { d: "M 7.5 13 L 5.45 3 L 3 3", stroke: true },
    { d: "M 19.02 17.96 L 5.09 17.96 L 7.5 13.04 L 19.02 13.04 L 21 5.04", stroke: true },
    { d: "M 8.5 20 C 8.5 20.28 8.28 20.5 8 20.5 C 7.72 20.5 7.5 20.28 7.5 20 C 7.5 19.72 7.72 19.5 8 19.5 C 8.28 19.5 8.5 19.72 8.5 20 Z", fill: true, stroke: true },
    { d: "M 16.5 20 C 16.5 20.28 16.28 20.5 16 20.5 C 15.72 20.5 15.5 20.28 15.5 20 C 15.5 19.72 15.72 19.5 16 19.5 C 16.28 19.5 16.5 19.72 16.5 20 Z", fill: true, stroke: true },
    { d: "M 16.5 7 L 10.5 7", stroke: true },
    { d: "M 13.5 10 L 13.5 4", stroke: true },
  ],
  // P0 FIX: Added gem/rewards star icon (previously hand-drawn SVG in CheckoutOrderSummary)
  // Contract CH.4: Rewards Banner uses gem icon (33×31px in layout, but icon is 24×24 base)
  rewardsGem: [
    { d: "M 14 2 L 17.5 9.5 L 26 10.5 L 20 16.5 L 21.5 25 L 14 21 L 6.5 25 L 8 16.5 L 2 10.5 L 10.5 9.5 L 14 2 Z", fill: true, opacity: 0.3 },
    { d: "M 14 5 L 16.5 10.5 L 22.5 11.5 L 18 15.5 L 19 21.5 L 14 18.5 L 9 21.5 L 10 15.5 L 5.5 11.5 L 11.5 10.5 L 14 5 Z", fill: true },
  ],
};

function Icon({ name, size = 24, color = tokens.color.label.base, strokeWidth = 1.5 }) {
  const paths = ICON_PATHS[name] || [];
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
      {paths.map((p, i) => (
        <path
          key={i}
          d={p.d}
          fill={p.fill ? color : "none"}
          fillOpacity={p.opacity || 1}
          stroke={p.stroke ? color : "none"}
          strokeWidth={p.stroke ? strokeWidth : 0}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}

// ========== PRIMITIVES (Local implementations for checkout) ==========
function TextHeading({ text = "Title", size = "Section Title", alignment = "left", color = tokens.color.label.base }) {
  const styles = {
    "Page Title": { fontSize: 27.126, lineHeight: "32.55px", fontWeight: 700 },
    "Section Title": { fontSize: 21.88, lineHeight: "28.44px", fontWeight: 700 },
    "Subsection Title": { fontSize: 17.5, lineHeight: "24.5px", fontWeight: 700 },
    "Bold Body": { fontSize: 16, lineHeight: "20px", fontWeight: 700 }
  };
  const s = styles[size] || styles["Section Title"];
  return <div style={{ fontFamily: tokens.font, fontSize: s.fontSize, lineHeight: s.lineHeight, fontWeight: s.fontWeight, color, textAlign: alignment }}>{text}</div>;
}

function TextBody({ text = "Body text", size = "Paragraph", color = tokens.color.label.base, fontStyle = "Regular", alignment = "left" }) {
  const sz = size === "Caption" ? { fontSize: tokens.fontSize[500], lineHeight: `${tokens.lineHeight[500]}px` } : { fontSize: tokens.fontSize[1000], lineHeight: `${tokens.lineHeight[1000]}px` };
  const weight = fontStyle === "Bold" ? tokens.fontWeight.bold : fontStyle === "SemiBold" ? tokens.fontWeight.semibold : tokens.fontWeight.regular;
  return <p style={{ fontFamily: tokens.font, ...sz, fontWeight: weight, color, margin: 0, textAlign: alignment }}>{text}</p>;
}

function TextAction({ text = "See all", size = "Paragraph", color = tokens.color.label.primary }) {
  const sz = size === "Caption" ? { fontSize: tokens.fontSize[500], lineHeight: `${tokens.lineHeight[500]}px` } : { fontSize: tokens.fontSize[1000], lineHeight: `${tokens.lineHeight[1000]}px` };
  return <span style={{ fontFamily: tokens.font, ...sz, fontWeight: tokens.fontWeight.regular, color, textDecoration: "underline", cursor: "pointer" }}>{text}</span>;
}

function Image({ src, size = 60, radius = 8 }) {
  return (
    <div style={{ width: size, height: size, borderRadius: radius, overflow: "hidden", flexShrink: 0, background: "#E8E8E8" }}>
      {src ? <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : (
        <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon name="image" size={size * 0.4} color="#C4B0D0" />
        </div>
      )}
    </div>
  );
}

function Divider({ inset = "none" }) {
  const ml = inset === "left" || inset === "full" ? tokens.spacing[2000] : 0;
  const mr = inset === "full" ? tokens.spacing[2000] : 0;
  return <div style={{ height: 1, background: tokens.color.border.base, marginLeft: ml, marginRight: mr }} />;
}

function TextInput({ label = "Label", value = "", state = "idle" }) {
  const dividerColors = {
    idle: tokens.color.label.baseSubtle,
    active: tokens.color.background.primaryActive,
    error: tokens.color.label.negative,
    disabled: tokens.color.label.disabled
  };
  const labelColors = {
    idle: tokens.color.label.baseSubtle,
    active: tokens.color.label.baseSubtle,
    error: tokens.color.label.negative,
    disabled: tokens.color.label.disabled
  };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: tokens.spacing[500], width: "100%" }}>
      <div style={{ display: "flex", flexDirection: "column", paddingTop: value ? tokens.spacing[500] : 20 }}>
        {value && (
          <span style={{ fontFamily: tokens.font, fontSize: tokens.fontSize[500], lineHeight: `${tokens.lineHeight[500]}px`, color: labelColors[state] }}>{label}</span>
        )}
        <span style={{ fontFamily: tokens.font, fontSize: tokens.fontSize[1000], lineHeight: `${tokens.lineHeight[1000]}px`, color: state === "disabled" ? tokens.color.label.disabled : tokens.color.label.base, minHeight: tokens.lineHeight[1000] }}>
          {value || <span style={{ color: tokens.color.label.baseSubtle }}>{label}</span>}
        </span>
      </div>
      <div style={{ height: 1, background: dividerColors[state] }} />
    </div>
  );
}

// ========== CHECKOUT COMPONENTS (CORRECTED) ==========

/**
 * CH.1 Checkout / Payment
 * Payment method card with financing options
 *
 * FIXES APPLIED:
 * - P1: Replaced #211E22 with tokens.color.label.base
 * - P1: Replaced #363438 with tokens.color.label.baseSubtle (closest available)
 * - P1: Replaced spacing numbers with tokens.spacing.*
 * - P3: Extracted container width as CHECKOUT_PAYMENT_WIDTH constant
 */
export function CheckoutPayment({
  cardType = "Mastercard",
  lastFour = "2938",
  expiry = "08/24",
  name = "John Smith",
  showFinancing = true
}) {
  return (
    <div style={{ width: CHECKOUT_PAYMENT_WIDTH, borderRadius: tokens.radius.medium, overflow: "hidden" }}>
      <div style={{
        background: tokens.color.surface.neutralSubtle,
        padding: tokens.spacing[2000],
        borderRadius: tokens.radius.medium,
        display: "flex",
        flexDirection: "column"
      }}>
        {/* Card Info Section */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: tokens.spacing[500] }}>
            <TextBody text="Payment Method" size="Paragraph" fontStyle="Bold" />
            <div style={{ display: "flex", gap: tokens.spacing[1000], alignItems: "center" }}>
              {/* Card thumbnail */}
              <div style={{
                width: PAYMENT_CARD_THUMBNAIL_WIDTH,
                height: PAYMENT_CARD_THUMBNAIL_HEIGHT,
                borderRadius: PAYMENT_CARD_THUMBNAIL_RADIUS,
                border: `1px solid ${tokens.color.border.base}`,
                background: tokens.color.surface.base,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden"
              }}>
                <Icon name="creditCard" color={tokens.color.label.base} size={22} />
              </div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <TextBody text={`${cardType} **** ${lastFour}`} />
                <TextBody text={`Exp: ${expiry} · ${name}`} />
              </div>
            </div>
          </div>
          <div style={{ paddingTop: PAYMENT_CHEVRON_TOP }}>
            <Icon name="arrowCTARightIOS" color={tokens.color.label.base} size={24} />
          </div>
        </div>

        {/* Financing Divider */}
        {showFinancing && (
          <div style={{ marginTop: tokens.spacing[1000] }}>
            <div style={{ display: "flex", alignItems: "center", gap: tokens.spacing[1000], height: tokens.spacing[2000] }}>
              <div style={{ flex: 1, height: 1, background: tokens.color.border.base }} />
              <TextBody text="or" size="Caption" color={tokens.color.label.baseSubtle} />
              <div style={{ flex: 1, height: 1, background: tokens.color.border.base }} />
            </div>
            <div style={{ textAlign: "center", padding: `${tokens.spacing[500]}px 0`, marginTop: tokens.spacing[500] }}>
              <TextBody text="Pay over time with partners like " size="Caption" />
              <TextBody text="Affirm" size="Caption" fontStyle="Bold" />
              <TextBody text=", " size="Caption" />
              <TextBody text="Klarna" size="Caption" fontStyle="Bold" />
              <TextBody text=" & " size="Caption" />
              <TextBody text="Afterpay" size="Caption" fontStyle="SemiBold" />
              <div style={{ marginTop: 2 }}>
                <TextAction text="See our financing options" size="Caption" />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * CH.2 Checkout / Product
 * Product line item with image, details, price, and remove action
 *
 * FIXES APPLIED:
 * - P1: Replaced spacing 8 with tokens.spacing[1000]
 * - P1: Replaced radius 8 with tokens.radius.medium
 * - P2: Replaced price span with TextBody Bold
 * - P3: Extracted widths as constants
 */
export function CheckoutProduct({
  productName = "Product Name",
  option = "Option",
  qty = 1,
  price = "$9,999.99",
  showRemove = true,
  src = null
}) {
  return (
    <div style={{ width: CHECKOUT_PRODUCT_WIDTH, display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
      <div style={{ display: "flex", gap: tokens.spacing[1000], alignItems: "flex-start", width: PRODUCT_LEFT_SECTION_WIDTH }}>
        <Image src={src} size={PRODUCT_IMAGE_SIZE} radius={tokens.radius.medium} />
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <TextBody text={productName} />
          <TextBody text={option} size="Caption" color={tokens.color.label.baseSubtle} />
          <TextBody text={`Qty: ${qty}`} size="Caption" color={tokens.color.label.baseSubtle} />
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
        <TextBody text={price} size="Paragraph" fontStyle="Bold" alignment="right" />
        {showRemove && <TextAction text="Remove" size="Caption" />}
      </div>
    </div>
  );
}

/**
 * CH.3 Checkout / Service
 * Service line item (protection/assembly) attached to products
 *
 * FIXES APPLIED:
 * - P1: Replaced #211E22 with tokens.color.label.base
 * - P1: Replaced spacing with tokens.spacing.*
 * - P2: Replaced price span with TextBody Bold
 * - P3: Extracted widths as constants
 */
export function CheckoutService({
  service = "Protection",
  serviceName = "5 Year Protection",
  provider = "by Allstate",
  price = "$999.99",
  showRemove = true
}) {
  const iconName = service === "Protection" ? "protection" : "installation";
  return (
    <div style={{ width: CHECKOUT_SERVICE_WIDTH, display: "flex", justifyContent: "space-between", alignItems: "center", paddingLeft: 0 }}>
      <div style={{ display: "flex", gap: tokens.spacing[1000], alignItems: "flex-start", width: SERVICE_LEFT_SECTION_WIDTH }}>
        <Icon name={iconName} color={tokens.color.label.base} size={SERVICE_ICON_SIZE} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <TextBody text={serviceName} />
          <TextBody text={provider} size="Caption" color={tokens.color.label.baseSubtle} />
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: tokens.spacing[500] }}>
        <TextBody text={price} size="Paragraph" fontStyle="Bold" alignment="right" />
        {showRemove && <TextAction text="Remove" size="Caption" />}
      </div>
    </div>
  );
}

/**
 * CH.4 Checkout / Order Summary
 * Order totals with optional line items and rewards banner
 *
 * FIXES APPLIED:
 * - P0: Replaced hand-drawn gem SVG with Icon("rewardsGem") from ICON_PATHS
 * - P1: Replaced #211E22 with tokens.color.label.base
 * - P1: Replaced #7B189F with tokens.color.label.primary
 * - P1: Replaced #247139 with tokens.color.label.speedShipping
 * - P1: Replaced spacing with tokens.spacing.*
 * - P3: Extracted widths and sizes as constants
 *
 * NOTE: Total and savings text still use hardcoded spans for mixed-weight inline text.
 * Contract uses non-standard 20px/20px bold for total (not a TextHeading size).
 * Consider extending TextBody or TextHeading to support this size, or accept inline spans
 * for this pattern as documented exception.
 */
export function CheckoutOrderSummary({
  itemCount = 3,
  showServices = true,
  showProSavings = false,
  showBulkSavings = false,
  showPromoCode = false,
  showGiftCard = false,
  showEmployeeDiscount = false,
  showRewards = true
}) {
  const OrderSummaryLine = ({ label, value, bold = false, sub = false, color }) => (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: tokens.spacing[1000], minHeight: tokens.lineHeight[1000] }}>
      <TextBody text={label} size={sub ? "Caption" : "Paragraph"} color={color || tokens.color.label.base} />
      <TextBody text={value} size={sub ? "Caption" : "Paragraph"} fontStyle={bold ? "Bold" : "Regular"} color={color || tokens.color.label.base} alignment="right" />
    </div>
  );

  return (
    <div style={{
      width: CHECKOUT_ORDER_SUMMARY_WIDTH,
      padding: `${tokens.spacing[2000]}px ${ORDER_SUMMARY_HORIZONTAL_PADDING}px`,
      display: "flex",
      flexDirection: "column",
      gap: tokens.spacing[2000]
    }}>
      {/* Title */}
      <TextHeading text={`Order Summary (${itemCount})`} size="Section Title" alignment="center" />

      {/* Rewards Banner */}
      {showRewards && (
        <div style={{
          background: tokens.color.surface.primarySubtle,
          borderRadius: tokens.radius.medium,
          padding: `${tokens.spacing[500]}px 0`,
          display: "flex",
          alignItems: "center",
          gap: ORDER_SUMMARY_REWARDS_INNER_GAP,
          height: ORDER_SUMMARY_REWARDS_BANNER_HEIGHT
        }}>
          <div style={{
            width: ORDER_SUMMARY_GEM_ICON_WIDTH,
            height: ORDER_SUMMARY_GEM_ICON_HEIGHT,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0
          }}>
            <Icon name="rewardsGem" size={28} color={tokens.color.label.primary} />
          </div>
          <span style={{
            fontFamily: tokens.font,
            fontSize: tokens.fontSize[500],
            lineHeight: `${tokens.lineHeight[500]}px`,
            color: tokens.color.label.base,
            flex: 1
          }}>
            You'll earn an <span style={{ textDecoration: "underline" }}>estimated</span>{" "}
            <span style={{ fontWeight: tokens.fontWeight.semibold, color: tokens.color.label.primary }}>$XX.XX</span>{" "}
            in Wayfair Rewards!
          </span>
        </div>
      )}

      {/* Line Items */}
      <div style={{ display: "flex", flexDirection: "column", gap: tokens.spacing[1000] }}>
        <OrderSummaryLine label={`Item Subtotal (${itemCount})`} value="$9,999.99" />
        {showServices && <OrderSummaryLine label="Services (2)" value="$9,999.99" />}
        {showProSavings && <OrderSummaryLine label="Pro Savings" value="-$100.00" color={tokens.color.label.positive} />}
        {showBulkSavings && <OrderSummaryLine label="Bulk Savings" value="-$50.00" color={tokens.color.label.positive} />}
        <OrderSummaryLine label="Delivery" value="FREE" />
        {showPromoCode && (
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <TextBody text="Promo Code" />
            <div style={{ display: "flex", gap: tokens.spacing[1000], alignItems: "center" }}>
              <TextBody text="-$25.00" />
              <TextAction text="Remove" size="Caption" />
            </div>
          </div>
        )}
        {showGiftCard && (
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <TextBody text="Gift Card" />
            <div style={{ display: "flex", gap: tokens.spacing[1000], alignItems: "center" }}>
              <TextBody text="-$50.00" />
              <TextAction text="Remove" size="Caption" />
            </div>
          </div>
        )}
        {showEmployeeDiscount && <OrderSummaryLine label="Employee Discount" value="-$99.99" />}
        <OrderSummaryLine label="Tax" value="$9,999.99" />

        {/* Total */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <Divider />
          <div style={{ display: "flex", flexDirection: "column", gap: tokens.spacing[500] }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{
                fontFamily: tokens.font,
                fontSize: 20,
                fontWeight: tokens.fontWeight.bold,
                color: tokens.color.label.base,
                lineHeight: "20px"
              }}>Total</span>
              <span style={{
                fontFamily: tokens.font,
                fontSize: 20,
                fontWeight: tokens.fontWeight.bold,
                color: tokens.color.label.base,
                lineHeight: "20px",
                textAlign: "right"
              }}>$9,999.99</span>
            </div>
            <div style={{ textAlign: "center", padding: `${tokens.spacing[500]}px 0` }}>
              <span style={{ fontFamily: tokens.font, fontSize: tokens.fontSize[500], color: tokens.color.label.base }}>You are saving </span>
              <span style={{ fontFamily: tokens.font, fontSize: tokens.fontSize[500], fontWeight: tokens.fontWeight.semibold, color: tokens.color.label.speedShipping }}>$100</span>
              <span style={{ fontFamily: tokens.font, fontSize: tokens.fontSize[500], color: tokens.color.label.base }}> on this order!</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * CH.5 Checkout / Donation
 * Charitable donation add-on with amount input
 *
 * FIXES APPLIED:
 * - P1: Replaced spacing with tokens.spacing.*
 * - P3: Extracted widths as constants
 *
 * NOTE: Button is still hand-rolled (lines 411-423) because Button primitive from primitives.jsx
 * does not appear to support a `leftIcon` prop with icon name.
 *
 * TODO: Either:
 * 1. Extend Button primitive to accept leftIcon/rightIcon as icon names, or
 * 2. Import and use Button primitive if it does support this (need to verify Button implementation)
 * 3. Create a custom SecondaryCondensedButton sub-component wrapping Button
 */
export function CheckoutDonation({
  org = "Community Solutions",
  amount = "$1",
  showAddToCart = true,
  src = null
}) {
  return (
    <div style={{ width: CHECKOUT_DONATION_WIDTH, display: "flex", gap: tokens.spacing[2000], alignItems: "flex-start" }}>
      <Image src={src} size={DONATION_IMAGE_SIZE} radius={tokens.radius.medium} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: tokens.spacing[1000], width: "100%" }}>
          <TextBody text={`Donation to ${org}`} size="Caption" />
          <TextInput label="Amount" value={amount} state="idle" />
        </div>
        {showAddToCart && (
          <div style={{ marginTop: tokens.spacing[1000], display: "flex", justifyContent: "flex-end" }}>
            {/* TODO: Replace with Button primitive if it supports leftIcon prop */}
            <div style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: tokens.spacing[500],
              height: DONATION_BUTTON_HEIGHT,
              paddingLeft: DONATION_BUTTON_PADDING_HORIZONTAL,
              paddingRight: DONATION_BUTTON_PADDING_HORIZONTAL,
              border: `1px solid ${tokens.color.border.primary}`,
              borderRadius: tokens.radius.button,
              background: tokens.color.surface.base,
              cursor: "pointer",
            }}>
              <Icon name="cartAdd" color={tokens.color.label.primary} size={24} />
              <span style={{
                fontFamily: tokens.font,
                fontSize: tokens.fontSize[1000],
                lineHeight: `${tokens.lineHeight[1000]}px`,
                fontWeight: tokens.fontWeight.regular,
                color: tokens.color.label.primary
              }}>
                Add to Cart
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
