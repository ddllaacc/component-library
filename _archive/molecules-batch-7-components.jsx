import { useState } from "react";

// ============================================================================
// Homebase Molecules — Batch 7: Shipping Widget + Services List
// Extracted from Figma HB V2 SF App Components (jjLXa6QT9O4FD45VdekQwi)
// ============================================================================

// Load Poppins from Google Fonts (Sofia Pro fallback for prototyping)
const fontLink = document.createElement("link");
fontLink.href = "https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap";
fontLink.rel = "stylesheet";
if (!document.querySelector('link[href*="Poppins"]')) {
  document.head.appendChild(fontLink);
}

// ============================================================================
// DESIGN TOKENS
// ============================================================================
const tokens = {
  color: {
    brand: { primary: "#7B189F", hover: "#893CAA", active: "#5C1277" },
    label: {
      base: "#211E22",
      baseSubtle: "#4D4A4F",
      inverse: "#FFFFFF",
      primary: "#7B189F",
      disabled: "#93939A",
      negative: "#9B1000",
      speedShipping: "#247139",
      premiumShipping: "#7B189F",
    },
    background: {
      base: "#FFFFFF",
      neutralSubtle: "#F5F5F5",
      speedShipping: "#EDF7EC",
      premiumShipping: "#F8F3FA",
      primary: "#7B189F",
      primarySubtle: "#E5D1EC",
      disabled: "#93939A",
    },
    border: {
      base: "#D1D1D6",
      primary: "#7B189F",
      secondaryActive: "#5C1277",
      tertiaryIdle: "#4D4A4F",
      disabled: "#93939A",
    },
    surface: { primarySubtle: "#F8F3FA", neutralSubtle: "#F5F5F5" },
  },
  spacing: { 500: 4, 1000: 8, 1500: 12, 2000: 16, 2500: 20, 3000: 24, 4000: 32 },
  radius: { small: 4, medium: 8, button: 50, round: 9999 },
  font: "'Poppins', -apple-system, BlinkMacSystemFont, sans-serif",
};

// ============================================================================
// ICON PATH DATA
// ============================================================================
const ICONS = {
  shipping: {
    paths: [
      { d: "M 7.62 16.5 C 7.62 17.33 6.95 18 6.12 18 C 5.29 18 4.62 17.33 4.62 16.5 C 4.62 15.67 5.29 15 6.12 15 C 6.95 15 7.62 15.67 7.62 16.5 Z", fill: true, stroke: true },
      { d: "M 19.23 16.5 C 19.23 17.33 18.56 18 17.73 18 C 16.9 18 16.23 17.33 16.23 16.5 C 16.23 15.67 16.9 15 17.73 15 C 18.56 15 19.23 15.67 19.23 16.5 Z", fill: true, stroke: true },
      { d: "M 3 5 L 13 5 L 13 15 L 3 15 L 3 5 Z", stroke: true },
      { d: "M 16.34 7 L 13 7 L 13 15 L 21 15 L 21 11.65 L 16.34 7 Z", stroke: true },
    ],
  },
  protection: {
    paths: [
      { d: "M 14 9.5 L 11.7 13.5 L 10 11.5", stroke: true },
      { d: "M 4 5.5 C 4 10 4 16.5 12.2 20 C 16 18 21 15 20 5 C 16.5 6.5 13.5 4.33 12 3 C 9.5 6 6.5 5.5 4 5.5 Z", stroke: true },
    ],
  },
  installation: {
    paths: [
      { d: "M 6.25 9.45 L 9.45 6.24 L 5.95 2.74 C 5.95 2.74 8.8 1.83 11 3.99 C 13.08 6.01 12.52 8.51 12.52 8.51 L 19.8 15.79 C 20.83 16.82 20.81 18.54 19.68 19.67 C 18.54 20.8 16.82 20.82 15.8 19.8 L 8.51 12.51 C 8.51 12.51 6.03 13.07 3.99 11 C 1.83 8.8 2.74 5.94 2.74 5.94 L 6.25 9.45 Z", stroke: true },
    ],
  },
  check: {
    paths: [{ d: "M 17 7 L 10.45 16.74 L 6 12.2", stroke: true }],
  },
};

// ============================================================================
// PRIMITIVES
// ============================================================================

function HBIcon({ name, size = 24, color = "#211E22", strokeWidth = 1.5 }) {
  const icon = ICONS[name];
  if (!icon) return null;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      {icon.paths.map((p, i) => (
        <path
          key={i}
          d={p.d}
          fill={p.fill ? color : "none"}
          stroke={p.stroke ? color : "none"}
          strokeWidth={p.stroke ? (p.strokeWidth || strokeWidth) : 0}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}

function TextBody({ children, size = "paragraph", color = "label", fontStyle = "regular", alignment = "left", style: overrideStyle }) {
  const sizeMap = {
    paragraph: { fontSize: 16, lineHeight: "24px" },
    caption: { fontSize: 13, lineHeight: "19.5px" },
  };
  const colorMap = {
    label: tokens.color.label.base,
    muted: tokens.color.label.baseSubtle,
    sale: "#990E35",
    error: tokens.color.label.negative,
    success: "#245728",
    white: "#FFFFFF",
    primary: tokens.color.label.primary,
    disabled: tokens.color.label.disabled,
    speedShipping: tokens.color.label.speedShipping,
    premiumShipping: tokens.color.label.premiumShipping,
  };
  const weightMap = { regular: 400, bold: 700, italic: 400 };
  const s = sizeMap[size];
  return (
    <span
      style={{
        fontFamily: tokens.font,
        fontSize: s.fontSize,
        lineHeight: s.lineHeight,
        fontWeight: weightMap[fontStyle],
        fontStyle: fontStyle === "italic" ? "italic" : "normal",
        color: colorMap[color] || tokens.color.label.base,
        textAlign: alignment,
        ...overrideStyle,
      }}
    >
      {children}
    </span>
  );
}

function TextAction({ children, size = "caption", color = "primary", onClick }) {
  const colorMap = { primary: tokens.color.label.primary, label: tokens.color.label.base, disabled: tokens.color.label.disabled };
  const sizeMap = { paragraph: { fontSize: 16, lineHeight: "24px" }, caption: { fontSize: 13, lineHeight: "19.5px" } };
  const s = sizeMap[size];
  return (
    <span
      onClick={onClick}
      style={{
        fontFamily: tokens.font,
        fontSize: s.fontSize,
        lineHeight: s.lineHeight,
        fontWeight: 400,
        color: colorMap[color],
        textDecoration: "underline",
        cursor: "pointer",
        textDecorationSkipInk: "none",
        whiteSpace: "nowrap",
      }}
    >
      {children}
    </span>
  );
}

function MultiSelect({ selected = false, disabled = false, onChange }) {
  const bg = selected ? tokens.color.brand.primary : "transparent";
  const border = selected ? tokens.color.brand.primary : disabled ? tokens.color.border.disabled : tokens.color.border.tertiaryIdle;
  return (
    <div
      onClick={() => !disabled && onChange && onChange(!selected)}
      style={{
        width: 20, height: 20, borderRadius: 2, border: `1.5px solid ${border}`,
        background: bg, display: "flex", alignItems: "center", justifyContent: "center",
        cursor: disabled ? "not-allowed" : "pointer", position: "relative", flexShrink: 0,
      }}
    >
      {selected && (
        <svg width={24} height={24} viewBox="0 0 24 24" fill="none" style={{ position: "absolute", top: -2, left: -2 }}>
          <path d="M 17 7 L 10.45 16.74 L 6 12.2" stroke="#FFFFFF" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </div>
  );
}

function HBButton({ label = "Label", variation = "primary", size = "default", state = "idle", fullWidth = false, onClick }) {
  const h = size === "condensed" ? 40 : 48;
  const isDisabled = state === "disabled";
  let bg, border, textColor;
  switch (variation) {
    case "primary":
      bg = isDisabled ? tokens.color.background.disabled : tokens.color.background.primary;
      border = "none"; textColor = tokens.color.label.inverse; break;
    case "secondary":
      bg = tokens.color.background.base;
      border = `1px solid ${isDisabled ? tokens.color.border.disabled : tokens.color.border.primary}`;
      textColor = isDisabled ? tokens.color.label.disabled : tokens.color.label.primary; break;
    default:
      bg = tokens.color.background.primary; border = "none"; textColor = tokens.color.label.inverse;
  }
  return (
    <div
      onClick={() => !isDisabled && onClick && onClick()}
      style={{
        display: "flex", alignItems: "center", justifyContent: "center", gap: 4,
        height: h, paddingLeft: 32, paddingRight: 32, background: bg, border,
        borderRadius: tokens.radius.button, fontFamily: tokens.font, fontSize: 16,
        lineHeight: "24px", fontWeight: 400, color: textColor,
        cursor: isDisabled ? "not-allowed" : "pointer", whiteSpace: "nowrap",
        width: fullWidth ? "100%" : "auto", boxSizing: "border-box",
      }}
    >
      <span>{label}</span>
    </div>
  );
}

function TextInput({ label = "Zip Code", value = "", placeholder = "", state = "idle", onChange }) {
  const dividerColors = { idle: tokens.color.border.tertiaryIdle, active: tokens.color.brand.active, error: tokens.color.label.negative, disabled: tokens.color.border.disabled };
  const labelColors = { idle: tokens.color.label.baseSubtle, active: tokens.color.label.baseSubtle, error: tokens.color.label.negative, disabled: tokens.color.label.disabled };
  return (
    <div style={{ background: tokens.color.background.base, display: "flex", flexDirection: "column", gap: 4, paddingTop: 4, width: "100%" }}>
      <div style={{ display: "flex", alignItems: "flex-end", width: "100%" }}>
        <div style={{ flex: "1 0 0", display: "flex", flexDirection: "column", fontFamily: tokens.font }}>
          <div style={{ fontSize: 13, lineHeight: "19.5px", color: labelColors[state] }}>{label}</div>
          <input
            type="text"
            value={value}
            placeholder={placeholder}
            onChange={(e) => onChange && onChange(e.target.value)}
            style={{
              height: 24, lineHeight: "24px", fontSize: 16, color: tokens.color.label.base,
              border: "none", outline: "none", fontFamily: tokens.font, background: "transparent",
              padding: 0, width: "100%",
            }}
          />
        </div>
      </div>
      <div style={{ height: 1, width: "100%", background: dividerColors[state] }} />
    </div>
  );
}

// ============================================================================
// MOLECULES
// ============================================================================

// DeliveryPromiseBadgeSpeed
// Node: 14563:15320
function DeliveryPromiseBadgeSpeed({ label = "FREE Fast Delivery" }) {
  return (
    <div style={{ display: "flex", height: 20, overflow: "hidden", flexShrink: 0 }}>
      <div style={{
        background: tokens.color.background.speedShipping,
        display: "flex", alignItems: "center", alignSelf: "stretch",
      }}>
        <div style={{ padding: "0 4px" }}>
          <span style={{
            fontFamily: tokens.font, fontSize: 13, lineHeight: "19.5px",
            fontWeight: 700, color: tokens.color.label.speedShipping, whiteSpace: "nowrap",
          }}>
            {label}
          </span>
        </div>
      </div>
    </div>
  );
}

DeliveryPromiseBadgeSpeed.SPEC = {
  node: "14563:15320",
  name: "DeliveryPromiseBadgeSpeed",
  primitives: ["TextBody (caption/bold)", "background.speedShipping", "label.speedShipping"],
  props: {
    label: { type: "string", default: "FREE Fast Delivery", variants: ["FREE Fast Delivery", "FREE 1-Day Delivery", "FREE 2-Day Delivery", "FREE 3-Day Delivery"] },
  },
  notes: "Indicates fast/expedited shipping. Green communicates speed and positive outcome.",
};

// DeliveryPromiseBadgePremium
// Node: 27473:62322
function DeliveryPromiseBadgePremium({ label = "FREE Full Service Delivery" }) {
  return (
    <div style={{ display: "flex", height: 20, overflow: "hidden", flexShrink: 0 }}>
      <div style={{
        background: tokens.color.background.premiumShipping,
        display: "flex", alignItems: "center", alignSelf: "stretch",
      }}>
        <div style={{ padding: "0 4px" }}>
          <span style={{
            fontFamily: tokens.font, fontSize: 13, lineHeight: "19.5px",
            fontWeight: 700, color: tokens.color.label.premiumShipping, whiteSpace: "nowrap",
          }}>
            {label}
          </span>
        </div>
      </div>
    </div>
  );
}

DeliveryPromiseBadgePremium.SPEC = {
  node: "27473:62322",
  name: "DeliveryPromiseBadgePremium",
  primitives: ["TextBody (caption/bold)", "background.premiumShipping", "label.premiumShipping"],
  props: {
    label: { type: "string", default: "FREE Full Service Delivery", variants: ["FREE Full Service Delivery", "Premium Delivery"] },
  },
  notes: "Indicates premium/white-glove delivery service. Purple aligns with brand's premium tier.",
};

// DeliveryPromiseBadgePlain
// Node: 27477:62019
function DeliveryPromiseBadgePlain({ label = "Free Delivery", size = "paragraph" }) {
  const s = size === "caption" ? { fontSize: 13, lineHeight: "19.5px" } : { fontSize: 16, lineHeight: "24px" };
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
      <div style={{ display: "flex", alignItems: "flex-start" }}>
        <span style={{
          fontFamily: tokens.font, ...s, fontWeight: 400,
          color: tokens.color.label.base, whiteSpace: "nowrap",
        }}>
          {label}
        </span>
      </div>
    </div>
  );
}

DeliveryPromiseBadgePlain.SPEC = {
  node: "27477:62019",
  name: "DeliveryPromiseBadgePlain",
  primitives: ["TextBody (paragraph or caption)", "label.base"],
  props: {
    label: { type: "string", default: "Free Delivery" },
    size: { type: "string", default: "paragraph", options: ["paragraph", "caption"] },
  },
  notes: "Standard/generic delivery promise. No visual emphasis, integrates with body text flow.",
};

// DeliveryPromise
// Node: 1752:71021
function DeliveryPromise({
  shippingSpeed = "Fast Delivery", fast = true, freeFullService = false,
  size = "default",
}) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 4, alignItems: "flex-start" }}>
      {freeFullService && <DeliveryPromiseBadgePremium />}
      {fast && shippingSpeed === "Fast Delivery" && <DeliveryPromiseBadgeSpeed label="FREE Fast Delivery" />}
      {fast && shippingSpeed === "Free 1-Day" && <DeliveryPromiseBadgeSpeed label="FREE 1-Day Delivery" />}
      {fast && shippingSpeed === "Free 2-Day" && <DeliveryPromiseBadgeSpeed label="FREE 2-Day Delivery" />}
      {fast && shippingSpeed === "Free 3-Day" && <DeliveryPromiseBadgeSpeed label="FREE 3-Day Delivery" />}
      {!fast && shippingSpeed === "Free Delivery" && <DeliveryPromiseBadgePlain label="Free Delivery" size={size === "condensed" ? "caption" : "paragraph"} />}
    </div>
  );
}

DeliveryPromise.SPEC = {
  node: "1752:71021",
  name: "DeliveryPromise",
  primitives: ["DeliveryPromiseBadgeSpeed", "DeliveryPromiseBadgePremium", "DeliveryPromiseBadgePlain"],
  composes: ["DeliveryPromiseBadgeSpeed", "DeliveryPromiseBadgePremium", "DeliveryPromiseBadgePlain"],
  props: {
    shippingSpeed: { type: "string", default: "Fast Delivery", options: ["Fast Delivery", "Free 1-Day", "Free 2-Day", "Free 3-Day", "Free Delivery"] },
    fast: { type: "boolean", default: true },
    freeFullService: { type: "boolean", default: false },
    size: { type: "string", default: "default", options: ["default", "condensed"] },
  },
  notes: "Composed row that displays appropriate badge variant based on shipping tier.",
};

// PaidShippingMessage
// Node: 1752:71032
function PaidShippingMessage({ message = "Orders over $35 ship free", size = "paragraph" }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", width: 255 }}>
      <TextBody size={size} color="label" style={{ flex: "1 0 0", minWidth: 0 }}>
        {message}
      </TextBody>
    </div>
  );
}

PaidShippingMessage.SPEC = {
  node: "1752:71032",
  name: "PaidShippingMessage",
  primitives: ["TextBody (paragraph or caption)"],
  props: {
    message: { type: "string", default: "Orders over $35 ship free" },
    size: { type: "string", default: "paragraph", options: ["paragraph", "caption"] },
  },
  notes: "Displays free shipping threshold messaging.",
};

// DeliveryMethod
// Node: 1752:71039
function DeliveryMethod({ method = "Outside Your Front Door", size = "paragraph" }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", width: 255 }}>
      <TextBody size={size} color="label" style={{ flex: "1 0 0", minWidth: 0 }}>
        {method}
      </TextBody>
    </div>
  );
}

DeliveryMethod.SPEC = {
  node: "1752:71039",
  name: "DeliveryMethod",
  primitives: ["TextBody (paragraph or caption)"],
  props: {
    method: { type: "string", default: "Outside Your Front Door" },
    size: { type: "string", default: "paragraph", options: ["paragraph", "caption"] },
  },
  notes: "Displays delivery placement method.",
};

// ScheduledDeliveryInCheckout
// Node: 17071:12475
function ScheduledDeliveryInCheckout({ size = "paragraph" }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", width: 255 }}>
      <TextBody size={size === "condensed" ? "caption" : "paragraph"} color="label" style={{ flex: "1 0 0", minWidth: 0 }}>
        Or choose a date at checkout
      </TextBody>
    </div>
  );
}

ScheduledDeliveryInCheckout.SPEC = {
  node: "17071:12475",
  name: "ScheduledDeliveryInCheckout",
  primitives: ["TextBody"],
  props: {
    size: { type: "string", default: "paragraph", options: ["paragraph", "condensed"] },
  },
  notes: "Fixed label for scheduled delivery option.",
};

// EstArrival
// Node: 1752:71044
function EstArrival({ date = "Tue. Mar 14", size = "paragraph" }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", flexShrink: 0 }}>
      <TextBody size={size} color="label">
        Get it by {date}
      </TextBody>
    </div>
  );
}

EstArrival.SPEC = {
  node: "1752:71044",
  name: "EstArrival",
  primitives: ["TextBody"],
  props: {
    date: { type: "string", default: "Tue. Mar 14" },
    size: { type: "string", default: "paragraph", options: ["paragraph", "caption"] },
  },
  notes: "Displays estimated arrival date.",
};

// ZipCode
// Node: 1752:71049
function ZipCode({ location = "Beverly Hills", zipCode = "90210", size = "paragraph" }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", flexShrink: 0 }}>
      <TextBody size={size} color="label">
        to {location} - {zipCode}
      </TextBody>
    </div>
  );
}

ZipCode.SPEC = {
  node: "1752:71049",
  name: "ZipCode",
  primitives: ["TextBody"],
  props: {
    location: { type: "string", default: "Beverly Hills" },
    zipCode: { type: "string", default: "90210" },
    size: { type: "string", default: "paragraph", options: ["paragraph", "caption"] },
  },
  notes: "Displays delivery location and zip code.",
};

// ZipCodeUpdateButton
// Node: 5504:327
function ZipCodeUpdateButton({ onClick }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
      <div style={{ width: 132 }}>
        <HBButton label="Update" variation="primary" onClick={onClick} fullWidth />
      </div>
    </div>
  );
}

ZipCodeUpdateButton.SPEC = {
  node: "5504:327",
  name: "ZipCodeUpdateButton",
  primitives: ["HBButton (primary)"],
  composes: ["HBButton"],
  props: {
    onClick: { type: "function" },
  },
  notes: "Fixed width (132px) primary CTA for zip code update.",
};

// ZipCodeInput
// Node: 3232:341373
function ZipCodeInput({ zipValue = "", onZipChange, onUpdate, inputState = "active" }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "flex-start", width: 255 }}>
      <TextInput label="Zip Code" value={zipValue} state={inputState} onChange={onZipChange} />
      <ZipCodeUpdateButton onClick={onUpdate} />
    </div>
  );
}

ZipCodeInput.SPEC = {
  node: "3232:341373",
  name: "ZipCodeInput",
  primitives: ["TextInput", "ZipCodeUpdateButton"],
  composes: ["TextInput", "ZipCodeUpdateButton"],
  props: {
    zipValue: { type: "string", default: "" },
    onZipChange: { type: "function" },
    onUpdate: { type: "function" },
    inputState: { type: "string", default: "active", options: ["idle", "active", "error", "disabled"] },
  },
  notes: "Composes TextInput + ZipCodeUpdateButton with 8px gap.",
};

// EstArrivalZip
// Node: 8521:2321
function EstArrivalZip({
  date = "Tue. Mar 14", location = "Beverly Hills", zipCode = "90210",
  urgencyMsg = "(Order within 2 hrs 15 mins)", density = "default",
  showZipInput = true, zipValue = "", onZipChange, onUpdate,
}) {
  const size = density === "condensed" ? "caption" : "paragraph";
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "flex-start", width: 255 }}>
      <div style={{
        display: "flex", flexDirection: "column",
        gap: density === "condensed" ? 0 : 2,
        alignItems: "flex-start", width: "100%",
      }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0px 4px", alignItems: "flex-start", width: "100%" }}>
          <EstArrival date={date} size={size} />
          <ZipCode location={location} zipCode={zipCode} size={size} />
        </div>
        <ScheduledDeliveryInCheckout size={density} />
        {urgencyMsg && (
          <div style={{ display: "flex", alignItems: "flex-start", width: "100%" }}>
            <TextBody size={size} color="label" style={{ flex: "1 0 0", minWidth: 0 }}>
              {urgencyMsg}
            </TextBody>
          </div>
        )}
      </div>
      {showZipInput && (
        <ZipCodeInput zipValue={zipValue} onZipChange={onZipChange} onUpdate={onUpdate} inputState="active" />
      )}
    </div>
  );
}

EstArrivalZip.SPEC = {
  node: "8521:2321",
  name: "EstArrivalZip",
  primitives: ["EstArrival", "ZipCode", "ZipCodeUpdateButton", "ZipCodeInput", "ScheduledDeliveryInCheckout"],
  composes: ["EstArrival", "ZipCode", "ZipCodeUpdateButton", "ZipCodeInput", "ScheduledDeliveryInCheckout"],
  props: {
    date: { type: "string", default: "Tue. Mar 14" },
    location: { type: "string", default: "Beverly Hills" },
    zipCode: { type: "string", default: "90210" },
    urgencyMsg: { type: "string", default: "(Order within 2 hrs 15 mins)" },
    density: { type: "string", default: "default", options: ["default", "condensed"] },
    showZipInput: { type: "boolean", default: true },
    zipValue: { type: "string", default: "" },
    onZipChange: { type: "function" },
    onUpdate: { type: "function" },
  },
  notes: "Composes: EstArrival + ZipCode + ZipCodeUpdateButton + ZipCodeInput + ScheduledDeliveryInCheckout. Gap between text lines: 2px (default) or 0px (condensed).",
};

// ShippingWidget
// Node: 8500:224
function ShippingWidget({
  density = "default", showErrorMsg = false,
  showDeliveryPromise = true, showPaidMsg = true, showDeliveryMethod = true, showEstArrival = true,
  shippingSpeed = "Fast Delivery", fast = true, freeFullService = false,
  paidMsg = "Orders over $35 ship free", deliveryMethod = "Outside Your Front Door",
  date = "Tue. Mar 14", location = "Beverly Hills", zipCode = "90210",
  urgencyMsg = "(Order within 2 hrs 15 mins)", showZipInput = true,
  errorMsg = "This item can't be shipped to your postal code. Please update or continue shopping for other items.",
  zipValue, onZipChange, onUpdate,
}) {
  const size = density === "condensed" ? "caption" : "paragraph";
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 2, alignItems: "flex-start" }}>
      {showDeliveryPromise && (
        <DeliveryPromise shippingSpeed={shippingSpeed} fast={fast} freeFullService={freeFullService} size={density} />
      )}
      {showPaidMsg && <PaidShippingMessage message={paidMsg} size={size} />}
      {showDeliveryMethod && <DeliveryMethod method={deliveryMethod} size={size} />}
      {showEstArrival && (
        <EstArrivalZip
          date={date} location={location} zipCode={zipCode}
          urgencyMsg={urgencyMsg} density={density} showZipInput={showZipInput}
          zipValue={zipValue} onZipChange={onZipChange} onUpdate={onUpdate}
        />
      )}
      {showErrorMsg && (
        <div style={{ display: "flex", alignItems: "flex-start", width: "100%" }}>
          <TextBody size={size} color="error" style={{ flex: "1 0 0", minWidth: 0 }}>
            {errorMsg}
          </TextBody>
        </div>
      )}
    </div>
  );
}

ShippingWidget.SPEC = {
  node: "8500:224",
  name: "ShippingWidget",
  primitives: ["DeliveryPromise", "PaidShippingMessage", "DeliveryMethod", "EstArrivalZip"],
  composes: ["DeliveryPromise", "PaidShippingMessage", "DeliveryMethod", "EstArrivalZip"],
  props: {
    density: { type: "string", default: "default", options: ["default", "condensed"] },
    showErrorMsg: { type: "boolean", default: false },
    showDeliveryPromise: { type: "boolean", default: true },
    showPaidMsg: { type: "boolean", default: true },
    showDeliveryMethod: { type: "boolean", default: true },
    showEstArrival: { type: "boolean", default: true },
    shippingSpeed: { type: "string", default: "Fast Delivery" },
    fast: { type: "boolean", default: true },
    freeFullService: { type: "boolean", default: false },
    paidMsg: { type: "string", default: "Orders over $35 ship free" },
    deliveryMethod: { type: "string", default: "Outside Your Front Door" },
    date: { type: "string", default: "Tue. Mar 14" },
    location: { type: "string", default: "Beverly Hills" },
    zipCode: { type: "string", default: "90210" },
    urgencyMsg: { type: "string", default: "(Order within 2 hrs 15 mins)" },
    showZipInput: { type: "boolean", default: true },
    errorMsg: { type: "string", default: "This item can't be shipped to your postal code. Please update or continue shopping for other items." },
    zipValue: { type: "string" },
    onZipChange: { type: "function" },
    onUpdate: { type: "function" },
  },
  notes: `Most deeply nested molecule in the system. Full composition tree:

ShippingWidget
├── DeliveryPromise
│   └── DeliveryPromiseBadge (Speed | Premium | Plain)
├── DeliveryMethod
├── PaidShippingMessage
└── EstArrivalZip
    ├── EstArrival
    ├── ZipCode
    ├── ZipCodeUpdateButton
    ├── ZipCodeInput
    └── ScheduledDeliveryInCheckout

Gap between slots: 2px. Density controls font size throughout.`,
};

// SERVICE_OPTIONS
const SERVICE_OPTIONS = [
  { id: "5yr", label: "5 Year Protection Plan", price: "$56.99" },
  { id: "3yr", label: "3 Year Protection Plan", price: "$46.99" },
  { id: "10yr", label: "10 Year Protection Plan", price: "$99.99" },
  { id: "assembly", label: "Professional Assembly", price: "$95.99" },
  { id: "installation", label: "Professional Installation", price: "$99.99" },
  { id: "installParts", label: "Installation & Parts", price: "$99.99" },
  { id: "parts", label: "Required Parts", price: "$19.99" },
  { id: "haulAway", label: "Haul Away", price: "$39.99" },
  { id: "moveRoom", label: "Move to Another Room", price: "$34.99" },
];

function getServiceIcon(service) {
  if (service.includes("Protection")) return "protection";
  if (service.includes("Assembly") || service.includes("Installation") || service.includes("Parts")) return "installation";
  return "shipping";
}

// AddOnService
// Node: 26436:6539
function AddOnService({ service, selected = false, onToggle, onDetails }) {
  const iconName = getServiceIcon(service.label);
  return (
    <div style={{
      background: tokens.color.surface.neutralSubtle,
      display: "flex", flexDirection: "column", height: 48,
      alignItems: "flex-start", padding: 12, borderRadius: tokens.radius.medium,
      width: "100%", boxSizing: "border-box",
    }}>
      <div style={{
        display: "flex", flex: "1 0 0", alignItems: "center",
        justifyContent: "space-between", width: "100%",
      }}>
        <div style={{ display: "flex", gap: 4, alignItems: "center", flexShrink: 0 }}>
          <MultiSelect selected={selected} onChange={() => onToggle && onToggle(service.id)} />
          <div style={{ display: "flex", gap: 2, alignItems: "center" }}>
            <HBIcon name={iconName} size={24} color={tokens.color.label.base} />
            <TextBody size="caption" color="label">
              {service.label} - {service.price}
            </TextBody>
          </div>
        </div>
        <TextAction size="caption" color="primary" onClick={() => onDetails && onDetails(service.id)}>
          Details
        </TextAction>
      </div>
    </div>
  );
}

AddOnService.SPEC = {
  node: "26436:6539",
  name: "AddOnService",
  primitives: ["MultiSelect", "HBIcon", "TextBody (caption)", "TextAction (caption)"],
  composes: ["MultiSelect", "HBIcon", "TextBody", "TextAction"],
  props: {
    service: { type: "object", default: SERVICE_OPTIONS[0], description: "Service object with id, label, price" },
    selected: { type: "boolean", default: false },
    onToggle: { type: "function", description: "Callback with service.id" },
    onDetails: { type: "function", description: "Callback with service.id" },
  },
  notes: "Layout: bg=#F5F5F5, radius=8px, padding=12px, height=48px. Icon is dynamically mapped based on service type.",
};

// ServicesList
// Node: 26436:6599
function ServicesList({ services = SERVICE_OPTIONS.slice(0, 2), selectedIds = [], onToggle, onDetails }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "flex-start", width: 343 }}>
      {services.map((svc) => (
        <AddOnService
          key={svc.id}
          service={svc}
          selected={selectedIds.includes(svc.id)}
          onToggle={onToggle}
          onDetails={onDetails}
        />
      ))}
    </div>
  );
}

ServicesList.SPEC = {
  node: "26436:6599",
  name: "ServicesList",
  primitives: ["AddOnService"],
  composes: ["AddOnService"],
  props: {
    services: { type: "array", default: "SERVICE_OPTIONS.slice(0, 2)", description: "Array of service objects" },
    selectedIds: { type: "array", default: [], description: "Array of selected service IDs" },
    onToggle: { type: "function", description: "Callback with service ID" },
    onDetails: { type: "function", description: "Callback with service ID" },
  },
  notes: "Composes: AddOnService × N. Column layout, gap 8px, width 343px.",
};

// ============================================================================
// EXPORTS
// ============================================================================

export {
  // Badge components
  DeliveryPromiseBadgeSpeed,
  DeliveryPromiseBadgePremium,
  DeliveryPromiseBadgePlain,
  DeliveryPromise,

  // Shipping info components
  PaidShippingMessage,
  DeliveryMethod,
  EstArrival,
  ZipCode,
  ZipCodeUpdateButton,
  ScheduledDeliveryInCheckout,
  ZipCodeInput,
  EstArrivalZip,

  // Root shipping widget
  ShippingWidget,

  // Service components
  AddOnService,
  ServicesList,
  SERVICE_OPTIONS,
};

// ============================================================================
// DEMO / LIBRARY VIEW
// ============================================================================

function SectionTitle({ children }) {
  return (
    <h2 style={{ fontSize: 20, fontWeight: 700, fontFamily: tokens.font, color: tokens.color.label.base, margin: "0 0 16px 0" }}>
      {children}
    </h2>
  );
}

function ComponentDemo() {
  const [selectedServices, setSelectedServices] = useState([]);
  const [zipValue, setZipValue] = useState("");

  const handleToggleService = (serviceId) => {
    setSelectedServices(prev =>
      prev.includes(serviceId)
        ? prev.filter(id => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  return (
    <div style={{ padding: 40, fontFamily: tokens.font, background: "#FAFAFA", minHeight: "100vh" }}>
      <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 40 }}>Batch 7: Shipping Widget + Services</h1>

      <SectionTitle>Delivery Promise Badges</SectionTitle>
      <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 40 }}>
        <DeliveryPromiseBadgeSpeed />
        <DeliveryPromiseBadgePremium />
        <DeliveryPromiseBadgePlain />
      </div>

      <SectionTitle>Shipping Widget (Default Density)</SectionTitle>
      <div style={{ marginBottom: 40 }}>
        <ShippingWidget
          zipValue={zipValue}
          onZipChange={setZipValue}
          onUpdate={() => console.log("Update zip:", zipValue)}
        />
      </div>

      <SectionTitle>Shipping Widget (Condensed Density)</SectionTitle>
      <div style={{ marginBottom: 40 }}>
        <ShippingWidget
          density="condensed"
          showZipInput={false}
        />
      </div>

      <SectionTitle>Services List</SectionTitle>
      <ServicesList
        services={SERVICE_OPTIONS.slice(0, 4)}
        selectedIds={selectedServices}
        onToggle={handleToggleService}
        onDetails={(id) => console.log("Details for:", id)}
      />
    </div>
  );
}

export default ComponentDemo;
