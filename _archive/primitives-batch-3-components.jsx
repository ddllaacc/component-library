import { useState } from "react";

// Homebase Batch 3: Input Components
// Extracted from Figma HB V2 App Components (mN0VlXdyPJ8XLn5BOotiGm)
// Version: Homebase App v2.0.0

// Load Poppins from Google Fonts (Sofia Pro fallback for prototyping)
const fontLink = document.createElement("link");
fontLink.href = "https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap";
fontLink.rel = "stylesheet";
if (!document.querySelector('link[href*="Poppins"]')) {
  document.head.appendChild(fontLink);
}

// ═══════════════════════════════════════════════════════════════════
// SHARED TOKENS
// ═══════════════════════════════════════════════════════════════════

const tokens = {
  color: {
    brand: { primary: "#7B189F", hover: "#893CAA", active: "#5C1277" },
    negative: { primary: "#9B1000" },
    label: {
      base: "#211E22",
      baseSubtle: "#4D4A4F",
      inverse: "#FFFFFF",
      primary: "#7B189F",
      disabled: "#93939A",
    },
    background: {
      base: "#FFFFFF",
      disabled: "#93939A",
      disabledSubtle: "#F5F5F5",
      secondaryIdle: "#FFFFFF",
      tertiaryIdle: "#FFFFFF",
      tertiaryActive: "#D1D1D6",
    },
    border: {
      base: "#D1D1D6",
      primary: "#7B189F",
      primaryActive: "#5C1277",
      secondaryIdle: "#4D4A4F",
      secondarySubtle: "#777279",
      secondaryActive: "#363438",
      tertiaryIdle: "#4D4A4F",
      tertiaryActive: "#363438",
      disabled: "#93939A",
      disabledSubtle: "#F5F5F5",
      negative: "#9B1000",
    },
    surface: {
      neutralSubtle: "#F5F5F5",
      primarySubtle: "#F8F3FA",
    },
  },
  spacing: { 500: 4, 1000: 8, 1500: 12, 2000: 16, 2500: 20, 3000: 24, 4000: 32 },
  radius: { small: 4, medium: 8, large: 12, button: 8, round: 9999 },
  font: "'Poppins', -apple-system, BlinkMacSystemFont, sans-serif",
};

// ═══════════════════════════════════════════════════════════════════
// INLINED ICONS
// ═══════════════════════════════════════════════════════════════════

const ICON_PATHS = {
  decrease: [{ d: "M 19.5 12 L 7.5 12", stroke: true }],
  increase: [
    { d: "M 18 12 L 6 12", stroke: true },
    { d: "M 12 18 L 12 6", stroke: true },
  ],
  search: [
    { d: "M 15 10 C 15 12.76 12.76 15 10 15 C 7.24 15 5 12.76 5 10 C 5 7.24 7.24 5 10 5 C 12.76 5 15 7.24 15 10 Z", stroke: true },
    { d: "M 13.54 13.53 L 18.4 18.39", stroke: true },
  ],
  dismiss: [
    { d: "M 16 16 L 8 8", stroke: true },
    { d: "M 8 16 L 16 8", stroke: true },
  ],
  check: [{ d: "M 17 7 L 10.45 16.74 L 6 12.2", stroke: true }],
  chevronDown: [{ d: "M 17 10.5 L 12 15.5 L 7 10.5", stroke: true }],
  camera: [
    { d: "M 16 12 C 16 14.21 14.21 16 12 16 C 9.79 16 8 14.21 8 12 C 8 9.79 9.79 8 12 8 C 14.21 8 16 9.79 16 12 Z", stroke: true },
    { d: "M 20 6 L 18 6 L 17 4 L 7 4 L 6 6 L 4 6 C 3.45 6 3 6.45 3 7 L 3 18 C 3 18.55 3.45 19 4 19 L 20 19 C 20.55 19 21 18.55 21 18 L 21 7 C 21 6.45 20.55 6 20 6 Z", stroke: true },
  ],
  view: [
    { d: "M 15 12 C 15 13.66 13.66 15 12 15 C 10.34 15 9 13.66 9 12 C 9 10.34 10.34 9 12 9 C 13.66 9 15 10.34 15 12 Z", stroke: true },
    { d: "M 12 6 C 8.08 6 4.69 8.44 3 12 C 4.69 15.56 8.08 18 12 18 C 15.92 18 19.31 15.56 21 12 C 19.31 8.44 15.92 6 12 6 Z", stroke: true },
  ],
};

function HBIcon({ name, color = "currentColor", size = 24, strokeWidth = 1.5 }) {
  const paths = ICON_PATHS[name];
  if (!paths) return null;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {paths.map((p, i) => (
        <path
          key={i}
          d={p.d}
          stroke={p.stroke ? color : "none"}
          fill={p.fill ? color : "none"}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}

// ═══════════════════════════════════════════════════════════════════
// NUMERIC STEPPER
// ═══════════════════════════════════════════════════════════════════

export function NumericStepper({
  state = "Idle",
  value = 1,
  min = 0,
  max = 99,
  showValidation = true,
  validationText = "Validation text",
  onChange,
}) {
  const isDisabled = state === "Disabled";
  const isActive = state === "Active Input";
  const isError = state === "Error";
  const atMin = value <= min;
  const atMax = value >= max;

  const borderColor = isDisabled
    ? tokens.color.border.disabled
    : isError
    ? tokens.color.border.negative
    : isActive
    ? tokens.color.border.primaryActive
    : tokens.color.border.secondarySubtle;
  const bgColor = isDisabled ? tokens.color.surface.neutralSubtle : tokens.color.background.base;
  const textColor = isDisabled ? tokens.color.label.disabled : tokens.color.label.base;
  const validColor = isError
    ? tokens.color.negative.primary
    : isDisabled
    ? tokens.color.label.disabled
    : tokens.color.label.base;

  const btnStyle = (disabled) => ({
    width: 48,
    height: 32,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: disabled || isDisabled ? tokens.color.surface.neutralSubtle : tokens.color.background.base,
    border: `1.5px solid ${disabled || isDisabled ? tokens.color.border.disabled : borderColor}`,
    cursor: disabled || isDisabled ? "not-allowed" : "pointer",
  });

  return (
    <div style={{ display: "inline-flex", flexDirection: "column", gap: 4, paddingBottom: 4 }}>
      <div style={{ display: "flex", alignItems: "center", paddingTop: 8 }}>
        <button
          style={{ ...btnStyle(atMin), borderRadius: "50px 0 0 50px", border: "none", background: "none", padding: 0 }}
          disabled={atMin || isDisabled}
          onClick={() => !atMin && !isDisabled && onChange?.(value - 1)}
          aria-label="Decrease"
        >
          <div style={btnStyle(atMin)}>
            <HBIcon
              name="decrease"
              color={atMin || isDisabled ? tokens.color.label.disabled : tokens.color.label.baseSubtle}
              size={24}
            />
          </div>
        </button>
        <div
          style={{
            width: 48,
            height: 32,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: bgColor,
            borderTop: `1.5px solid ${borderColor}`,
            borderBottom: `1.5px solid ${borderColor}`,
            borderLeft: isActive || isError ? `1.5px solid ${borderColor}` : "none",
            borderRight: isActive || isError ? `1.5px solid ${borderColor}` : "none",
            fontFamily: tokens.font,
            fontSize: 16,
            lineHeight: "24px",
            color: textColor,
            fontWeight: 400,
          }}
        >
          {isDisabled ? "-" : value}
        </div>
        <button
          style={{ ...btnStyle(atMax), borderRadius: "0 50px 50px 0", border: "none", background: "none", padding: 0 }}
          disabled={atMax || isDisabled}
          onClick={() => !atMax && !isDisabled && onChange?.(value + 1)}
          aria-label="Increase"
        >
          <div style={btnStyle(atMax)}>
            <HBIcon
              name="increase"
              color={atMax || isDisabled ? tokens.color.label.disabled : tokens.color.label.baseSubtle}
              size={24}
            />
          </div>
        </button>
      </div>
      {showValidation && (
        <span style={{ fontFamily: tokens.font, fontSize: 13, lineHeight: "19.5px", color: validColor, fontWeight: 400 }}>
          {validationText}
        </span>
      )}
    </div>
  );
}

NumericStepper.COMPONENT_SPEC = {
  figmaNode: "21650-2962",
  version: "Homebase App v2.0.0",
  props: {
    state: { type: "enum", values: ["Idle", "Active Input", "Error", "Disabled"], default: "Idle" },
    value: { type: "number", default: 1 },
    min: { type: "number", default: 0 },
    max: { type: "number", default: 99 },
    showValidation: { type: "boolean", default: true },
    validationText: { type: "string", default: "Validation text" },
    onChange: { type: "function", signature: "(value: number) => void" },
  },
  dimensions: {
    buttonWidth: "48px",
    buttonHeight: "32px",
    valueFieldWidth: "48px",
    totalWidth: "144px",
    borderRadius: "50px (pill ends)",
    borderWidth: "1.5px",
    iconSize: "24 x 24px",
  },
  notes: [
    "Minus button disabled when value ≤ min",
    "Plus button disabled when value ≥ max",
    "Both buttons disabled when state = Disabled",
    "Controlled component: requires onChange handler to update value",
    "Validation text color changes to error red when state = Error",
  ],
};

// ═══════════════════════════════════════════════════════════════════
// SEARCH INPUT
// ═══════════════════════════════════════════════════════════════════

export function SearchInput({
  state = "Idle",
  hasUserInput = false,
  placeholder = "Search",
  userInput = "",
  showDismiss = true,
  showCamera = true,
  showCursor = true,
  onDismiss,
  onSubmit,
}) {
  const isActive = state === "Active";
  const borderColor = isActive ? tokens.color.border.secondaryActive : tokens.color.border.tertiaryIdle;
  const textColor = hasUserInput ? tokens.color.label.base : tokens.color.label.baseSubtle;

  return (
    <div style={{ position: "relative", width: 320, height: 40 }}>
      <style>{`@keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }`}</style>
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 50,
          border: `1px solid ${borderColor}`,
          background: tokens.color.background.base,
        }}
      />
      <div
        style={{
          position: "relative",
          zIndex: 2,
          display: "flex",
          alignItems: "center",
          height: 40,
          paddingLeft: 16,
          gap: 8,
        }}
      >
        <HBIcon name="search" color={tokens.color.label.baseSubtle} size={24} />
        {isActive && showCursor && !hasUserInput && (
          <div
            style={{
              width: 2,
              height: 18,
              background: tokens.color.label.base,
              borderRadius: 2,
              flexShrink: 0,
              animation: "blink 1s step-end infinite",
            }}
          />
        )}
        <div
          style={{
            flex: 1,
            fontFamily: tokens.font,
            fontSize: 16,
            lineHeight: "24px",
            color: textColor,
            fontWeight: 400,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
            display: "flex",
            alignItems: "center",
          }}
        >
          {hasUserInput ? userInput : placeholder}
          {isActive && showCursor && hasUserInput && (
            <div
              style={{
                width: 2,
                height: 18,
                background: tokens.color.label.base,
                borderRadius: 2,
                flexShrink: 0,
                marginLeft: 1,
                animation: "blink 1s step-end infinite",
              }}
            />
          )}
        </div>
        {!isActive && !hasUserInput && showCamera && (
          <div style={{ paddingRight: 8, flexShrink: 0 }}>
            <HBIcon name="camera" color={tokens.color.label.primary} size={24} />
          </div>
        )}
        {isActive && hasUserInput && showDismiss && (
          <button
            style={{ padding: 8, flexShrink: 0, cursor: "pointer", border: "none", background: "none" }}
            onClick={onDismiss}
            aria-label="Clear"
          >
            <HBIcon name="dismiss" color={tokens.color.label.base} size={24} />
          </button>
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

SearchInput.COMPONENT_SPEC = {
  figmaNode: "22048-24850",
  version: "Homebase App v2.0",
  props: {
    state: { type: "enum", values: ["Idle", "Active"], default: "Idle" },
    hasUserInput: { type: "boolean", default: false },
    placeholder: { type: "string", default: "Search" },
    userInput: { type: "string", default: "" },
    showDismiss: { type: "boolean", default: true },
    showCamera: { type: "boolean", default: true },
    showCursor: { type: "boolean", default: true },
    onDismiss: { type: "function", signature: "() => void" },
    onSubmit: { type: "function", signature: "(value: string) => void" },
  },
  dimensions: {
    height: "40px",
    width: "320px (default, content-stretch)",
    borderRadius: "50px (pill)",
    borderWidth: "1px",
    paddingLeft: "16px",
    iconGap: "8px",
    iconSize: "24 x 24px",
    cursorWidth: "2px",
    cursorHeight: "18px",
  },
  notes: [
    "Icon behavior: Idle + no input = Search + Camera",
    "Active + no input = Search + blinking cursor",
    "Active + with input = Search + cursor after text + Dismiss",
    "Idle + with input = Search + Camera",
    "Controlled component: parent manages userInput state",
    "Cursor blinks using CSS animation",
  ],
};

// ═══════════════════════════════════════════════════════════════════
// SINGLE SELECT (Radio Button)
// ═══════════════════════════════════════════════════════════════════

export function SingleSelect({ state = "Idle", selected = false, onChange }) {
  const isActive = state === "Active";
  const isDisabled = state === "Disabled";

  const borderColor = isDisabled
    ? tokens.color.border.disabled
    : isActive
    ? selected
      ? tokens.color.border.primaryActive
      : tokens.color.border.secondaryActive
    : selected
    ? tokens.color.border.primary
    : tokens.color.border.tertiaryIdle;
  const fillColor = isDisabled
    ? tokens.color.label.disabled
    : isActive
    ? tokens.color.brand.active
    : tokens.color.brand.primary;
  const bgColor = isDisabled ? tokens.color.surface.neutralSubtle : "transparent";

  return (
    <button
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: 48,
        height: 48,
        position: "relative",
        cursor: isDisabled ? "not-allowed" : "pointer",
        border: "none",
        background: "none",
        padding: 0,
      }}
      onClick={() => !isDisabled && onChange?.(!selected)}
      disabled={isDisabled}
      aria-checked={selected}
      role="radio"
    >
      {isActive && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: 100,
            background: tokens.color.label.base,
            opacity: 0.2,
          }}
        />
      )}
      <div
        style={{
          width: 20,
          height: 20,
          borderRadius: 100,
          border: `1.5px solid ${borderColor}`,
          background: bgColor,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        {selected && <div style={{ width: 10, height: 10, borderRadius: 100, background: fillColor }} />}
      </div>
    </button>
  );
}

SingleSelect.COMPONENT_SPEC = {
  figmaNode: "21282-1652",
  version: "Homebase App v1.2.0",
  props: {
    state: { type: "enum", values: ["Idle", "Active", "Disabled"], default: "Idle" },
    selected: { type: "boolean", default: false },
    onChange: { type: "function", signature: "(selected: boolean) => void" },
  },
  dimensions: {
    controlSize: "20 x 20px",
    tapTarget: "48 x 48px",
    borderRadius: "100px (circle)",
    borderWidth: "1.5px",
    innerDotSize: "10 x 10px",
  },
  notes: [
    "Active state shows 20% opacity overlay on full 48px tap target",
    "Inner dot appears only when selected",
    "Controlled component: requires onChange handler",
  ],
};

// ═══════════════════════════════════════════════════════════════════
// MULTI SELECT (Checkbox)
// ═══════════════════════════════════════════════════════════════════

export function MultiSelect({ state = "Idle", status = "Unselected", onChange }) {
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
    <button
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: 48,
        height: 48,
        position: "relative",
        cursor: isDisabled ? "not-allowed" : "pointer",
        border: "none",
        background: "none",
        padding: 0,
      }}
      onClick={() => !isDisabled && onChange?.(status === "Selected" ? "Unselected" : "Selected")}
      disabled={isDisabled}
      aria-checked={isIndeterminate ? "mixed" : isSelected}
      role="checkbox"
    >
      {isActive && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: 100,
            background: tokens.color.label.base,
            opacity: 0.2,
          }}
        />
      )}
      <div
        style={{
          width: 20,
          height: 20,
          borderRadius: 2,
          border: `1.5px solid ${border}`,
          background: bg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {isSelected && <HBIcon name="check" color={tokens.color.label.inverse} size={24} strokeWidth={2} />}
        {isIndeterminate && <HBIcon name="decrease" color={tokens.color.label.inverse} size={24} strokeWidth={2} />}
      </div>
    </button>
  );
}

MultiSelect.COMPONENT_SPEC = {
  figmaNode: "21343-2052",
  version: "Homebase App v2.0.0",
  props: {
    state: { type: "enum", values: ["Idle", "Active", "Disabled"], default: "Idle" },
    status: { type: "enum", values: ["Selected", "Unselected", "Indeterminate"], default: "Unselected" },
    onChange: { type: "function", signature: "(status: 'Selected' | 'Unselected') => void" },
  },
  dimensions: {
    controlSize: "20 x 20px",
    tapTarget: "48 x 48px",
    borderRadius: "2px",
    borderWidth: "1.5px",
    checkmarkIcon: "24 x 24px (overflows box, offset -2px)",
  },
  notes: [
    "iOS variant uses checkmark icon",
    "Android variant uses horizontal bar for indeterminate (not implemented)",
    "Checkmark icon is 24px (overflows 20px box for visual balance)",
    "Active state shows 20% opacity overlay on full 48px tap target",
    "Indeterminate status uses minus icon",
    "Controlled component: requires onChange handler",
  ],
};

// ═══════════════════════════════════════════════════════════════════
// SELECTABLE
// ═══════════════════════════════════════════════════════════════════

export function Selectable({
  element = "Checkbox",
  state = "Idle",
  selected = false,
  bordered = false,
  available = true,
  label = "Option label",
  description = "Description text",
  onChange,
}) {
  const isDisabled = state === "Disabled";

  const containerBorder = bordered
    ? `1px solid ${
        !available || isDisabled
          ? tokens.color.border.disabled
          : selected
          ? tokens.color.border.primary
          : tokens.color.border.base
      }`
    : "none";
  const containerBg = isDisabled ? tokens.color.surface.neutralSubtle : tokens.color.background.base;
  const labelColor = isDisabled ? tokens.color.label.disabled : tokens.color.label.base;
  const descColor = isDisabled ? tokens.color.label.disabled : tokens.color.label.baseSubtle;

  return (
    <div
      style={{
        display: "flex",
        gap: 16,
        padding: 16,
        borderRadius: 4,
        border: containerBorder,
        background: containerBg,
        opacity: !available ? 0.5 : 1,
        cursor: isDisabled || !available ? "not-allowed" : "pointer",
      }}
      onClick={() => !isDisabled && available && onChange?.(!selected)}
    >
      {element === "Checkbox" ? (
        <MultiSelect state={state} status={selected ? "Selected" : "Unselected"} onChange={() => onChange?.(!selected)} />
      ) : (
        <SingleSelect state={state} selected={selected} onChange={() => onChange?.(!selected)} />
      )}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 2 }}>
        <span style={{ fontFamily: tokens.font, fontSize: 16, lineHeight: "24px", fontWeight: 400, color: labelColor }}>
          {label}
        </span>
        {description && (
          <span style={{ fontFamily: tokens.font, fontSize: 13, lineHeight: "19.5px", fontWeight: 400, color: descColor }}>
            {description}
          </span>
        )}
      </div>
    </div>
  );
}

Selectable.COMPONENT_SPEC = {
  figmaNode: "34364-1359",
  version: "Homebase App v1.1.0",
  props: {
    element: { type: "enum", values: ["Checkbox", "Radio"], default: "Checkbox" },
    state: { type: "enum", values: ["Idle", "Active", "Disabled"], default: "Idle" },
    selected: { type: "boolean", default: false },
    bordered: { type: "boolean", default: false },
    available: { type: "boolean", default: true },
    label: { type: "string", default: "Option label" },
    description: { type: "string", default: "Description text" },
    onChange: { type: "function", signature: "(selected: boolean) => void" },
  },
  dimensions: {
    padding: "16px (all sides)",
    gap: "16px (control to content)",
    borderRadius: "4px",
    borderWidth: "1px (when bordered)",
  },
  notes: [
    "Compound component: combines SingleSelect/MultiSelect with content slot",
    "Bordered variant shows purple border when selected",
    "Unavailable state: 50% opacity, not-allowed cursor",
    "Description text is optional",
    "Controlled component: requires onChange handler",
  ],
};

// ═══════════════════════════════════════════════════════════════════
// TEXT INPUT
// ═══════════════════════════════════════════════════════════════════

export function TextInput({
  state = "Idle",
  variation = "Regular",
  hasUserValue = false,
  label = "Label",
  userValue = "",
  helperText = "Helper text",
  charCount = "0/250",
  showHelper = true,
  showCharCount = true,
  showClear = true,
  showIcon = true,
  onClear,
  onChange,
}) {
  const isActive = state === "Active";
  const isDisabled = state === "Disabled";
  const isError = state === "Error";
  const isDisplay = variation === "Display";

  const labelColor = isError
    ? tokens.color.negative.primary
    : isDisabled
    ? tokens.color.label.disabled
    : tokens.color.label.baseSubtle;
  const valueColor = isDisabled ? tokens.color.label.disabled : tokens.color.label.base;
  const dividerColor = isError
    ? tokens.color.border.negative
    : isDisabled
    ? tokens.color.border.disabled
    : isActive
    ? tokens.color.border.primaryActive
    : tokens.color.border.secondaryIdle;
  const helperColor = isError
    ? tokens.color.negative.primary
    : isDisabled
    ? tokens.color.label.disabled
    : tokens.color.label.baseSubtle;
  const iconColor = isDisabled ? tokens.color.label.disabled : tokens.color.label.baseSubtle;

  return (
    <div
      style={{
        width: 300,
        background: tokens.color.background.base,
        display: "flex",
        flexDirection: "column",
        gap: 4,
        paddingTop: hasUserValue && !isDisplay ? 4 : 20,
      }}
    >
      {/* Label + Value */}
      <div style={{ display: "flex", alignItems: "flex-end" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          {hasUserValue && !isDisplay && (
            <span style={{ fontFamily: tokens.font, fontSize: 13, lineHeight: "19.5px", fontWeight: 400, color: labelColor }}>
              {label}
            </span>
          )}
          {hasUserValue ? (
            <span style={{ fontFamily: tokens.font, fontSize: 16, lineHeight: "24px", fontWeight: 400, color: valueColor }}>
              {userValue}
            </span>
          ) : (
            <span
              style={{
                fontFamily: tokens.font,
                fontSize: 16,
                lineHeight: "24px",
                fontWeight: 400,
                color: isDisabled ? tokens.color.label.disabled : tokens.color.label.base,
              }}
            >
              {label}
            </span>
          )}
        </div>
        <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
          {showClear && (
            <button
              style={{ border: "none", background: "none", padding: 0, cursor: isDisabled ? "not-allowed" : "pointer" }}
              onClick={onClear}
              disabled={isDisabled}
              aria-label="Clear"
            >
              <HBIcon name="dismiss" color={iconColor} size={24} />
            </button>
          )}
          {showIcon && <HBIcon name="view" color={iconColor} size={24} />}
        </div>
      </div>
      {/* Divider */}
      <div style={{ height: 1, background: dividerColor, width: "100%" }} />
      {/* Helper + Counter */}
      <div style={{ display: "flex", gap: 4, fontFamily: tokens.font, fontSize: 13, lineHeight: "19.5px", fontWeight: 400 }}>
        {showHelper && <span style={{ flex: 1, color: helperColor }}>{helperText}</span>}
        {showCharCount && (
          <span style={{ color: isError ? tokens.color.label.baseSubtle : helperColor, textAlign: "right", whiteSpace: "nowrap" }}>
            {charCount}
          </span>
        )}
      </div>
    </div>
  );
}

TextInput.COMPONENT_SPEC = {
  figmaNode: "21308-21777",
  version: "Homebase App v2.2.0",
  props: {
    state: { type: "enum", values: ["Idle", "Active", "Error", "Disabled"], default: "Idle" },
    variation: { type: "enum", values: ["Regular", "Display"], default: "Regular" },
    hasUserValue: { type: "boolean", default: false },
    label: { type: "string", default: "Label" },
    userValue: { type: "string", default: "" },
    helperText: { type: "string", default: "Helper text" },
    charCount: { type: "string", default: "0/250" },
    showHelper: { type: "boolean", default: true },
    showCharCount: { type: "boolean", default: true },
    showClear: { type: "boolean", default: true },
    showIcon: { type: "boolean", default: true },
    onClear: { type: "function", signature: "() => void" },
    onChange: { type: "function", signature: "(value: string) => void" },
  },
  dimensions: {
    width: "300px (default)",
    dividerHeight: "1px",
    topPadding: "20px (empty), 4px (has value, Regular)",
    iconSize: "24 x 24px",
    iconGap: "8px",
  },
  notes: [
    "Regular variation: label floats above value when filled",
    "Display variation: label hidden when value present, always 20px top padding",
    "Divider color changes based on state (Idle → Active → Error → Disabled)",
    "Clear icon (dismiss) is optional",
    "Right icon (view) is optional and configurable",
    "Helper text turns red in error state",
    "Controlled component: parent manages userValue state",
  ],
};

// ═══════════════════════════════════════════════════════════════════
// PILL
// ═══════════════════════════════════════════════════════════════════

export function Pill({ state = "Idle", selected = false, variation = "Single Select", label = "Label", onChange }) {
  const isActive = state === "Active";
  const isDisabled = state === "Disabled";
  const isMulti = variation === "Multiselect";

  let bg, border, textColor;
  if (isDisabled && selected) {
    bg = tokens.color.surface.neutralSubtle;
    border = tokens.color.border.disabledSubtle;
    textColor = tokens.color.label.disabled;
  } else if (isDisabled && !selected) {
    bg = tokens.color.background.base;
    border = tokens.color.border.disabledSubtle;
    textColor = tokens.color.label.disabled;
  } else if (isActive && selected) {
    bg = tokens.color.brand.active;
    border = tokens.color.brand.active;
    textColor = tokens.color.label.inverse;
  } else if (isActive && !selected) {
    bg = tokens.color.background.tertiaryActive;
    border = tokens.color.border.secondaryActive;
    textColor = tokens.color.label.base;
  } else if (selected) {
    bg = tokens.color.brand.primary;
    border = tokens.color.brand.primary;
    textColor = tokens.color.label.inverse;
  } else {
    bg = tokens.color.background.base;
    border = tokens.color.border.tertiaryIdle;
    textColor = tokens.color.label.base;
  }

  return (
    <button
      style={{
        display: "inline-flex",
        paddingTop: 10,
        paddingBottom: 10,
        border: "none",
        background: "none",
        padding: 0,
        cursor: isDisabled ? "not-allowed" : "pointer",
      }}
      onClick={() => !isDisabled && onChange?.(!selected)}
      disabled={isDisabled}
      aria-pressed={selected}
    >
      <div
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          height: 28,
          paddingLeft: isMulti && selected ? 0 : 8,
          paddingRight: 8,
          borderRadius: 50,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: 50,
            background: bg,
            border: `1.5px solid ${border}`,
            boxSizing: "border-box",
          }}
        />
        {isActive && <div style={{ position: "absolute", inset: 0, background: tokens.color.label.base, opacity: 0.2 }} />}
        {isMulti && selected && (
          <div style={{ position: "relative", zIndex: 1 }}>
            <HBIcon
              name="check"
              color={isDisabled ? tokens.color.label.disabled : tokens.color.label.inverse}
              size={24}
              strokeWidth={2}
            />
          </div>
        )}
        <span
          style={{
            position: "relative",
            zIndex: 1,
            fontFamily: tokens.font,
            fontSize: 16,
            lineHeight: "24px",
            fontWeight: 400,
            color: textColor,
            whiteSpace: "nowrap",
          }}
        >
          {label}
        </span>
      </div>
    </button>
  );
}

Pill.COMPONENT_SPEC = {
  figmaNode: "22181-9384",
  version: "Homebase App v2.2.0",
  props: {
    state: { type: "enum", values: ["Idle", "Active", "Disabled"], default: "Idle" },
    selected: { type: "boolean", default: false },
    variation: { type: "enum", values: ["Single Select", "Multiselect"], default: "Single Select" },
    label: { type: "string", default: "Label" },
    onChange: { type: "function", signature: "(selected: boolean) => void" },
  },
  dimensions: {
    contentHeight: "28px",
    verticalPadding: "10px top + 10px bottom",
    horizontalPadding: "8px (unselected or single), 0px left + 8px right (multiselect selected)",
    borderRadius: "50px (pill)",
    borderWidth: "1.5px",
    checkIcon: "24 x 24px (multiselect selected)",
  },
  notes: [
    "Single Select: no icon, toggles purple fill when selected",
    "Multiselect: shows check icon when selected, left padding = 0",
    "Active state: 20% opacity overlay on top of background",
    "Controlled component: requires onChange handler",
  ],
};

export { tokens };
