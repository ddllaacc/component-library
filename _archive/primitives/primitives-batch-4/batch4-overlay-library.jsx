import { useState, useEffect } from "react";

// Homebase Batch 4: Overlay Components — extracted from Figma HB V2 App Components
// File: mN0VlXdyPJ8XLn5BOotiGm

// Load Poppins from Google Fonts (Sofia Pro fallback for prototyping)
const fontLink = document.createElement("link");
fontLink.href = "https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap";
fontLink.rel = "stylesheet";
if (!document.querySelector('link[href*="Poppins"]')) {
  document.head.appendChild(fontLink);
}

// ─── Design Tokens ───
const tokens = {
  color: {
    brand: { primary: "#7B189F", hover: "#893CAA", active: "#5C1277" },
    sale: { primary: "#990E35" },
    negative: { primary: "#9B1000", hover: "#C90000", active: "#6F2119" },
    label: { base: "#211E22", baseSubtle: "#4D4A4F", inverse: "#FFFFFF", primary: "#7B189F", disabled: "#93939A", negative: "#9B1000", warning: "#BD5500", positive: "#245728" },
    background: { disabled: "#93939A", secondaryIdle: "#FFFFFF", tertiaryIdle: "#FFFFFF", inverseProminent: "#211E22", positiveSubtle: "#B3DBB3", negativeSubtle: "#F8C4C4", warningSubtle: "#FFC494", neutralSubtle: "#D1D1D6", primary: "#7B189F" },
    border: { base: "#D1D1D6", primary: "#7B189F", secondaryIdle: "#4D4A4F", tertiaryIdleSubtle: "#93939A", disabled: "#93939A", secondary: "#211E22" },
    surface: { base: "#FFFFFF", primarySubtle: "#F8F3FA", neutralSubtle: "#F5F5F5", inverse: "#211E22" },
    veil: "#4D4A4F",
  },
  spacing: { 500: 4, 1000: 8, 1500: 12, 2000: 16, 2500: 20, 3000: 24, 4000: 32, 5000: 40 },
  radius: { small: 4, medium: 8, large: 12, button: 50, round: 9999 },
  shadow: {
    low: "0px 1px 2px 0px rgba(33,30,34,0.2)",
    mid: "0px 3px 6px 0px rgba(33,30,34,0.2)",
    high: "0px 5px 10px 0px rgba(33,30,34,0.2)",
    sky: "0px 7px 14px 0px rgba(33,30,34,0.2)",
  },
  font: "'Poppins', -apple-system, BlinkMacSystemFont, sans-serif",
};

// ─── Icon Path Data (from homebase-icons.js) ───
const ICON_PATHS = {
  dismiss: [
    { d: "M 16 16 L 8 8", stroke: true },
    { d: "M 8 16 L 16 8", stroke: true },
  ],
  information: [
    { d: "M 21 12 C 21 16.97 16.97 21 12 21 C 7.03 21 3 16.97 3 12 C 3 7.03 7.03 3 12 3 C 16.97 3 21 7.03 21 12 Z", stroke: true },
    { d: "M 12 11.54 L 12 15.54", stroke: true },
    { d: "M 12 8.5 L 12 8.5", stroke: true },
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
  alert: [
    { d: "M 12 3 L 24.73 3 L 24.73 15.73 L 12 15.73 L 12 3 Z", stroke: true },
    { d: "M 12 12.99 L 12 7.99", stroke: true },
    { d: "M 12 15.99 L 12 15.99", stroke: true },
  ],
  chevronDown: [
    { d: "M 17 10.5 L 12 15.5 L 7 10.5", stroke: true },
  ],
  arrowCTALeftIOS: [
    { d: "M 14 17 L 9 12 L 14 7", stroke: true },
  ],
  check: [
    { d: "M 17 7 L 10.45 16.74 L 6 12.2", stroke: true },
  ],
  cart: [
    { d: "M 6 6 L 4 3 L 1 3", stroke: true },
    { d: "M 6 6 L 21 6 L 18 15 L 6 15 L 6 6 Z", stroke: true },
    { d: "M 10 20 C 10 20.55 9.55 21 9 21 C 8.45 21 8 20.55 8 20 C 8 19.45 8.45 19 9 19 C 9.55 19 10 19.45 10 20 Z", stroke: true },
    { d: "M 18 20 C 18 20.55 17.55 21 17 21 C 16.45 21 16 20.55 16 20 C 16 19.45 16.45 19 17 19 C 17.55 19 18 19.45 18 20 Z", stroke: true },
  ],
  share: [
    { d: "M 16 8 C 17.1 8 18 7.1 18 6 C 18 4.9 17.1 4 16 4 C 14.9 4 14 4.9 14 6 C 14 7.1 14.9 8 16 8 Z", stroke: true },
    { d: "M 8 14 C 9.1 14 10 13.1 10 12 C 10 10.9 9.1 10 8 10 C 6.9 10 6 10.9 6 12 C 6 13.1 6.9 14 8 14 Z", stroke: true },
    { d: "M 16 20 C 17.1 20 18 19.1 18 18 C 18 16.9 17.1 16 16 16 C 14.9 16 14 16.9 14 18 C 14 19.1 14.9 20 16 20 Z", stroke: true },
    { d: "M 10 11 L 14 7", stroke: true },
    { d: "M 10 13 L 14 17", stroke: true },
  ],
};

const Icon = ({ name, color = "#211E22", size = 24, strokeWidth = 1.5 }) => {
  const paths = ICON_PATHS[name];
  if (!paths) return null;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {paths.map((p, i) => (
        <path key={i} d={p.d}
          stroke={p.stroke ? color : "none"}
          fill={p.fill ? color : "none"}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
};

// ─── Shared Sub-Components ───
const DragIndicator = () => (
  <div style={{ display: "flex", justifyContent: "center", padding: "10px 0" }}>
    <div style={{ width: 40, height: 4, borderRadius: 4, background: tokens.color.border.base }} />
  </div>
);

const Divider = ({ color = tokens.color.border.base }) => (
  <div style={{ width: "100%", height: 1, background: color }} />
);

// ─── 1. BOTTOM SHEET ───
function HBBottomSheet({ height = "auto", showHeading = true, heading = "Heading", showDismiss = true, showDragIndicator = true, scroll = false }) {
  const maxH = height === "max" ? 370 : "auto";
  return (
    <div style={{ width: 375, height: 406, background: `rgba(77,74,79,0.5)`, borderRadius: 8, position: "relative", overflow: "hidden" }}>
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0,
        background: tokens.color.surface.base,
        borderRadius: "8px 8px 0 0",
        display: "flex", flexDirection: "column",
        maxHeight: maxH === "auto" ? undefined : maxH,
      }}>
        {showDragIndicator && <DragIndicator />}
        {(showHeading || showDismiss) && (
          <div style={{ display: "flex", alignItems: "center", height: 48, padding: "0 16px", position: "relative" }}>
            {scroll && showHeading && (
              <span style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", fontFamily: tokens.font, fontSize: 17.5, fontWeight: 700, color: tokens.color.label.base }}>{heading}</span>
            )}
            {showDismiss && (
              <div style={{ marginLeft: "auto", cursor: "pointer", width: 48, height: 48, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name="dismiss" color={tokens.color.label.baseSubtle} size={24} />
              </div>
            )}
          </div>
        )}
        {scroll && <Divider />}
        <div style={{ padding: 16, flex: 1, overflow: scroll ? "auto" : "hidden" }}>
          {!scroll && showHeading && (
            <div style={{ paddingTop: 8, paddingBottom: 24 }}>
              <span style={{ fontFamily: tokens.font, fontSize: 27, fontWeight: 700, color: tokens.color.label.base, lineHeight: "32px" }}>{heading}</span>
            </div>
          )}
          <div style={{
            background: "#F4EBFF", border: "1px dashed #9778B9", borderRadius: 8,
            height: height === "max" ? 200 : 100, display: "flex", alignItems: "center", justifyContent: "center",
            color: "#9778B9", fontSize: 13, fontFamily: tokens.font,
          }}>
            Content Slot
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── 2. FULL SHEET ───
function HBFullSheet({ scroll = false, showFooter = true, heading = "Heading" }) {
  return (
    <div style={{ width: 375, height: 406, background: tokens.color.surface.base, borderRadius: 8, position: "relative", display: "flex", flexDirection: "column", overflow: "hidden" }}>
      {/* Status bar placeholder */}
      <div style={{ height: 24, padding: "4px 8px", display: "flex", justifyContent: "flex-end", fontSize: 14, fontFamily: "Helvetica, sans-serif", color: tokens.color.label.base }}>
        <span>9:41</span>
      </div>
      {/* Nav header */}
      <div style={{ display: "flex", alignItems: "center", height: 48, padding: "0 16px", position: "relative" }}>
        {scroll && (
          <span style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", fontFamily: tokens.font, fontSize: 17.5, fontWeight: 700, color: tokens.color.label.base }}>{heading}</span>
        )}
        <div style={{ marginLeft: "auto", cursor: "pointer", width: 48, height: 48, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon name="dismiss" color={tokens.color.label.baseSubtle} size={24} />
        </div>
      </div>
      {scroll && <Divider />}
      <div style={{ flex: 1, padding: 16, overflow: scroll ? "auto" : "hidden", display: "flex", flexDirection: "column" }}>
        {!scroll && (
          <div style={{ paddingTop: 8, paddingBottom: 24 }}>
            <span style={{ fontFamily: tokens.font, fontSize: 27, fontWeight: 700, color: tokens.color.label.base, lineHeight: "32px" }}>{heading}</span>
          </div>
        )}
        <div style={{
          flex: 1, background: "#F4EBFF", border: "1px dashed #9778B9", borderRadius: 8,
          display: "flex", alignItems: "center", justifyContent: "center",
          color: "#9778B9", fontSize: 13, fontFamily: tokens.font,
        }}>
          Content Slot
        </div>
      </div>
      {showFooter && (
        <div style={{
          padding: "16px 16px 24px", borderTop: `1px solid #DFD6C2`,
          display: "flex", gap: 16, background: tokens.color.surface.base,
        }}>
          <div style={{
            flex: 1, height: 48, borderRadius: 50, background: tokens.color.background.primary,
            display: "flex", alignItems: "center", justifyContent: "center", gap: 4,
            color: tokens.color.label.inverse, fontFamily: tokens.font, fontSize: 16, fontWeight: 400, cursor: "pointer",
          }}>Primary</div>
        </div>
      )}
    </div>
  );
}

// ─── 3. BANNER ───
function HBBanner({ variation = "muted", showIcon = true, showTitle = true, title = "Title", description = "Description", showActions = true }) {
  const config = {
    muted: { bg: tokens.color.background.neutralSubtle, icon: "information", textColor: tokens.color.label.base },
    success: { bg: tokens.color.background.positiveSubtle, icon: "success", textColor: tokens.color.label.base },
    error: { bg: tokens.color.background.negativeSubtle, icon: "alert", textColor: tokens.color.label.base },
    warning: { bg: tokens.color.background.warningSubtle, icon: "warning", textColor: tokens.color.label.base },
  }[variation] || { bg: tokens.color.background.neutralSubtle, icon: "information", textColor: tokens.color.label.base };

  return (
    <div style={{
      width: 343, borderRadius: 8, padding: 16,
      background: config.bg, display: "flex", gap: 12,
      fontFamily: tokens.font,
    }}>
      {showIcon && <Icon name={config.icon} color={config.textColor} size={24} />}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 16, lineHeight: "24px", color: config.textColor }}>
          {showTitle && <span style={{ fontWeight: 700 }}>{title}</span>}
          <span style={{ fontWeight: 400 }}>{description}</span>
        </div>
        {showActions && (
          <div style={{ display: "flex", gap: 16, alignItems: "center", justifyContent: "flex-end" }}>
            <span style={{ fontSize: 16, color: config.textColor, textDecoration: "underline", cursor: "pointer" }}>Secondary</span>
            <div style={{
              height: 32, padding: "0 12px", borderRadius: 50,
              border: `1px solid ${tokens.color.border.secondary}`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 16, color: config.textColor, cursor: "pointer", fontFamily: tokens.font,
            }}>Primary</div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── 4. ALERT ───
function HBAlert({ variation = "standard", showImage = true, heading = "Alert Heading", details = "Details", showTertiary = true }) {
  const btnBg = variation === "destructive" ? tokens.color.negative.primary : tokens.color.background.primary;
  return (
    <div style={{
      width: 375, background: tokens.color.surface.base, borderRadius: "8px 8px 0 0",
      overflow: "hidden", display: "flex", flexDirection: "column", alignItems: "center",
      paddingBottom: 32, fontFamily: tokens.font,
    }}>
      {showImage && (
        <div style={{ width: "100%", height: 160, background: "#E5E5E5", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
            <rect x="12" y="16" width="24" height="16" rx="2" stroke="#999" strokeWidth="1.5"/>
            <path d="M12 16L24 28L36 16" stroke="#999" strokeWidth="1.5"/>
          </svg>
        </div>
      )}
      <div style={{ display: "flex", flexDirection: "column", gap: 32, alignItems: "center", width: "100%" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "center", paddingTop: 32, paddingLeft: 32, paddingRight: 32, textAlign: "center", color: tokens.color.label.base }}>
          <span style={{ fontSize: 27, fontWeight: 700, lineHeight: "32px" }}>{heading}</span>
          <span style={{ fontSize: 16, lineHeight: "24px" }}>{details}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "center" }}>
          <div style={{
            height: 48, padding: "0 32px", borderRadius: 50,
            background: btnBg, color: tokens.color.label.inverse,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 16, cursor: "pointer",
          }}>Primary Action</div>
          {showTertiary && (
            <div style={{
              height: 48, padding: "0 32px",
              color: tokens.color.label.primary, fontSize: 16,
              display: "flex", alignItems: "center", justifyContent: "center",
              textDecoration: "underline", cursor: "pointer",
            }}>Tertiary Button</div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── 5. SNACKBAR ───
function HBSnackbar({ label = "Label", showAction = true, showSecondary = true, showImage = true }) {
  return (
    <div style={{
      width: 342, borderRadius: 8, padding: "8px 12px",
      background: tokens.color.background.inverseProminent,
      display: "flex", gap: 12, alignItems: "center",
      fontFamily: tokens.font, boxShadow: tokens.shadow.mid,
    }}>
      {showImage && (
        <div style={{ width: 40, height: 40, borderRadius: 4, background: "#555", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <rect x="4" y="6" width="12" height="8" rx="1" stroke="#888" strokeWidth="1"/>
          </svg>
        </div>
      )}
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <span style={{ fontSize: 16, lineHeight: "24px", color: tokens.color.label.inverse }}>{label}</span>
        {showSecondary && (
          <span style={{ fontSize: 16, lineHeight: "24px", color: tokens.color.label.inverse, textDecoration: "underline", cursor: "pointer" }}>Secondary Action</span>
        )}
      </div>
      {showAction && (
        <span style={{ fontSize: 16, lineHeight: "24px", color: tokens.color.label.inverse, textDecoration: "underline", cursor: "pointer", flexShrink: 0 }}>Action</span>
      )}
    </div>
  );
}

// ─── 6. TOOLTIP ───
function HBTooltip({ text = "Text label", caretPosition = "top", caretAlignment = "start", density = "default" }) {
  const pad = density === "condensed" ? 8 : 16;
  const caretSize = 8;

  const tooltipStyle = {
    background: tokens.color.background.inverseProminent,
    borderRadius: 4,
    padding: pad,
    color: tokens.color.label.inverse,
    fontSize: 13,
    lineHeight: "19.5px",
    fontFamily: tokens.font,
    position: "relative",
    display: "inline-block",
    boxShadow: tokens.shadow.mid,
  };

  const getCaretStyle = () => {
    const base = { position: "absolute", width: 0, height: 0 };
    const align = caretAlignment === "start" ? "12px" : caretAlignment === "end" ? "calc(100% - 20px)" : "calc(50% - 4px)";

    switch (caretPosition) {
      case "top": return { ...base, top: -caretSize, left: align, borderLeft: `${caretSize}px solid transparent`, borderRight: `${caretSize}px solid transparent`, borderBottom: `${caretSize}px solid ${tokens.color.background.inverseProminent}` };
      case "bottom": return { ...base, bottom: -caretSize, left: align, borderLeft: `${caretSize}px solid transparent`, borderRight: `${caretSize}px solid transparent`, borderTop: `${caretSize}px solid ${tokens.color.background.inverseProminent}` };
      case "left": return { ...base, left: -caretSize, top: align, borderTop: `${caretSize}px solid transparent`, borderBottom: `${caretSize}px solid transparent`, borderRight: `${caretSize}px solid ${tokens.color.background.inverseProminent}` };
      case "right": return { ...base, right: -caretSize, top: align, borderTop: `${caretSize}px solid transparent`, borderBottom: `${caretSize}px solid transparent`, borderLeft: `${caretSize}px solid ${tokens.color.background.inverseProminent}` };
      default: return {};
    }
  };

  return (
    <div style={tooltipStyle}>
      <div style={getCaretStyle()} />
      {text}
    </div>
  );
}

// ─── 7. ACTION SHEET ───
function HBActionSheet({ rows = 5 }) {
  const labels = ["Share", "Copy Link", "Save", "Report", "Block"];
  const icons = ["share", "cart", "check", "alert", "dismiss"];
  const rowCount = Math.min(rows, 5);
  return (
    <div style={{
      width: 375, background: tokens.color.surface.base, borderRadius: "8px 8px 0 0",
      overflow: "hidden", fontFamily: tokens.font,
    }}>
      {Array.from({ length: rowCount }).map((_, i) => (
        <div key={i} style={{
          display: "flex", gap: 12, alignItems: "center",
          height: 57, padding: "0 16px",
          borderBottom: `1px solid ${tokens.color.border.base}`,
          cursor: "pointer",
        }}>
          <Icon name={icons[i] || "cart"} color={tokens.color.label.primary} size={24} />
          <span style={{ fontSize: 16, lineHeight: "24px", color: tokens.color.label.primary }}>{labels[i] || "Label"}</span>
        </div>
      ))}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "center",
        height: 57, borderBottom: `1px solid ${tokens.color.border.base}`,
        cursor: "pointer",
      }}>
        <span style={{ fontSize: 16, color: tokens.color.label.primary, textDecoration: "underline" }}>Cancel</span>
      </div>
    </div>
  );
}

// ─── 8. LOADING COMPONENT ───
function HBLoading({ size = "large", color = "primary", appearance = "wayfair", showLabel = true }) {
  const spinnerSize = size === "large" ? 37 : 20;
  const labelSize = size === "large" ? 16 : 13;
  const labelLH = size === "large" ? "24px" : "19.5px";
  const colorMap = { primary: tokens.color.brand.primary, white: tokens.color.label.inverse, disabled: tokens.color.label.disabled };
  const c = colorMap[color] || tokens.color.brand.primary;
  const labelColor = color === "primary" ? tokens.color.label.base : color === "disabled" ? tokens.color.label.disabled : tokens.color.label.inverse;

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, fontFamily: tokens.font }}>
      {appearance === "wayfair" ? (
        <svg width={spinnerSize} height={spinnerSize} viewBox="0 0 37 37" style={{ animation: "hb-spin 1.2s ease-in-out infinite" }}>
          <g transform="translate(18.5, 18.5)">
            {[0, 90, 180, 270].map((angle, i) => (
              <rect key={i} x={-4} y={-14} width={8} height={12} rx={2}
                fill={c} opacity={0.25 + i * 0.25}
                transform={`rotate(${angle})`}
              />
            ))}
          </g>
        </svg>
      ) : (
        <svg width={spinnerSize} height={spinnerSize} viewBox="0 0 37 37" style={{ animation: "hb-spin 0.8s linear infinite" }}>
          <circle cx="18.5" cy="18.5" r="14" stroke={c} strokeWidth="3" fill="none" opacity="0.25" />
          <path d={`M 18.5 4.5 A 14 14 0 0 1 32.5 18.5`} stroke={c} strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      )}
      {showLabel && (
        <span style={{ fontSize: labelSize, lineHeight: labelLH, color: labelColor, whiteSpace: "nowrap" }}>Loading...</span>
      )}
    </div>
  );
}

// ─── Section header helper ───
const SectionTitle = ({ children, subtitle }) => (
  <div style={{ marginBottom: 24, marginTop: 48 }}>
    <h2 style={{ fontSize: 24, fontWeight: 700, lineHeight: 1.2, marginBottom: subtitle ? 6 : 0, color: tokens.color.label.base, fontFamily: tokens.font }}>{children}</h2>
    {subtitle && <p style={{ fontSize: 14, color: tokens.color.label.baseSubtle, lineHeight: 1.5, fontFamily: tokens.font }}>{subtitle}</p>}
  </div>
);

const CardWrap = ({ children, label, dark = false }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "center" }}>
    <div style={{
      background: dark ? "#333" : "#FFFFFF",
      borderRadius: 12,
      border: dark ? "none" : `1px solid #F0F0F0`,
      padding: 16,
      display: "flex", alignItems: "center", justifyContent: "center",
      overflow: "hidden",
    }}>
      {children}
    </div>
    {label && <span style={{ fontSize: 11, fontWeight: 600, color: tokens.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em", fontFamily: tokens.font }}>{label}</span>}
  </div>
);

// ─── MAIN LIBRARY ───
export default function Batch4OverlayLibrary() {
  const [activeSection, setActiveSection] = useState("all");
  const sections = [
    { id: "all", label: "All" },
    { id: "modals", label: "Modals" },
    { id: "banner", label: "Banner" },
    { id: "alert", label: "Alert" },
    { id: "snackbar", label: "Snackbar" },
    { id: "tooltip", label: "Tooltip" },
    { id: "actionsheet", label: "Action Sheet" },
    { id: "loading", label: "Loading" },
  ];

  const show = (id) => activeSection === "all" || activeSection === id;

  return (
    <div style={{ fontFamily: tokens.font, background: "#FAFAFA", minHeight: "100vh", padding: 40, color: tokens.color.label.base }}>
      <style>{`
        @keyframes hb-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>

      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: 32 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
            <span style={{ fontSize: 14, color: tokens.color.label.baseSubtle }}>Homebase App v2.2.0</span>
            <span style={{ fontSize: 11, background: tokens.color.surface.primarySubtle, color: tokens.color.brand.primary, padding: "2px 8px", borderRadius: 9999, fontWeight: 600 }}>Batch 4</span>
          </div>
          <h1 style={{ fontSize: 32, fontWeight: 700, lineHeight: 1.2, marginBottom: 8 }}>Overlay Components</h1>
          <p style={{ fontSize: 14, color: tokens.color.label.baseSubtle, lineHeight: 1.5, maxWidth: 700 }}>
            Modals, Banners, Alerts, Snackbars, Tooltips, Action Sheets, and Loading states. All components extracted from Figma with exact token values.
          </p>
        </div>

        {/* Nav Pills */}
        <div style={{ display: "flex", gap: 8, marginBottom: 32, flexWrap: "wrap" }}>
          {sections.map(s => (
            <button key={s.id} onClick={() => setActiveSection(s.id)} style={{
              padding: "6px 16px", borderRadius: 9999, border: "none", fontSize: 13, fontWeight: 500,
              fontFamily: tokens.font, cursor: "pointer",
              background: activeSection === s.id ? tokens.color.brand.primary : "#F5F5F5",
              color: activeSection === s.id ? "#FFFFFF" : tokens.color.label.base,
              transition: "all 0.15s ease",
            }}>{s.label}</button>
          ))}
        </div>

        {/* ━━━ MODALS ━━━ */}
        {show("modals") && (
          <>
            <SectionTitle subtitle="Container shells with drag indicator, nav header, body slot, and optional sticky footer. Bottom sheets rise from the bottom; full sheets take the entire screen.">Modals</SectionTitle>

            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16, color: tokens.color.label.base }}>Bottom Sheet</h3>
            <div style={{ display: "flex", gap: 24, flexWrap: "wrap", marginBottom: 40 }}>
              <CardWrap label="Below Max / No Scroll">
                <HBBottomSheet height="auto" scroll={false} />
              </CardWrap>
              <CardWrap label="Max Height / No Scroll">
                <HBBottomSheet height="max" scroll={false} />
              </CardWrap>
              <CardWrap label="Scroll Mode">
                <HBBottomSheet height="max" scroll={true} />
              </CardWrap>
            </div>

            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16, color: tokens.color.label.base }}>Full Sheet</h3>
            <div style={{ display: "flex", gap: 24, flexWrap: "wrap", marginBottom: 40 }}>
              <CardWrap label="No Scroll + Footer">
                <HBFullSheet scroll={false} showFooter={true} />
              </CardWrap>
              <CardWrap label="Scroll + Footer">
                <HBFullSheet scroll={true} showFooter={true} />
              </CardWrap>
              <CardWrap label="No Footer">
                <HBFullSheet scroll={false} showFooter={false} />
              </CardWrap>
            </div>

            {/* Sub-component specs */}
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16, color: tokens.color.label.base }}>Base Sub-Components</h3>
            <div style={{ display: "flex", gap: 24, flexWrap: "wrap", marginBottom: 16 }}>
              <CardWrap label="Navigation Header">
                <div style={{ width: 343, background: "#fff", borderRadius: "8px 8px 0 0", overflow: "hidden" }}>
                  <DragIndicator />
                  <div style={{ display: "flex", alignItems: "center", height: 48, padding: "0 16px", position: "relative" }}>
                    <span style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", fontFamily: tokens.font, fontSize: 17.5, fontWeight: 700, color: tokens.color.label.base }}>Heading</span>
                    <div style={{ marginLeft: "auto" }}><Icon name="dismiss" color={tokens.color.label.baseSubtle} /></div>
                  </div>
                  <Divider />
                </div>
              </CardWrap>
              <CardWrap label="Non-Sticky Heading">
                <div style={{ width: 343, padding: "8px 0 24px 0" }}>
                  <span style={{ fontFamily: tokens.font, fontSize: 27, fontWeight: 700, color: tokens.color.label.base }}>Heading</span>
                </div>
              </CardWrap>
              <CardWrap label="Sticky Footer">
                <div style={{ width: 375, padding: "16px 16px 24px", borderTop: `1px solid #DFD6C2`, background: "#fff", display: "flex", gap: 16 }}>
                  <div style={{ flex: 1, height: 48, borderRadius: 50, border: `1px solid ${tokens.color.border.primary}`, display: "flex", alignItems: "center", justifyContent: "center", color: tokens.color.label.primary, fontSize: 16, fontFamily: tokens.font }}>Secondary</div>
                  <div style={{ flex: 1, height: 48, borderRadius: 50, background: tokens.color.background.primary, display: "flex", alignItems: "center", justifyContent: "center", color: tokens.color.label.inverse, fontSize: 16, fontFamily: tokens.font }}>Primary</div>
                </div>
              </CardWrap>
            </div>
          </>
        )}

        {/* ━━━ BANNER ━━━ */}
        {show("banner") && (
          <>
            <SectionTitle subtitle="Inline messaging for contextual feedback. Supports muted, success, error, and warning variations with optional icon, title, and action row.">Banner</SectionTitle>
            <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
              {["muted", "success", "error", "warning"].map(v => (
                <CardWrap key={v} label={v.charAt(0).toUpperCase() + v.slice(1)}>
                  <HBBanner variation={v} />
                </CardWrap>
              ))}
            </div>
            <div style={{ display: "flex", gap: 24, flexWrap: "wrap", marginTop: 24 }}>
              <CardWrap label="No Icon">
                <HBBanner variation="muted" showIcon={false} />
              </CardWrap>
              <CardWrap label="No Title">
                <HBBanner variation="success" showTitle={false} />
              </CardWrap>
              <CardWrap label="No Actions">
                <HBBanner variation="error" showActions={false} />
              </CardWrap>
            </div>
          </>
        )}

        {/* ━━━ ALERT ━━━ */}
        {show("alert") && (
          <>
            <SectionTitle subtitle="Modal dialog for critical decisions. Centered layout with optional hero image, heading, details, primary action, and tertiary link. Standard and destructive variations.">Alert</SectionTitle>
            <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
              <CardWrap label="Standard + Image">
                <HBAlert variation="standard" showImage={true} />
              </CardWrap>
              <CardWrap label="Destructive + Image">
                <HBAlert variation="destructive" showImage={true} />
              </CardWrap>
              <CardWrap label="Standard, No Image">
                <HBAlert variation="standard" showImage={false} />
              </CardWrap>
              <CardWrap label="Destructive, No Image">
                <HBAlert variation="destructive" showImage={false} />
              </CardWrap>
            </div>
          </>
        )}

        {/* ━━━ SNACKBAR ━━━ */}
        {show("snackbar") && (
          <>
            <SectionTitle subtitle="Transient feedback bar anchored to the bottom of the viewport. Dark inverse background with label, optional image/icon, primary action link, and secondary action link.">Snackbar</SectionTitle>
            <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
              <CardWrap label="Full (Image + Actions)">
                <HBSnackbar />
              </CardWrap>
              <CardWrap label="No Image">
                <HBSnackbar showImage={false} />
              </CardWrap>
              <CardWrap label="No Secondary">
                <HBSnackbar showSecondary={false} />
              </CardWrap>
              <CardWrap label="Label Only">
                <HBSnackbar showImage={false} showAction={false} showSecondary={false} />
              </CardWrap>
            </div>
          </>
        )}

        {/* ━━━ TOOLTIP ━━━ */}
        {show("tooltip") && (
          <>
            <SectionTitle subtitle="Dark contextual popover with directional caret. Supports top/bottom/left/right positioning with start/center/end alignment. Default and condensed spacing densities.">Tooltip</SectionTitle>
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>Caret Position × Alignment (Default Density)</h3>
            <div style={{ display: "grid", gridTemplateColumns: "120px repeat(3, 1fr)", gap: 2, background: "#FFF", borderRadius: 12, border: "1px solid #F0F0F0", overflow: "hidden", marginBottom: 24 }}>
              <div style={{ padding: 14, fontSize: 11, fontWeight: 600, color: tokens.color.label.disabled, textTransform: "uppercase", background: "#FAFAFA" }}>Position</div>
              {["Start", "Center", "End"].map(a => <div key={a} style={{ padding: 14, fontSize: 11, fontWeight: 600, color: tokens.color.label.disabled, textTransform: "uppercase", background: "#FAFAFA", textAlign: "center" }}>{a}</div>)}
              {["top", "bottom", "left", "right"].map(pos => (
                <>
                  <div key={`l-${pos}`} style={{ padding: 16, fontSize: 14, fontWeight: 600, borderTop: "1px solid #F0F0F0" }}>{pos.charAt(0).toUpperCase() + pos.slice(1)}</div>
                  {["start", "center", "end"].map(align => (
                    <div key={`${pos}-${align}`} style={{ padding: 20, display: "flex", justifyContent: "center", alignItems: "center", borderTop: "1px solid #F0F0F0" }}>
                      <HBTooltip text="Text label" caretPosition={pos} caretAlignment={align} />
                    </div>
                  ))}
                </>
              ))}
            </div>
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>Condensed Density</h3>
            <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
              {["top", "bottom", "left", "right"].map(pos => (
                <CardWrap key={pos} label={`${pos} / center`}>
                  <div style={{ padding: 16 }}>
                    <HBTooltip text="Text label" caretPosition={pos} caretAlignment="center" density="condensed" />
                  </div>
                </CardWrap>
              ))}
            </div>
          </>
        )}

        {/* ━━━ ACTION SHEET ━━━ */}
        {show("actionsheet") && (
          <>
            <SectionTitle subtitle="List of labeled actions with icons that slides up from the bottom. Each row has a leading icon and primary-colored label. Always includes a Cancel button at the bottom.">Action Sheet</SectionTitle>
            <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
              <CardWrap label="5 Rows">
                <HBActionSheet rows={5} />
              </CardWrap>
              <CardWrap label="3 Rows">
                <HBActionSheet rows={3} />
              </CardWrap>
              <CardWrap label="2 Rows">
                <HBActionSheet rows={2} />
              </CardWrap>
            </div>
          </>
        )}

        {/* ━━━ LOADING ━━━ */}
        {show("loading") && (
          <>
            <SectionTitle subtitle="Animated loading indicators. Custom Wayfair pinwheel and native platform spinners in primary, white, and disabled color variants. Large and small sizes with optional label.">Loading Component</SectionTitle>
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>Custom (Wayfair) Appearance</h3>
            <div style={{ display: "grid", gridTemplateColumns: "120px repeat(3, 1fr)", gap: 2, background: "#FFF", borderRadius: 12, border: "1px solid #F0F0F0", overflow: "hidden", marginBottom: 24 }}>
              <div style={{ padding: 14, fontSize: 11, fontWeight: 600, color: tokens.color.label.disabled, textTransform: "uppercase", background: "#FAFAFA" }}>Size</div>
              {["Primary", "White", "Disabled"].map(c => <div key={c} style={{ padding: 14, fontSize: 11, fontWeight: 600, color: tokens.color.label.disabled, textTransform: "uppercase", background: "#FAFAFA", textAlign: "center" }}>{c}</div>)}
              {["large", "small"].map(sz => (
                <>
                  <div key={`l-${sz}`} style={{ padding: 16, fontSize: 14, fontWeight: 600, borderTop: "1px solid #F0F0F0" }}>{sz.charAt(0).toUpperCase() + sz.slice(1)}</div>
                  {["primary", "white", "disabled"].map(c => (
                    <div key={`${sz}-${c}`} style={{
                      padding: 24, display: "flex", justifyContent: "center", alignItems: "center",
                      borderTop: "1px solid #F0F0F0",
                      background: c === "white" ? tokens.color.surface.inverse : "transparent",
                    }}>
                      <HBLoading size={sz} color={c} appearance="wayfair" />
                    </div>
                  ))}
                </>
              ))}
            </div>
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>Native Spinner</h3>
            <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
              {["primary", "white", "disabled"].map(c => (
                <CardWrap key={c} label={c} dark={c === "white"}>
                  <div style={{ padding: 16 }}>
                    <HBLoading size="large" color={c} appearance="native" />
                  </div>
                </CardWrap>
              ))}
            </div>
          </>
        )}

        {/* ━━━ SPECS TABLE ━━━ */}
        <SectionTitle subtitle="Token values and dimensional specs for all Batch 4 components.">Component Specs</SectionTitle>
        <div style={{
          background: "#FFFFFF", borderRadius: 16, padding: 24,
          border: "1px solid #F0F0F0",
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24,
        }}>
          <div>
            <h3 style={{ fontSize: 13, fontWeight: 600, color: tokens.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 12 }}>Modal Dimensions</h3>
            <table style={{ fontSize: 14, lineHeight: "28px", width: "100%" }}>
              <tbody>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Bottom Sheet Width</td><td style={{ fontWeight: 600 }}>375px</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Full Sheet</td><td style={{ fontWeight: 600 }}>375 x 812px</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Top Radius</td><td style={{ fontWeight: 600 }}>8px</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Drag Indicator</td><td style={{ fontWeight: 600 }}>40 x 4px, r4</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Nav Header Height</td><td style={{ fontWeight: 600 }}>48px</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Nav Heading Font</td><td style={{ fontWeight: 600 }}>17.5px / 700</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Non-Sticky Heading</td><td style={{ fontWeight: 600 }}>27px / 700</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Body Padding</td><td style={{ fontWeight: 600 }}>16px</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Veil Color</td><td style={{ fontWeight: 600 }}>#4D4A4F @ 50%</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Footer Border</td><td style={{ fontWeight: 600 }}>#DFD6C2</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Footer Padding</td><td style={{ fontWeight: 600 }}>16px top, 24px bottom</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Shadow (sheets)</td><td style={{ fontWeight: 600 }}>elevation.sky</td></tr>
              </tbody>
            </table>
          </div>
          <div>
            <h3 style={{ fontSize: 13, fontWeight: 600, color: tokens.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 12 }}>Feedback Components</h3>
            <table style={{ fontSize: 14, lineHeight: "28px", width: "100%" }}>
              <tbody>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Banner Width</td><td style={{ fontWeight: 600 }}>343px</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Banner Radius</td><td style={{ fontWeight: 600 }}>8px</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Banner Padding</td><td style={{ fontWeight: 600 }}>16px</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Banner Icon Gap</td><td style={{ fontWeight: 600 }}>12px</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Banner Action Height</td><td style={{ fontWeight: 600 }}>32px (pill)</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Snackbar Width</td><td style={{ fontWeight: 600 }}>342px</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Snackbar Radius</td><td style={{ fontWeight: 600 }}>8px</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Snackbar Padding</td><td style={{ fontWeight: 600 }}>8px 12px</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Snackbar Image</td><td style={{ fontWeight: 600 }}>40 x 40px, r4</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Tooltip Radius</td><td style={{ fontWeight: 600 }}>4px</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Tooltip Padding (Def)</td><td style={{ fontWeight: 600 }}>16px</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Tooltip Padding (Cond)</td><td style={{ fontWeight: 600 }}>8px</td></tr>
              </tbody>
            </table>
          </div>
          <div>
            <h3 style={{ fontSize: 13, fontWeight: 600, color: tokens.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 12 }}>Alert</h3>
            <table style={{ fontSize: 14, lineHeight: "28px", width: "100%" }}>
              <tbody>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Alert Width</td><td style={{ fontWeight: 600 }}>375px</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Top Radius</td><td style={{ fontWeight: 600 }}>8px</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Heading Font</td><td style={{ fontWeight: 600 }}>27px / 700</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Details Font</td><td style={{ fontWeight: 600 }}>16px / 400</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Primary Button</td><td style={{ fontWeight: 600 }}>48h, r50, px32</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Standard CTA bg</td><td style={{ fontWeight: 600 }}>#7B189F</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Destructive CTA bg</td><td style={{ fontWeight: 600 }}>#9B1000</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Tertiary Link</td><td style={{ fontWeight: 600 }}>#7B189F, underline</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Content Gap</td><td style={{ fontWeight: 600 }}>32px</td></tr>
              </tbody>
            </table>
          </div>
          <div>
            <h3 style={{ fontSize: 13, fontWeight: 600, color: tokens.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 12 }}>Action Sheet & Loading</h3>
            <table style={{ fontSize: 14, lineHeight: "28px", width: "100%" }}>
              <tbody>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Action Sheet Width</td><td style={{ fontWeight: 600 }}>375px</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Row Height</td><td style={{ fontWeight: 600 }}>57px</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Row Padding</td><td style={{ fontWeight: 600 }}>16px</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Icon-Label Gap</td><td style={{ fontWeight: 600 }}>12px</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Row Border</td><td style={{ fontWeight: 600 }}>#D1D1D6, 1px bottom</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Label Color</td><td style={{ fontWeight: 600 }}>#7B189F</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Loading Lg Spinner</td><td style={{ fontWeight: 600 }}>37px</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Loading Sm Spinner</td><td style={{ fontWeight: 600 }}>20px</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Loading Lg Label</td><td style={{ fontWeight: 600 }}>16px / 400</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Loading Sm Label</td><td style={{ fontWeight: 600 }}>13px / 400</td></tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
