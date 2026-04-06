import { useState, useEffect } from "react";

// Homebase Batch 3: Input Components — extracted from Figma HB V2 App Components
// File: mN0VlXdyPJ8XLn5BOotiGm

// Load Poppins from Google Fonts (Sofia Pro fallback for prototyping)
const fontLink = document.createElement("link");
fontLink.href = "https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap";
fontLink.rel = "stylesheet";
if (!document.querySelector('link[href*="Poppins"]')) {
  document.head.appendChild(fontLink);
}

// ─── Design Tokens ───────────────────────────────────────────────
const tokens = {
  color: {
    brand: { primary: "#7B189F", hover: "#893CAA", active: "#5C1277" },
    sale: { primary: "#990E35" },
    negative: { primary: "#9B1000" },
    label: { base: "#211E22", baseSubtle: "#4D4A4F", inverse: "#FFFFFF", primary: "#7B189F", disabled: "#93939A" },
    background: { base: "#FFFFFF", disabled: "#93939A", disabledSubtle: "#F5F5F5", secondaryIdle: "#FFFFFF", tertiaryIdle: "#FFFFFF", tertiaryActive: "#D1D1D6" },
    border: { base: "#D1D1D6", primary: "#7B189F", primaryActive: "#5C1277", secondaryIdle: "#4D4A4F", secondarySubtle: "#777279", secondaryActive: "#363438", tertiaryIdle: "#4D4A4F", tertiaryActive: "#363438", disabled: "#93939A", disabledSubtle: "#F5F5F5", negative: "#9B1000" },
    surface: { neutralSubtle: "#F5F5F5", primarySubtle: "#F8F3FA" },
  },
  spacing: { 500: 4, 1000: 8, 1500: 12, 2000: 16, 2500: 20, 3000: 24, 4000: 32 },
  radius: { small: 4, medium: 8, large: 12, button: 8, round: 9999 },
  font: "'Poppins', -apple-system, BlinkMacSystemFont, sans-serif",
};

// ─── Icon SVG Path Data (from homebase-icons.js) ─────────────────
const ICON_PATHS = {
  decrease: [{ d: "M 19.5 12 L 7.5 12", stroke: true }],
  increase: [{ d: "M 18 12 L 6 12", stroke: true }, { d: "M 12 18 L 12 6", stroke: true }],
  search: [{ d: "M 15 10 C 15 12.76 12.76 15 10 15 C 7.24 15 5 12.76 5 10 C 5 7.24 7.24 5 10 5 C 12.76 5 15 7.24 15 10 Z", stroke: true }, { d: "M 13.54 13.53 L 18.4 18.39", stroke: true }],
  dismiss: [{ d: "M 16 16 L 8 8", stroke: true }, { d: "M 8 16 L 16 8", stroke: true }],
  check: [{ d: "M 17 7 L 10.45 16.74 L 6 12.2", stroke: true }],
  chevronDown: [{ d: "M 17 10.5 L 12 15.5 L 7 10.5", stroke: true }],
  camera: [{ d: "M 16 12 C 16 14.21 14.21 16 12 16 C 9.79 16 8 14.21 8 12 C 8 9.79 9.79 8 12 8 C 14.21 8 16 9.79 16 12 Z", stroke: true }, { d: "M 20 6 L 18 6 L 17 4 L 7 4 L 6 6 L 4 6 C 3.45 6 3 6.45 3 7 L 3 18 C 3 18.55 3.45 19 4 19 L 20 19 C 20.55 19 21 18.55 21 18 L 21 7 C 21 6.45 20.55 6 20 6 Z", stroke: true }],
  view: [{ d: "M 15 12 C 15 13.66 13.66 15 12 15 C 10.34 15 9 13.66 9 12 C 9 10.34 10.34 9 12 9 C 13.66 9 15 10.34 15 12 Z", stroke: true }, { d: "M 12 6 C 8.08 6 4.69 8.44 3 12 C 4.69 15.56 8.08 18 12 18 C 15.92 18 19.31 15.56 21 12 C 19.31 8.44 15.92 6 12 6 Z", stroke: true }],
};

function HBIcon({ name, color = "currentColor", size = 24, strokeWidth = 1.5 }) {
  const paths = ICON_PATHS[name];
  if (!paths) return null;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {paths.map((p, i) => (
        <path key={i} d={p.d} stroke={p.stroke ? color : "none"} fill={p.fill ? color : "none"} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
      ))}
    </svg>
  );
}

// ─── 1. NUMERIC STEPPER ──────────────────────────────────────────
function HBNumericStepper({ state = "Idle", value = 1, min = 0, max = 99, showValidation = true, validationText = "Validation text" }) {
  const isDisabled = state === "Disabled";
  const isActive = state === "Active Input";
  const isError = state === "Error";
  const atMin = value <= min;
  const atMax = value >= max;

  const borderColor = isDisabled ? tokens.color.border.disabled : isError ? tokens.color.border.negative : isActive ? tokens.color.border.primaryActive : tokens.color.border.secondarySubtle;
  const bgColor = isDisabled ? tokens.color.surface.neutralSubtle : tokens.color.background.base;
  const textColor = isDisabled ? tokens.color.label.disabled : tokens.color.label.base;
  const validColor = isError ? tokens.color.negative.primary : isDisabled ? tokens.color.label.disabled : tokens.color.label.base;

  const btnStyle = (disabled) => ({
    width: 48, height: 32, display: "flex", alignItems: "center", justifyContent: "center",
    background: disabled || isDisabled ? tokens.color.surface.neutralSubtle : tokens.color.background.base,
    border: `1.5px solid ${disabled || isDisabled ? tokens.color.border.disabled : borderColor}`,
    cursor: disabled || isDisabled ? "not-allowed" : "pointer",
  });

  return (
    <div style={{ display: "inline-flex", flexDirection: "column", gap: 4, paddingBottom: 4 }}>
      <div style={{ display: "flex", alignItems: "center", paddingTop: 8 }}>
        <div style={{ ...btnStyle(atMin), borderRadius: "50px 0 0 50px" }}>
          <HBIcon name="decrease" color={atMin || isDisabled ? tokens.color.label.disabled : tokens.color.label.baseSubtle} size={24} />
        </div>
        <div style={{
          width: 48, height: 32, display: "flex", alignItems: "center", justifyContent: "center",
          background: bgColor, borderTop: `1.5px solid ${borderColor}`, borderBottom: `1.5px solid ${borderColor}`,
          borderLeft: isActive || isError ? `1.5px solid ${borderColor}` : "none",
          borderRight: isActive || isError ? `1.5px solid ${borderColor}` : "none",
          fontFamily: tokens.font, fontSize: 16, lineHeight: "24px", color: textColor, fontWeight: 400,
        }}>
          {isDisabled ? "-" : value}
        </div>
        <div style={{ ...btnStyle(atMax), borderRadius: "0 50px 50px 0" }}>
          <HBIcon name="increase" color={atMax || isDisabled ? tokens.color.label.disabled : tokens.color.label.baseSubtle} size={24} />
        </div>
      </div>
      {showValidation && (
        <span style={{ fontFamily: tokens.font, fontSize: 13, lineHeight: "19.5px", color: validColor, fontWeight: 400 }}>
          {validationText}
        </span>
      )}
    </div>
  );
}

// ─── 2. SEARCH INPUT ─────────────────────────────────────────────
function HBSearchInput({ state = "Idle", hasUserInput = false, placeholder = "Search", userInput = "User Input", showDismiss = true, showCamera = true, showCursor = true }) {
  const isActive = state === "Active";
  const borderColor = isActive ? tokens.color.border.secondaryActive : tokens.color.border.tertiaryIdle;
  const textColor = hasUserInput ? tokens.color.label.base : tokens.color.label.baseSubtle;

  return (
    <div style={{ position: "relative", width: 320, height: 40 }}>
      <div style={{
        position: "absolute", inset: 0, borderRadius: 50, border: `1px solid ${borderColor}`, background: tokens.color.background.base,
      }} />
      <div style={{
        position: "relative", zIndex: 2, display: "flex", alignItems: "center", height: 40, paddingLeft: 16, gap: 8,
      }}>
        <HBIcon name="search" color={tokens.color.label.baseSubtle} size={24} />
        {isActive && showCursor && !hasUserInput && (
          <div style={{ width: 2, height: 18, background: tokens.color.label.base, borderRadius: 2, flexShrink: 0 }} />
        )}
        <div style={{
          flex: 1, fontFamily: tokens.font, fontSize: 16, lineHeight: "24px", color: textColor, fontWeight: 400,
          overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", display: "flex", alignItems: "center",
        }}>
          {hasUserInput ? userInput : placeholder}
          {isActive && showCursor && hasUserInput && (
            <div style={{ width: 2, height: 18, background: tokens.color.label.base, borderRadius: 2, flexShrink: 0, marginLeft: 1, animation: "blink 1s step-end infinite" }} />
          )}
        </div>
        {!isActive && !hasUserInput && showCamera && (
          <div style={{ paddingRight: 8, flexShrink: 0 }}>
            <HBIcon name="camera" color={tokens.color.label.primary} size={24} />
          </div>
        )}
        {isActive && hasUserInput && showDismiss && (
          <div style={{ padding: 8, flexShrink: 0, cursor: "pointer" }}>
            <HBIcon name="dismiss" color={tokens.color.label.base} size={24} />
          </div>
        )}
        {!isActive && hasUserInput && showCamera && (
          <div style={{ paddingRight: 8, flexShrink: 0 }}>
            <HBIcon name="camera" color={tokens.color.label.primary} size={24} />
          </div>
        )}
      </div>
    </div>
  );
}

// ─── 3. SINGLE SELECT (Radio) ────────────────────────────────────
function HBSingleSelect({ state = "Idle", selected = false }) {
  const isActive = state === "Active";
  const isDisabled = state === "Disabled";

  const borderColor = isDisabled ? tokens.color.border.disabled : isActive ? (selected ? tokens.color.border.primaryActive : tokens.color.border.secondaryActive) : (selected ? tokens.color.border.primary : tokens.color.border.tertiaryIdle);
  const fillColor = isDisabled ? tokens.color.label.disabled : isActive ? tokens.color.brand.active : tokens.color.brand.primary;
  const bgColor = isDisabled ? tokens.color.surface.neutralSubtle : "transparent";

  return (
    <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 48, height: 48, position: "relative" }}>
      {isActive && (
        <div style={{ position: "absolute", inset: 0, borderRadius: 100, background: tokens.color.label.base, opacity: 0.2 }} />
      )}
      <div style={{
        width: 20, height: 20, borderRadius: 100, border: `1.5px solid ${borderColor}`,
        background: bgColor, display: "flex", alignItems: "center", justifyContent: "center", position: "relative",
      }}>
        {selected && (
          <div style={{ width: 10, height: 10, borderRadius: 100, background: fillColor }} />
        )}
      </div>
    </div>
  );
}

// ─── 4. MULTI SELECT (Checkbox) ──────────────────────────────────
function HBMultiSelect({ state = "Idle", status = "Unselected" }) {
  const isActive = state === "Active";
  const isDisabled = state === "Disabled";
  const isSelected = status === "Selected";
  const isIndeterminate = status === "Indeterminate";

  let bg, border;
  if (isSelected || isIndeterminate) {
    bg = isDisabled ? tokens.color.background.disabled : tokens.color.brand.primary;
    border = bg;
  } else {
    bg = isDisabled ? tokens.color.surface.neutralSubtle : "transparent";
    border = isDisabled ? tokens.color.border.disabled : tokens.color.border.tertiaryIdle;
  }

  return (
    <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 48, height: 48, position: "relative" }}>
      {isActive && (
        <div style={{ position: "absolute", inset: 0, borderRadius: 100, background: tokens.color.label.base, opacity: 0.2 }} />
      )}
      <div style={{
        width: 20, height: 20, borderRadius: 2, border: `1.5px solid ${border}`,
        background: bg, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden",
      }}>
        {isSelected && <HBIcon name="check" color={tokens.color.label.inverse} size={24} strokeWidth={2} />}
        {isIndeterminate && <HBIcon name="decrease" color={tokens.color.label.inverse} size={24} strokeWidth={2} />}
      </div>
    </div>
  );
}

// ─── 5. SELECTABLE ───────────────────────────────────────────────
function HBSelectable({ element = "Checkbox", state = "Idle", selected = false, bordered = false, available = true, label = "Option label", description = "Description text" }) {
  const isDisabled = state === "Disabled";
  const isActive = state === "Active";

  const containerBorder = bordered ? `1px solid ${!available || isDisabled ? tokens.color.border.disabled : selected ? tokens.color.border.primary : tokens.color.border.base}` : "none";
  const containerBg = isDisabled ? tokens.color.surface.neutralSubtle : tokens.color.background.base;
  const labelColor = isDisabled ? tokens.color.label.disabled : tokens.color.label.base;
  const descColor = isDisabled ? tokens.color.label.disabled : tokens.color.label.baseSubtle;

  return (
    <div style={{
      display: "flex", gap: 16, padding: 16, borderRadius: 4, border: containerBorder, background: containerBg,
      opacity: !available ? 0.5 : 1, cursor: isDisabled || !available ? "not-allowed" : "pointer",
    }}>
      {element === "Checkbox" ? (
        <HBMultiSelect state={state} status={selected ? "Selected" : "Unselected"} />
      ) : (
        <HBSingleSelect state={state} selected={selected} />
      )}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 2 }}>
        <span style={{ fontFamily: tokens.font, fontSize: 16, lineHeight: "24px", fontWeight: 400, color: labelColor }}>{label}</span>
        <span style={{ fontFamily: tokens.font, fontSize: 13, lineHeight: "19.5px", fontWeight: 400, color: descColor }}>{description}</span>
      </div>
    </div>
  );
}

// ─── 6. TEXT INPUT ───────────────────────────────────────────────
function HBTextInput({ state = "Idle", variation = "Regular", hasUserValue = false, label = "Label", userValue = "User value", helperText = "Helper text", charCount = "0/250", showHelper = true, showCharCount = true, showClear = true, showIcon = true }) {
  const isActive = state === "Active";
  const isDisabled = state === "Disabled";
  const isError = state === "Error";
  const isDisplay = variation === "Display";

  const labelColor = isError ? tokens.color.negative.primary : isDisabled ? tokens.color.label.disabled : tokens.color.label.baseSubtle;
  const valueColor = isDisabled ? tokens.color.label.disabled : tokens.color.label.base;
  const dividerColor = isError ? tokens.color.border.negative : isDisabled ? tokens.color.border.disabled : isActive ? tokens.color.border.primaryActive : tokens.color.border.secondaryIdle;
  const helperColor = isError ? tokens.color.negative.primary : isDisabled ? tokens.color.label.disabled : tokens.color.label.baseSubtle;
  const iconColor = isDisabled ? tokens.color.label.disabled : tokens.color.label.baseSubtle;

  return (
    <div style={{ width: 300, background: tokens.color.background.base, display: "flex", flexDirection: "column", gap: 4, paddingTop: hasUserValue && !isDisplay ? 4 : 20 }}>
      {/* Label + Value */}
      <div style={{ display: "flex", alignItems: "flex-end" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          {hasUserValue && !isDisplay && (
            <span style={{ fontFamily: tokens.font, fontSize: 13, lineHeight: "19.5px", fontWeight: 400, color: labelColor }}>{label}</span>
          )}
          {hasUserValue ? (
            <span style={{ fontFamily: tokens.font, fontSize: 16, lineHeight: "24px", fontWeight: 400, color: valueColor }}>{userValue}</span>
          ) : (
            <span style={{ fontFamily: tokens.font, fontSize: 16, lineHeight: "24px", fontWeight: 400, color: isDisabled ? tokens.color.label.disabled : tokens.color.label.base }}>{label}</span>
          )}
        </div>
        <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
          {showClear && <HBIcon name="dismiss" color={isDisabled ? tokens.color.label.disabled : iconColor} size={24} />}
          {showIcon && <HBIcon name="view" color={isDisabled ? tokens.color.label.disabled : iconColor} size={24} />}
        </div>
      </div>
      {/* Divider */}
      <div style={{ height: 1, background: dividerColor, width: "100%" }} />
      {/* Helper + Counter */}
      <div style={{ display: "flex", gap: 4, fontFamily: tokens.font, fontSize: 13, lineHeight: "19.5px", fontWeight: 400 }}>
        {showHelper && <span style={{ flex: 1, color: helperColor }}>{helperText}</span>}
        {showCharCount && <span style={{ color: isError ? tokens.color.label.baseSubtle : helperColor, textAlign: "right", whiteSpace: "nowrap" }}>{charCount}</span>}
      </div>
    </div>
  );
}

// ─── 7. PILL ─────────────────────────────────────────────────────
function HBPill({ state = "Idle", selected = false, variation = "Single Select", label = "Label" }) {
  const isActive = state === "Active";
  const isDisabled = state === "Disabled";
  const isMulti = variation === "Multiselect";

  let bg, border, textColor;
  if (isDisabled && selected) {
    bg = tokens.color.surface.neutralSubtle; border = tokens.color.border.disabledSubtle; textColor = tokens.color.label.disabled;
  } else if (isDisabled && !selected) {
    bg = tokens.color.background.base; border = tokens.color.border.disabledSubtle; textColor = tokens.color.label.disabled;
  } else if (isActive && selected) {
    bg = tokens.color.brand.active; border = tokens.color.brand.active; textColor = tokens.color.label.inverse;
  } else if (isActive && !selected) {
    bg = tokens.color.background.tertiaryActive; border = tokens.color.border.secondaryActive; textColor = tokens.color.label.base;
  } else if (selected) {
    bg = tokens.color.brand.primary; border = tokens.color.brand.primary; textColor = tokens.color.label.inverse;
  } else {
    bg = tokens.color.background.base; border = tokens.color.border.tertiaryIdle; textColor = tokens.color.label.base;
  }

  return (
    <div style={{ display: "inline-flex", paddingTop: 10, paddingBottom: 10 }}>
      <div style={{
        position: "relative", display: "flex", alignItems: "center", height: 28,
        paddingLeft: isMulti && selected ? 0 : 8, paddingRight: 8, borderRadius: 50,
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", inset: 0, borderRadius: 50, background: bg,
          border: `1.5px solid ${border}`, boxSizing: "border-box",
        }} />
        {isActive && (
          <div style={{ position: "absolute", inset: 0, background: tokens.color.label.base, opacity: 0.2 }} />
        )}
        {isMulti && selected && (
          <div style={{ position: "relative", zIndex: 1 }}>
            <HBIcon name="check" color={isDisabled ? tokens.color.label.disabled : tokens.color.label.inverse} size={24} strokeWidth={2} />
          </div>
        )}
        <span style={{
          position: "relative", zIndex: 1, fontFamily: tokens.font, fontSize: 16, lineHeight: "24px", fontWeight: 400,
          color: textColor, whiteSpace: "nowrap",
        }}>{label}</span>
      </div>
    </div>
  );
}


// ═══════════════════════════════════════════════════════════════════
// LIBRARY VIEW
// ═══════════════════════════════════════════════════════════════════

function SectionHeader({ title, subtitle }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 24, fontWeight: 700, color: tokens.color.label.base, margin: 0, fontFamily: tokens.font }}>{title}</h2>
      {subtitle && <p style={{ fontSize: 14, color: tokens.color.label.baseSubtle, margin: "4px 0 0", fontFamily: tokens.font, fontWeight: 400 }}>{subtitle}</p>}
    </div>
  );
}

function SpecTable({ rows }) {
  return (
    <table style={{ fontSize: 14, lineHeight: "28px", width: "100%", fontFamily: tokens.font, borderCollapse: "collapse" }}>
      <tbody>
        {rows.map(([k, v], i) => (
          <tr key={i}>
            <td style={{ color: tokens.color.label.baseSubtle, fontWeight: 400, padding: "2px 8px 2px 0" }}>{k}</td>
            <td style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums", padding: "2px 0" }}>{v}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function StateLabel({ label }) {
  return (
    <div style={{ padding: "14px 20px", fontSize: 11, fontWeight: 600, color: tokens.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em", textAlign: "center", fontFamily: tokens.font }}>
      {label}
    </div>
  );
}

function RowLabel({ label }) {
  return (
    <div style={{ padding: "20px", fontSize: 14, fontWeight: 600, color: tokens.color.label.base, fontFamily: tokens.font }}>
      {label}
    </div>
  );
}

function Cell({ children, checker = false }) {
  return (
    <div style={{
      padding: "20px", display: "flex", justifyContent: "center", alignItems: "center",
      background: checker ? "repeating-conic-gradient(#F8F8F8 0% 25%, transparent 0% 50%) 0 0 / 16px 16px" : "transparent",
    }}>
      {children}
    </div>
  );
}

function ComponentCard({ title, children }) {
  return (
    <div style={{
      background: "#FFFFFF", borderRadius: 16, border: "1px solid #EAEAEA", overflow: "hidden", marginBottom: 32,
    }}>
      <div style={{ padding: "20px 24px", borderBottom: "1px solid #F0F0F0", background: "#FAFAFA" }}>
        <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: tokens.color.label.base, fontFamily: tokens.font }}>{title}</h3>
      </div>
      <div style={{ padding: 24 }}>
        {children}
      </div>
    </div>
  );
}

function NavTab({ tabs, active, onChange }) {
  return (
    <div style={{ display: "flex", gap: 0, borderBottom: "1px solid #E5E5E5", marginBottom: 32, flexWrap: "wrap" }}>
      {tabs.map((t) => (
        <button key={t.id} onClick={() => onChange(t.id)} style={{
          padding: "12px 20px", fontSize: 14, fontWeight: active === t.id ? 700 : 400,
          color: active === t.id ? tokens.color.brand.primary : tokens.color.label.baseSubtle,
          background: "none", border: "none", borderBottom: active === t.id ? `2px solid ${tokens.color.brand.primary}` : "2px solid transparent",
          cursor: "pointer", fontFamily: tokens.font, transition: "all 0.15s ease",
        }}>
          {t.label}
        </button>
      ))}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// MAIN EXPORT
// ═══════════════════════════════════════════════════════════════════
export default function Batch3Library() {
  const [activeTab, setActiveTab] = useState("stepper");

  const tabs = [
    { id: "stepper", label: "Numeric Stepper" },
    { id: "search", label: "Search Input" },
    { id: "select", label: "Select" },
    { id: "selectable", label: "Selectable" },
    { id: "textinput", label: "Text Input" },
    { id: "pill", label: "Pill" },
  ];

  return (
    <div style={{ fontFamily: tokens.font, background: "#FAFAFA", minHeight: "100vh", padding: 40, color: tokens.color.label.base }}>
      <style>{`
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
      `}</style>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: 32 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
            <div style={{ width: 8, height: 32, background: tokens.color.brand.primary, borderRadius: 4 }} />
            <h1 style={{ fontSize: 32, fontWeight: 700, margin: 0, fontFamily: tokens.font }}>Homebase Components</h1>
          </div>
          <p style={{ fontSize: 14, color: tokens.color.label.baseSubtle, margin: "4px 0 0 20px", fontWeight: 400, fontFamily: tokens.font }}>
            Batch 3: Input Components | Figma HB V2 App Components
          </p>
        </div>

        <NavTab tabs={tabs} active={activeTab} onChange={setActiveTab} />

        {/* ─── NUMERIC STEPPER ─── */}
        {activeTab === "stepper" && (
          <div>
            <SectionHeader title="Numeric Stepper" subtitle="Quantity selector with minus/value/plus segments. States: Idle, Active Input, Error, Disabled." />
            <ComponentCard title="State x Value Matrix">
              <div style={{ display: "grid", gridTemplateColumns: "140px repeat(4, 1fr)", borderBottom: "1px solid #F0F0F0", background: "#FAFAFA", marginLeft: -24, marginRight: -24, marginTop: -24, padding: "0 24px" }}>
                <StateLabel label="Variant" />
                <StateLabel label="Idle" />
                <StateLabel label="Active" />
                <StateLabel label="Error" />
                <StateLabel label="Disabled" />
              </div>
              {[
                ["No Min/Max", { value: 3, min: 0, max: 99 }],
                ["At Minimum", { value: 0, min: 0, max: 99 }],
                ["At Maximum", { value: 99, min: 0, max: 99 }],
              ].map(([label, props], ri) => (
                <div key={ri} style={{ display: "grid", gridTemplateColumns: "140px repeat(4, 1fr)", alignItems: "center", borderBottom: ri < 2 ? "1px solid #F0F0F0" : "none" }}>
                  <RowLabel label={label} />
                  {["Idle", "Active Input", "Error", "Disabled"].map((s) => (
                    <Cell key={s}>
                      <HBNumericStepper state={s} {...props} showValidation={true} validationText={s === "Error" ? "Error message" : "Validation text"} />
                    </Cell>
                  ))}
                </div>
              ))}
            </ComponentCard>
            <ComponentCard title="Specs">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
                <div>
                  <h4 style={{ fontSize: 13, fontWeight: 600, color: tokens.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 12, fontFamily: tokens.font }}>Dimensions</h4>
                  <SpecTable rows={[
                    ["Button Width", "48px"], ["Button Height", "32px"], ["Value Field Width", "48px"],
                    ["Border Radius (ends)", "50px (pill)"], ["Border Width", "1.5px"], ["Icon Size", "24 x 24px"],
                  ]} />
                </div>
                <div>
                  <h4 style={{ fontSize: 13, fontWeight: 600, color: tokens.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 12, fontFamily: tokens.font }}>Typography</h4>
                  <SpecTable rows={[
                    ["Value Font", "Sofia Pro"], ["Value Size", "16px / 24px"], ["Value Weight", "400 (Regular)"],
                    ["Validation Font", "Sofia Pro"], ["Validation Size", "13px / 19.5px"],
                  ]} />
                </div>
              </div>
            </ComponentCard>
          </div>
        )}

        {/* ─── SEARCH INPUT ─── */}
        {activeTab === "search" && (
          <div>
            <SectionHeader title="Search Input" subtitle="Pill-shaped search field with icon slots. States: Idle, Active. Supports user input, camera icon, dismiss." />
            <ComponentCard title="State x Input Matrix">
              <div style={{ display: "grid", gridTemplateColumns: "140px repeat(2, 1fr)", borderBottom: "1px solid #F0F0F0", background: "#FAFAFA", marginLeft: -24, marginRight: -24, marginTop: -24, padding: "0 24px" }}>
                <StateLabel label="Variant" />
                <StateLabel label="Idle" />
                <StateLabel label="Active" />
              </div>
              {[
                ["No Input", { hasUserInput: false }],
                ["With Input", { hasUserInput: true, userInput: "Sectional sofa" }],
              ].map(([label, props], ri) => (
                <div key={ri} style={{ display: "grid", gridTemplateColumns: "140px repeat(2, 1fr)", alignItems: "center", borderBottom: ri < 1 ? "1px solid #F0F0F0" : "none" }}>
                  <RowLabel label={label} />
                  {["Idle", "Active"].map((s) => (
                    <Cell key={s}>
                      <HBSearchInput state={s} {...props} placeholder="Search Wayfair" />
                    </Cell>
                  ))}
                </div>
              ))}
            </ComponentCard>
            <ComponentCard title="Specs">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
                <div>
                  <h4 style={{ fontSize: 13, fontWeight: 600, color: tokens.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 12, fontFamily: tokens.font }}>Dimensions</h4>
                  <SpecTable rows={[
                    ["Height", "40px"], ["Width", "320px (default)"], ["Border Radius", "50px (pill)"],
                    ["Border Width", "1px"], ["Padding Left", "16px"], ["Icon Size", "24 x 24px"],
                    ["Cursor Width", "2px"], ["Cursor Height", "18px"],
                  ]} />
                </div>
                <div>
                  <h4 style={{ fontSize: 13, fontWeight: 600, color: tokens.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 12, fontFamily: tokens.font }}>Colors</h4>
                  <SpecTable rows={[
                    ["Border (Idle)", "#4D4A4F"], ["Border (Active)", "#363438"],
                    ["Placeholder", "#4D4A4F"], ["User Input", "#211E22"],
                    ["Camera Icon", "#7B189F (primary)"], ["Background", "#FFFFFF"],
                  ]} />
                </div>
              </div>
            </ComponentCard>
          </div>
        )}

        {/* ─── SELECT ─── */}
        {activeTab === "select" && (
          <div>
            <SectionHeader title="Single Select & Multi Select" subtitle="Radio button and checkbox controls. 20px control, 48px tap target. States: Idle, Active, Disabled." />
            <ComponentCard title="Single Select (Radio)">
              <div style={{ display: "grid", gridTemplateColumns: "140px repeat(3, 1fr)", borderBottom: "1px solid #F0F0F0", background: "#FAFAFA", marginLeft: -24, marginRight: -24, marginTop: -24, padding: "0 24px" }}>
                <StateLabel label="Selected" />
                <StateLabel label="Idle" />
                <StateLabel label="Active" />
                <StateLabel label="Disabled" />
              </div>
              {[
                ["Selected", { selected: true }],
                ["Unselected", { selected: false }],
              ].map(([label, props], ri) => (
                <div key={ri} style={{ display: "grid", gridTemplateColumns: "140px repeat(3, 1fr)", alignItems: "center", borderBottom: ri < 1 ? "1px solid #F0F0F0" : "none" }}>
                  <RowLabel label={label} />
                  {["Idle", "Active", "Disabled"].map((s) => (
                    <Cell key={s}><HBSingleSelect state={s} {...props} /></Cell>
                  ))}
                </div>
              ))}
            </ComponentCard>
            <ComponentCard title="Multi Select (Checkbox)">
              <div style={{ display: "grid", gridTemplateColumns: "140px repeat(3, 1fr)", borderBottom: "1px solid #F0F0F0", background: "#FAFAFA", marginLeft: -24, marginRight: -24, marginTop: -24, padding: "0 24px" }}>
                <StateLabel label="Status" />
                <StateLabel label="Idle" />
                <StateLabel label="Active" />
                <StateLabel label="Disabled" />
              </div>
              {[
                ["Selected", { status: "Selected" }],
                ["Unselected", { status: "Unselected" }],
                ["Indeterminate", { status: "Indeterminate" }],
              ].map(([label, props], ri) => (
                <div key={ri} style={{ display: "grid", gridTemplateColumns: "140px repeat(3, 1fr)", alignItems: "center", borderBottom: ri < 2 ? "1px solid #F0F0F0" : "none" }}>
                  <RowLabel label={label} />
                  {["Idle", "Active", "Disabled"].map((s) => (
                    <Cell key={s}><HBMultiSelect state={s} {...props} /></Cell>
                  ))}
                </div>
              ))}
            </ComponentCard>
            <ComponentCard title="Specs">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
                <div>
                  <h4 style={{ fontSize: 13, fontWeight: 600, color: tokens.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 12, fontFamily: tokens.font }}>Single Select</h4>
                  <SpecTable rows={[
                    ["Control Size", "20 x 20px"], ["Tap Target", "48 x 48px"], ["Border Radius", "100px (circle)"],
                    ["Border Width", "1.5px"], ["Inner Dot", "10 x 10px"], ["Selected Fill", "#7B189F"],
                    ["Active Fill", "#5C1277"], ["Disabled Fill", "#93939A"],
                  ]} />
                </div>
                <div>
                  <h4 style={{ fontSize: 13, fontWeight: 600, color: tokens.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 12, fontFamily: tokens.font }}>Multi Select</h4>
                  <SpecTable rows={[
                    ["Control Size", "20 x 20px"], ["Tap Target", "48 x 48px"], ["Border Radius", "2px"],
                    ["Border Width", "1.5px"], ["Check Icon", "24 x 24px (overflow)"],
                    ["Selected Fill", "#7B189F"], ["Unselected Border", "#4D4A4F"],
                    ["Platform", "iOS (checkmark)"],
                  ]} />
                </div>
              </div>
            </ComponentCard>
          </div>
        )}

        {/* ─── SELECTABLE ─── */}
        {activeTab === "selectable" && (
          <div>
            <SectionHeader title="Selectable" subtitle="Compound control: checkbox or radio + content slot. Supports bordered/unbounded, available/unavailable states." />
            <ComponentCard title="Checkbox Variants">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {[
                  { label: "Idle, Unselected, No Border", state: "Idle", selected: false, bordered: false },
                  { label: "Idle, Selected, No Border", state: "Idle", selected: true, bordered: false },
                  { label: "Idle, Unselected, Bordered", state: "Idle", selected: false, bordered: true },
                  { label: "Idle, Selected, Bordered", state: "Idle", selected: true, bordered: true },
                  { label: "Active, Selected, Bordered", state: "Active", selected: true, bordered: true },
                  { label: "Disabled, Selected, Bordered", state: "Disabled", selected: true, bordered: true },
                  { label: "Unavailable, Bordered", state: "Idle", selected: false, bordered: true, available: false },
                  { label: "Unavailable, Selected", state: "Idle", selected: true, bordered: true, available: false },
                ].map((props, i) => (
                  <div key={i}>
                    <div style={{ fontSize: 11, fontWeight: 600, color: tokens.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8, fontFamily: tokens.font }}>{props.label}</div>
                    <HBSelectable element="Checkbox" state={props.state} selected={props.selected} bordered={props.bordered} available={props.available !== undefined ? props.available : true} label="Product option" description="Additional details about this option" />
                  </div>
                ))}
              </div>
            </ComponentCard>
            <ComponentCard title="Radio Button Variants">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {[
                  { label: "Idle, Unselected, Bordered", state: "Idle", selected: false, bordered: true },
                  { label: "Idle, Selected, Bordered", state: "Idle", selected: true, bordered: true },
                  { label: "Active, Selected, Bordered", state: "Active", selected: true, bordered: true },
                  { label: "Disabled, Selected, Bordered", state: "Disabled", selected: true, bordered: true },
                ].map((props, i) => (
                  <div key={i}>
                    <div style={{ fontSize: 11, fontWeight: 600, color: tokens.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8, fontFamily: tokens.font }}>{props.label}</div>
                    <HBSelectable element="Radio" state={props.state} selected={props.selected} bordered={props.bordered} label="Delivery option" description="Standard shipping, 5-7 days" />
                  </div>
                ))}
              </div>
            </ComponentCard>
            <ComponentCard title="Specs">
              <SpecTable rows={[
                ["Padding", "16px"], ["Gap (control to content)", "16px"],
                ["Border Radius", "4px"], ["Border Width (bordered)", "1px"],
                ["Label Font", "16px / 24px / 400"], ["Description Font", "13px / 19.5px / 400"],
                ["Selected Border", "#7B189F"], ["Unavailable", "opacity: 0.5"],
              ]} />
            </ComponentCard>
          </div>
        )}

        {/* ─── TEXT INPUT ─── */}
        {activeTab === "textinput" && (
          <div>
            <SectionHeader title="Text Input" subtitle="Underline-style text field with label float, icons, validation. Variations: Regular, Display. Lines: Single, Multi." />
            <ComponentCard title="Regular Variation x State Matrix">
              <div style={{ display: "grid", gridTemplateColumns: "140px repeat(4, 1fr)", borderBottom: "1px solid #F0F0F0", background: "#FAFAFA", marginLeft: -24, marginRight: -24, marginTop: -24, padding: "0 24px" }}>
                <StateLabel label="Value" />
                <StateLabel label="Idle" />
                <StateLabel label="Active" />
                <StateLabel label="Error" />
                <StateLabel label="Disabled" />
              </div>
              {[
                ["Empty", { hasUserValue: false }],
                ["Has Value", { hasUserValue: true, userValue: "User value" }],
              ].map(([label, props], ri) => (
                <div key={ri} style={{ display: "grid", gridTemplateColumns: "140px repeat(4, 1fr)", alignItems: "center", borderBottom: ri < 1 ? "1px solid #F0F0F0" : "none" }}>
                  <RowLabel label={label} />
                  {["Idle", "Active", "Error", "Disabled"].map((s) => (
                    <Cell key={s}>
                      <HBTextInput state={s} variation="Regular" {...props} helperText={s === "Error" ? "Error message" : "Helper text"} />
                    </Cell>
                  ))}
                </div>
              ))}
            </ComponentCard>
            <ComponentCard title="Display Variation">
              <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
                {[
                  { state: "Idle", hasUserValue: false, label: "Idle, Empty" },
                  { state: "Idle", hasUserValue: true, userValue: "User value", label: "Idle, Value" },
                  { state: "Active", hasUserValue: true, userValue: "User value", label: "Active, Value" },
                  { state: "Disabled", hasUserValue: true, userValue: "User value", label: "Disabled, Value" },
                ].map((item, i) => (
                  <div key={i}>
                    <div style={{ fontSize: 11, fontWeight: 600, color: tokens.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8, fontFamily: tokens.font }}>{item.label}</div>
                    <HBTextInput variation="Display" state={item.state} hasUserValue={item.hasUserValue} userValue={item.userValue} label="Label" />
                  </div>
                ))}
              </div>
            </ComponentCard>
            <ComponentCard title="Specs">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
                <div>
                  <h4 style={{ fontSize: 13, fontWeight: 600, color: tokens.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 12, fontFamily: tokens.font }}>Dimensions</h4>
                  <SpecTable rows={[
                    ["Width", "300px (default)"], ["Divider Height", "1px"],
                    ["Top Padding (empty)", "20px"], ["Top Padding (value)", "4px"],
                    ["Icon Size", "24 x 24px"], ["Icon Gap", "8px"],
                  ]} />
                </div>
                <div>
                  <h4 style={{ fontSize: 13, fontWeight: 600, color: tokens.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 12, fontFamily: tokens.font }}>Typography & Colors</h4>
                  <SpecTable rows={[
                    ["Label (floated)", "13px / 19.5px / 400"], ["Value", "16px / 24px / 400"],
                    ["Helper Text", "13px / 19.5px / 400"], ["Counter", "13px / 19.5px / 400"],
                    ["Divider (Idle)", "#4D4A4F"], ["Divider (Active)", "#5C1277"],
                    ["Divider (Error)", "#9B1000"], ["Divider (Disabled)", "#93939A"],
                  ]} />
                </div>
              </div>
            </ComponentCard>
          </div>
        )}

        {/* ─── PILL ─── */}
        {activeTab === "pill" && (
          <div>
            <SectionHeader title="Pill" subtitle="Filter chip / toggle pill. Variations: Single Select, Multiselect. States: Idle, Active, Disabled." />
            <ComponentCard title="Single Select">
              <div style={{ display: "grid", gridTemplateColumns: "140px repeat(3, 1fr)", borderBottom: "1px solid #F0F0F0", background: "#FAFAFA", marginLeft: -24, marginRight: -24, marginTop: -24, padding: "0 24px" }}>
                <StateLabel label="Selected" />
                <StateLabel label="Idle" />
                <StateLabel label="Active" />
                <StateLabel label="Disabled" />
              </div>
              {[
                ["Unselected", { selected: false }],
                ["Selected", { selected: true }],
              ].map(([label, props], ri) => (
                <div key={ri} style={{ display: "grid", gridTemplateColumns: "140px repeat(3, 1fr)", alignItems: "center", borderBottom: ri < 1 ? "1px solid #F0F0F0" : "none" }}>
                  <RowLabel label={label} />
                  {["Idle", "Active", "Disabled"].map((s) => (
                    <Cell key={s}>
                      <HBPill state={s} variation="Single Select" label="Label" {...props} />
                    </Cell>
                  ))}
                </div>
              ))}
            </ComponentCard>
            <ComponentCard title="Multiselect">
              <div style={{ display: "grid", gridTemplateColumns: "140px repeat(3, 1fr)", borderBottom: "1px solid #F0F0F0", background: "#FAFAFA", marginLeft: -24, marginRight: -24, marginTop: -24, padding: "0 24px" }}>
                <StateLabel label="Selected" />
                <StateLabel label="Idle" />
                <StateLabel label="Active" />
                <StateLabel label="Disabled" />
              </div>
              {[
                ["Unselected", { selected: false }],
                ["Selected", { selected: true }],
              ].map(([label, props], ri) => (
                <div key={ri} style={{ display: "grid", gridTemplateColumns: "140px repeat(3, 1fr)", alignItems: "center", borderBottom: ri < 1 ? "1px solid #F0F0F0" : "none" }}>
                  <RowLabel label={label} />
                  {["Idle", "Active", "Disabled"].map((s) => (
                    <Cell key={s}>
                      <HBPill state={s} variation="Multiselect" label="Label" {...props} />
                    </Cell>
                  ))}
                </div>
              ))}
            </ComponentCard>
            <ComponentCard title="Specs">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
                <div>
                  <h4 style={{ fontSize: 13, fontWeight: 600, color: tokens.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 12, fontFamily: tokens.font }}>Dimensions</h4>
                  <SpecTable rows={[
                    ["Height", "28px (content) + 10px vert padding"], ["Padding Horizontal", "8px"],
                    ["Border Radius", "50px (pill)"], ["Border Width", "1.5px"],
                    ["Check Icon (multi)", "24 x 24px"], ["Vertical Padding", "10px top/bottom"],
                  ]} />
                </div>
                <div>
                  <h4 style={{ fontSize: 13, fontWeight: 600, color: tokens.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 12, fontFamily: tokens.font }}>Colors</h4>
                  <SpecTable rows={[
                    ["Unselected BG", "#FFFFFF"], ["Unselected Border", "#4D4A4F"],
                    ["Selected BG", "#7B189F"], ["Selected Border", "#7B189F"],
                    ["Active Selected BG", "#5C1277"], ["Active Unselected BG", "#D1D1D6"],
                    ["Disabled BG (selected)", "#F5F5F5"], ["Disabled Text", "#93939A"],
                  ]} />
                </div>
              </div>
            </ComponentCard>
          </div>
        )}
      </div>
    </div>
  );
}
