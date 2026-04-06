import { useState } from "react";
import { tokens } from "./tokens.jsx";

// ============================================
// CHECKOUT-SPECIFIC COMPONENTS
// Components used only in checkout flows
// ============================================

// === ICON PATH DATA (checkout-specific icons) ===
const ICON_PATHS = {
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
  ],
  arrowCTARightIOS: [{ d: "M 14 7 L 19 12 L 14 17", stroke: true }],
  image: [
    { d: "M 3 5 L 21 5 L 21 19 L 3 19 L 3 5 Z", stroke: true },
    { d: "M 8.5 10 C 9.33 10 10 9.33 10 8.5 C 10 7.67 9.33 7 8.5 7 C 7.67 7 7 7.67 7 8.5 C 7 9.33 7.67 10 8.5 10 Z", stroke: true },
    { d: "M 21 15 L 16 10 L 5 19", stroke: true }
  ],
};

function Icon({ name, size = 24, color = "#211E22", strokeWidth = 1.5 }) {
  const paths = ICON_PATHS[name] || [];
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {paths.map((p, i) => (
        <path
          key={i}
          d={p.d}
          fill={p.fill ? color : "none"}
          stroke={p.stroke ? color : "none"}
          strokeWidth={p.stroke ? strokeWidth : 0}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}

// === HELPER COMPONENTS ===
function TextBody({ text = "Body text", size = "Paragraph", color = tokens.color.label.base }) {
  const sz = size === "Caption" ? { fontSize: 13, lineHeight: "19.5px" } : { fontSize: 16, lineHeight: "24px" };
  return <p style={{ fontFamily: tokens.font, ...sz, fontWeight: 400, color, margin: 0 }}>{text}</p>;
}

function Divider({ inset = "none" }) {
  const ml = inset === "left" || inset === "full" ? 16 : 0;
  const mr = inset === "full" ? 16 : 0;
  return <div style={{ height: 1, background: tokens.color.border.base, marginLeft: ml, marginRight: mr }} />;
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

function TextInput({ label = "Label", value = "", state = "idle" }) {
  const [focused, setFocused] = useState(false);
  const hasValue = value.length > 0;

  return (
    <div style={{ position: "relative", width: "100%", paddingTop: 12 }}>
      <label style={{
        position: "absolute",
        left: 0,
        top: hasValue || focused ? 0 : 22,
        fontSize: hasValue || focused ? 13 : 16,
        lineHeight: hasValue || focused ? "19.5px" : "24px",
        color: tokens.color.label.baseMuted,
        fontFamily: tokens.font,
        transition: "all 0.2s ease",
        pointerEvents: "none",
      }}>
        {label}
      </label>
      <input
        type="text"
        value={value}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: "100%",
          border: "none",
          borderBottom: `1px solid ${tokens.color.border.base}`,
          outline: "none",
          fontSize: 16,
          lineHeight: "24px",
          paddingBottom: 8,
          fontFamily: tokens.font,
          color: tokens.color.label.base,
          background: "transparent",
        }}
      />
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// CHECKOUT COMPONENTS
// ═══════════════════════════════════════════════════════════════════
/**
 * CH.1 Checkout / Payment
 * Payment method card with optional financing section
 */
export function CheckoutPayment({
  cardType = "Mastercard",
  lastFour = "2938",
  expiry = "08/24",
  name = "John Smith",
  showFinancing = true
}) {
  return (
    <div style={{ width: 350, borderRadius: tokens.radius.medium, overflow: "hidden" }}>
      <div style={{ background: tokens.color.surface.neutralSubtle, padding: 16, borderRadius: tokens.radius.medium, display: "flex", flexDirection: "column" }}>
        {/* Card Info Section */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <TextBody text="Payment Method" size="Paragraph" />
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              {/* Card thumbnail */}
              <div style={{ width: 55, height: 34, borderRadius: 4, border: `1px solid ${tokens.color.border.base}`, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
                <Icon name="creditCard" color="#211E22" size={22} />
              </div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <TextBody text={`${cardType} **** ${lastFour}`} />
                <TextBody text={`Exp: ${expiry} · ${name}`} />
              </div>
            </div>
          </div>
          <div style={{ paddingTop: 25 }}>
            <Icon name="arrowCTARightIOS" color="#211E22" size={24} />
          </div>
        </div>

        {/* Financing Divider */}
        {showFinancing && (
          <div style={{ marginTop: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, height: 16 }}>
              <div style={{ flex: 1, height: 1, background: tokens.color.border.base }} />
              <TextBody text="or" size="Caption" color="#363438" />
              <div style={{ flex: 1, height: 1, background: tokens.color.border.base }} />
            </div>
            <div style={{ textAlign: "center", padding: "4px 0", marginTop: 4 }}>
              <span style={{ fontFamily: tokens.font, fontSize: 13, lineHeight: "19.5px", color: "#211E22" }}>
                Pay over time with partners like{" "}
              </span>
              <span style={{ fontFamily: tokens.font, fontSize: 13, fontWeight: 700, color: "#211E22" }}>Affirm</span>
              <span style={{ fontFamily: tokens.font, fontSize: 13, color: "#211E22" }}>, </span>
              <span style={{ fontFamily: tokens.font, fontSize: 13, fontWeight: 700, color: "#211E22" }}>Klarna</span>
              <span style={{ fontFamily: tokens.font, fontSize: 13, color: "#211E22" }}> & </span>
              <span style={{ fontFamily: tokens.font, fontSize: 13, fontWeight: 600, color: "#211E22" }}>Afterpay</span>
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

/* COMPONENT_SPEC: CheckoutPayment
name: Checkout / Payment
figma_node: 18273:33812
figma_file: cUhCYZ9AC3kT5u5bAmKpSw
component_type: molecule
surface: checkout_payment_step

props:
  cardType: { type: string, default: "Mastercard", description: "Payment method brand" }
  lastFour: { type: string, default: "2938", description: "Last 4 digits of card" }
  expiry: { type: string, default: "08/24", description: "Expiration date MM/YY" }
  name: { type: string, default: "John Smith", description: "Cardholder name" }
  showFinancing: { type: bool, default: true, description: "Show BNPL financing section" }

primitives:
  - TextBody:
      locked_props: { size: "paragraph", fontStyle: "bold" }
      usage: "Payment Method" title
  - TextBody:
      locked_props: { size: "paragraph", color: "label.base" }
      usage: Card number, expiry, name display
  - TextBody:
      locked_props: { size: "caption", color: "#363438" }
      usage: Financing "or" divider text
  - TextAction:
      locked_props: { size: "caption", color: "label.primary" }
      usage: "See our financing options" link
  - Icon:
      locked_props: { name: "creditCard", size: 22, color: "#211E22" }
      usage: Card brand icon in 55×34px thumbnail
  - Icon:
      locked_props: { name: "arrowCTARightIOS", size: 24, color: "#211E22" }
      usage: Navigation chevron

layout:
  container_width: 350px
  background: surface.neutralSubtle (#F5F5F5)
  border_radius: borderRadius.medium (8px)
  padding: 16px all sides
  card_thumbnail: 55×34px, 4px radius, 1px border #D1D1D6, white bg
  card_to_info_gap: spacing.1000 (8px)
  title_to_card_gap: spacing.500 (4px)

typography:
  title: Sofia Pro Bold, 16px/24px, #211E22
  card_number: Sofia Pro Regular, 16px/24px, #211E22
  card_details: Sofia Pro Regular, 16px/24px, #211E22
  financing_text: Sofia Pro Regular, 13px/19.5px, #211E22
  financing_link: Sofia Pro Regular, 13px/19.5px, #7B189F, underline
  divider_or: Sofia Pro Regular, 13px/19.5px, #363438

flags:
  - new_pattern: Payment card thumbnail (55×34px) with brand logo. Not in existing Homebase Image variants.
  - new_pattern: Financing "or" divider (centered text between two horizontal rules). Custom composition.
  - token_gap: "#363438 (Neutral/70)" used for "or" text. Not a standard semantic label token.
*/

/**
 * CH.2 Checkout / Product
 * Product line item with image, details, price, and remove action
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
    <div style={{ width: 342, display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
      <div style={{ display: "flex", gap: 8, alignItems: "flex-start", width: 262 }}>
        <Image src={src} size={60} radius={8} />
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <TextBody text={productName} />
          <TextBody text={option} size="Caption" color={tokens.color.label.baseSubtle} />
          <TextBody text={`Qty: ${qty}`} size="Caption" color={tokens.color.label.baseSubtle} />
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
        <span style={{ fontFamily: tokens.font, fontSize: 16, lineHeight: "24px", fontWeight: 700, color: tokens.color.label.base }}>{price}</span>
        {showRemove && <TextAction text="Remove" size="Caption" />}
      </div>
    </div>
  );
}

/* COMPONENT_SPEC: CheckoutProduct
name: Checkout / Product
figma_node: 18268:5227
figma_file: cUhCYZ9AC3kT5u5bAmKpSw
component_type: molecule
surface: checkout_order_review

props:
  productName: { type: string, default: "Product Name", description: "Product title" }
  option: { type: string, default: "Option", description: "Selected variant/option" }
  qty: { type: number, default: 1, description: "Quantity" }
  price: { type: string, default: "$9,999.99", description: "Line item price" }
  showRemove: { type: bool, default: true, description: "Show Remove link" }
  src: { type: string, default: null, description: "Product image URL" }

primitives:
  - Image:
      locked_props: { size: 60, radius: 8 }
      usage: Product thumbnail with borderRadius.medium
  - TextBody:
      locked_props: { size: "paragraph", color: "label.base" }
      usage: Product name
  - TextBody:
      locked_props: { size: "caption", color: "label.baseSubtle" }
      usage: Option and quantity display (×2)
  - TextBody:
      locked_props: { size: "paragraph", bold: true, align: "right" }
      usage: Price display
  - TextAction:
      locked_props: { size: "caption", color: "label.primary" }
      usage: "Remove" link

layout:
  container_width: 342px
  layout: flex row, space-between
  image_size: 60×60px
  image_radius: borderRadius.medium (8px)
  image_to_info_gap: spacing.1000 (8px)
  info_width: flex (fills remaining ~194px)

typography:
  product_name: Sofia Pro Regular, 16px/24px, #211E22
  option: Sofia Pro Regular, 13px/19.5px, #4D4A4F
  quantity: Sofia Pro Regular, 13px/19.5px, #4D4A4F
  price: Sofia Pro Bold, 16px/24px, #211E22, right-aligned
  remove: Sofia Pro Regular, 13px/19.5px, #7B189F, underline

relationship:
  similar_to: Basket Card (E.3) Zone A + B, simplified for checkout
  differences: No Favorite/Flag/Reviews, no Numeric Stepper, Remove is TextAction link
*/

/**
 * CH.3 Checkout / Service
 * Service line item (protection/assembly) attached to products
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
    <div style={{ width: 282, display: "flex", justifyContent: "space-between", alignItems: "center", paddingLeft: 0 }}>
      <div style={{ display: "flex", gap: 8, alignItems: "flex-start", width: 210 }}>
        <Icon name={iconName} color="#211E22" size={24} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <TextBody text={serviceName} />
          <TextBody text={provider} size="Caption" color={tokens.color.label.baseSubtle} />
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
        <span style={{ fontFamily: tokens.font, fontSize: 16, lineHeight: "24px", fontWeight: 700, color: tokens.color.label.base, textAlign: "right" }}>{price}</span>
        {showRemove && <TextAction text="Remove" size="Caption" />}
      </div>
    </div>
  );
}

/* COMPONENT_SPEC: CheckoutService
name: Checkout / Service
figma_node: 18272:5451
figma_file: cUhCYZ9AC3kT5u5bAmKpSw
component_type: molecule
surface: checkout_services

props:
  service: { type: enum, default: "Protection", options: ["Protection", "Assembly"], description: "Service type" }
  serviceName: { type: string, default: "5 Year Protection", description: "Service display name" }
  provider: { type: string, default: "by Allstate", description: "Provider attribution" }
  price: { type: string, default: "$999.99", description: "Service price" }
  showRemove: { type: bool, default: true, description: "Show Remove link" }

primitives:
  - Icon:
      locked_props: { name: "protection", size: 24, color: "#211E22", strokeWidth: 1.5 }
      usage: Shield icon for protection services
  - Icon:
      locked_props: { name: "installation", size: 24, color: "#211E22", strokeWidth: 1.5 }
      usage: Wrench icon for assembly services
  - TextBody:
      locked_props: { size: "paragraph", color: "label.base" }
      usage: Service name
  - TextBody:
      locked_props: { size: "caption", color: "label.baseSubtle" }
      usage: Provider attribution
  - TextBody:
      locked_props: { size: "paragraph", bold: true, align: "right" }
      usage: Price display
  - TextAction:
      locked_props: { size: "caption", color: "label.primary" }
      usage: "Remove" link

layout:
  container_width: 282px
  context_indent: 68px from left (aligns under product info in context)
  layout: flex row, space-between
  icon_size: 24×24px
  icon_to_text_gap: spacing.1000 (8px)
  info_width: ~163px
  price_to_remove_gap: spacing.500 (4px)

typography:
  service_name: Sofia Pro Regular, 16px/24px, #211E22
  provider: Sofia Pro Regular, 13px/19.5px, #4D4A4F
  price: Sofia Pro Bold, 16px/24px, #211E22, right-aligned
  remove: Sofia Pro Regular, 13px/19.5px, #7B189F, underline

relationship:
  differs_from: Cart Services List (E.6) uses MultiSelect checkboxes on #F5F5F5 cards
  context: Rendered indented 68px when child of product line item
*/

/**
 * CH.4 Checkout / Order Summary
 * Order totals with optional line items and rewards banner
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
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8, minHeight: 24 }}>
      <TextBody text={label} size={sub ? "Caption" : "Paragraph"} color={color || tokens.color.label.base} />
      <span style={{ fontFamily: tokens.font, fontSize: sub ? 13 : 16, lineHeight: sub ? "19.5px" : "24px", fontWeight: bold ? 700 : 400, color: color || tokens.color.label.base, textAlign: "right", whiteSpace: "nowrap" }}>
        {value}
      </span>
    </div>
  );

  return (
    <div style={{ width: 375, padding: "16px 40px", display: "flex", flexDirection: "column", gap: 16 }}>
      {/* Title */}
      <TextHeading text={`Order Summary (${itemCount})`} size="Section Title" alignment="center" />

      {/* Rewards Banner */}
      {showRewards && (
        <div style={{ background: tokens.color.surface.primarySubtle, borderRadius: 8, padding: "4px 0", display: "flex", alignItems: "center", gap: 7, height: 55 }}>
          <div style={{ width: 33, height: 31, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <path d="M14 2L17.5 9.5L26 10.5L20 16.5L21.5 25L14 21L6.5 25L8 16.5L2 10.5L10.5 9.5L14 2Z" fill="#7B189F" opacity="0.3"/>
              <path d="M14 5L16.5 10.5L22.5 11.5L18 15.5L19 21.5L14 18.5L9 21.5L10 15.5L5.5 11.5L11.5 10.5L14 5Z" fill="#7B189F"/>
            </svg>
          </div>
          <span style={{ fontFamily: tokens.font, fontSize: 13, lineHeight: "19.5px", color: "#211E22", flex: 1 }}>
            You'll earn an <span style={{ textDecoration: "underline" }}>estimated</span>{" "}
            <span style={{ fontWeight: 600, color: "#7B189F" }}>$XX.XX</span>{" "}
            in Wayfair Rewards!
          </span>
        </div>
      )}

      {/* Line Items */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <OrderSummaryLine label={`Item Subtotal (${itemCount})`} value="$9,999.99" />
        {showServices && <OrderSummaryLine label="Services (2)" value="$9,999.99" />}
        {showProSavings && <OrderSummaryLine label="Pro Savings" value="-$100.00" color={tokens.color.label.positive} />}
        {showBulkSavings && <OrderSummaryLine label="Bulk Savings" value="-$50.00" color={tokens.color.label.positive} />}
        <OrderSummaryLine label="Delivery" value="FREE" />
        {showPromoCode && (
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <TextBody text="Promo Code" />
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <TextBody text="-$25.00" />
              <TextAction text="Remove" size="Caption" />
            </div>
          </div>
        )}
        {showGiftCard && (
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <TextBody text="Gift Card" />
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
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
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontFamily: tokens.font, fontSize: 20, fontWeight: 700, color: "#211E22", lineHeight: "20px" }}>Total</span>
              <span style={{ fontFamily: tokens.font, fontSize: 20, fontWeight: 700, color: "#211E22", lineHeight: "20px", textAlign: "right" }}>$9,999.99</span>
            </div>
            <div style={{ textAlign: "center", padding: "4px 0" }}>
              <span style={{ fontFamily: tokens.font, fontSize: 13, color: "#211E22" }}>You are saving </span>
              <span style={{ fontFamily: tokens.font, fontSize: 13, fontWeight: 600, color: "#247139" }}>$100</span>
              <span style={{ fontFamily: tokens.font, fontSize: 13, color: "#211E22" }}> on this order!</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* COMPONENT_SPEC: CheckoutOrderSummary
name: Checkout / Order Summary
figma_node: 18273:33526
figma_file: cUhCYZ9AC3kT5u5bAmKpSw
component_type: molecule
surface: checkout_order_totals

props:
  itemCount: { type: number, default: 3, description: "Number of items" }
  showServices: { type: bool, default: true, description: "Show services line" }
  showProSavings: { type: bool, default: false, description: "Show Pro savings line" }
  showBulkSavings: { type: bool, default: false, description: "Show bulk savings line" }
  showPromoCode: { type: bool, default: false, description: "Show promo code + Remove" }
  showGiftCard: { type: bool, default: false, description: "Show gift card + Remove" }
  showEmployeeDiscount: { type: bool, default: false, description: "Show employee discount line" }
  showRewards: { type: bool, default: true, description: "Show rewards banner" }

primitives:
  - TextHeading:
      locked_props: { size: "section", align: "center" }
      usage: "Order Summary (X)" title
  - TextBody:
      locked_props: { size: "paragraph", color: "label.base" }
      usage: Line labels and values (×N)
  - TextBody:
      locked_props: { size: "caption" }
      usage: Savings text, rewards text
  - TextAction:
      locked_props: { size: "caption", color: "label.primary" }
      usage: "Remove" links on promo/gift card/rewards lines
  - Divider:
      locked_props: { inset: "none" }
      usage: Full-width divider above total

layout:
  container_width: 375px
  padding: 16px vertical, 40px horizontal
  section_gap: spacing.2000 (16px)
  line_item_gap: spacing.1000 (8px)
  rewards_banner: bg surface.primarySubtle (#F8F3FA), 8px radius, 55px height, 7px inner gap
  gem_icon: 33×31px
  divider: 1px, border.base (#D1D1D6), full width
  total_to_savings_gap: spacing.500 (4px)

typography:
  title: Sofia Pro Bold, 21.88px/28.44px, #211E22, center
  line_labels: Sofia Pro Regular, 16px/24px, #211E22
  line_values: Sofia Pro Regular, 16px/24px, #211E22, right-aligned
  remove_links: Sofia Pro Regular, 13px/19.5px, #7B189F, underline
  total_label: Sofia Pro Bold, 20px/20px, #211E22
  total_value: Sofia Pro Bold, 20px/20px, #211E22, right-aligned
  savings_amount: Sofia Pro Semi Bold, 13px/19.5px, #247139
  savings_text: Sofia Pro Regular, 13px/19.5px, #211E22
  rewards_amount: Sofia Pro Semi Bold, 13px/19.5px, #7B189F
  rewards_text: Sofia Pro Regular, 13px/19.5px, #211E22
  estimated: Sofia Pro Regular, 13px/19.5px, #211E22, underline

line_items_order:
  - Item Subtotal (X) — always shown
  - Services (X) — conditional
  - Pro Savings — conditional
  - Bulk Savings — conditional
  - Delivery — always shown
  - Promo Code — conditional, has Remove
  - Gift Card — conditional, has Remove
  - Employee Discount — conditional
  - Wayfair Rewards — conditional, has Remove
  - Tax — always shown
  - [Divider]
  - Total — always shown
  - Savings Banner — always shown

flags:
  - token_gap: Total uses Bold 20px/20px, not a standard TextHeading size. Recommend adding "Body Title" (20px) to type scale.
  - new_pattern: Rewards Banner (gem icon + mixed-weight inline text on primarySubtle bg). Custom composition.
  - relationship: Shares structure with Cart Order Summary (E.5), but Checkout includes Rewards Banner

relationship:
  similar_to: Cart Order Summary (E.5, node 32098:10441)
  differences: Checkout has Rewards Banner, Cart has secondary buttons for gift card/promo
*/

/**
 * CH.5 Checkout / Donation
 * Charitable donation add-on with amount input
 */
export function CheckoutDonation({
  org = "Community Solutions",
  amount = "$1",
  showAddToCart = true,
  src = null
}) {
  return (
    <div style={{ width: 375, display: "flex", gap: 16, alignItems: "flex-start" }}>
      <Image src={src} size={120} radius={8} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, width: "100%" }}>
          <TextBody text={`Donation to ${org}`} size="Caption" />
          <TextInput label="Amount" value={amount} state="idle" />
        </div>
        {showAddToCart && (
          <div style={{ marginTop: 8, display: "flex", justifyContent: "flex-end" }}>
            <div style={{
              display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 4,
              height: 32, paddingLeft: 12, paddingRight: 12,
              border: `1px solid ${tokens.color.border.primary}`,
              borderRadius: tokens.radius.button,
              background: "#FFFFFF",
              cursor: "pointer",
            }}>
              <Icon name="cartAdd" color={tokens.color.label.primary} size={24} />
              <span style={{ fontFamily: tokens.font, fontSize: 16, lineHeight: "24px", fontWeight: 400, color: tokens.color.label.primary }}>
                Add to Cart
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* COMPONENT_SPEC: CheckoutDonation
name: Checkout / Donation
figma_node: 18274:34314
figma_file: cUhCYZ9AC3kT5u5bAmKpSw
component_type: molecule
surface: checkout_donation_addon

props:
  org: { type: string, default: "Community Solutions", description: "Charity name" }
  amount: { type: string, default: "$1", description: "Donation amount" }
  showAddToCart: { type: bool, default: true, description: "Show Add to Cart button" }
  src: { type: string, default: null, description: "Charity organization image URL" }

primitives:
  - Image:
      locked_props: { size: 120, radius: 8 }
      usage: Charity organization image with borderRadius.medium
  - TextBody:
      locked_props: { size: "caption", color: "label.base" }
      usage: "Donation to {org}" label
  - TextInput:
      locked_props: { state: "idle", variation: "regular", lines: "single" }
      usage: Amount input field
  - Icon:
      locked_props: { name: "cartAdd", size: 24, color: "label.primary" }
      usage: Cart icon in button
  - Icon:
      locked_props: { name: "arrowCTARightIOS", size: 24, rotated: 180deg }
      usage: Dropdown indicator in TextInput (suggests selector behavior)

layout:
  container_width: 375px
  layout: horizontal flex, 16px gap
  image_size: 120×120px
  image_radius: borderRadius.medium (8px)
  info_section: flex column, right-aligned end
  label_to_input_gap: spacing.1000 (8px)
  button_width: content-fit (~146px)
  button_height: 32px (condensed)
  button_radius: radius.button (50px, pill)
  button_tap_target: 48×48px

typography:
  org_label: Sofia Pro Regular, 13px/19.5px, #211E22
  input_float_label: Sofia Pro Regular, 13px/19.5px, #4D4A4F
  input_value: Sofia Pro Regular, 16px/24px, #211E22
  input_divider: 1px, #4D4A4F
  button_text: Sofia Pro Regular, 16px/24px, #7B189F

flags:
  - new_pattern: Currency TextInput with dropdown indicator (arrow rotated 180°). May need dedicated "Amount Selector" sub-component.
  - new_pattern: Horizontal Image + Form layout (120px media + TextInput + Button). Not seen elsewhere in Homebase/Core.
  - context: "Add to Cart" uses Secondary + Condensed + cartAdd icon (same as Saved Basket Card's ATC, but for donation)

relationship:
  button_similar_to: Saved Basket Card ATC button (Secondary + Condensed + cartAdd)
  context: Donation add-on, not product purchase
*/
