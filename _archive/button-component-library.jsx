import { useState, useEffect } from "react";

// Homebase Button Component — extracted from Figma HB V2 App Components
// Node: 22130:9817

// Load Poppins from Google Fonts (Sofia Pro fallback for prototyping)
const fontLink = document.createElement("link");
fontLink.href = "https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap";
fontLink.rel = "stylesheet";
if (!document.querySelector('link[href*="Poppins"]')) {
  document.head.appendChild(fontLink);
}

const tokens = {
  color: {
    brand: { primary: "#7B189F", hover: "#893CAA", active: "#5C1277" },
    sale: { primary: "#990E35" },
    negative: { primary: "#9B1000", hover: "#C90000", active: "#6F2119" },
    label: { base: "#211E22", baseSubtle: "#4D4A4F", inverse: "#FFFFFF", primary: "#7B189F", disabled: "#93939A" },
    background: { disabled: "#93939A", secondaryIdle: "#FFFFFF", tertiaryIdle: "#FFFFFF" },
    border: { primary: "#7B189F", secondaryIdle: "#4D4A4F", tertiaryIdleSubtle: "#93939A", disabled: "#93939A" },
    surface: { primarySubtle: "#F8F3FA" },
  },
  spacing: { 500: 4, 1000: 8, 1500: 12, 2000: 16, 2500: 20, 3000: 24, 4000: 32 },
  radius: { button: 50 },
  font: "'Poppins', -apple-system, BlinkMacSystemFont, sans-serif",
};

const SettingsIcon = ({ color = "currentColor", size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M12 15a3 3 0 100-6 3 3 0 000 6z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-1.42 3.42 2 2 0 01-1.41-.59l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 11-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const Spinner = ({ color = "#FFFFFF", size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ animation: "spin 1s linear infinite" }}>
    <circle cx="12" cy="12" r="10" stroke={color} strokeWidth="2.5" opacity="0.25"/>
    <path d="M12 2a10 10 0 019.8 8" stroke={color} strokeWidth="2.5" strokeLinecap="round"/>
  </svg>
);

function HBButton({ variation = "primary", state = "idle", size = "default", label = "Label", showLeftIcon = true, showRightIcon = false, iconOnly = false, fullWidth = false }) {
  const h = size === "condensed" ? 40 : 48;
  const px = iconOnly ? 0 : 32;
  const minW = iconOnly ? h : "auto";
  const fontSize = 16;
  const lineHeight = "24px";
  const gap = 4;
  const isDisabled = state === "disabled";
  const isLoading = state === "loading";
  const isActive = state === "active";
  const scale = isActive ? 0.9 : 1;

  let bg, border, textColor, iconColor, textDecoration = "none";

  switch (variation) {
    case "primary":
      bg = isDisabled ? tokens.color.background.disabled : tokens.color.brand.primary;
      border = "none";
      textColor = tokens.color.label.inverse;
      iconColor = tokens.color.label.inverse;
      break;
    case "secondary":
      bg = tokens.color.background.secondaryIdle;
      border = `1px solid ${isDisabled ? tokens.color.border.disabled : tokens.color.border.primary}`;
      textColor = isDisabled ? tokens.color.label.disabled : tokens.color.label.primary;
      iconColor = textColor;
      break;
    case "tertiary":
      bg = tokens.color.background.tertiaryIdle;
      border = "none";
      textColor = isDisabled ? tokens.color.label.disabled : tokens.color.label.primary;
      iconColor = textColor;
      textDecoration = isDisabled ? "none" : "underline";
      break;
    case "destructive":
      bg = isDisabled ? tokens.color.background.disabled : tokens.color.negative.primary;
      border = "none";
      textColor = tokens.color.label.inverse;
      iconColor = tokens.color.label.inverse;
      break;
    case "minimal":
      bg = "transparent";
      border = "none";
      textColor = isDisabled ? tokens.color.label.disabled : tokens.color.label.primary;
      iconColor = textColor;
      textDecoration = isDisabled ? "none" : "underline";
      break;
    default:
      bg = tokens.color.brand.primary;
      border = "none";
      textColor = tokens.color.label.inverse;
      iconColor = tokens.color.label.inverse;
  }

  if (isDisabled && (variation === "secondary")) {
    border = `1px solid ${tokens.color.border.disabled}`;
    textColor = tokens.color.label.disabled;
    iconColor = tokens.color.label.disabled;
  }

  return (
    <div style={{
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "flex-start",
    }}>
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap,
        height: h,
        paddingLeft: px,
        paddingRight: px,
        minWidth: minW,
        width: fullWidth ? "100%" : "auto",
        background: bg,
        border,
        borderRadius: tokens.radius.button,
        fontFamily: tokens.font,
        fontSize,
        lineHeight,
        fontWeight: 400,
        color: textColor,
        cursor: isDisabled ? "not-allowed" : "pointer",
        opacity: isDisabled ? 1 : 1,
        transform: `scale(${scale})`,
        transition: "transform 0.1s ease",
        whiteSpace: "nowrap",
        overflow: "hidden",
        boxSizing: "border-box",
        position: "relative",
      }}>
        {isLoading ? (
          <Spinner color={variation === "secondary" || variation === "tertiary" || variation === "minimal" ? tokens.color.brand.primary : "#FFFFFF"} size={24} />
        ) : (
          <>
            {showLeftIcon && !iconOnly && <SettingsIcon color={iconColor} size={24} />}
            {iconOnly && <SettingsIcon color={iconColor} size={24} />}
            {!iconOnly && <span style={{ textDecoration }}>{label}</span>}
            {showRightIcon && !iconOnly && <SettingsIcon color={iconColor} size={24} />}
          </>
        )}
      </div>
    </div>
  );
}

const variations = ["primary", "secondary", "tertiary", "destructive", "minimal"];
const states = ["idle", "active", "disabled", "loading"];
const variationLabels = { primary: "Primary", secondary: "Secondary", tertiary: "Tertiary", destructive: "Destructive", minimal: "Minimal" };
const stateLabels = { idle: "Idle", active: "Active", disabled: "Disabled", loading: "Loading" };

export default function ButtonLibrary() {
  const [selectedSize, setSelectedSize] = useState("default");
  const [showIcons, setShowIcons] = useState(true);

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
      `}</style>

      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: 40 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
            <span style={{ fontSize: 14, color: tokens.color.label.baseSubtle }}>Homebase App v2.1.0</span>
            <span style={{ fontSize: 11, background: tokens.color.surface.primarySubtle, color: tokens.color.brand.primary, padding: "2px 8px", borderRadius: 9999, fontWeight: 600 }}>Component</span>
          </div>
          <h1 style={{ fontSize: 32, fontWeight: 700, lineHeight: 1.2, marginBottom: 8 }}>Button</h1>
          <p style={{ fontSize: 14, color: tokens.color.label.baseSubtle, lineHeight: 1.5, maxWidth: 600 }}>
            Buttons allow users to take actions, and make choices, with a single tap. They communicate actions that users can take.
          </p>
        </div>

        {/* Controls */}
        <div style={{
          display: "flex",
          gap: 16,
          marginBottom: 32,
          padding: 16,
          background: "#FFFFFF",
          borderRadius: 12,
          border: `1px solid ${tokens.color.border.secondaryIdle}20`,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: tokens.color.label.baseSubtle }}>Size</span>
            {["default", "condensed"].map(s => (
              <button key={s} onClick={() => setSelectedSize(s)} style={{
                padding: "6px 14px",
                borderRadius: 9999,
                border: "none",
                fontSize: 13,
                fontWeight: 500,
                fontFamily: tokens.font,
                cursor: "pointer",
                background: selectedSize === s ? tokens.color.brand.primary : "#F5F5F5",
                color: selectedSize === s ? "#FFFFFF" : tokens.color.label.base,
                transition: "all 0.15s ease",
              }}>
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>
          <div style={{ width: 1, background: "#E5E5E5" }} />
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: tokens.color.label.baseSubtle }}>Icons</span>
            <button onClick={() => setShowIcons(!showIcons)} style={{
              padding: "6px 14px",
              borderRadius: 9999,
              border: "none",
              fontSize: 13,
              fontWeight: 500,
              fontFamily: tokens.font,
              cursor: "pointer",
              background: showIcons ? tokens.color.brand.primary : "#F5F5F5",
              color: showIcons ? "#FFFFFF" : tokens.color.label.base,
              transition: "all 0.15s ease",
            }}>
              {showIcons ? "Visible" : "Hidden"}
            </button>
          </div>
        </div>

        {/* Variation × State Matrix */}
        <div style={{
          background: "#FFFFFF",
          borderRadius: 16,
          border: `1px solid ${tokens.color.border.secondaryIdle}15`,
          overflow: "hidden",
        }}>
          {/* Column Headers */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "140px repeat(4, 1fr)",
            borderBottom: `1px solid #F0F0F0`,
            background: "#FAFAFA",
          }}>
            <div style={{ padding: "14px 20px", fontSize: 11, fontWeight: 600, color: tokens.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em" }}>
              Variation
            </div>
            {states.map(state => (
              <div key={state} style={{ padding: "14px 20px", fontSize: 11, fontWeight: 600, color: tokens.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em", textAlign: "center" }}>
                {stateLabels[state]}
              </div>
            ))}
          </div>

          {/* Rows */}
          {variations.map((variation, vi) => (
            <div key={variation} style={{
              display: "grid",
              gridTemplateColumns: "140px repeat(4, 1fr)",
              borderBottom: vi < variations.length - 1 ? `1px solid #F0F0F0` : "none",
              alignItems: "center",
            }}>
              <div style={{ padding: "20px", fontSize: 14, fontWeight: 600, color: tokens.color.label.base }}>
                {variationLabels[variation]}
              </div>
              {states.map(state => (
                <div key={state} style={{
                  padding: "20px",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  background: (variation === "tertiary" || variation === "minimal") ? `repeating-conic-gradient(#F8F8F8 0% 25%, transparent 0% 50%) 0 0 / 16px 16px` : "transparent",
                }}>
                  <HBButton
                    variation={variation}
                    state={state}
                    size={selectedSize}
                    label="Label"
                    showLeftIcon={showIcons}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Icon-Only Row */}
        <div style={{ marginTop: 32 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16 }}>Icon Only</h2>
          <div style={{
            background: "#FFFFFF",
            borderRadius: 16,
            border: `1px solid ${tokens.color.border.secondaryIdle}15`,
            overflow: "hidden",
          }}>
            <div style={{
              display: "grid",
              gridTemplateColumns: "140px repeat(4, 1fr)",
              borderBottom: `1px solid #F0F0F0`,
              background: "#FAFAFA",
            }}>
              <div style={{ padding: "14px 20px", fontSize: 11, fontWeight: 600, color: tokens.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                Variation
              </div>
              {states.map(state => (
                <div key={state} style={{ padding: "14px 20px", fontSize: 11, fontWeight: 600, color: tokens.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em", textAlign: "center" }}>
                  {stateLabels[state]}
                </div>
              ))}
            </div>
            {["primary", "secondary", "tertiary", "destructive"].map((variation, vi) => (
              <div key={variation} style={{
                display: "grid",
                gridTemplateColumns: "140px repeat(4, 1fr)",
                borderBottom: vi < 3 ? `1px solid #F0F0F0` : "none",
                alignItems: "center",
              }}>
                <div style={{ padding: "20px", fontSize: 14, fontWeight: 600, color: tokens.color.label.base }}>
                  {variationLabels[variation]}
                </div>
                {states.map(state => (
                  <div key={state} style={{
                    padding: "20px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    background: variation === "tertiary" ? `repeating-conic-gradient(#F8F8F8 0% 25%, transparent 0% 50%) 0 0 / 16px 16px` : "transparent",
                  }}>
                    <HBButton
                      variation={variation}
                      state={state}
                      size={selectedSize}
                      iconOnly={true}
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Specs */}
        <div style={{ marginTop: 32 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16 }}>Specs</h2>
          <div style={{
            background: "#FFFFFF",
            borderRadius: 16,
            padding: 24,
            border: `1px solid ${tokens.color.border.secondaryIdle}15`,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 24,
          }}>
            <div>
              <h3 style={{ fontSize: 13, fontWeight: 600, color: tokens.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 12 }}>Dimensions</h3>
              <table style={{ fontSize: 14, lineHeight: "28px", width: "100%" }}>
                <tbody>
                  <tr><td style={{ color: tokens.color.label.baseSubtle }}>Height (Default)</td><td style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>48px</td></tr>
                  <tr><td style={{ color: tokens.color.label.baseSubtle }}>Height (Condensed)</td><td style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>40px</td></tr>
                  <tr><td style={{ color: tokens.color.label.baseSubtle }}>Horizontal Padding</td><td style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>32px</td></tr>
                  <tr><td style={{ color: tokens.color.label.baseSubtle }}>Icon Gap</td><td style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>4px</td></tr>
                  <tr><td style={{ color: tokens.color.label.baseSubtle }}>Border Radius</td><td style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>50px (pill)</td></tr>
                  <tr><td style={{ color: tokens.color.label.baseSubtle }}>Icon Size</td><td style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>24 × 24px</td></tr>
                  <tr><td style={{ color: tokens.color.label.baseSubtle }}>Active Scale</td><td style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>0.9×</td></tr>
                </tbody>
              </table>
            </div>
            <div>
              <h3 style={{ fontSize: 13, fontWeight: 600, color: tokens.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 12 }}>Typography</h3>
              <table style={{ fontSize: 14, lineHeight: "28px", width: "100%" }}>
                <tbody>
                  <tr><td style={{ color: tokens.color.label.baseSubtle }}>Font Family</td><td style={{ fontWeight: 600 }}>Sofia Pro</td></tr>
                  <tr><td style={{ color: tokens.color.label.baseSubtle }}>Font Size</td><td style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>16px</td></tr>
                  <tr><td style={{ color: tokens.color.label.baseSubtle }}>Line Height</td><td style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>24px</td></tr>
                  <tr><td style={{ color: tokens.color.label.baseSubtle }}>Font Weight</td><td style={{ fontWeight: 600 }}>400 (Regular)</td></tr>
                  <tr><td style={{ color: tokens.color.label.baseSubtle }}>Tertiary Style</td><td style={{ fontWeight: 600 }}>Underline</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
