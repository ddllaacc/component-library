import { useState, useEffect } from "react";

// Homebase Molecules — Batch 6: Cart & Checkout
// Extracted from Figma jjLXa6QT9O4FD45VdekQwi
// Components: Basket Pricing System, Basket Card, Saved Basket Card, Order Summary

// Load Poppins from Google Fonts (Sofia Pro fallback for prototyping)
const fontLink = document.createElement("link");
fontLink.href = "https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap";
fontLink.rel = "stylesheet";
if (!document.querySelector('link[href*="Poppins"]')) {
  document.head.appendChild(fontLink);
}

const tokens = {
  color: {
    brand: {
      primary: "#7B189F",
      hover: "#893CAA",
      active: "#5C1277",
    },
    sale: {
      primary: "#990E35",
      hover: "#C4113F",
      active: "#790B33",
    },
    universal: {
      white: "#FFFFFF",
      black80: "#211E22",
      black60: "#4D4A4F",
      black30: "#93939A",
      black20: "#D1D1D6",
      greenPrimary: "#245728",
      greenHover: "#247139",
      greenActive: "#234414",
      greenSubtle: "#B3DBB3",
      redPrimary: "#9B1000",
      redHover: "#C90000",
      redActive: "#6F2119",
      redSubtle: "#F8C4C4",
      orangePrimary: "#BD5500",
      orangeHover: "#F06C00",
      orangeActive: "#994500",
      orangeSubtle: "#FFC494",
    },
    surface: {
      base: "#FFFFFF",
      inverse: "#211E22",
      neutralSubtle: "#F5F5F5",
      primarySubtle: "#F8F3FA",
    },
    background: {
      base: "#FFFFFF",
      inverseProminent: "#211E22",
      inverse: "#4D4A4F",
      inverseSubtle: "#D1D1D6",
      primary: "#7B189F",
      primarySubtle: "#E5D1EC",
      primaryIdle: "#7B189F",
      primaryHover: "#893CAA",
      primaryActive: "#5C1277",
      secondaryIdle: "#FFFFFF",
      secondaryHover: "#F8F3FA",
      secondaryActive: "#E5D1EC",
      tertiaryIdle: "#FFFFFF",
      tertiaryHover: "#F5F5F5",
      tertiaryActive: "#D1D1D6",
      neutral: "#4D4A4F",
      neutralSubtle: "#D1D1D6",
      positive: "#245728",
      positiveSubtle: "#B3DBB3",
      negative: "#9B1000",
      negativeSubtle: "#F8C4C4",
      sale: "#990E35",
      saleSubtle: "#F2D0D9",
      warning: "#BD5500",
      warningSubtle: "#FFC494",
      disabled: "#93939A",
      disabledSubtle: "#F5F5F5",
      speedShipping: "#EDF7EC",
      premiumShipping: "#F8F3FA",
    },
    label: {
      base: "#211E22",
      baseSubtle: "#4D4A4F",
      inverse: "#FFFFFF",
      primary: "#7B189F",
      primaryIdle: "#7B189F",
      primaryHover: "#893CAA",
      primaryActive: "#5C1277",
      sale: "#990E35",
      positive: "#245728",
      speedShipping: "#247139",
      premiumShipping: "#7B189F",
      negative: "#9B1000",
      warning: "#BD5500",
      disabled: "#93939A",
    },
    border: {
      base: "#D1D1D6",
      inverse: "#FFFFFF",
      primary: "#7B189F",
      primaryIdle: "#7B189F",
      primaryHover: "#893CAA",
      primaryActive: "#5C1277",
      secondaryIdle: "#4D4A4F",
      secondaryHover: "#893CAA",
      secondaryActive: "#5C1277",
      tertiaryIdle: "#4D4A4F",
      tertiaryIdleSubtle: "#93939A",
      tertiaryHover: "#646266",
      tertiaryActive: "#363438",
      positive: "#245728",
      negative: "#9B1000",
      warning: "#BD5500",
      disabled: "#93939A",
    },
  },
  spacing: {
    500: 4,
    1000: 8,
    1500: 12,
    2000: 16,
    2500: 20,
    3000: 24,
    4000: 32,
    5000: 40,
    6000: 48,
  },
  radius: {
    small: 4,
    medium: 8,
    large: 12,
    button: 50,
    round: 9999,
  },
  font: "'Poppins', -apple-system, BlinkMacSystemFont, sans-serif",
  fontSize: {
    7000: 40,
    6000: 32,
    5000: 28,
    4000: 27.126,
    3500: 21.88,
    2000: 17.5,
    1000: 16,
    500: 13,
  },
  lineHeight: {
    7000: 48,
    6000: 38.4,
    5000: 33.6,
    4000: 32.55,
    3500: 28.44,
    2000: 24.5,
    1000: 24,
    500: 19.5,
  },
  fontWeight: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
};

// ============================================
// ICONS
// ============================================

const Icon = ({ name, color = tokens.color.label.base, size = 24 }) => {
  const paths = {
    information: [
      { d: "M 21 12 C 21 16.97 16.97 21 12 21 C 7.03 21 3 16.97 3 12 C 3 7.03 7.03 3 12 3 C 16.97 3 21 7.03 21 12 Z", stroke: true },
      { d: "M 12 11.54 L 12 15.54", stroke: true },
      { d: "M 12 8.5 L 12 8.5", stroke: true },
    ],
    decrease: [
      { d: "M 19.5 12 L 7.5 12", stroke: true },
    ],
    increase: [
      { d: "M 18 12 L 6 12", stroke: true },
      { d: "M 12 18 L 12 6", stroke: true },
    ],
    tag: [
      { d: "M 11.77 4.22 L 4.23 4 L 4 11.54 L 12.2 20.24 L 19.96 12.93 L 11.77 4.22 Z", stroke: true },
      { d: "M 9.48 9.23 C 9.48 9.51 9.26 9.73 8.98 9.73 C 8.7 9.73 8.48 9.51 8.48 9.23 C 8.48 8.95 8.7 8.73 8.98 8.73 C 9.26 8.73 9.48 8.95 9.48 9.23 Z", fill: true, stroke: true },
    ],
    protection: [
      { d: "M 14 9.5 L 11.7 13.5 L 10 11.5", stroke: true },
      { d: "M 4 5.5 C 4 10 4 16.5 12.2 20 C 16 18 21 15 20 5 C 16.5 6.5 13.5 4.33 12 3 C 9.5 6 6.5 5.5 4 5.5 Z", stroke: true },
    ],
  };

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {paths[name]?.map((p, i) => (
        <path
          key={i}
          d={p.d}
          stroke={p.stroke ? color : "none"}
          fill={p.fill ? color : "none"}
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
};

// ============================================
// PRIMITIVE COMPONENTS (from Homebase)
// ============================================

function Infobadge({ label = "Label", variation = "Primary", emphasis = "Subtle" }) {
  const config = {
    Primary: { Subtle: { bg: tokens.color.background.primarySubtle, text: tokens.color.label.base }, Prominent: { bg: tokens.color.background.primary, text: tokens.color.label.inverse } },
    Neutral: { Subtle: { bg: tokens.color.background.neutralSubtle, text: tokens.color.label.base }, Prominent: { bg: tokens.color.background.neutral, text: tokens.color.label.inverse } },
    Negative: { Subtle: { bg: tokens.color.background.negativeSubtle, text: tokens.color.label.base }, Prominent: { bg: tokens.color.background.negative, text: tokens.color.label.inverse } },
    Positive: { Subtle: { bg: tokens.color.background.positiveSubtle, text: tokens.color.label.base }, Prominent: { bg: tokens.color.background.positive, text: tokens.color.label.inverse } },
    Warning: { Subtle: { bg: tokens.color.background.warningSubtle, text: tokens.color.label.base }, Prominent: { bg: tokens.color.background.warning, text: tokens.color.label.inverse } },
    Sale: { Subtle: { bg: tokens.color.background.saleSubtle, text: tokens.color.label.base }, Prominent: { bg: tokens.color.background.sale, text: tokens.color.label.inverse } },
  };
  const { bg, text } = config[variation][emphasis];
  return (
    <div style={{ display: "inline-flex", padding: "2px 8px", borderRadius: tokens.radius.small, background: bg, fontFamily: tokens.font, fontSize: tokens.fontSize[500], lineHeight: `${tokens.lineHeight[500]}px`, color: text }}>
      {label}
    </div>
  );
}

function TextBody({ text = "Text", size = "paragraph", color = "label", style = "regular", align = "left" }) {
  const colorMap = {
    label: tokens.color.label.base,
    muted: tokens.color.label.baseSubtle,
    sale: tokens.color.label.sale,
    error: tokens.color.label.negative,
    success: tokens.color.label.positive,
    white: tokens.color.label.inverse,
    primary: tokens.color.label.primary,
    disabled: tokens.color.label.disabled,
  };
  const fontSize = size === "paragraph" ? tokens.fontSize[1000] : tokens.fontSize[500];
  const lineHeight = size === "paragraph" ? tokens.lineHeight[1000] : tokens.lineHeight[500];
  const fontWeight = style === "bold" ? tokens.fontWeight.bold : tokens.fontWeight.regular;
  const fontStyle = style === "italic" ? "italic" : "normal";
  return (
    <span style={{ fontFamily: tokens.font, fontSize, lineHeight: `${lineHeight}px`, fontWeight, fontStyle, color: colorMap[color], textAlign: align }}>
      {text}
    </span>
  );
}

function TextHeading({ text = "Heading", size = "subsection", align = "left" }) {
  const sizeMap = {
    page: { fontSize: tokens.fontSize[4000], lineHeight: tokens.lineHeight[4000] },
    section: { fontSize: tokens.fontSize[3500], lineHeight: tokens.lineHeight[3500] },
    subsection: { fontSize: tokens.fontSize[2000], lineHeight: tokens.lineHeight[2000] },
  };
  const { fontSize, lineHeight } = sizeMap[size];
  return (
    <div style={{ fontFamily: tokens.font, fontSize, lineHeight: `${lineHeight}px`, fontWeight: tokens.fontWeight.bold, color: tokens.color.label.base, textAlign: align }}>
      {text}
    </div>
  );
}

function TextAction({ text = "Action", size = "paragraph", underline = true }) {
  const fontSize = size === "caption" ? tokens.fontSize[500] : tokens.fontSize[1000];
  const lineHeight = size === "caption" ? tokens.lineHeight[500] : tokens.lineHeight[1000];
  return (
    <span style={{ fontFamily: tokens.font, fontSize, lineHeight: `${lineHeight}px`, color: tokens.color.label.primary, textDecoration: underline ? "underline" : "none", cursor: "pointer" }}>
      {text}
    </span>
  );
}

function Divider() {
  return <div style={{ height: 1, background: tokens.color.border.base }} />;
}

function Button({ variation = "secondary", size = "condensed", label = "Button", fullWidth = false }) {
  const h = size === "condensed" ? 32 : 48;
  const px = 32;
  let bg, border, textColor;

  if (variation === "secondary") {
    bg = tokens.color.background.secondaryIdle;
    border = `0.5px solid ${tokens.color.border.primary}`;
    textColor = tokens.color.label.primary;
  }

  return (
    <button style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      height: h,
      paddingLeft: px,
      paddingRight: px,
      width: fullWidth ? "100%" : "auto",
      background: bg,
      border,
      borderRadius: tokens.radius.button,
      fontFamily: tokens.font,
      fontSize: tokens.fontSize[1000],
      lineHeight: `${tokens.lineHeight[1000]}px`,
      fontWeight: tokens.fontWeight.regular,
      color: textColor,
      cursor: "pointer",
    }}>
      {label}
    </button>
  );
}

// ============================================
// BASKET PRICING SUB-COMPONENTS
// ============================================

function BasketCurrency() {
  return (
    <span style={{ fontFamily: tokens.font, fontSize: 21.9, lineHeight: "21.9px", fontWeight: tokens.fontWeight.semibold, color: tokens.color.label.base }}>$</span>
  );
}

BasketCurrency.SPEC = {
  variants: {},
  states: [],
  slots: {},
  tokens: ["color.label.base", "fontWeight.semibold"],
  primitives: {
    TextBody: { size: "custom 21.9px/21.9px", weight: "600", note: "Currency symbol, semi-bold not bold" },
  },
  notes: "Currency symbol component for basket pricing. Uses Semi Bold (600) weight vs Listing Pricing Bold (700) — deliberate cart de-emphasis.",
};

// ============================================

function BasketStrikethroughPrice({ amount = "9,999.99" }) {
  return (
    <span style={{ fontFamily: tokens.font, fontSize: 16, lineHeight: "16px", color: tokens.color.label.baseSubtle, textDecoration: "line-through" }}>
      ${amount}
    </span>
  );
}

BasketStrikethroughPrice.SPEC = {
  variants: {},
  states: [],
  slots: {
    amount: "Price value string",
  },
  tokens: ["color.label.baseSubtle", "fontSize.1000"],
  primitives: {
    TextBody: { size: "16px/16px", color: "baseSubtle", decoration: "line-through", note: "Previous price" },
  },
  notes: "Strikethrough price identical to Listing Pricing system.",
};

// ============================================

function BasketPricePerItem({ amount = "999.99" }) {
  return (
    <span style={{ fontFamily: tokens.font, fontSize: 16, lineHeight: "24px", color: tokens.color.label.baseSubtle }}>
      ${amount} per item
    </span>
  );
}

BasketPricePerItem.SPEC = {
  variants: {},
  states: [],
  slots: {
    amount: "Price value string",
  },
  tokens: ["color.label.baseSubtle", "fontSize.1000", "lineHeight.1000"],
  primitives: {
    TextBody: { size: "paragraph 16px/24px", color: "baseSubtle", note: "Unit price display" },
  },
  notes: "Cart-specific component. Not present in Listing Pricing.",
};

// ============================================

function BasketCustomerPrice({ amount = "9,999.99", showProBadge = false }) {
  return (
    <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
      {showProBadge && (
        <div style={{ width: 17, height: 21, background: tokens.color.brand.primary, borderRadius: "2px 2px 2px 8px", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ color: "#FFF", fontSize: 9, fontWeight: tokens.fontWeight.bold, fontFamily: tokens.font }}>PRO</span>
        </div>
      )}
      <BasketCurrency />
      <span style={{ fontFamily: tokens.font, fontSize: 21.9, lineHeight: "21.9px", fontWeight: tokens.fontWeight.semibold, color: tokens.color.label.base }}>{amount}</span>
    </div>
  );
}

BasketCustomerPrice.SPEC = {
  variants: {
    showProBadge: [true, false],
  },
  states: [],
  slots: {
    amount: "Price value string",
    proBadge: "Optional 17×21px Pro icon",
  },
  tokens: ["color.label.base", "color.brand.primary", "spacing.500", "fontWeight.semibold"],
  primitives: {
    BasketCurrency: { note: "Dollar sign" },
    TextBody: { size: "21.9px/21.9px", weight: "600", note: "Customer price value" },
  },
  notes: "Semi Bold (600) weight, not Bold (700). Key difference from Listing Pricing.",
};

// ============================================

function BasketPromoCode({ amount = "9,999.99" }) {
  return (
    <span style={{ fontFamily: tokens.font, fontSize: 13, lineHeight: "19.5px", color: tokens.color.label.baseSubtle }}>
      Promo code: -${amount}
    </span>
  );
}

BasketPromoCode.SPEC = {
  variants: {},
  states: [],
  slots: {
    amount: "Discount amount string",
  },
  tokens: ["color.label.baseSubtle", "fontSize.500", "lineHeight.500"],
  primitives: {
    TextBody: { size: "caption", color: "baseSubtle", note: "Promo code discount line" },
  },
  notes: "Cart-specific discount line. Not in Listing Pricing.",
};

// ============================================

function BasketPromoBadge() {
  return <Infobadge label="Extra 00% Off with Code" variation="Sale" emphasis="Subtle" />;
}

BasketPromoBadge.SPEC = {
  variants: {},
  states: [],
  slots: {
    label: "Promo message text",
  },
  tokens: ["color.background.saleSubtle", "color.label.base"],
  primitives: {
    Infobadge: { variation: "Sale", emphasis: "Subtle", note: "Sale badge for promo offers" },
  },
  notes: "Uses Sale/Subtle infobadge. Cart-specific.",
};

// ============================================

function BasketBulkSavingsBadge() {
  return <Infobadge label="Bulk Savings Applied" variation="Primary" emphasis="Subtle" />;
}

BasketBulkSavingsBadge.SPEC = {
  variants: {},
  states: [],
  slots: {
    label: "Bulk savings message",
  },
  tokens: ["color.background.primarySubtle", "color.label.base"],
  primitives: {
    Infobadge: { variation: "Primary", emphasis: "Subtle", note: "Primary badge for bulk savings" },
  },
  notes: "Uses Primary/Subtle infobadge. Cart-specific.",
};

// ============================================

function BasketFlashDeals({ time = "00:00:00" }) {
  return <Infobadge label={`Flash Deal - Ends in ${time}`} variation="Sale" emphasis="Prominent" />;
}

BasketFlashDeals.SPEC = {
  variants: {},
  states: [],
  slots: {
    time: "Countdown timer string (HH:MM:SS)",
  },
  tokens: ["color.background.sale", "color.label.inverse"],
  primitives: {
    Infobadge: { variation: "Sale", emphasis: "Prominent", note: "Prominent sale badge with countdown" },
  },
  notes: "Uses Sale/Prominent (white text on red bg). Includes countdown timer.",
};

// ============================================

function BasketQuoteDiscount({ quoteId = "12345678", amount = "99.99" }) {
  return (
    <span style={{ fontFamily: tokens.font, fontSize: 13, lineHeight: "19.5px", color: tokens.color.label.baseSubtle }}>
      Quote #{quoteId}: -${amount}
    </span>
  );
}

BasketQuoteDiscount.SPEC = {
  variants: {},
  states: [],
  slots: {
    quoteId: "Quote number string",
    amount: "Discount amount string",
  },
  tokens: ["color.label.baseSubtle", "fontSize.500", "lineHeight.500"],
  primitives: {
    TextBody: { size: "caption", color: "baseSubtle", note: "Quote discount line" },
  },
  notes: "Cart-specific discount line. Not in Listing Pricing.",
};

// ============================================

function BasketEmployeeDiscount({ amount = "99.99" }) {
  return (
    <span style={{ fontFamily: tokens.font, fontSize: 13, lineHeight: "19.5px", color: tokens.color.label.baseSubtle }}>
      Employee Discount: -${amount}
    </span>
  );
}

BasketEmployeeDiscount.SPEC = {
  variants: {},
  states: [],
  slots: {
    amount: "Discount amount string",
  },
  tokens: ["color.label.baseSubtle", "fontSize.500", "lineHeight.500"],
  primitives: {
    TextBody: { size: "caption", color: "baseSubtle", note: "Employee discount line" },
  },
  notes: "Cart-specific discount line. Not in Listing Pricing.",
};

// ============================================

function BasketPricing({
  customerPrice = "9,999.99",
  showProBadge = false,
  showStrikethrough = true,
  strikethroughPrice = "9,999.99",
  showPricePerItem = true,
  perItemPrice = "999.99",
  showFlashDeal = false,
  flashDealTime = "00:00:00",
  showPromoBadge = true,
  showBulkSavings = true,
  showPromoCode = true,
  promoCodeAmount = "9,999.99",
  showQuoteDiscount = false,
  quoteId = "12345678",
  quoteAmount = "99.99",
  showEmployeeDiscount = false,
  employeeAmount = "99.99"
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 4, alignItems: "baseline" }}>
        <BasketCustomerPrice amount={customerPrice} showProBadge={showProBadge} />
        {showStrikethrough && <BasketStrikethroughPrice amount={strikethroughPrice} />}
      </div>
      {showPricePerItem && <BasketPricePerItem amount={perItemPrice} />}
      {showFlashDeal && <BasketFlashDeals time={flashDealTime} />}
      {showPromoBadge && <BasketPromoBadge />}
      {showBulkSavings && <BasketBulkSavingsBadge />}
      {showPromoCode && <BasketPromoCode amount={promoCodeAmount} />}
      {showQuoteDiscount && <BasketQuoteDiscount quoteId={quoteId} amount={quoteAmount} />}
      {showEmployeeDiscount && <BasketEmployeeDiscount amount={employeeAmount} />}
    </div>
  );
}

BasketPricing.SPEC = {
  variants: {
    showProBadge: [true, false],
    showStrikethrough: [true, false],
    showPricePerItem: [true, false],
    showFlashDeal: [true, false],
    showPromoBadge: [true, false],
    showBulkSavings: [true, false],
    showPromoCode: [true, false],
    showQuoteDiscount: [true, false],
    showEmployeeDiscount: [true, false],
  },
  states: [],
  slots: {
    customerPrice: "Current price with optional Pro badge",
    strikethroughPrice: "Previous/list price",
    pricePerItem: "Unit price display",
    flashDeals: "Flash deal badge with countdown",
    promoBadge: "Promo code offer badge",
    bulkSavingsBadge: "Bulk savings badge",
    promoCode: "Applied promo code discount line",
    quoteDiscount: "Quote discount line",
    employeeDiscount: "Employee discount line",
  },
  tokens: ["spacing.500"],
  primitives: {
    BasketCustomerPrice: { note: "Main customer-facing price, Semi Bold 600" },
    BasketStrikethroughPrice: { note: "Previous price" },
    BasketPricePerItem: { note: "Per-item price (cart-specific)" },
    BasketFlashDeals: { note: "Flash deal badge (Sale/Prominent)" },
    BasketPromoBadge: { note: "Promo offer badge (Sale/Subtle)" },
    BasketBulkSavingsBadge: { note: "Bulk savings badge (Primary/Subtle)" },
    BasketPromoCode: { note: "Applied promo code line" },
    BasketQuoteDiscount: { note: "Quote discount line" },
    BasketEmployeeDiscount: { note: "Employee discount line" },
  },
  notes: "Parallel to Listing Pricing but distinct. Customer Price uses Semi Bold (600) vs Listing Bold (700). Includes cart-specific elements: price per item, promo code, quote, employee discount. Flash deals, promo badges, bulk savings badges not in Listing Pricing. Vertical gap 2px between lines.",
};

// ============================================
// BASKET CARD SUBTITLE
// ============================================

function BasketCardSubtitle({ manufacturer = "Manufacturer Name", storeName = "Store Name", showStore = true }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center" }}>
      <span style={{ fontFamily: tokens.font, fontSize: 13, lineHeight: "19.5px", color: tokens.color.label.baseSubtle, paddingRight: 5 }}>
        {manufacturer}
      </span>
      {showStore && (
        <>
          <span style={{ fontFamily: tokens.font, fontSize: 13, color: tokens.color.label.baseSubtle, padding: "0 5px" }}>|</span>
          <span style={{ fontFamily: tokens.font, fontSize: 13, lineHeight: "19.5px", color: tokens.color.label.baseSubtle }}>
            Added from {storeName}
          </span>
        </>
      )}
    </div>
  );
}

BasketCardSubtitle.SPEC = {
  variants: {
    showStore: [true, false],
  },
  states: [],
  slots: {
    manufacturer: "Manufacturer name (126px max width)",
    storeName: "Store name for 'Added from' label",
    separator: "Pipe character separator",
  },
  tokens: ["color.label.baseSubtle", "fontSize.500", "lineHeight.500"],
  primitives: {
    TextBody: { size: "caption", color: "baseSubtle", note: "Manufacturer and store names" },
  },
  notes: "Cart-specific subtitle. Wraps with 5px gap around separator. Manufacturer capped at 126px width.",
};

// ============================================
// PLACEHOLDER HELPERS FOR BASKET CARD DEMO
// ============================================

function PlaceholderImage({ size = 120 }) {
  return (
    <div style={{ width: size, height: size, background: tokens.color.surface.neutralSubtle, borderRadius: tokens.radius.medium, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: tokens.color.label.baseSubtle }}>
      {size}×{size}
    </div>
  );
}

function ReviewStars({ size = "small" }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <div style={{ display: "flex", gap: 4 }}>
        {[...Array(5)].map((_, i) => (
          <span key={i} style={{ color: tokens.color.label.base, fontSize: size === "small" ? 16 : 32 }}>★</span>
        ))}
      </div>
      <TextBody text="(123)" size="caption" color="muted" />
    </div>
  );
}

function SelectedChoices() {
  return <TextBody text="Color: Beige, Size: Queen" size="caption" color="muted" />;
}

function NumericStepper() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, height: 40, width: 108 }}>
      <button style={{ width: 40, height: 40, borderRadius: tokens.radius.button, border: `1px solid ${tokens.color.border.tertiaryIdle}`, background: tokens.color.background.tertiaryIdle, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
        <Icon name="decrease" color={tokens.color.label.base} size={24} />
      </button>
      <span style={{ fontFamily: tokens.font, fontSize: 16, fontWeight: tokens.fontWeight.bold, color: tokens.color.label.base }}>1</span>
      <button style={{ width: 40, height: 40, borderRadius: tokens.radius.button, border: `1px solid ${tokens.color.border.tertiaryIdle}`, background: tokens.color.background.tertiaryIdle, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
        <Icon name="increase" color={tokens.color.label.base} size={24} />
      </button>
    </div>
  );
}

function ShippingWidget() {
  return (
    <div style={{ padding: 16, background: tokens.color.surface.neutralSubtle, borderRadius: tokens.radius.medium }}>
      <TextBody text="FREE Delivery: Mon, Mar 24" size="paragraph" color="label" style="bold" />
    </div>
  );
}

function StatusMessage() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, padding: 12, background: tokens.color.surface.neutralSubtle, borderRadius: tokens.radius.medium }}>
      <Icon name="information" color={tokens.color.label.base} size={24} />
      <TextBody text="Item price has changed since you added it to your cart" size="caption" color="label" />
    </div>
  );
}

function AddOnService({ name = "Protection Plan", price = "$49.99", icon = "protection" }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, height: 48, padding: 12, background: tokens.color.surface.neutralSubtle, borderRadius: tokens.radius.medium }}>
      <div style={{ width: 20, height: 20, border: `1.5px solid ${tokens.color.border.tertiaryIdle}`, borderRadius: 2 }} />
      <Icon name={icon} color={tokens.color.label.base} size={24} />
      <div style={{ flex: 1 }}>
        <TextBody text={name} size="caption" color="label" />
      </div>
      <TextBody text={price} size="caption" color="label" />
      <TextAction text="Details" size="caption" />
    </div>
  );
}

// ============================================
// BASKET CARD (ACTIVE)
// ============================================

function BasketCard({
  showInventory = true,
  showPartOfSet = true,
  showPersonalization = true,
  showStatusMessage = true,
  showServices = true
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, width: 375, fontFamily: tokens.font }}>
      {showStatusMessage && <StatusMessage />}
      <div style={{ display: "flex", gap: 16 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 2, width: 120 }}>
          <PlaceholderImage size={120} />
          {showInventory && <TextBody text="2 Left in Stock" size="paragraph" color="label" />}
          {showPartOfSet && <Infobadge label="Part of Set" variation="Neutral" emphasis="Subtle" />}
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <TextBody text="Product Name" size="paragraph" color="label" />
            <BasketCardSubtitle />
            <ReviewStars />
            <SelectedChoices />
            {showPersonalization && <TextBody text="Personalize: Letter: S, Last Name: Smith" size="caption" color="muted" />}
          </div>
          <BasketPricing />
          <NumericStepper />
          <TextAction text="Save for Later" size="caption" />
          <TextAction text="Remove" size="caption" />
        </div>
      </div>
      <ShippingWidget />
      {showServices && (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <AddOnService name="Professional Assembly" price="$95.99" icon="tag" />
          <AddOnService />
        </div>
      )}
    </div>
  );
}

BasketCard.SPEC = {
  variants: {
    display: ["cart", "descoped"],
    showInventory: [true, false],
    showPartOfSet: [true, false],
    showPersonalization: [true, false],
    showStatusMessage: [true, false],
    showServices: [true, false],
  },
  states: [],
  slots: {
    statusMessage: "Error/notification bar at top",
    image: "120×120px product image with flag and favorite button",
    inventoryWidget: "Stock level message",
    partOfSetBadge: "Neutral/Subtle infobadge",
    productName: "Paragraph text",
    subtitle: "Manufacturer + store name",
    reviews: "Review stars with count",
    selectedChoices: "Variant selections (caption)",
    personalization: "Custom text (caption)",
    pricing: "BasketPricing composition",
    numericStepper: "Quantity control",
    saveForLater: "Text action link",
    remove: "Text action link",
    shippingWidget: "Delivery promise",
    services: "Add-on services list",
  },
  tokens: ["spacing.500", "spacing.1000", "spacing.2000"],
  primitives: {
    BasketPricing: { note: "Full pricing composition with all toggles" },
    BasketCardSubtitle: { note: "Manufacturer + store" },
    TextBody: { note: "Product name (paragraph), choices/personalization (caption)" },
    ReviewStars: { size: "small", note: "Rating display" },
    Infobadge: { variation: "Neutral", emphasis: "Subtle", note: "Part of Set badge" },
    TextAction: { size: "caption", note: "Save for Later and Remove links" },
    Icon: { name: "information", note: "Status message icon" },
  },
  notes: "Mobile layout (≤639px): 3 rows stacked. Image 120×120px, 8px radius. Image-content gap 16px. Zone B (info) internal gap 2px. Zone D (pricing) gap 2px. Zone E (actions) gap 8px. Row gap 8px between image/info, shipping, services. Tablet+ (≥640px) uses 2-column layout with 200×200px image (DESCOPED). Full slot composition includes image, title, subtitle, pricing, numeric stepper, reviews, action buttons, shipping, services. Status messages and inventory widget are optional toggles.",
};

// ============================================
// SAVED BASKET CARD
// ============================================

function SavedBasketCard({ containerSize = "mobile" }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, width: containerSize === "mobile" ? 375 : 640, fontFamily: tokens.font }}>
      <div style={{ display: "flex", gap: 16 }}>
        <PlaceholderImage size={120} />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <TextBody text="Product Name" size="paragraph" color="label" />
            <BasketCardSubtitle />
            <SelectedChoices />
          </div>
          <BasketPricing
            showProBadge={true}
            showStrikethrough={true}
            showPricePerItem={true}
            showFlashDeal={true}
            showBulkSavings={false}
            showPromoCode={false}
            showPromoBadge={false}
            showQuoteDiscount={false}
            showEmployeeDiscount={false}
          />
        </div>
      </div>
      <Button variation="secondary" size="condensed" label="Add to Cart" fullWidth={true} />
      <div style={{ textAlign: "center" }}>
        <TextAction text="Remove" size="caption" />
      </div>
    </div>
  );
}

SavedBasketCard.SPEC = {
  variants: {
    containerSize: ["mobile", "tablet"],
  },
  states: [],
  slots: {
    image: "120×120px product image (200×200px on tablet+)",
    productName: "Paragraph text",
    subtitle: "Manufacturer + store name",
    selectedChoices: "Variant selections (caption)",
    pricing: "Reduced BasketPricing (customer + strikethrough + per item + flash deal only)",
    addToCartButton: "Secondary button, condensed 32px, full width",
    remove: "Text action link (centered)",
  },
  tokens: ["spacing.500", "spacing.1000", "spacing.2000"],
  primitives: {
    BasketPricing: { toggles: "customer, strikethrough, pricePerItem, flashDeal", note: "Reduced pricing vs active card" },
    BasketCardSubtitle: { note: "Manufacturer + store" },
    TextBody: { note: "Product name (paragraph), choices (caption)" },
    Button: { variation: "secondary", size: "condensed", note: "Add to Cart CTA" },
    TextAction: { size: "caption", note: "Remove link" },
  },
  notes: "Simplified version of BasketCard. Missing: reviews, personalization, numeric stepper, shipping widget, services, inventory, part of set badge, status messages. Pricing is reduced (no bulk savings, promo code, quote, employee discount). Primary action is Add to Cart button (secondary condensed 32px pill, full width). Mobile (≤639px): 2 rows, image 120px. Tablet+ (≥640px): 3 columns, image 200px. Remove link is centered below Add to Cart.",
};

// ============================================
// ORDER SUMMARY
// ============================================

function OrderSummary({
  itemCount = 2,
  showProSavings = false,
  showBulkSavings = false,
  showPromoCode = false,
  promoCodeName = "WeWinTogether",
  showBonusCredits = false,
  showGiftCard = false,
  showEmployeeDiscount = false,
  employeeQuote = "191319414",
  showWayfairRewards = false,
  showLoyaltyBanner = false,
  savingsAmount = "100"
}) {
  const LineItem = ({ label, value, sub, showRemove = false }) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <TextBody text={label} size="paragraph" color="label" />
        <TextBody text={value} size="paragraph" color="label" />
      </div>
      {sub && (
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <TextBody text={sub} size="caption" color="muted" />
          {showRemove && <TextAction text="Remove" size="caption" />}
        </div>
      )}
    </div>
  );

  return (
    <div style={{ width: 343, background: tokens.color.surface.base, padding: "16px 32px", fontFamily: tokens.font, display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <TextHeading text={`Order Summary (${itemCount})`} size="subsection" align="center" />

        {showLoyaltyBanner && (
          <div style={{ background: tokens.color.background.premiumShipping, borderRadius: tokens.radius.medium, padding: "8px 8px", display: "flex", alignItems: "center", gap: 4 }}>
            <span style={{ fontSize: 20 }}>💎</span>
            <span style={{ fontSize: 13, flex: 1, fontFamily: tokens.font }}>
              You'll earn an <span style={{ textDecoration: "underline" }}>estimated</span>{" "}
              <span style={{ fontWeight: tokens.fontWeight.semibold, color: tokens.color.brand.primary }}>$XX.XX</span> in Wayfair Rewards!
            </span>
          </div>
        )}

        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <LineItem label="Item Subtotal (x)" value="$582.97" />
            <LineItem label="Services (x)" value="$14.99" />
            {showProSavings && <LineItem label="Pro Savings" value="-$10.99" />}
            {showBulkSavings && <LineItem label="Bulk Savings" value="-$10.99" />}
            <LineItem label="Delivery" value="FREE" />
            {showPromoCode && <LineItem label="Promo Code" value="-$99.99" sub={promoCodeName} showRemove={true} />}
            {showBonusCredits && <LineItem label="Bonus Credits" value="-$99.99" sub="Remaining $20.00" showRemove={true} />}
            {showGiftCard && <LineItem label="Gift Card **** ADD" value="-$99.99" sub="Remaining $1.00" showRemove={true} />}
            {showEmployeeDiscount && <LineItem label="Employee Discount" value="-$99.99" sub={`Quote (#${employeeQuote})`} showRemove={true} />}
            {showWayfairRewards && <LineItem label="Wayfair Rewards" value="-$99.99" sub="Remaining $0.00" showRemove={true} />}
            <LineItem label="Tax" value="$37.38" />
          </div>

          <Divider />

          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <TextBody text="Total" size="subsection" style="bold" />
            <TextBody text="$635.34" size="subsection" style="bold" />
          </div>

          <div style={{ textAlign: "center", fontSize: 13, padding: 4 }}>
            <span style={{ fontFamily: tokens.font }}>You are saving </span>
            <span style={{ fontFamily: tokens.font, fontWeight: tokens.fontWeight.semibold, color: tokens.color.label.positive }}>${savingsAmount}</span>
            <span style={{ fontFamily: tokens.font }}> on this order!</span>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <Button variation="secondary" size="condensed" label="Apply Gift Card ($1)" fullWidth={true} />
        <Button variation="secondary" size="condensed" label="Add Gift Card/Promo Code" fullWidth={true} />
      </div>
    </div>
  );
}

OrderSummary.SPEC = {
  variants: {
    showProSavings: [true, false],
    showBulkSavings: [true, false],
    showPromoCode: [true, false],
    showBonusCredits: [true, false],
    showGiftCard: [true, false],
    showEmployeeDiscount: [true, false],
    showWayfairRewards: [true, false],
    showLoyaltyBanner: [true, false],
  },
  states: [],
  slots: {
    title: "Subsection Title heading with item count",
    loyaltyBanner: "Optional premium shipping background banner with gem icon",
    lineItems: "Item subtotal, services, savings, delivery, discounts, tax (all with label/value pairs)",
    divider: "1px border.base divider",
    total: "Bold subsection title for total line",
    savingsBanner: "Centered caption with positive amount in green Semi Bold",
    giftCardButton: "Secondary condensed button",
    promoCodeButton: "Secondary condensed button",
  },
  tokens: [
    "spacing.500",
    "spacing.1000",
    "spacing.1500",
    "spacing.2000",
    "color.surface.base",
    "color.background.premiumShipping",
    "color.label.positive",
    "radius.medium",
  ],
  primitives: {
    TextHeading: { size: "subsection", align: "center", note: "Order Summary (count) title" },
    TextBody: { size: "paragraph/caption", note: "Line labels and values" },
    TextAction: { size: "caption", note: "Remove links for discount lines" },
    Divider: { note: "1px separator before total" },
    Button: { variation: "secondary", size: "condensed", note: "Gift card and promo code CTAs" },
  },
  notes: "Width 343px. Padding 16px vertical, 32px horizontal. Title centered Bold 17.5px. Line items 16px paragraph left/right-aligned. Sub-labels 13px caption baseSubtle with optional Remove link. Divider 1px border.base. Total Bold 17.5px space-between. Savings banner caption centered with positive amount in label.positive Semi Bold. Loyalty banner uses background.premiumShipping with 33×34px gem icon. Section gap 16px, line item gap 12px, container gap 12px. Always-visible lines: Item Subtotal, Services, Delivery, Tax, Total, Savings Banner. Optional lines with Remove: Promo Code, Bonus Credits, Gift Card, Employee Discount, Wayfair Rewards.",
};

// ============================================

export {
  BasketCurrency,
  BasketStrikethroughPrice,
  BasketPricePerItem,
  BasketCustomerPrice,
  BasketPromoCode,
  BasketPromoBadge,
  BasketBulkSavingsBadge,
  BasketFlashDeals,
  BasketQuoteDiscount,
  BasketEmployeeDiscount,
  BasketPricing,
  BasketCardSubtitle,
  BasketCard,
  SavedBasketCard,
  OrderSummary,
};
