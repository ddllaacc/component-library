import { useState } from "react";

// Homebase Batch 4: Overlay Components
// Extracted from Figma HB V2 App Components (mN0VlXdyPJ8XLn5BOotiGm)
// Version: 2.2.0

// ─── SHARED TOKENS ───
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
      primary: "#7B189F",
      inverseProminent: "#211E22",
      positiveSubtle: "#B3DBB3",
      negativeSubtle: "#F8C4C4",
      warningSubtle: "#FFC494",
      neutralSubtle: "#D1D1D6",
    },
    border: { base: "#D1D1D6", primary: "#7B189F", secondary: "#211E22" },
    surface: { base: "#FFFFFF" },
    veil: "#4D4A4F",
  },
  spacing: { 500: 4, 1000: 8, 1500: 12, 2000: 16, 2500: 20, 3000: 24, 4000: 32 },
  radius: { small: 4, medium: 8, large: 12, button: 50 },
  shadow: {
    mid: "0px 3px 6px 0px rgba(33,30,34,0.2)",
    sky: "0px 7px 14px 0px rgba(33,30,34,0.2)",
  },
  font: "'Poppins', -apple-system, BlinkMacSystemFont, sans-serif",
};

// ─── ICON DATA ───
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
  check: [
    { d: "M 17 7 L 10.45 16.74 L 6 12.2", stroke: true },
  ],
};

const Icon = ({ name, color = "#211E22", size = 24, strokeWidth = 1.5 }) => {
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
};

// ─── SHARED UTILITIES ───
const DragIndicator = () => (
  <div style={{ display: "flex", justifyContent: "center", padding: "10px 0" }}>
    <div style={{ width: 40, height: 4, borderRadius: 4, background: tokens.color.border.base }} />
  </div>
);

const Divider = ({ color = tokens.color.border.base }) => (
  <div style={{ width: "100%", height: 1, background: color }} />
);

// ─────────────────────────────────────────────────────────────────────────────
// BOTTOM SHEET
// ─────────────────────────────────────────────────────────────────────────────

export function BottomSheet({
  height = "auto",
  showHeading = true,
  heading = "Heading",
  showDismiss = true,
  showDragIndicator = true,
  scroll = false,
  children,
  onDismiss,
}) {
  const maxH = height === "max" ? 740 : "auto";

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: `rgba(77,74,79,0.5)`,
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        zIndex: 1000,
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 375,
          background: tokens.color.surface.base,
          borderRadius: "8px 8px 0 0",
          display: "flex",
          flexDirection: "column",
          maxHeight: maxH === "auto" ? "90vh" : maxH,
          boxShadow: tokens.shadow.sky,
        }}
      >
        {showDragIndicator && <DragIndicator />}
        {(showHeading || showDismiss) && (
          <div style={{ display: "flex", alignItems: "center", height: 48, padding: "0 16px", position: "relative" }}>
            {scroll && showHeading && (
              <span
                style={{
                  position: "absolute",
                  left: "50%",
                  transform: "translateX(-50%)",
                  fontFamily: tokens.font,
                  fontSize: 17.5,
                  fontWeight: 700,
                  lineHeight: "24.5px",
                  color: tokens.color.label.base,
                }}
              >
                {heading}
              </span>
            )}
            {showDismiss && (
              <div
                onClick={onDismiss}
                style={{
                  marginLeft: "auto",
                  cursor: "pointer",
                  width: 48,
                  height: 48,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Icon name="dismiss" color={tokens.color.label.baseSubtle} size={24} />
              </div>
            )}
          </div>
        )}
        {scroll && <Divider />}
        <div style={{ padding: 16, flex: 1, overflow: scroll ? "auto" : "hidden" }}>
          {!scroll && showHeading && (
            <div style={{ paddingTop: 8, paddingBottom: 24 }}>
              <span style={{ fontFamily: tokens.font, fontSize: 27.126, fontWeight: 700, color: tokens.color.label.base, lineHeight: "32.55px" }}>
                {heading}
              </span>
            </div>
          )}
          {children}
        </div>
      </div>
    </div>
  );
}

BottomSheet.COMPONENT_SPEC = {
  name: "BottomSheet",
  version: "2.2.0",
  figmaNode: "21651:3026",
  description: "Modal container anchored to bottom of viewport with veil overlay. Supports two scroll modes: nav header with inline heading (scroll=false) or sticky nav header with scrollable body (scroll=true).",
  props: {
    height: { type: "string", values: ["auto", "max"], default: "auto", description: "Content-driven or max (740px on mobile)" },
    showHeading: { type: "boolean", default: true, description: "Show heading text in nav header (scroll mode) or as non-sticky heading in body (no-scroll mode)" },
    heading: { type: "string", default: "Heading", description: "Heading text" },
    showDismiss: { type: "boolean", default: true, description: "Show dismiss button in nav header" },
    showDragIndicator: { type: "boolean", default: true, description: "Show drag indicator at top" },
    scroll: { type: "boolean", default: false, description: "Enable scroll mode: sticky nav header + scrollable body" },
    children: { type: "node", description: "Body content (instance-swap slot)" },
    onDismiss: { type: "function", description: "Callback when dismiss button is clicked" },
  },
  slots: {
    header: "Navigation header with optional drag indicator, centered heading (scroll mode only), and dismiss button",
    body: "Content slot. In no-scroll mode, includes non-sticky heading. In scroll mode, body is scrollable.",
    footer: "Not included in BottomSheet. Use StickyFooter sub-component if needed.",
  },
  tokens: {
    veil: "rgba(77,74,79,0.5) — #4D4A4F @ 50%",
    background: "surface.base (#FFFFFF)",
    borderRadius: "8px (top corners only)",
    navHeaderHeight: "48px",
    navHeadingFont: "17.5px / 700 / 24.5px LH",
    nonStickyHeadingFont: "27.126px / 700 / 32.55px LH",
    bodyPadding: "16px",
    dragIndicator: "40 x 4px, r4, background.neutralSubtle (#D1D1D6)",
    shadow: "elevation.sky (0px 7px 14px rgba(33,30,34,0.2))",
  },
  notes: [
    "Veil is full viewport overlay with 50% opacity",
    "Sheet is anchored to bottom, width: 100% (max-width 375px on mobile)",
    "No-scroll mode: heading appears inside body, body overflow hidden",
    "Scroll mode: heading appears in nav header (centered), body overflow auto",
    "Dismiss icon color: label.baseSubtle (#4D4A4F)",
  ],
};

// ─── SUB-COMPONENT: Sticky Footer ───
export function StickyFooter({ primaryLabel = "Primary", secondaryLabel, onPrimary, onSecondary, showSecondary = false }) {
  return (
    <div
      style={{
        width: "100%",
        padding: "16px 16px 24px",
        borderTop: `1px solid #DFD6C2`,
        background: tokens.color.surface.base,
        display: "flex",
        gap: 16,
      }}
    >
      {showSecondary && (
        <div
          onClick={onSecondary}
          style={{
            flex: 1,
            height: 48,
            borderRadius: 50,
            border: `1px solid ${tokens.color.border.primary}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: tokens.color.label.primary,
            fontSize: 16,
            fontWeight: 400,
            fontFamily: tokens.font,
            cursor: "pointer",
          }}
        >
          {secondaryLabel || "Secondary"}
        </div>
      )}
      <div
        onClick={onPrimary}
        style={{
          flex: 1,
          height: 48,
          borderRadius: 50,
          background: tokens.color.background.primary,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: tokens.color.label.inverse,
          fontSize: 16,
          fontWeight: 400,
          fontFamily: tokens.font,
          cursor: "pointer",
        }}
      >
        {primaryLabel}
      </div>
    </div>
  );
}

StickyFooter.COMPONENT_SPEC = {
  name: "StickyFooter",
  version: "2.2.0",
  figmaNode: "43957:7821",
  description: "Sticky footer for BottomSheet and FullSheet. Supports primary CTA and optional secondary action.",
  props: {
    primaryLabel: { type: "string", default: "Primary", description: "Primary button label" },
    secondaryLabel: { type: "string", description: "Secondary button label (optional)" },
    showSecondary: { type: "boolean", default: false, description: "Show secondary button" },
    onPrimary: { type: "function", description: "Primary button click handler" },
    onSecondary: { type: "function", description: "Secondary button click handler" },
  },
  tokens: {
    width: "375px (full sheet width)",
    padding: "16px top, 16px L/R, 24px bottom",
    borderTop: "1px solid #DFD6C2",
    buttonHeight: "48px",
    buttonRadius: "50px (pill)",
    primaryBg: "background.primary (#7B189F)",
    secondaryBorder: "border.primary (#7B189F)",
    gap: "16px",
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// FULL SHEET
// ─────────────────────────────────────────────────────────────────────────────

export function FullSheet({ scroll = false, showFooter = true, heading = "Heading", children, footer, onDismiss }) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: tokens.color.surface.base,
        display: "flex",
        flexDirection: "column",
        zIndex: 1000,
      }}
    >
      {/* Status bar placeholder */}
      <div
        style={{
          height: 24,
          padding: "4px 8px",
          display: "flex",
          justifyContent: "flex-end",
          fontSize: 14,
          fontFamily: "Helvetica, sans-serif",
          color: tokens.color.label.base,
        }}
      >
        <span>9:41</span>
      </div>
      {/* Nav header */}
      <div style={{ display: "flex", alignItems: "center", height: 48, padding: "0 16px", position: "relative" }}>
        {scroll && (
          <span
            style={{
              position: "absolute",
              left: "50%",
              transform: "translateX(-50%)",
              fontFamily: tokens.font,
              fontSize: 17.5,
              fontWeight: 700,
              lineHeight: "24.5px",
              color: tokens.color.label.base,
            }}
          >
            {heading}
          </span>
        )}
        <div
          onClick={onDismiss}
          style={{
            marginLeft: "auto",
            cursor: "pointer",
            width: 48,
            height: 48,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon name="dismiss" color={tokens.color.label.baseSubtle} size={24} />
        </div>
      </div>
      {scroll && <Divider />}
      <div style={{ flex: 1, padding: 16, overflow: scroll ? "auto" : "hidden", display: "flex", flexDirection: "column" }}>
        {!scroll && (
          <div style={{ paddingTop: 8, paddingBottom: 24 }}>
            <span style={{ fontFamily: tokens.font, fontSize: 27.126, fontWeight: 700, color: tokens.color.label.base, lineHeight: "32.55px" }}>
              {heading}
            </span>
          </div>
        )}
        {children}
      </div>
      {showFooter && (footer || <StickyFooter />)}
    </div>
  );
}

FullSheet.COMPONENT_SPEC = {
  name: "FullSheet",
  version: "2.2.0",
  figmaNode: "43957:1856",
  description: "Full-screen modal with status bar, nav header, body content, and optional sticky footer. No veil overlay.",
  props: {
    scroll: { type: "boolean", default: false, description: "Enable scroll mode: sticky nav header + scrollable body" },
    showFooter: { type: "boolean", default: true, description: "Show sticky footer" },
    heading: { type: "string", default: "Heading", description: "Heading text" },
    children: { type: "node", description: "Body content (instance-swap slot)" },
    footer: { type: "node", description: "Custom footer component (defaults to StickyFooter)" },
    onDismiss: { type: "function", description: "Callback when dismiss button is clicked" },
  },
  slots: {
    statusBar: "24px height, displays time (9:41)",
    header: "Navigation header with centered heading (scroll mode only) and dismiss button",
    body: "Content slot. In no-scroll mode, includes non-sticky heading. In scroll mode, body is scrollable.",
    footer: "Optional sticky footer (StickyFooter component). 88px spacer prevents content from hiding behind it.",
  },
  tokens: {
    dimensions: "375 x 812px (mobile)",
    statusBarHeight: "24px",
    navHeaderHeight: "48px",
    navHeadingFont: "17.5px / 700 / 24.5px LH",
    nonStickyHeadingFont: "27.126px / 700 / 32.55px LH",
    bodyPadding: "16px",
    background: "surface.base (#FFFFFF)",
  },
  notes: [
    "No veil overlay (unlike BottomSheet)",
    "Full-screen takeover",
    "No-scroll mode: heading inside body, body overflow auto",
    "Scroll mode: heading in nav header (centered), body overflow auto",
    "Footer space holder (88px) prevents content from hiding behind absolute-positioned sticky footer",
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// BANNER
// ─────────────────────────────────────────────────────────────────────────────

export function Banner({
  variation = "muted",
  showIcon = true,
  showTitle = true,
  title = "Title",
  description = "Description",
  showActions = true,
  onPrimary,
  onSecondary,
}) {
  const config = {
    muted: { bg: tokens.color.background.neutralSubtle, icon: "information", textColor: tokens.color.label.base },
    success: { bg: tokens.color.background.positiveSubtle, icon: "success", textColor: tokens.color.label.base },
    error: { bg: tokens.color.background.negativeSubtle, icon: "alert", textColor: tokens.color.label.base },
    warning: { bg: tokens.color.background.warningSubtle, icon: "warning", textColor: tokens.color.label.base },
  }[variation] || { bg: tokens.color.background.neutralSubtle, icon: "information", textColor: tokens.color.label.base };

  return (
    <div
      style={{
        width: 343,
        borderRadius: 8,
        padding: 16,
        background: config.bg,
        display: "flex",
        gap: 12,
        fontFamily: tokens.font,
      }}
    >
      {showIcon && <Icon name={config.icon} color={config.textColor} size={24} />}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 16, lineHeight: "24px", color: config.textColor }}>
          {showTitle && <span style={{ fontWeight: 700 }}>{title}</span>}
          <span style={{ fontWeight: 400 }}>{description}</span>
        </div>
        {showActions && (
          <div style={{ display: "flex", gap: 16, alignItems: "center", justifyContent: "flex-end" }}>
            <span onClick={onSecondary} style={{ fontSize: 16, color: config.textColor, textDecoration: "underline", cursor: "pointer" }}>
              Secondary
            </span>
            <div
              onClick={onPrimary}
              style={{
                height: 32,
                padding: "0 12px",
                borderRadius: 50,
                border: `1px solid ${tokens.color.border.secondary}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 16,
                color: config.textColor,
                cursor: "pointer",
                fontFamily: tokens.font,
              }}
            >
              Primary
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

Banner.COMPONENT_SPEC = {
  name: "Banner",
  version: "2.2.0",
  figmaNode: "21950:4923",
  description: "Inline messaging component for contextual feedback. Supports muted, success, error, and warning variations with optional icon, title, and action row.",
  props: {
    variation: { type: "string", values: ["muted", "success", "error", "warning"], default: "muted", description: "Visual style and semantic meaning" },
    showIcon: { type: "boolean", default: true, description: "Show leading icon" },
    showTitle: { type: "boolean", default: true, description: "Show title text (bold)" },
    title: { type: "string", default: "Title", description: "Title text" },
    description: { type: "string", default: "Description", description: "Description text (always shown)" },
    showActions: { type: "boolean", default: true, description: "Show action row with primary button and secondary link" },
    onPrimary: { type: "function", description: "Primary button click handler" },
    onSecondary: { type: "function", description: "Secondary link click handler" },
  },
  variations: {
    muted: { background: "#D1D1D6 (neutralSubtle)", icon: "information", textColor: "#211E22" },
    success: { background: "#B3DBB3 (positiveSubtle)", icon: "success", textColor: "#211E22" },
    error: { background: "#F8C4C4 (negativeSubtle)", icon: "alert", textColor: "#211E22" },
    warning: { background: "#FFC494 (warningSubtle)", icon: "warning", textColor: "#211E22" },
  },
  tokens: {
    width: "343px",
    borderRadius: "8px",
    padding: "16px",
    iconGap: "12px (icon to text)",
    titleFont: "16px / 700 / 24px",
    descriptionFont: "16px / 400 / 24px",
    actionGap: "16px",
    primaryButtonHeight: "32px",
    primaryButtonPadding: "0 12px",
    primaryButtonRadius: "50px",
    primaryButtonBorder: "1px solid #211E22",
    secondaryLink: "16px, underline",
  },
  notes: ["Text color is label.base (#211E22) for all non-deprecated variations", "Primary button border color is border.secondary (#211E22)"],
};

// ─────────────────────────────────────────────────────────────────────────────
// ALERT
// ─────────────────────────────────────────────────────────────────────────────

export function Alert({
  variation = "standard",
  showImage = true,
  image,
  heading = "Alert Heading",
  details = "Details",
  showTertiary = true,
  primaryLabel = "Primary Action",
  tertiaryLabel = "Tertiary Button",
  onPrimary,
  onTertiary,
}) {
  const btnBg = variation === "destructive" ? tokens.color.negative.primary : tokens.color.background.primary;

  return (
    <div
      style={{
        width: 375,
        background: tokens.color.surface.base,
        borderRadius: "8px 8px 0 0",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingBottom: 32,
        fontFamily: tokens.font,
      }}
    >
      {showImage && (
        <div style={{ width: "100%", height: 160, background: "#E5E5E5", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
          {image || (
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
              <rect x="12" y="16" width="24" height="16" rx="2" stroke="#999" strokeWidth="1.5" />
              <path d="M12 16L24 28L36 16" stroke="#999" strokeWidth="1.5" />
            </svg>
          )}
        </div>
      )}
      <div style={{ display: "flex", flexDirection: "column", gap: 32, alignItems: "center", width: "100%" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 8,
            alignItems: "center",
            paddingTop: 32,
            paddingLeft: 32,
            paddingRight: 32,
            textAlign: "center",
            color: tokens.color.label.base,
          }}
        >
          <span style={{ fontSize: 27.126, fontWeight: 700, lineHeight: "32.55px" }}>{heading}</span>
          <span style={{ fontSize: 16, lineHeight: "24px" }}>{details}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "center" }}>
          <div
            onClick={onPrimary}
            style={{
              height: 48,
              padding: "0 32px",
              borderRadius: 50,
              background: btnBg,
              color: tokens.color.label.inverse,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 16,
              cursor: "pointer",
            }}
          >
            {primaryLabel}
          </div>
          {showTertiary && (
            <div
              onClick={onTertiary}
              style={{
                height: 48,
                padding: "0 32px",
                color: tokens.color.label.primary,
                fontSize: 16,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                textDecoration: "underline",
                cursor: "pointer",
              }}
            >
              {tertiaryLabel}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

Alert.COMPONENT_SPEC = {
  name: "Alert",
  version: "2.2.0",
  figmaNode: "21987:23949",
  description: "Modal dialog for critical decisions. Centered layout with optional hero image, heading, details, primary action, and tertiary link. Standard and destructive variations.",
  props: {
    variation: { type: "string", values: ["standard", "destructive"], default: "standard", description: "Semantic variation affecting primary button color" },
    showImage: { type: "boolean", default: true, description: "Show hero image slot" },
    image: { type: "node", description: "Custom image component (defaults to placeholder)" },
    heading: { type: "string", default: "Alert Heading", description: "Heading text" },
    details: { type: "string", default: "Details", description: "Details text" },
    showTertiary: { type: "boolean", default: true, description: "Show tertiary link button" },
    primaryLabel: { type: "string", default: "Primary Action", description: "Primary button label" },
    tertiaryLabel: { type: "string", default: "Tertiary Button", description: "Tertiary link label" },
    onPrimary: { type: "function", description: "Primary button click handler" },
    onTertiary: { type: "function", description: "Tertiary link click handler" },
  },
  variations: {
    standard: { primaryBg: "#7B189F (background.primary)" },
    destructive: { primaryBg: "#9B1000 (negative.primary)" },
  },
  tokens: {
    width: "375px",
    borderRadius: "8px (top corners only)",
    background: "surface.base (#FFFFFF)",
    imageHeight: "160px",
    headingFont: "27.126px / 700 / 32.55px",
    detailsFont: "16px / 400 / 24px",
    titlesPadding: "32px top, 32px L/R",
    titlesGap: "8px",
    contentGap: "32px (between titles and actions)",
    actionsGap: "8px",
    primaryButtonHeight: "48px",
    primaryButtonPadding: "0 32px",
    primaryButtonRadius: "50px",
    tertiaryColor: "label.primary (#7B189F)",
    tertiaryDecoration: "underline",
  },
  notes: [
    "Image slot accepts full-width Image component",
    "Text alignment is center",
    "Tertiary button is a text link with underline, not a bordered button",
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// SNACKBAR
// ─────────────────────────────────────────────────────────────────────────────

export function Snackbar({ label = "Label", showAction = true, showSecondary = true, showImage = true, image, onAction, onSecondary }) {
  return (
    <div
      style={{
        width: 342,
        borderRadius: 8,
        padding: "8px 12px",
        background: tokens.color.background.inverseProminent,
        display: "flex",
        gap: 12,
        alignItems: "center",
        fontFamily: tokens.font,
        boxShadow: tokens.shadow.mid,
      }}
    >
      {showImage && (
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: 4,
            background: "#555",
            flexShrink: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          {image || (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <rect x="4" y="6" width="12" height="8" rx="1" stroke="#888" strokeWidth="1" />
            </svg>
          )}
        </div>
      )}
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <span style={{ fontSize: 16, lineHeight: "24px", color: tokens.color.label.inverse }}>{label}</span>
        {showSecondary && (
          <span onClick={onSecondary} style={{ fontSize: 16, lineHeight: "24px", color: tokens.color.label.inverse, textDecoration: "underline", cursor: "pointer" }}>
            Secondary Action
          </span>
        )}
      </div>
      {showAction && (
        <span onClick={onAction} style={{ fontSize: 16, lineHeight: "24px", color: tokens.color.label.inverse, textDecoration: "underline", cursor: "pointer", flexShrink: 0 }}>
          Action
        </span>
      )}
    </div>
  );
}

Snackbar.COMPONENT_SPEC = {
  name: "Snackbar",
  version: "2.2.0",
  figmaNode: "22061:31888",
  description: "Transient feedback bar anchored to the bottom of the viewport. Dark inverse background with label, optional image/icon, primary action link, and secondary action link.",
  props: {
    label: { type: "string", default: "Label", description: "Label text" },
    showAction: { type: "boolean", default: true, description: "Show primary action link (right-aligned)" },
    showSecondary: { type: "boolean", default: true, description: "Show secondary action link (below label)" },
    showImage: { type: "boolean", default: true, description: "Show image/icon slot" },
    image: { type: "node", description: "Custom image/icon component (defaults to placeholder)" },
    onAction: { type: "function", description: "Primary action click handler" },
    onSecondary: { type: "function", description: "Secondary action click handler" },
  },
  tokens: {
    width: "342px",
    borderRadius: "8px",
    padding: "8px 12px",
    background: "background.inverseProminent (#211E22)",
    shadow: "mid (0px 3px 6px rgba(33,30,34,0.2))",
    imageSize: "40 x 40px",
    imageRadius: "4px (small)",
    iconGap: "12px",
    labelFont: "16px / 400 / 24px",
    labelColor: "label.inverse (#FFFFFF)",
    actionFont: "16px / underline",
    actionColor: "label.inverse (#FFFFFF)",
    actionMaxWidth: "80px",
  },
  notes: [
    "Image/icon slot is 40x40px with 4px border radius",
    "Action link is right-aligned with max-width 80px",
    "Secondary action appears below label text (not in action row)",
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// TOOLTIP
// ─────────────────────────────────────────────────────────────────────────────

export function Tooltip({ text = "Text label", caretPosition = "top", caretAlignment = "center", density = "default" }) {
  const pad = density === "condensed" ? 8 : 16;
  const caretSize = 8;

  const getCaretStyle = () => {
    const base = { position: "absolute", width: 0, height: 0 };
    const align = caretAlignment === "start" ? "12px" : caretAlignment === "end" ? "calc(100% - 20px)" : "calc(50% - 4px)";

    switch (caretPosition) {
      case "top":
        return {
          ...base,
          top: -caretSize,
          left: align,
          borderLeft: `${caretSize}px solid transparent`,
          borderRight: `${caretSize}px solid transparent`,
          borderBottom: `${caretSize}px solid ${tokens.color.background.inverseProminent}`,
        };
      case "bottom":
        return {
          ...base,
          bottom: -caretSize,
          left: align,
          borderLeft: `${caretSize}px solid transparent`,
          borderRight: `${caretSize}px solid transparent`,
          borderTop: `${caretSize}px solid ${tokens.color.background.inverseProminent}`,
        };
      case "left":
        return {
          ...base,
          left: -caretSize,
          top: align,
          borderTop: `${caretSize}px solid transparent`,
          borderBottom: `${caretSize}px solid transparent`,
          borderRight: `${caretSize}px solid ${tokens.color.background.inverseProminent}`,
        };
      case "right":
        return {
          ...base,
          right: -caretSize,
          top: align,
          borderTop: `${caretSize}px solid transparent`,
          borderBottom: `${caretSize}px solid transparent`,
          borderLeft: `${caretSize}px solid ${tokens.color.background.inverseProminent}`,
        };
      default:
        return {};
    }
  };

  return (
    <div
      style={{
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
      }}
    >
      <div style={getCaretStyle()} />
      {text}
    </div>
  );
}

Tooltip.COMPONENT_SPEC = {
  name: "Tooltip",
  version: "2.2.0",
  figmaNode: "21887:5314",
  description: "Dark contextual popover with directional caret. Supports top/bottom/left/right positioning with start/center/end alignment. Default and condensed spacing densities.",
  props: {
    text: { type: "string", default: "Text label", description: "Tooltip text" },
    caretPosition: { type: "string", values: ["top", "bottom", "left", "right"], default: "top", description: "Caret position relative to tooltip body" },
    caretAlignment: { type: "string", values: ["start", "center", "end"], default: "center", description: "Caret alignment along the edge" },
    density: { type: "string", values: ["default", "condensed"], default: "default", description: "Spacing density" },
  },
  tokens: {
    background: "background.inverseProminent (#211E22)",
    borderRadius: "4px",
    shadow: "mid (0px 3px 6px rgba(33,30,34,0.2))",
    textFont: "13px / 400 / 19.5px",
    textColor: "label.inverse (#FFFFFF)",
    textAlign: "center",
    paddingDefault: "16px",
    paddingCondensed: "8px",
    caretSize: "8px (triangle dimension on pointing axis)",
  },
  notes: [
    "Caret is rendered as a CSS triangle using transparent borders",
    "Alignment values (start/center/end) map to absolute positioning offsets",
    "iOS platform uses native TipKit with backdrop-filter blur",
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// ACTION SHEET
// ─────────────────────────────────────────────────────────────────────────────

export function ActionSheet({ actions = [], onCancel }) {
  return (
    <div
      style={{
        width: 375,
        background: tokens.color.surface.base,
        borderRadius: "8px 8px 0 0",
        overflow: "hidden",
        fontFamily: tokens.font,
      }}
    >
      {actions.map((action, i) => (
        <ActionSheetRow key={i} icon={action.icon} label={action.label} onClick={action.onClick} />
      ))}
      <div
        onClick={onCancel}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: 57,
          borderBottom: `1px solid ${tokens.color.border.base}`,
          cursor: "pointer",
        }}
      >
        <span style={{ fontSize: 16, color: tokens.color.label.primary, textDecoration: "underline" }}>Cancel</span>
      </div>
    </div>
  );
}

ActionSheet.COMPONENT_SPEC = {
  name: "ActionSheet",
  version: "2.2.0",
  figmaNode: "22067:11954",
  description: "List of labeled actions with icons that slides up from the bottom. Each row has a leading icon and primary-colored label. Always includes a Cancel button at the bottom.",
  props: {
    actions: {
      type: "array",
      default: [],
      description: "Array of action objects: { icon: string, label: string, onClick: function }. Max 5 rows.",
    },
    onCancel: { type: "function", description: "Cancel button click handler" },
  },
  tokens: {
    width: "375px",
    borderRadius: "8px (top corners only)",
    background: "surface.base (#FFFFFF)",
    rowHeight: "57px",
    rowPadding: "16px",
    rowGap: "12px (icon to label)",
    rowBorder: "border-bottom 1px solid border.base (#D1D1D6)",
    iconSize: "24x24px",
    iconColor: "label.primary (#7B189F)",
    labelFont: "16px / 400 / 24px",
    labelColor: "label.primary (#7B189F)",
    cancelFont: "16px / underline",
    cancelColor: "label.primary (#7B189F)",
  },
  notes: ["Max 5 action rows", "Cancel row is always shown at bottom", "All labels and icons use primary color (#7B189F)"],
};

// ─── SUB-COMPONENT: Action Sheet Row ───
export function ActionSheetRow({ icon = "check", label = "Label", onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        display: "flex",
        gap: 12,
        alignItems: "center",
        height: 57,
        padding: "0 16px",
        borderBottom: `1px solid ${tokens.color.border.base}`,
        cursor: "pointer",
      }}
    >
      <Icon name={icon} color={tokens.color.label.primary} size={24} />
      <span style={{ fontSize: 16, lineHeight: "24px", color: tokens.color.label.primary, fontFamily: tokens.font }}>{label}</span>
    </div>
  );
}

ActionSheetRow.COMPONENT_SPEC = {
  name: "ActionSheetRow",
  version: "2.2.0",
  figmaNode: "22067:11954 (base component)",
  description: "Single action row for ActionSheet. Leading icon and label, both in primary color.",
  props: {
    icon: { type: "string", default: "check", description: "Icon name from ICON_PATHS" },
    label: { type: "string", default: "Label", description: "Action label" },
    onClick: { type: "function", description: "Row click handler" },
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// LOADING COMPONENT
// ─────────────────────────────────────────────────────────────────────────────

export function LoadingComponent({ size = "large", color = "primary", appearance = "wayfair", showLabel = true, label = "Loading..." }) {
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
              <rect key={i} x={-4} y={-14} width={8} height={12} rx={2} fill={c} opacity={0.25 + i * 0.25} transform={`rotate(${angle})`} />
            ))}
          </g>
        </svg>
      ) : (
        <svg width={spinnerSize} height={spinnerSize} viewBox="0 0 37 37" style={{ animation: "hb-spin 0.8s linear infinite" }}>
          <circle cx="18.5" cy="18.5" r="14" stroke={c} strokeWidth="3" fill="none" opacity="0.25" />
          <path d={`M 18.5 4.5 A 14 14 0 0 1 32.5 18.5`} stroke={c} strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      )}
      {showLabel && <span style={{ fontSize: labelSize, lineHeight: labelLH, color: labelColor, whiteSpace: "nowrap" }}>{label}</span>}
      <style>{`@keyframes hb-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

LoadingComponent.COMPONENT_SPEC = {
  name: "LoadingComponent",
  version: "2.2.0",
  figmaNode: "21530:3388",
  description: "Animated loading indicators. Custom Wayfair pinwheel and native platform spinners in primary, white, and disabled color variants. Large and small sizes with optional label.",
  props: {
    size: { type: "string", values: ["large", "small"], default: "large", description: "Spinner size" },
    color: { type: "string", values: ["primary", "white", "disabled"], default: "primary", description: "Color variant" },
    appearance: { type: "string", values: ["wayfair", "native"], default: "wayfair", description: "Spinner style: custom Wayfair pinwheel or native platform spinner" },
    showLabel: { type: "boolean", default: true, description: "Show label below spinner" },
    label: { type: "string", default: "Loading...", description: "Label text" },
  },
  tokens: {
    spinnerLarge: "37px",
    spinnerSmall: "20px",
    labelLargeFont: "16px / 400 / 24px",
    labelSmallFont: "13px / 400 / 19.5px",
    primaryColor: "brand.primary (#7B189F)",
    whiteColor: "label.inverse (#FFFFFF)",
    disabledColor: "label.disabled (#93939A)",
    gap: "4px (spinner to label)",
  },
  notes: [
    "Wayfair appearance: 4-lozenge pinwheel with incremental opacity (0.25, 0.5, 0.75, 1.0), ease-in-out 1.2s animation",
    "Native appearance: circular spinner (Android style), linear 0.8s animation",
    "Label color matches spinner color for primary/disabled, uses inverse for white",
  ],
};

export { Icon, DragIndicator, Divider };
