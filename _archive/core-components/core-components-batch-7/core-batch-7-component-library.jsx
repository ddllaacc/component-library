import { useState, useEffect } from "react";

// ============================================================================
// Homebase Core Components — Batch 7: Shipping Widget + Services List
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
// ICON PATH DATA (from homebase-icons.js)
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
  location: {
    paths: [
      { d: "M 5 9.86 C 5 6.07 8.13 3 12 3 C 15.87 3 19 6.07 19 9.86 C 19 13.65 12 21 12 21 C 12 21 5 13.64 5 9.86 Z", stroke: true },
      { d: "M 12 12 C 13.1 12 14 11.1 14 10 C 14 8.9 13.1 8 12 8 C 10.9 8 10 8.9 10 10 C 10 11.1 10.9 12 12 12 Z", stroke: true },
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
  timer: {
    paths: [
      { d: "M 11.5 8 L 11.5 12.5 L 16 12.5", stroke: true },
      { d: "M 21 12 C 21 16.97 16.97 21 12 21 C 7.03 21 3 16.97 3 12 C 3 7.03 7.03 3 12 3 C 16.97 3 21 7.03 21 12 Z", stroke: true },
    ],
  },
};

// ============================================================================
// PRIMITIVE: Icon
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

// ============================================================================
// PRIMITIVE: Text Body (from component-contract.md §2.6)
// Primitives used: Sofia Pro font, label color tokens, font-size tokens
// ============================================================================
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

// ============================================================================
// PRIMITIVE: Text Action / Link (from component-contract.md §2.36)
// Primitives used: Sofia Pro font, label.primary color, underline decoration
// ============================================================================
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

// ============================================================================
// PRIMITIVE: Multi Select / Checkbox (from component-contract.md §2.17)
// Primitives used: brand.core.primary fill, border.tertiaryIdle, radius small
// ============================================================================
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

// ============================================================================
// PRIMITIVE: Button (from component-contract.md — Button pre-existing)
// Primitives used: brand.core.primary bg, label.inverse text, radius button
// ============================================================================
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

// ============================================================================
// PRIMITIVE: Text Input (from component-contract.md §2.19)
// Primitives used: label.baseSubtle float label, border.secondaryActive divider
// Props locked: state controls divider color + label color
// ============================================================================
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
// MOLECULE: Delivery Promise Badge — Type Speed
// Node: 14563-15320 (Delivery Promise Badge Type Speed)
// Primitives: TextBody (caption/bold), background.speedShipping, label.speedShipping
// Props locked: bg = #EDF7EC, text = #247139, font = bold 13/19.5
// ============================================================================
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

// ============================================================================
// MOLECULE: Delivery Promise Badge — Type Premium
// Node: 27473-62322 (Delivery Promise Badge Type Premium)
// Primitives: TextBody (caption/bold), background.premiumShipping, label.premiumShipping
// Props locked: bg = #F8F3FA, text = #7B189F, font = bold 13/19.5
// ============================================================================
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

// ============================================================================
// MOLECULE: Delivery Promise Badge — Type Plain
// Node: 27477-62019 (Delivery Promise Badge Type Plain)
// Primitives: TextBody (paragraph or caption), label.base
// Props locked: bg = transparent/none, text = #211E22, font = regular
// ============================================================================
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

// ============================================================================
// MOLECULE: Delivery Promise (composed row)
// Node: 1752-71021
// Composes: DeliveryPromiseBadgeSpeed, DeliveryPromiseBadgePremium, DeliveryPromiseBadgePlain
// Props: shippingSpeed, fast, freeFullService, size
// ============================================================================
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

// ============================================================================
// MOLECULE: Paid Shipping Message
// Node: 1752-71032
// Primitives: TextBody (paragraph or caption)
// Props locked: text color = label.base
// ============================================================================
function PaidShippingMessage({ message = "Orders over $35 ship free", size = "paragraph" }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", width: 255 }}>
      <TextBody size={size} color="label" style={{ flex: "1 0 0", minWidth: 0 }}>
        {message}
      </TextBody>
    </div>
  );
}

// ============================================================================
// MOLECULE: Delivery Method
// Node: 1752-71039
// Primitives: TextBody (paragraph or caption)
// Props locked: text color = label.base
// ============================================================================
function DeliveryMethod({ method = "Outside Your Front Door", size = "paragraph" }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", width: 255 }}>
      <TextBody size={size} color="label" style={{ flex: "1 0 0", minWidth: 0 }}>
        {method}
      </TextBody>
    </div>
  );
}

// ============================================================================
// MOLECULE: Scheduled Delivery in Checkout
// Node: 17071-12475
// Primitives: TextBody
// ============================================================================
function ScheduledDeliveryInCheckout({ size = "paragraph" }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", width: 255 }}>
      <TextBody size={size === "condensed" ? "caption" : "paragraph"} color="label" style={{ flex: "1 0 0", minWidth: 0 }}>
        Or choose a date at checkout
      </TextBody>
    </div>
  );
}

// ============================================================================
// MOLECULE: Est Arrival
// Node: 1752-71044
// Primitives: TextBody
// ============================================================================
function EstArrival({ date = "Tue. Mar 14", size = "paragraph" }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", flexShrink: 0 }}>
      <TextBody size={size} color="label">
        Get it by {date}
      </TextBody>
    </div>
  );
}

// ============================================================================
// MOLECULE: Zip Code Display
// Node: 1752-71049
// Primitives: TextBody
// ============================================================================
function ZipCodeDisplay({ location = "Beverly Hills", zipCode = "90210", size = "paragraph" }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", flexShrink: 0 }}>
      <TextBody size={size} color="label">
        to {location} - {zipCode}
      </TextBody>
    </div>
  );
}

// ============================================================================
// MOLECULE: Zip Code Update Button
// Node: 5504-327
// Composes: HBButton (primary, default size, "Update" label)
// Props locked: variation=primary, label="Update", width=132
// ============================================================================
function ZipCodeUpdateButton({ onClick }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
      <div style={{ width: 132 }}>
        <HBButton label="Update" variation="primary" onClick={onClick} fullWidth />
      </div>
    </div>
  );
}

// ============================================================================
// MOLECULE: Zip Code Input Section
// Node: 3232-341373
// Composes: TextInput (state=active, label="Zip Code"), ZipCodeUpdateButton
// Gap: 8px between input and button
// ============================================================================
function ZipCodeInputSection({ zipValue = "", onZipChange, onUpdate, inputState = "active" }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "flex-start", width: 255 }}>
      <TextInput label="Zip Code" value={zipValue} state={inputState} onChange={onZipChange} />
      <ZipCodeUpdateButton onClick={onUpdate} />
    </div>
  );
}

// ============================================================================
// MOLECULE: Est Arrival + Zip (composed section)
// Node: 8521-2321
// Composes: EstArrival, ZipCodeDisplay, ScheduledDeliveryInCheckout, ZipCodeInputSection
// Layout: Column, gap 8px. Text block has gap 2px (default) or 0 (condensed)
// ============================================================================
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
          <ZipCodeDisplay location={location} zipCode={zipCode} size={size} />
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
        <ZipCodeInputSection zipValue={zipValue} onZipChange={onZipChange} onUpdate={onUpdate} inputState="active" />
      )}
    </div>
  );
}

// ============================================================================
// MOLECULE: Shipping Widget (root)
// Node: 8500-224
// Composes: DeliveryPromise (slot1), PaidShippingMessage (slot2),
//           DeliveryMethod (slot3), EstArrivalZip (slot4), Error Msg
// Props: density (Default | Condensed), showErrorMsg, slot1-4 visibility
// Layout: Column, gap 2px
// ============================================================================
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

// ============================================================================
// SERVICE ICON MAP — maps service categories to icon names
// ============================================================================
const SERVICE_ICON_MAP = {
  protection: "protection",
  assembly: "installation",
  installation: "installation",
  parts: "installation",
  haulAway: "shipping",
  moveRoom: "shipping",
};

function getServiceIcon(service) {
  if (service.includes("Protection")) return "protection";
  if (service.includes("Assembly") || service.includes("Installation") || service.includes("Parts")) return "installation";
  return "shipping";
}

// ============================================================================
// MOLECULE: Add-On Service
// Node: 26436-6539
// Composes: MultiSelect, HBIcon, TextBody (caption), TextAction (caption)
// Layout: bg=#F5F5F5, radius=8, padding=12, height=48, width=343
// Props: service (enum), state (Default | Attached)
// ============================================================================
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

// ============================================================================
// MOLECULE: Services List (composed)
// Node: 26436-6599
// Composes: AddOnService × N
// Layout: Column, gap 8px, width 343
// ============================================================================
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

// ============================================================================
// LIBRARY VIEW — Interactive component showcase
// ============================================================================

function SectionTitle({ children }) {
  return (
    <h2 style={{ fontSize: 20, fontWeight: 700, fontFamily: tokens.font, color: tokens.color.label.base, margin: "0 0 16px 0" }}>
      {children}
    </h2>
  );
}

function SubSectionTitle({ children }) {
  return (
    <h3 style={{
      fontSize: 13, fontWeight: 600, color: tokens.color.label.disabled,
      textTransform: "uppercase", letterSpacing: "0.05em", margin: "0 0 12px 0",
      fontFamily: tokens.font,
    }}>
      {children}
    </h3>
  );
}

function Card({ children, style: s }) {
  return (
    <div style={{
      background: "#FFFFFF", borderRadius: 16,
      border: `1px solid ${tokens.color.border.tertiaryIdle}15`,
      padding: 24, ...s,
    }}>
      {children}
    </div>
  );
}

function DemoFrame({ label, children, bg, width }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      {label && (
        <span style={{ fontSize: 11, fontWeight: 600, color: tokens.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em", fontFamily: tokens.font }}>
          {label}
        </span>
      )}
      <div style={{
        background: bg || "#FAFAFA",
        borderRadius: 12, padding: 20, border: "1px solid #F0F0F0",
        width: width || "auto", boxSizing: "border-box",
      }}>
        {children}
      </div>
    </div>
  );
}

export default function Batch7Library() {
  const [density, setDensity] = useState("default");
  const [showZipInput, setShowZipInput] = useState(true);
  const [showError, setShowError] = useState(false);
  const [zipValue, setZipValue] = useState("");
  const [selectedServices, setSelectedServices] = useState([]);
  const [serviceSet, setServiceSet] = useState("protection");

  const toggleService = (id) => {
    setSelectedServices((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  };

  const serviceSetMap = {
    protection: SERVICE_OPTIONS.filter((s) => s.id.includes("yr")),
    installation: SERVICE_OPTIONS.filter((s) => ["assembly", "installation", "installParts", "parts"].includes(s.id)),
    logistics: SERVICE_OPTIONS.filter((s) => ["haulAway", "moveRoom"].includes(s.id)),
    all: SERVICE_OPTIONS,
  };

  return (
    <div style={{
      fontFamily: tokens.font,
      background: "#FAFAFA",
      minHeight: "100vh",
      padding: 40,
      color: tokens.color.label.base,
    }}>
      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        input::placeholder { color: #93939A; }
      `}</style>

      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* ── Header ── */}
        <div style={{ marginBottom: 40 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
            <span style={{ fontSize: 14, color: tokens.color.label.baseSubtle }}>Homebase App v2.1.0</span>
            <span style={{
              fontSize: 11, background: tokens.color.surface.primarySubtle,
              color: tokens.color.brand.primary, padding: "2px 8px",
              borderRadius: 9999, fontWeight: 600,
            }}>
              Batch 7
            </span>
          </div>
          <h1 style={{ fontSize: 32, fontWeight: 700, lineHeight: 1.2, marginBottom: 8, fontFamily: tokens.font }}>
            Shipping Widget + Services List
          </h1>
          <p style={{ fontSize: 14, color: tokens.color.label.baseSubtle, lineHeight: 1.5, maxWidth: 700 }}>
            Shipping information display for PDP and Cart. Includes delivery promise badges (Speed, Premium, Plain),
            estimated arrival with zip code input, and add-on services with checkbox selection.
          </p>
        </div>

        {/* ══════════════════════════════════════════════════════════════════ */}
        {/* SHIPPING WIDGET */}
        {/* ══════════════════════════════════════════════════════════════════ */}

        <SectionTitle>Shipping Widget</SectionTitle>

        {/* Controls */}
        <div style={{
          display: "flex", gap: 16, marginBottom: 24, padding: 16,
          background: "#FFFFFF", borderRadius: 12,
          border: `1px solid ${tokens.color.border.tertiaryIdle}20`, flexWrap: "wrap",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: tokens.color.label.baseSubtle }}>Density</span>
            {["default", "condensed"].map((d) => (
              <button key={d} onClick={() => setDensity(d)} style={{
                padding: "6px 14px", borderRadius: 9999, border: "none",
                fontSize: 13, fontWeight: 500, fontFamily: tokens.font, cursor: "pointer",
                background: density === d ? tokens.color.brand.primary : "#F5F5F5",
                color: density === d ? "#FFFFFF" : tokens.color.label.base,
                transition: "all 0.15s ease",
              }}>
                {d.charAt(0).toUpperCase() + d.slice(1)}
              </button>
            ))}
          </div>
          <div style={{ width: 1, background: "#E5E5E5" }} />
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: tokens.color.label.baseSubtle }}>Zip Input</span>
            <button onClick={() => setShowZipInput(!showZipInput)} style={{
              padding: "6px 14px", borderRadius: 9999, border: "none",
              fontSize: 13, fontWeight: 500, fontFamily: tokens.font, cursor: "pointer",
              background: showZipInput ? tokens.color.brand.primary : "#F5F5F5",
              color: showZipInput ? "#FFFFFF" : tokens.color.label.base,
            }}>
              {showZipInput ? "Visible" : "Hidden"}
            </button>
          </div>
          <div style={{ width: 1, background: "#E5E5E5" }} />
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: tokens.color.label.baseSubtle }}>Error</span>
            <button onClick={() => setShowError(!showError)} style={{
              padding: "6px 14px", borderRadius: 9999, border: "none",
              fontSize: 13, fontWeight: 500, fontFamily: tokens.font, cursor: "pointer",
              background: showError ? tokens.color.label.negative : "#F5F5F5",
              color: showError ? "#FFFFFF" : tokens.color.label.base,
            }}>
              {showError ? "Showing" : "Hidden"}
            </button>
          </div>
        </div>

        {/* Default vs Condensed side by side */}
        <Card style={{ marginBottom: 32 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
            <DemoFrame label={`${density === "default" ? "● " : ""}Default Density`} width={310}>
              <ShippingWidget
                density="default" showErrorMsg={showError}
                showZipInput={showZipInput} zipValue={zipValue}
                onZipChange={setZipValue} onUpdate={() => alert("Zip updated: " + zipValue)}
              />
            </DemoFrame>
            <DemoFrame label={`${density === "condensed" ? "● " : ""}Condensed Density`} width={310}>
              <ShippingWidget
                density="condensed" showErrorMsg={showError}
                showZipInput={showZipInput} zipValue={zipValue}
                onZipChange={setZipValue} onUpdate={() => alert("Zip updated: " + zipValue)}
              />
            </DemoFrame>
          </div>
        </Card>

        {/* ── Delivery Promise Badges ── */}
        <SectionTitle>Delivery Promise Badges</SectionTitle>
        <Card style={{ marginBottom: 32 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            <DemoFrame label="Type: Speed">
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <DeliveryPromiseBadgeSpeed label="FREE Fast Delivery" />
                <DeliveryPromiseBadgeSpeed label="FREE 1-Day Delivery" />
                <DeliveryPromiseBadgeSpeed label="FREE 2-Day Delivery" />
                <DeliveryPromiseBadgeSpeed label="FREE 3-Day Delivery" />
              </div>
            </DemoFrame>
            <DemoFrame label="Type: Premium">
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <DeliveryPromiseBadgePremium label="FREE Full Service Delivery" />
                <DeliveryPromiseBadgePremium label="Premium Delivery" />
              </div>
            </DemoFrame>
            <DemoFrame label="Type: Plain">
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <DeliveryPromiseBadgePlain label="Free Delivery" size="paragraph" />
                <DeliveryPromiseBadgePlain label="Free Delivery" size="caption" />
              </div>
            </DemoFrame>
          </div>

          {/* Badge Specs */}
          <div style={{ marginTop: 24, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
            {[
              { type: "Speed", bg: "#EDF7EC", text: "#247139", semantic: "Indicates fast/expedited shipping options. Green communicates speed and eco/positive." },
              { type: "Premium", bg: "#F8F3FA", text: "#7B189F", semantic: "Indicates premium/white-glove delivery. Purple aligns with brand's premium tier." },
              { type: "Plain", bg: "transparent", text: "#211E22", semantic: "Standard delivery promise. No background color, blends with body text flow." },
            ].map((b) => (
              <div key={b.type} style={{ fontSize: 12, lineHeight: 1.6, color: tokens.color.label.baseSubtle }}>
                <div style={{ fontWeight: 600, color: tokens.color.label.base, marginBottom: 4 }}>{b.type}</div>
                <div>BG: <code style={{ fontSize: 11, background: "#F5F5F5", padding: "1px 4px", borderRadius: 3 }}>{b.bg}</code></div>
                <div>Text: <code style={{ fontSize: 11, background: "#F5F5F5", padding: "1px 4px", borderRadius: 3 }}>{b.text}</code></div>
                <div style={{ marginTop: 4 }}>{b.semantic}</div>
              </div>
            ))}
          </div>
        </Card>

        {/* ── Shipping Widget Sub-components ── */}
        <SectionTitle>Sub-Components</SectionTitle>
        <Card style={{ marginBottom: 32 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
            <DemoFrame label="Paid Shipping Message">
              <PaidShippingMessage />
            </DemoFrame>
            <DemoFrame label="Delivery Method">
              <DeliveryMethod />
            </DemoFrame>
            <DemoFrame label="Est Arrival + Zip Code">
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0 4px" }}>
                <EstArrival />
                <ZipCodeDisplay />
              </div>
            </DemoFrame>
            <DemoFrame label="Scheduled Delivery in Checkout">
              <ScheduledDeliveryInCheckout />
            </DemoFrame>
            <DemoFrame label="Zip Code Input (Active State)">
              <div style={{ width: 255 }}>
                <ZipCodeInputSection zipValue="90210" onZipChange={() => {}} onUpdate={() => {}} />
              </div>
            </DemoFrame>
            <DemoFrame label="Zip Code Update Button">
              <ZipCodeUpdateButton />
            </DemoFrame>
          </div>
        </Card>

        {/* ── Shipping Widget Composition Variants ── */}
        <SectionTitle>Composition Variants</SectionTitle>
        <Card style={{ marginBottom: 32 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24 }}>
            <DemoFrame label="Speed + Full Info">
              <ShippingWidget
                density="default" fast={true} freeFullService={false}
                showZipInput={false} showErrorMsg={false}
              />
            </DemoFrame>
            <DemoFrame label="Premium + Speed">
              <ShippingWidget
                density="default" fast={true} freeFullService={true}
                showZipInput={false} showErrorMsg={false}
              />
            </DemoFrame>
            <DemoFrame label="Error State">
              <ShippingWidget
                density="default" fast={true} showZipInput={false}
                showErrorMsg={true}
              />
            </DemoFrame>
          </div>
        </Card>

        {/* ══════════════════════════════════════════════════════════════════ */}
        {/* SERVICES LIST */}
        {/* ══════════════════════════════════════════════════════════════════ */}

        <div style={{ marginTop: 48 }}>
          <SectionTitle>Services List</SectionTitle>

          {/* Controls */}
          <div style={{
            display: "flex", gap: 16, marginBottom: 24, padding: 16,
            background: "#FFFFFF", borderRadius: 12,
            border: `1px solid ${tokens.color.border.tertiaryIdle}20`,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: tokens.color.label.baseSubtle }}>Category</span>
              {[
                { key: "protection", label: "Protection" },
                { key: "installation", label: "Install/Assembly" },
                { key: "logistics", label: "Logistics" },
                { key: "all", label: "All" },
              ].map((cat) => (
                <button
                  key={cat.key}
                  onClick={() => { setServiceSet(cat.key); setSelectedServices([]); }}
                  style={{
                    padding: "6px 14px", borderRadius: 9999, border: "none",
                    fontSize: 13, fontWeight: 500, fontFamily: tokens.font, cursor: "pointer",
                    background: serviceSet === cat.key ? tokens.color.brand.primary : "#F5F5F5",
                    color: serviceSet === cat.key ? "#FFFFFF" : tokens.color.label.base,
                    transition: "all 0.15s ease",
                  }}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <Card style={{ marginBottom: 32 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
              <DemoFrame label="Default (unselected)">
                <ServicesList
                  services={serviceSetMap[serviceSet]}
                  selectedIds={[]}
                  onToggle={() => {}}
                  onDetails={(id) => alert("Details: " + id)}
                />
              </DemoFrame>
              <DemoFrame label="Interactive (click to select)">
                <ServicesList
                  services={serviceSetMap[serviceSet]}
                  selectedIds={selectedServices}
                  onToggle={toggleService}
                  onDetails={(id) => alert("Details: " + id)}
                />
              </DemoFrame>
            </div>
          </Card>

          {/* Single Add-On Service anatomy */}
          <SectionTitle>Add-On Service Anatomy</SectionTitle>
          <Card style={{ marginBottom: 32 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
              <div>
                <SubSectionTitle>Structure</SubSectionTitle>
                <table style={{ fontSize: 14, lineHeight: "28px", width: "100%", fontFamily: tokens.font }}>
                  <tbody>
                    <tr><td style={{ color: tokens.color.label.baseSubtle }}>Container BG</td><td style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>#F5F5F5</td></tr>
                    <tr><td style={{ color: tokens.color.label.baseSubtle }}>Height</td><td style={{ fontWeight: 600 }}>48px</td></tr>
                    <tr><td style={{ color: tokens.color.label.baseSubtle }}>Padding</td><td style={{ fontWeight: 600 }}>12px all</td></tr>
                    <tr><td style={{ color: tokens.color.label.baseSubtle }}>Border Radius</td><td style={{ fontWeight: 600 }}>8px</td></tr>
                    <tr><td style={{ color: tokens.color.label.baseSubtle }}>Width</td><td style={{ fontWeight: 600 }}>343px (full-width)</td></tr>
                    <tr><td style={{ color: tokens.color.label.baseSubtle }}>Checkbox</td><td style={{ fontWeight: 600 }}>MultiSelect 20×20</td></tr>
                    <tr><td style={{ color: tokens.color.label.baseSubtle }}>Icon</td><td style={{ fontWeight: 600 }}>24×24, gap 2px</td></tr>
                    <tr><td style={{ color: tokens.color.label.baseSubtle }}>Label Font</td><td style={{ fontWeight: 600 }}>Caption 13/19.5</td></tr>
                    <tr><td style={{ color: tokens.color.label.baseSubtle }}>Details Link</td><td style={{ fontWeight: 600 }}>TextAction, #7B189F</td></tr>
                  </tbody>
                </table>
              </div>
              <div>
                <SubSectionTitle>Service Types</SubSectionTitle>
                <table style={{ fontSize: 14, lineHeight: "28px", width: "100%", fontFamily: tokens.font }}>
                  <tbody>
                    {SERVICE_OPTIONS.map((s) => (
                      <tr key={s.id}>
                        <td style={{ color: tokens.color.label.baseSubtle }}>{s.label}</td>
                        <td style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{s.price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Card>
        </div>

        {/* ══════════════════════════════════════════════════════════════════ */}
        {/* SPECS */}
        {/* ══════════════════════════════════════════════════════════════════ */}

        <div style={{ marginTop: 48 }}>
          <SectionTitle>Shipping Widget Specs</SectionTitle>
          <Card>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
              <div>
                <SubSectionTitle>Layout</SubSectionTitle>
                <table style={{ fontSize: 14, lineHeight: "28px", width: "100%", fontFamily: tokens.font }}>
                  <tbody>
                    <tr><td style={{ color: tokens.color.label.baseSubtle }}>Direction</td><td style={{ fontWeight: 600 }}>Column</td></tr>
                    <tr><td style={{ color: tokens.color.label.baseSubtle }}>Slot Gap</td><td style={{ fontWeight: 600 }}>2px</td></tr>
                    <tr><td style={{ color: tokens.color.label.baseSubtle }}>Zip Section Gap</td><td style={{ fontWeight: 600 }}>8px</td></tr>
                    <tr><td style={{ color: tokens.color.label.baseSubtle }}>Slot Width</td><td style={{ fontWeight: 600 }}>255px</td></tr>
                    <tr><td style={{ color: tokens.color.label.baseSubtle }}>Density: Default</td><td style={{ fontWeight: 600 }}>16px/24px body</td></tr>
                    <tr><td style={{ color: tokens.color.label.baseSubtle }}>Density: Condensed</td><td style={{ fontWeight: 600 }}>13px/19.5px caption</td></tr>
                  </tbody>
                </table>
              </div>
              <div>
                <SubSectionTitle>Badge Typography</SubSectionTitle>
                <table style={{ fontSize: 14, lineHeight: "28px", width: "100%", fontFamily: tokens.font }}>
                  <tbody>
                    <tr><td style={{ color: tokens.color.label.baseSubtle }}>Badge Font</td><td style={{ fontWeight: 600 }}>Bold 13/19.5</td></tr>
                    <tr><td style={{ color: tokens.color.label.baseSubtle }}>Badge Height</td><td style={{ fontWeight: 600 }}>20px</td></tr>
                    <tr><td style={{ color: tokens.color.label.baseSubtle }}>Badge Padding</td><td style={{ fontWeight: 600 }}>0 4px</td></tr>
                    <tr><td style={{ color: tokens.color.label.baseSubtle }}>Speed BG</td><td style={{ fontWeight: 600 }}>#EDF7EC</td></tr>
                    <tr><td style={{ color: tokens.color.label.baseSubtle }}>Speed Text</td><td style={{ fontWeight: 600 }}>#247139</td></tr>
                    <tr><td style={{ color: tokens.color.label.baseSubtle }}>Premium BG</td><td style={{ fontWeight: 600 }}>#F8F3FA</td></tr>
                    <tr><td style={{ color: tokens.color.label.baseSubtle }}>Premium Text</td><td style={{ fontWeight: 600 }}>#7B189F</td></tr>
                    <tr><td style={{ color: tokens.color.label.baseSubtle }}>Plain BG</td><td style={{ fontWeight: 600 }}>transparent</td></tr>
                    <tr><td style={{ color: tokens.color.label.baseSubtle }}>Plain Text</td><td style={{ fontWeight: 600 }}>#211E22</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div style={{ marginTop: 24 }}>
              <SubSectionTitle>Composition Tree</SubSectionTitle>
              <pre style={{
                fontSize: 12, lineHeight: 1.8, fontFamily: "'SF Mono', 'Fira Code', monospace",
                background: "#F8F8F8", padding: 16, borderRadius: 8, overflow: "auto",
                color: tokens.color.label.base,
              }}>
{`ShippingWidget (8500:224)
├─ slot1: DeliveryPromise (1752:71021)
│  ├─ DeliveryPromiseBadgePremium (27473:62322) — bg:#F8F3FA text:#7B189F
│  ├─ DeliveryPromiseBadgeSpeed (14563:15320)   — bg:#EDF7EC text:#247139
│  └─ DeliveryPromiseBadgePlain (27477:62019)   — bg:none    text:#211E22
├─ slot2: PaidShippingMessage (1752:71032)
│  └─ TextBody [paragraph|caption]
├─ slot3: DeliveryMethod (1752:71039)
│  └─ TextBody [paragraph|caption]
├─ slot4: EstArrivalZip (8521:2321)
│  ├─ EstArrival (1752:71044) → TextBody
│  ├─ ZipCodeDisplay (1752:71049) → TextBody
│  ├─ ScheduledDeliveryInCheckout (17071:12475) → TextBody
│  ├─ Urgency Msg → TextBody
│  └─ ZipCodeInput (3232:341373)
│     ├─ TextInput [active state, label="Zip Code"]
│     └─ ZipCodeUpdateButton (5504:327)
│        └─ Button [primary, "Update", w=132]
└─ ErrorMsg → TextBody [color=negative]`}
              </pre>
            </div>
          </Card>
        </div>

      </div>
    </div>
  );
}
