import { useState, useEffect } from "react";
import { tokens, icons } from "./tokens.js";

// ============================================
// HOMEBASE PRIMITIVES
// All foundational UI components
// ============================================

// Button Component (from button-component-library.jsx)
export function Button({ variation = "primary", state = "idle", size = "default", label = "Label", showLeftIcon = true, showRightIcon = false, iconOnly = false, fullWidth = false }

Button.SPEC = {
  variants: { variation: ["primary", "secondary", "tertiary", "destructive", "minimal"], state: ["idle", "active", "disabled", "loading"], size: ["default", "condensed"] },
  states: ["idle", "active", "disabled", "loading"],
  primitives: [],
};


// ========== From primitives-batch-1-components.jsx ==========


// Load Poppins from Google Fonts (Sofia Pro fallback for prototyping)


// Icon path data
const ICON_DISMISS_PATH_1 = "M 16 16 L 8 8";
const ICON_DISMISS_PATH_2 = "M 8 16 L 16 8";
const ICON_HEART_PATH = "M 11.94 20 C 11.81 20 11.69 19.95 11.6 19.86 L 4.21 12.2 C 3.42 11.27 3 10.12 3 8.95 C 3 6.22 5.16 4 7.83 4 C 9.54 4 11.09 4.93 11.94 6.4 C 12.8 4.93 14.35 4 16.05 4 C 18.71 4 20.88 6.22 20.88 8.95 C 20.88 10.12 20.46 11.27 19.69 12.17 L 12.28 19.85 C 12.19 19.94 12.07 20 11.94 20 Z";

// ============================================
// CHIP
// ============================================

export function Chip({ label = "Label", state = "idle" }) {
  const isDisabled = state === "disabled";
  const isActive = state === "active";

  const bg = isDisabled
    ? tokens.color.background.disabledSubtle
    : isActive
    ? tokens.color.background.tertiaryActive
    : tokens.color.background.tertiaryIdle;

  const borderColor = isDisabled
    ? tokens.color.border.disabled
    : isActive
    ? tokens.color.border.tertiaryActive
    : tokens.color.border.tertiaryIdle;

  const textColor = isDisabled ? tokens.color.label.disabled : tokens.color.label.base;

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        paddingLeft: tokens.spacing[1500],
        paddingRight: tokens.spacing[500],
        paddingTop: tokens.spacing[500],
        paddingBottom: tokens.spacing[500],
        borderRadius: tokens.radius.button,
        border: `1px solid ${borderColor}`,
        background: bg,
        fontFamily: tokens.font,
        fontSize: tokens.fontSize[1000],
        lineHeight: `${tokens.lineHeight[1000]}px`,
        color: textColor,
        gap: 0,
      }}
    >
      <span>{label}</span>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d={ICON_DISMISS_PATH_1} stroke={textColor} strokeWidth="1.5" strokeLinecap="round" />
        <path d={ICON_DISMISS_PATH_2} stroke={textColor} strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </div>
  );
}

Chip.SPEC = {
  variants: {
    state: ["idle", "active", "disabled"],
  },
  states: ["idle", "active", "disabled"],
  slots: {
    label: "Text content of the chip",
    dismissIcon: "24×24px × icon (always present)",
  },
  tokens: [
    "color.background.tertiaryIdle",
    "color.background.tertiaryActive",
    "color.background.disabledSubtle",
    "color.border.tertiaryIdle",
    "color.border.tertiaryActive",
    "color.border.disabled",
    "color.label.base",
    "color.label.disabled",
    "spacing.500",
    "spacing.1500",
    "radius.button",
    "fontSize.1000",
    "lineHeight.1000",
    "font",
  ],
  notes: "Dismissible chip with asymmetric padding: 12px left, 2px right. Always includes × dismiss icon. 1px border.",
};

// ============================================
// FLAG
// ============================================

export function Flag({ label = "Label", variant = "default", corner = "tr" }) {
  const backgrounds = {
    default: tokens.color.background.inverse,
    primary: tokens.color.background.primary,
    sale: tokens.color.background.sale,
    blur: "rgba(77, 74, 79, 0.5)",
    custom: tokens.color.background.inverseProminent,
  };

  const borderRadii = {
    tr: "0 4px 0 0",
    tl: "4px 0 0 0",
    br: "0 0 4px 0",
    bl: "0 0 0 4px",
  };

  const isBlur = variant === "blur";

  return (
    <div
      style={{
        display: "inline-flex",
        padding: tokens.spacing[500],
        background: backgrounds[variant],
        borderRadius: borderRadii[corner],
        fontFamily: tokens.font,
        fontSize: tokens.fontSize[500],
        lineHeight: `${tokens.lineHeight[500]}px`,
        color: tokens.color.label.inverse,
        ...(isBlur ? { backdropFilter: "blur(5px)", WebkitBackdropFilter: "blur(5px)" } : {}),
      }}
    >
      {label}
    </div>
  );
}

Flag.SPEC = {
  variants: {
    variant: ["default", "primary", "sale", "blur", "custom"],
    corner: ["tr", "tl", "br", "bl"],
  },
  states: [],
  slots: {
    label: "Text content displayed in the flag",
  },
  tokens: [
    "color.background.inverse",
    "color.background.primary",
    "color.background.sale",
    "color.background.inverseProminent",
    "color.label.inverse",
    "spacing.500",
    "fontSize.500",
    "lineHeight.500",
    "font",
  ],
  notes: "Badge overlay for product images. Single-corner rounding (4px) sits flush against image edges. Blur variant is iOS-specific with backdrop-blur: 5px.",
};

// ============================================
// REVIEW STARS
// ============================================

const Star = ({ filled = "full", size = 16, color = tokens.color.label.base }) => {
  const starId = `star-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      {filled === "full" && (
        <path
          d="M8 1.5l1.76 3.57 3.94.57-2.85 2.78.67 3.93L8 10.67l-3.52 1.68.67-3.93L2.3 5.64l3.94-.57L8 1.5z"
          fill={color}
        />
      )}
      {filled === "empty" && (
        <path
          d="M8 1.5l1.76 3.57 3.94.57-2.85 2.78.67 3.93L8 10.67l-3.52 1.68.67-3.93L2.3 5.64l3.94-.57L8 1.5z"
          stroke={color}
          strokeWidth="1"
          fill="none"
        />
      )}
      {filled === "half" && (
        <>
          <defs>
            <clipPath id={starId}>
              <rect x="0" y="0" width="8" height="16" />
            </clipPath>
          </defs>
          <path
            d="M8 1.5l1.76 3.57 3.94.57-2.85 2.78.67 3.93L8 10.67l-3.52 1.68.67-3.93L2.3 5.64l3.94-.57L8 1.5z"
            stroke={color}
            strokeWidth="1"
            fill="none"
          />
          <path
            d="M8 1.5l1.76 3.57 3.94.57-2.85 2.78.67 3.93L8 10.67l-3.52 1.68.67-3.93L2.3 5.64l3.94-.57L8 1.5z"
            fill={color}
            clipPath={`url(#${starId})`}
          />
        </>
      )}
    </svg>
  );
};

export function ReviewStars({
  rating = 3.5,
  size = "small",
  color = "black",
  showCount = true,
  count = "121",
}) {
  const starSize = size === "small" ? 16 : 32;
  const starColor =
    color === "black" ? tokens.color.label.base : tokens.color.label.primary;
  const isLarge = size === "large";

  return (
    <div style={{ display: "flex", alignItems: "center", gap: tokens.spacing[1000] }}>
      <div style={{ display: "flex", gap: tokens.spacing[500], paddingBottom: 2 }}>
        {[1, 2, 3, 4, 5].map((i) => {
          const filled =
            i <= Math.floor(rating)
              ? "full"
              : i === Math.ceil(rating) && rating % 1 !== 0
              ? "half"
              : "empty";
          return <Star key={i} size={starSize} color={starColor} filled={filled} />;
        })}
      </div>
      {showCount && (
        <span
          style={{
            fontFamily: tokens.font,
            fontSize: isLarge ? tokens.fontSize[4000] : tokens.fontSize[1000],
            fontWeight: isLarge ? tokens.fontWeight.bold : tokens.fontWeight.regular,
            lineHeight: isLarge ? `${tokens.lineHeight[4000]}px` : `${tokens.lineHeight[1000]}px`,
            color: tokens.color.label.base,
          }}
        >
          {count}
        </span>
      )}
    </div>
  );
}

ReviewStars.SPEC = {
  variants: {
    size: ["small", "large"],
    color: ["black", "primary"],
  },
  states: ["idle", "active"],
  slots: {
    stars: "5 star row with gap: 4px",
    count: "Review count label (paragraph or large rating number)",
  },
  tokens: [
    "color.label.base",
    "color.label.primary",
    "spacing.500",
    "spacing.1000",
    "fontSize.1000",
    "fontSize.4000",
    "lineHeight.1000",
    "lineHeight.4000",
    "fontWeight.regular",
    "fontWeight.bold",
    "font",
  ],
  notes: "Stars are 16×16 (small) or 32×32 (large). Half-star uses clip path. Non-interactive uses black, interactive uses primary purple. Large size displays rating number at 27.126px/bold.",
};

// ============================================
// INFOBADGE
// ============================================

export function Infobadge({ label = "Label", variation = "primary", emphasis = "subtle" }) {
  const subtleBackgrounds = {
    primary: tokens.color.background.primarySubtle,
    neutral: tokens.color.background.neutralSubtle,
    negative: tokens.color.background.negativeSubtle,
    positive: tokens.color.background.positiveSubtle,
    warning: tokens.color.background.warningSubtle,
    sale: tokens.color.background.saleSubtle,
  };

  const prominentBackgrounds = {
    primary: tokens.color.background.primary,
    neutral: tokens.color.background.neutral,
    negative: tokens.color.background.negative,
    positive: tokens.color.background.positive,
    warning: tokens.color.background.warning,
    sale: tokens.color.background.sale,
  };

  const isSubtle = emphasis === "subtle";
  const bg = isSubtle ? subtleBackgrounds[variation] : prominentBackgrounds[variation];
  const textColor = isSubtle ? tokens.color.label.base : tokens.color.label.inverse;

  return (
    <div
      style={{
        display: "inline-flex",
        padding: `${tokens.spacing[500]}px ${tokens.spacing[1000]}px`,
        borderRadius: 2,
        background: bg,
        fontFamily: tokens.font,
        fontSize: tokens.fontSize[500],
        lineHeight: `${tokens.lineHeight[500]}px`,
        color: textColor,
      }}
    >
      {label}
    </div>
  );
}

Infobadge.SPEC = {
  variants: {
    variation: ["primary", "neutral", "negative", "positive", "warning", "sale"],
    emphasis: ["subtle", "prominent"],
  },
  states: [],
  slots: {
    label: "Text content of the badge",
  },
  tokens: [
    "color.background.primarySubtle",
    "color.background.neutralSubtle",
    "color.background.negativeSubtle",
    "color.background.positiveSubtle",
    "color.background.warningSubtle",
    "color.background.saleSubtle",
    "color.background.primary",
    "color.background.neutral",
    "color.background.negative",
    "color.background.positive",
    "color.background.warning",
    "color.background.sale",
    "color.label.base",
    "color.label.inverse",
    "spacing.500",
    "spacing.1000",
    "fontSize.500",
    "lineHeight.500",
    "font",
  ],
  notes: "2px border radius. Subtle emphasis uses dark text on light bg. Prominent uses white text on dark bg. Primary subtle uses #E5D1EC (deeper purple tint), not surface.primarySubtle.",
};

// ============================================
// TEXT HEADING
// ============================================

export function TextHeading({ text = "Heading", size = "page", align = "left" }) {
  const sizes = {
    page: {
      fontSize: tokens.fontSize[4000],
      lineHeight: tokens.lineHeight[4000],
    },
    section: {
      fontSize: tokens.fontSize[3500],
      lineHeight: tokens.lineHeight[3500],
    },
    subsection: {
      fontSize: tokens.fontSize[2000],
      lineHeight: tokens.lineHeight[2000],
    },
  };

  const sizeConfig = sizes[size];

  return (
    <div
      style={{
        fontFamily: tokens.font,
        fontSize: sizeConfig.fontSize,
        lineHeight: `${sizeConfig.lineHeight}px`,
        fontWeight: tokens.fontWeight.bold,
        color: tokens.color.label.base,
        textAlign: align,
      }}
    >
      {text}
    </div>
  );
}

TextHeading.SPEC = {
  variants: {
    size: ["page", "section", "subsection"],
    align: ["left", "center", "right"],
  },
  states: [],
  slots: {
    text: "Heading text content",
  },
  tokens: [
    "color.label.base",
    "fontSize.4000",
    "fontSize.3500",
    "fontSize.2000",
    "lineHeight.4000",
    "lineHeight.3500",
    "lineHeight.2000",
    "fontWeight.bold",
    "font",
  ],
  notes: "All headings are bold (700). Uses fractional font sizes from mobile type scale: 27.126px (page), 21.88px (section), 17.5px (subsection).",
};

// ============================================
// TEXT BODY
// ============================================

export function TextBody({
  text = "Text",
  size = "paragraph",
  color = "label",
  style = "regular",
  align = "left",
}) {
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

  const fontSize = size === "caption" ? tokens.fontSize[500] : tokens.fontSize[1000];
  const lineHeight = size === "caption" ? tokens.lineHeight[500] : tokens.lineHeight[1000];
  const fontWeight = style === "bold" ? tokens.fontWeight.bold : tokens.fontWeight.regular;
  const fontStyle = style === "italic" ? "italic" : "normal";

  return (
    <div
      style={{
        fontFamily: tokens.font,
        fontSize,
        lineHeight: `${lineHeight}px`,
        fontWeight,
        fontStyle,
        color: colorMap[color],
        textAlign: align,
      }}
    >
      {text}
    </div>
  );
}

TextBody.SPEC = {
  variants: {
    size: ["paragraph", "caption"],
    color: ["label", "muted", "sale", "error", "success", "white", "primary", "disabled"],
    style: ["regular", "bold", "italic"],
    align: ["left", "center", "right"],
  },
  states: [],
  slots: {
    text: "Body text content",
  },
  tokens: [
    "color.label.base",
    "color.label.baseSubtle",
    "color.label.sale",
    "color.label.negative",
    "color.label.positive",
    "color.label.inverse",
    "color.label.primary",
    "color.label.disabled",
    "fontSize.1000",
    "fontSize.500",
    "lineHeight.1000",
    "lineHeight.500",
    "fontWeight.regular",
    "fontWeight.bold",
    "font",
  ],
  notes: "Most combinatorially rich component: 2 sizes × 8 colors × 3 styles × 3 alignments = 144 variants. Paragraph = 16px/24px, Caption = 13px/19.5px.",
};

// ============================================
// FAVORITE BUTTON
// ============================================

export function FavoriteButton({ selected = false }) {
  return (
    <div
      style={{
        width: 32,
        height: 32,
        borderRadius: tokens.radius.button,
        background: "rgba(255, 255, 255, 0.9)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
      }}
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          d={ICON_HEART_PATH}
          stroke={tokens.color.label.primaryIdle}
          strokeWidth="1.5"
          fill={selected ? tokens.color.label.primaryIdle : "none"}
        />
      </svg>
    </div>
  );
}

FavoriteButton.SPEC = {
  variants: {
    selected: [true, false],
  },
  states: ["unselected", "selected"],
  slots: {
    icon: "24×24px heart icon",
  },
  tokens: [
    "color.label.primaryIdle",
    "radius.button",
  ],
  notes: "32×32px visible, 48×48px tap target (centered). Semi-transparent white bg (90% opacity) for image overlay use. Both states use same purple color — differentiation is fill vs. outline only.",
};

// ============================================
// MANIFEST
// ============================================

export const MANIFEST = {
  Chip: {
    props: ["label", "state"],
    category: "display",
    description: "Dismissible filter chip with × icon",
  },
  Flag: {
    props: ["label", "variant", "corner"],
    category: "display",
    description: "Badge overlay for product images with single-corner rounding",
  },
  ReviewStars: {
    props: ["rating", "size", "color", "showCount", "count"],
    category: "display",
    description: "5-star rating display with optional count label",
  },
  Infobadge: {
    props: ["label", "variation", "emphasis"],
    category: "display",
    description: "Status or category badge with semantic color variations",
  },
  TextHeading: {
    props: ["text", "size", "align"],
    category: "typography",
    description: "Heading component with three size tiers",
  },
  TextBody: {
    props: ["text", "size", "color", "style", "align"],
    category: "typography",
    description: "Body text component with paragraph and caption sizes",
  },
  FavoriteButton: {
    props: ["selected"],
    category: "interactive",
    description: "Heart icon button for favorites with selected/unselected states",
  },
};

// ========== From primitives-batch-2-components.jsx ==========


// Load Poppins from Google Fonts (Sofia Pro fallback for prototyping)


// ─── ICON PATHS (from homebase-icons.js) ───
const ChevronDownIcon = ({ color = "currentColor", size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M 17 10.5 L 12 15.5 L 7 10.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ChevronUpIcon = ({ color = "currentColor", size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M 7.03 13.5 L 12.03 8.5 L 17.03 13.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ChevronRightFilledIcon = ({ color = "currentColor", size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M 9 17 L 14 12 L 9 7 L 9 17 Z" fill={color} stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 1. Accordion
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function Accordion({
  title = "Title",
  expanded = false,
  hasDivider = true,
  showIcon = false,
  leftIcon = null,
  children = null,
  onToggle,
}) {
  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      width: "100%",
      background: "transparent",
    }}>
      {/* Title Row */}
      <div
        onClick={onToggle}
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          width: "100%",
          cursor: "pointer",
        }}
      >
        <div style={{
          display: "flex",
          gap: tokens.spacing[1000],
          alignItems: "flex-start",
          flex: 1,
          paddingLeft: tokens.spacing[2000],
          paddingTop: tokens.spacing[2000],
          paddingBottom: tokens.spacing[2000],
        }}>
          {showIcon && (
            leftIcon || (
              <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke={tokens.color.label.base} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
              </svg>
            )
          )}
          <p style={{
            fontFamily: tokens.font,
            fontSize: 16,
            lineHeight: "24px",
            fontWeight: 400,
            color: tokens.color.label.base,
            margin: 0,
            flex: 1,
          }}>{title}</p>
        </div>
        <div style={{ padding: tokens.spacing[2000], flexShrink: 0 }}>
          {expanded ? (
            <ChevronUpIcon color={tokens.color.label.base} />
          ) : (
            <ChevronDownIcon color={tokens.color.label.base} />
          )}
        </div>
      </div>

      {/* Collapsed Divider */}
      {!expanded && hasDivider && (
        <div style={{ paddingLeft: tokens.spacing[2000], paddingRight: tokens.spacing[2000], width: "100%" }}>
          <div style={{ height: 1, background: tokens.color.border.base, width: "100%" }} />
        </div>
      )}

      {/* Expanded Content */}
      {expanded && (
        <div style={{
          padding: `${tokens.spacing[1000]}px ${tokens.spacing[2000]}px ${tokens.spacing[2000]}px ${tokens.spacing[2000]}px`,
          width: "100%",
          boxSizing: "border-box",
        }}>
          {children}
        </div>
      )}

      {/* Expanded Divider */}
      {expanded && hasDivider && (
        <div style={{ paddingLeft: tokens.spacing[2000], paddingRight: tokens.spacing[2000], width: "100%" }}>
          <div style={{ height: 1, background: tokens.color.border.base, width: "100%" }} />
        </div>
      )}
    </div>
  );
}

const ACCORDION_SPEC = {
  name: "Accordion",
  figmaNode: "34133:1611",
  description: "Expandable/collapsible row component with optional left icon and flexible content slot.",
  props: {
    title: { type: "string", default: "Title", description: "Accordion title text" },
    expanded: { type: "boolean", default: false, description: "Controls expanded/collapsed state" },
    hasDivider: { type: "boolean", default: true, description: "Show horizontal divider below row" },
    showIcon: { type: "boolean", default: false, description: "Show optional left icon" },
    leftIcon: { type: "ReactNode", default: null, description: "Custom left icon (defaults to tool icon)" },
    children: { type: "ReactNode", default: null, description: "Content displayed when expanded" },
    onToggle: { type: "function", default: null, description: "Callback fired when title row is clicked" },
  },
  slots: {
    children: {
      accepts: "any component",
      constraints: "Full width, rendered in content padding area when expanded",
      examples: "Text blocks, product details, specification tables, form elements",
    },
    leftIcon: {
      accepts: "SVG icon component",
      constraints: "24×24px, rendered when showIcon=true",
      examples: "Settings icon, info icon, custom brand icons",
    },
  },
  specs: {
    titleRowHeight: "56px (16px vertical padding × 2 + 24px line height)",
    titlePadding: "16px left, 16px top/bottom",
    titleFont: "Sofia Pro Regular, 16px / 24px line height",
    titleColor: "#211E22 (color/label/Base)",
    leftIconSize: "24 × 24px",
    leftIconGap: "8px from title text",
    chevronPadding: "16px all sides",
    chevronCollapsed: "chevronDown — path: M 17 10.5 L 12 15.5 L 7 10.5",
    chevronExpanded: "chevronUp — path: M 7.03 13.5 L 12.03 8.5 L 17.03 13.5",
    divider: "1px height, #D1D1D6 (color/background/NeutralSubtle), 16px horizontal inset",
    contentPadding: "8px top, 16px left/right/bottom",
  },
  tokens: ["color/label/Base", "color/border/Base", "spacing/1000", "spacing/2000"],
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 2. ContentCard
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function ContentCard({
  emphasis = "Subtle",
  interactive = false,
  size = "Default",
  active = false,
  children = null,
}) {
  const isProminent = emphasis === "Prominent";
  const isCondensed = size === "Condensed";
  const padding = isCondensed ? "12px 24px" : "24px";

  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      padding,
      borderRadius: tokens.radius.medium,
      background: isProminent ? tokens.color.surface.neutralSubtle : tokens.color.surface.base,
      border: isProminent ? "none" : `1px solid ${tokens.color.border.base}`,
      gap: interactive ? tokens.spacing[2000] : 0,
      width: "100%",
      boxSizing: "border-box",
      cursor: interactive ? "pointer" : "default",
      position: "relative",
      overflow: "hidden",
      transform: active ? "scale(0.95)" : "scale(1)",
      transition: "transform 0.1s ease",
    }}>
      {/* Content */}
      <div style={{
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacing[500],
        flex: 1,
        minWidth: 0,
      }}>
        {children}
      </div>

      {/* Arrow CTA */}
      {interactive && (
        <ChevronRightFilledIcon size={24} color={tokens.color.label.baseSubtle} />
      )}

      {/* Active overlay */}
      {active && (
        <div style={{
          position: "absolute",
          inset: 0,
          background: tokens.color.label.base,
          opacity: 0.2,
          pointerEvents: "none",
        }} />
      )}
    </div>
  );
}

const CONTENTCARD_SPEC = {
  name: "ContentCard",
  figmaNode: "30878:827",
  description: "Flexible container component with up to 3 slots. Supports Subtle (bordered) and Prominent (filled) emphasis, interactive and condensed variants.",
  props: {
    emphasis: { type: "'Subtle' | 'Prominent'", default: "Subtle", description: "Visual weight variant" },
    interactive: { type: "boolean", default: false, description: "Shows arrow CTA, enables active state" },
    size: { type: "'Default' | 'Condensed'", default: "Default", description: "Padding variant" },
    active: { type: "boolean", default: false, description: "Active/pressed state overlay" },
    children: { type: "ReactNode", default: null, description: "Card content (any components)" },
  },
  slots: {
    children: {
      accepts: "any component(s)",
      constraints: "Stacked vertically with 4px gap. Condensed size reduces vertical space.",
      examples: "Product rows, delivery info blocks, price displays, text labels, custom layouts",
    },
  },
  specs: {
    borderRadius: "4px (medium)",
    defaultPadding: "24px all sides",
    condensedPadding: "12px vertical, 24px horizontal",
    subtleBackground: "#FFFFFF (surface.base)",
    subtleBorder: "1px solid #D1D1D6 (border.base)",
    prominentBackground: "#F5F5F5 (surface.neutralSubtle)",
    prominentBorder: "none",
    slotGap: "4px between child elements",
    arrowIcon: "chevronRightFilled — path: M 9 17 L 14 12 L 9 7 L 9 17 Z",
    arrowColor: "#4D4A4F (label.baseSubtle)",
    arrowSize: "24px",
    activeOverlay: "#211E22 at 20% opacity",
    activeScale: "0.95×",
  },
  tokens: ["color/surface/base", "color/surface/neutralSubtle", "color/border/base", "color/label/baseSubtle", "spacing/500", "spacing/2000", "radius/medium"],
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 3. Tabs
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function Tabs({
  labels = ["Label", "Label", "Label"],
  selectedIndex = 0,
  resizing = "Fixed",
  onSelect,
}) {
  const isScrollable = resizing === "Scrollable";

  return (
    <div style={{
      display: "flex",
      alignItems: "flex-start",
      width: "100%",
      overflow: isScrollable ? "auto" : "hidden",
    }}>
      {labels.map((label, i) => {
        const isSelected = i === selectedIndex;
        return (
          <div
            key={i}
            onClick={() => onSelect && onSelect(i)}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "flex-start",
              height: 48,
              paddingTop: 12,
              paddingLeft: tokens.spacing[2000],
              paddingRight: tokens.spacing[2000],
              background: tokens.color.surface.base,
              borderBottom: isSelected
                ? `2px solid ${tokens.color.border.primary}`
                : `1px solid ${tokens.color.border.base}`,
              flex: isScrollable ? "0 0 auto" : "1 0 0",
              cursor: "pointer",
              boxSizing: "border-box",
              overflow: "hidden",
              whiteSpace: "nowrap",
            }}
          >
            <span style={{
              fontFamily: tokens.font,
              fontSize: 16,
              lineHeight: "24px",
              fontWeight: isSelected ? 700 : 400,
              color: isSelected ? tokens.color.label.primary : tokens.color.label.baseSubtle,
              textAlign: "center",
            }}>{label}</span>
          </div>
        );
      })}
    </div>
  );
}

const TABS_SPEC = {
  name: "Tabs",
  figmaNode: "21728:28821",
  baseNode: "21728:28750 (base/tabs/segment)",
  description: "Segmented tab bar component. Fixed mode distributes tabs equally; Scrollable mode fits content width.",
  props: {
    labels: { type: "string[]", default: ["Label", "Label", "Label"], description: "Array of tab label strings" },
    selectedIndex: { type: "number", default: 0, description: "Index of currently selected tab" },
    resizing: { type: "'Fixed' | 'Scrollable'", default: "Fixed", description: "Layout mode" },
    onSelect: { type: "function", default: null, description: "Callback fired when tab is clicked (receives index)" },
  },
  slots: {},
  specs: {
    segmentHeight: "48px",
    paddingTop: "12px",
    paddingHorizontal: "16px per segment",
    background: "#FFFFFF (surface.base)",
    selectedBorder: "2px solid #7B189F (border.primary)",
    unselectedBorder: "1px solid #D1D1D6 (border.base)",
    selectedFont: "Sofia Pro Bold, 16/24, #7B189F",
    unselectedFont: "Sofia Pro Regular, 16/24, #4D4A4F",
    fixedLayout: "flex: 1 0 0 per segment (equal width distribution)",
    scrollableLayout: "flex: 0 0 auto (shrink-to-fit content width)",
    minSegments: "2 (Segment 1 + Segment 2 always visible)",
    maxSegments: "5 (in Figma, toggle segments 3–5)",
    whiteSpace: "nowrap on label text",
  },
  tokens: ["color/surface/base", "color/border/primary", "color/border/base", "color/label/primary", "color/label/baseSubtle", "spacing/2000"],
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 4. Carousel
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function Carousel({
  items = 3,
  spacingSize = "Large",
  paddingLead = true,
  showPeek = false,
  rows = 1,
  children = null,
}) {
  const gap = spacingSize === "Large" ? tokens.spacing[2000] : tokens.spacing[1000];
  const pl = paddingLead ? gap : 0;
  const itemCount = Math.max(2, items);

  const renderRow = (rowIdx) => (
    <div key={rowIdx} style={{
      display: "flex",
      gap,
      flex: 1,
      minHeight: 0,
      width: "100%",
    }}>
      {Array.from({ length: itemCount }).map((_, i) => (
        <div key={i} style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            background: "#F4EBFF",
            border: "1px dashed #9778B9",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            height: "100%",
            color: "#9778B9",
            fontSize: 12,
            fontFamily: tokens.font,
            borderRadius: 2,
          }}>
            Slot R{rowIdx + 1}C{i + 1}
          </div>
        </div>
      ))}
      {showPeek && (
        <div style={{
          flexShrink: 0,
          width: spacingSize === "Large" ? 200 : 32,
        }}>
          <div style={{
            background: "#F4EBFF",
            border: "1px dashed #9778B9",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            height: "100%",
            color: "#9778B9",
            fontSize: 12,
            fontFamily: tokens.font,
            borderRadius: 2,
          }}>
            Peek
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      gap,
      paddingLeft: pl,
      width: "100%",
      height: 176,
      boxSizing: "border-box",
    }}>
      {children ? children : (
        Array.from({ length: Math.min(rows, 3) }).map((_, i) => renderRow(i))
      )}
    </div>
  );
}

const CAROUSEL_SPEC = {
  name: "Carousel",
  figmaNode: "21697:28628",
  description: "Horizontally scrolling slot container. Supports 1–3 rows, large/small spacing, optional peek element and leading padding.",
  props: {
    items: { type: "number", default: 3, description: "Number of items per row (2–7)" },
    spacingSize: { type: "'Large' | 'Small'", default: "Large", description: "Gap size between items" },
    paddingLead: { type: "boolean", default: true, description: "Leading padding on container" },
    showPeek: { type: "boolean", default: false, description: "Show peek element at end" },
    rows: { type: "number", default: 1, description: "Number of rows (1–3)" },
    children: { type: "ReactNode", default: null, description: "Custom carousel content (overrides default slots)" },
  },
  slots: {
    children: {
      accepts: "any component",
      constraints: "Each cell is an instance swap placeholder. Minimum 2 columns per row, up to 7 columns. Rows stack vertically with same gap as column gap.",
      examples: "Product cards, category thumbnails, promotion tiles, image cards",
    },
  },
  specs: {
    containerHeight: "176px",
    containerWidth: "fills parent (568px in Figma)",
    largeGap: "16px between items, 16px leading padding",
    largePeekWidth: "200px",
    smallGap: "8px between items, 8px leading padding",
    smallPeekWidth: "32px",
    columnLayout: "flex: 1 0 0 (equal width per column)",
    rowLayout: "flex: 1 0 0 with gap matching spacingSize",
    minColumns: "2",
    maxColumns: "7 (columns 3–7 togglable individually in Figma)",
    minRows: "1",
    maxRows: "3 (rows 2–3 togglable via showRow2/showRow3 in Figma)",
  },
  tokens: ["spacing/1000", "spacing/2000"],
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 5. Image
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function Image({
  borderRadius = "None",
  showOverlay = false,
  size = 150,
  src = null,
}) {
  const radiusMap = {
    None: 0,
    Small: tokens.radius.small,
    Medium: tokens.radius.medium,
    Large: tokens.radius.large,
    Round: tokens.radius.round,
    "Top Only": "8px 8px 0 0",
  };
  const r = radiusMap[borderRadius] ?? 0;

  return (
    <div style={{
      width: size,
      height: size,
      borderRadius: typeof r === "number" ? r : r,
      overflow: "hidden",
      position: "relative",
      flexShrink: 0,
    }}>
      {/* Image or placeholder */}
      {src ? (
        <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
      ) : (
        <div style={{
          width: "100%",
          height: "100%",
          background: "#E0E0E0",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}>
          <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="1.5">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="M21 15l-5-5L5 21" />
          </svg>
        </div>
      )}

      {/* Overlay */}
      {showOverlay && (
        <div style={{
          position: "absolute",
          inset: 0,
          background: tokens.color.label.base,
          opacity: 0.03,
          pointerEvents: "none",
        }} />
      )}
    </div>
  );
}

const IMAGE_SPEC = {
  name: "Image",
  figmaNode: "21318:13395",
  baseNode: "22180:137074 (base/image)",
  description: "Aspect-ratio preserving image container with 6 border radius variants and optional overlay.",
  props: {
    borderRadius: { type: "'None' | 'Small' | 'Medium' | 'Large' | 'Round' | 'Top Only'", default: "None", description: "Corner radius variant" },
    showOverlay: { type: "boolean", default: false, description: "Dark overlay for contrast" },
    size: { type: "number", default: 150, description: "Width and height (1:1 aspect ratio)" },
    src: { type: "string", default: null, description: "Image source URL" },
  },
  slots: {
    src: {
      accepts: "image URL string",
      constraints: "1:1 aspect ratio maintained. Image uses object-fit: cover.",
      examples: "Product photos, lifestyle images, category thumbnails",
    },
  },
  specs: {
    defaultSize: "150 × 150px",
    aspectRatio: "1:1 (maintained via container dimensions)",
    noneRadius: "0px",
    smallRadius: "2px ($border-radius--small)",
    mediumRadius: "4px ($border-radius--medium)",
    largeRadius: "8px ($border-radius--large)",
    roundRadius: "50px ($border-radius--button)",
    topOnlyRadius: "8px top-left + top-right, 0px bottom",
    overlay: "#211E22 at 3% opacity",
    imageFit: "object-fit: cover",
    overflow: "hidden on container",
  },
  tokens: ["color/label/base", "radius/small", "radius/medium", "radius/large", "radius/round"],
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 6. ImageStepper
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function ImageStepper({
  current = 1,
  total = 99,
  maxValue = false,
}) {
  const label = maxValue ? `${current}/99+` : `${current}/${total}`;

  return (
    <div style={{
      display: "inline-flex",
      alignItems: "center",
      overflow: "hidden",
      backdropFilter: "blur(2.5px)",
      WebkitBackdropFilter: "blur(2.5px)",
    }}>
      <div style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        paddingLeft: tokens.spacing[1000],
        paddingRight: tokens.spacing[1000],
        paddingTop: 3,
        paddingBottom: 1,
      }}>
        <span style={{
          fontFamily: tokens.font,
          fontSize: 13,
          lineHeight: "19.5px",
          fontWeight: 400,
          color: tokens.color.label.inverse,
          textAlign: "center",
          whiteSpace: "nowrap",
          position: "relative",
          zIndex: 2,
        }}>{label}</span>
        <div style={{
          position: "absolute",
          inset: 0,
          borderRadius: tokens.radius.button,
          background: tokens.color.background.veil,
          backdropFilter: "blur(2.5px)",
          WebkitBackdropFilter: "blur(2.5px)",
          zIndex: 1,
        }} />
      </div>
    </div>
  );
}

const IMAGESTEPPER_SPEC = {
  name: "ImageStepper",
  figmaNode: "27006:6680",
  baseNode: "27417:6633 (base/image stepper)",
  description: "Frosted glass page indicator pill for media trays. Shows current/total count with optional 99+ max-value truncation.",
  props: {
    current: { type: "number", default: 1, description: "Current image index" },
    total: { type: "number", default: 99, description: "Total image count" },
    maxValue: { type: "boolean", default: false, description: "Truncate total to '99+' when true" },
  },
  slots: {},
  specs: {
    font: "Sofia Pro Regular, 13px / 19.5px (#500 scale)",
    textColor: "#FFFFFF (label.inverse)",
    background: "rgba(77,74,79,0.5) ($veil-1000)",
    borderRadius: "50px (round)",
    paddingHorizontal: "8px",
    paddingTop: "3px",
    paddingBottom: "1px",
    backdropFilter: "blur(2.5px)",
    standardFormat: "{current}/{total} (e.g., '1/99')",
    maxValueFormat: "{current}/99+ (e.g., '1/99+')",
    backgroundZIndex: "1",
    textZIndex: "2",
  },
  tokens: ["color/label/inverse", "color/background/veil", "spacing/1000", "radius/button"],
};

export { Accordion, ContentCard, Tabs, Carousel, Image, ImageStepper };
export { ACCORDION_SPEC, CONTENTCARD_SPEC, TABS_SPEC, CAROUSEL_SPEC, IMAGE_SPEC, IMAGESTEPPER_SPEC };

// ========== From primitives-batch-3-components.jsx ==========

// Version: Homebase App v2.0.0

// Load Poppins from Google Fonts (Sofia Pro fallback for prototyping)

// ═══════════════════════════════════════════════════════════════════
// SHARED TOKENS
// ═══════════════════════════════════════════════════════════════════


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

function Icon({ name, color = "currentColor", size = 24, strokeWidth = 1.5 }) {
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
            <Icon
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
            <Icon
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
        <Icon name="search" color={tokens.color.label.baseSubtle} size={24} />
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
            <Icon name="camera" color={tokens.color.label.primary} size={24} />
          </div>
        )}
        {isActive && hasUserInput && showDismiss && (
          <button
            style={{ padding: 8, flexShrink: 0, cursor: "pointer", border: "none", background: "none" }}
            onClick={onDismiss}
            aria-label="Clear"
          >
            <Icon name="dismiss" color={tokens.color.label.base} size={24} />
          </button>
        )}
        {!isActive && hasUserInput && showCamera && (
          <div style={{ paddingRight: 8, flexShrink: 0 }}>
            <Icon name="camera" color={tokens.color.label.primary} size={24} />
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
        {isSelected && <Icon name="check" color={tokens.color.label.inverse} size={24} strokeWidth={2} />}
        {isIndeterminate && <Icon name="decrease" color={tokens.color.label.inverse} size={24} strokeWidth={2} />}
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
              <Icon name="dismiss" color={iconColor} size={24} />
            </button>
          )}
          {showIcon && <Icon name="view" color={iconColor} size={24} />}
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
            <Icon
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

// ========== From primitives-batch-4-components.jsx ==========

// Version: 2.2.0

// ─── SHARED TOKENS ───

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

// ========== From primitives-batch-5-components.jsx ==========

// Font: Sofia Pro primary, Poppins fallback

// ─── DESIGN TOKENS ───

// ─── ICON LIBRARY ───
const ICONS = {
  arrowCTALeftIOS: { paths: [{ d: "M 14 17 L 9 12 L 14 7", stroke: true }] },
  arrowCTALeftAndroidAndWeb: { paths: [{ d: "M 11 18 L 5 12 L 11 6", stroke: true }, { d: "M 5 12 L 19 12", stroke: true }] },
  cart: { paths: [
    { d: "M 7.5 13 L 5.45 3 L 3 3", stroke: true },
    { d: "M 19.02 17.96 L 5.09 17.96 L 7.5 13.04 L 19.02 13.04 L 21 5.04 L 6.45 5.04", stroke: true },
    { d: "M 8.5 20 C 8.5 20.28 8.28 20.5 8 20.5 C 7.72 20.5 7.5 20.28 7.5 20 C 7.5 19.72 7.72 19.5 8 19.5 C 8.28 19.5 8.5 19.72 8.5 20 Z", fill: true, stroke: true },
    { d: "M 16.5 20 C 16.5 20.28 16.28 20.5 16 20.5 C 15.72 20.5 15.5 20.28 15.5 20 C 15.5 19.72 15.72 19.5 16 19.5 C 16.28 19.5 16.5 19.72 16.5 20 Z", fill: true, stroke: true },
  ]},
  notification: { paths: [
    { d: "M 20 19 C 19.12 19 18.4 16.34 18.4 15.48 L 18.4 11.2 C 18.4 7.78 15.53 5 12 5 C 8.47 5 5.6 7.78 5.6 11.2 L 5.6 15.48 C 5.6 16.34 4.88 19 4 19 L 20 19 Z", stroke: true },
    { d: "M 12 3 L 12 4.5", stroke: true },
  ]},
  search: { paths: [
    { d: "M 15 10 C 15 12.76 12.76 15 10 15 C 7.24 15 5 12.76 5 10 C 5 7.24 7.24 5 10 5 C 12.76 5 15 7.24 15 10 Z", stroke: true },
    { d: "M 13.54 13.53 L 18.4 18.39", stroke: true },
  ]},
  heartUnfilled: { paths: [
    { d: "M 11.94 20 C 11.81 20 11.69 19.95 11.6 19.86 L 4.21 12.2 C 3.42 11.27 3 10.12 3 8.95 C 3 6.22 5.16 4 7.83 4 C 9.54 4 11.09 4.93 11.94 6.4 C 12.8 4.93 14.35 4 16.05 4 C 18.71 4 20.88 6.22 20.88 8.95 C 20.88 10.12 20.46 11.27 19.69 12.17 L 12.28 19.85 C 12.19 19.95 12 20 11.94 20 Z", stroke: true },
  ]},
  account: { paths: [
    { d: "M 21 12 C 21 16.97 16.97 21 12 21 C 7.03 21 3 16.97 3 12 C 3 7.03 7.03 3 12 3 C 16.97 3 21 7.03 21 12 Z", stroke: true },
    { d: "M 15 10 C 15 11.66 13.66 13 12 13 C 10.34 13 9 11.66 9 10 C 9 8.34 10.34 7 12 7 C 13.66 7 15 8.34 15 10 Z", stroke: true },
    { d: "M 6.77 18.98 L 6.77 16.88 C 6.77 14.75 8.5 13.02 10.63 13.02 L 13.37 13.02 C 15.5 13.02 17.23 14.75 17.23 16.88 L 17.23 18.98", stroke: true },
  ]},
  share: { paths: [
    { d: "M 21 11.88 L 10.89 4 L 12.9 9.44 C 7.51 9.56 3.17 13.95 3 19.42 C 4.63 15.95 8.1 13.55 12.13 13.55 C 12.48 13.55 12.81 13.59 13.15 13.63 L 10.89 19.75 L 21 11.88 Z", stroke: true },
  ]},
  more: { paths: [
    { d: "M 7.25 12 C 7.25 12.69 6.69 13.25 6 13.25 C 5.31 13.25 4.75 12.69 4.75 12 C 4.75 11.31 5.31 10.75 6 10.75 C 6.69 10.75 7.25 11.31 7.25 12 Z", fill: true },
    { d: "M 13.25 12 C 13.25 12.69 12.69 13.25 12 13.25 C 11.31 13.25 10.75 12.69 10.75 12 C 10.75 11.31 11.31 10.75 12 10.75 C 12.69 10.75 13.25 11.31 13.25 12 Z", fill: true },
    { d: "M 19.25 12 C 19.25 12.69 18.69 13.25 18 13.25 C 17.31 13.25 16.75 12.69 16.75 12 C 16.75 11.31 17.31 10.75 18 10.75 C 18.69 10.75 19.25 11.31 19.25 12 Z", fill: true },
  ]},
  dragHandle: { paths: [
    { d: "M 9.25 6 C 9.25 6.69 8.69 7.25 8 7.25 C 7.31 7.25 6.75 6.69 6.75 6 C 6.75 5.31 7.31 4.75 8 4.75 C 8.69 4.75 9.25 5.31 9.25 6 Z", fill: true },
    { d: "M 17.25 6 C 17.25 6.69 16.69 7.25 16 7.25 C 15.31 7.25 14.75 6.69 14.75 6 C 14.75 5.31 15.31 4.75 16 4.75 C 16.69 4.75 17.25 5.31 17.25 6 Z", fill: true },
    { d: "M 9.25 12 C 9.25 12.69 8.69 13.25 8 13.25 C 7.31 13.25 6.75 12.69 6.75 12 C 6.75 11.31 7.31 10.75 8 10.75 C 8.69 10.75 9.25 11.31 9.25 12 Z", fill: true },
    { d: "M 17.25 12 C 17.25 12.69 16.69 13.25 16 13.25 C 15.31 13.25 14.75 12.69 14.75 12 C 14.75 11.31 15.31 10.75 16 10.75 C 16.69 10.75 17.25 11.31 17.25 12 Z", fill: true },
    { d: "M 9.25 18 C 9.25 18.69 8.69 19.25 8 19.25 C 7.31 19.25 6.75 18.69 6.75 18 C 6.75 17.31 7.31 16.75 8 16.75 C 8.69 16.75 9.25 17.31 9.25 18 Z", fill: true },
    { d: "M 17.25 18 C 17.25 18.69 16.69 19.25 16 19.25 C 15.31 19.25 14.75 18.69 14.75 18 C 14.75 17.31 15.31 16.75 16 16.75 C 16.69 16.75 17.25 17.31 17.25 18 Z", fill: true },
  ]},
  chevronDown: { paths: [{ d: "M 17 10.5 L 12 15.5 L 7 10.5", stroke: true }] },
  camera: { paths: [
    { d: "M 21 18 C 21 18.55 20.55 19 20 19 L 4 19 C 3.45 19 3 18.55 3 18 L 3 8 C 3 7.45 3.45 7 4 7 L 7 7 L 9 5 L 15 5 L 17 7 L 20 7 C 20.55 7 21 7.45 21 8 L 21 18 Z", stroke: true },
    { d: "M 15 13 C 15 14.66 13.66 16 12 16 C 10.34 16 9 14.66 9 13 C 9 11.34 10.34 10 12 10 C 13.66 10 15 11.34 15 13 Z", stroke: true },
  ]},
  upload: { paths: [
    { d: "M 12 16 L 12 4", stroke: true },
    { d: "M 7 8 L 12 3 L 17 8", stroke: true },
    { d: "M 20 16 L 20 20 L 4 20 L 4 16", stroke: true },
  ]},
};

function Icon({ name, size = 24, color = "currentColor", strokeWidth = 1.5 }) {
  const icon = ICONS[name];
  if (!icon) return <div style={{ width: size, height: size }} />;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      {icon.paths.map((p, i) => (
        <path key={i} d={p.d}
          fill={p.fill ? color : "none"}
          stroke={p.stroke ? color : "none"}
          strokeWidth={p.stroke ? strokeWidth : 0}
          strokeLinecap="round" strokeLinejoin="round" />
      ))}
    </svg>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 1. TOP NAVIGATION ICON BUTTON
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export function TopNavigationIconButton({ icon = "cart", type = "General", showBadge = false, badgeCount = "#" }) {
  return (
    <div style={{
      position: "relative", width: 48, height: 48,
      display: "flex", alignItems: "center", justifyContent: "center",
      cursor: "pointer",
    }}>
      <div style={{
        position: "absolute", inset: "10.42% 10.42% 8.33% 8.33%",
        borderRadius: "50%", background: tokens.color.surface.base,
        boxShadow: tokens.elevation.low,
      }} />
      <div style={{ position: "relative", zIndex: 1 }}>
        <Icon name={icon} size={24} color={tokens.color.label.baseSubtle} />
      </div>
      {type === "Notifications" && showBadge && (
        <div style={{
          position: "absolute", top: 2, right: 2, minWidth: 22, height: 22,
          borderRadius: 100, background: tokens.color.brand.primary,
          display: "flex", alignItems: "center", justifyContent: "center",
          padding: "0 6px", zIndex: 2,
        }}>
          <span style={{ fontFamily: tokens.font, fontSize: 13, color: tokens.color.label.inverse, lineHeight: "19.5px" }}>
            {badgeCount}
          </span>
        </div>
      )}
    </div>
  );
}

TopNavigationIconButton.COMPONENT_SPEC = {
  figmaNode: "22052:11019",
  version: "Homebase App v1.0",
  props: {
    icon: { type: "string", default: "cart", description: "Icon name from ICONS library" },
    type: { type: "enum", default: "General", options: ["General", "Notifications"] },
    showBadge: { type: "boolean", default: false, description: "Badge visibility (Notifications only)" },
    badgeCount: { type: "string", default: "#", description: "Badge count text" },
  },
  dimensions: "48×48px tap target, 24×24px icon centered",
  tokens: ["label.baseSubtle", "brand.primary", "label.inverse", "elevation.low"],
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 2. TOP NAVIGATION BAR
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export function TopNavigationBar({ platform = "iOS", title = "Title", showSearch = false, showBackButton = true, rightIcons = ["cart"] }) {
  const isIOS = platform === "iOS";
  return (
    <div style={{
      display: "flex", alignItems: "center", width: "100%",
      background: tokens.color.surface.base,
      paddingTop: 8, paddingBottom: 12,
      paddingLeft: 8, paddingRight: isIOS ? 72 : 8,
      gap: isIOS ? 16 : 0, boxSizing: "border-box",
    }}>
      {showBackButton && (
        <TopNavigationIconButton icon={isIOS ? "arrowCTALeftIOS" : "arrowCTALeftAndroidAndWeb"} />
      )}
      {!isIOS && !showSearch && (
        <div style={{ flex: 1, fontFamily: tokens.font, fontSize: 16, fontWeight: 700, color: tokens.color.label.base, lineHeight: "24px", minWidth: 0 }}>
          {title}
        </div>
      )}
      {isIOS && (
        <div style={{ flex: 1, fontFamily: tokens.font, fontSize: 16, fontWeight: 700, color: tokens.color.label.base, lineHeight: "24px", textAlign: "center", minWidth: 0 }}>
          {title}
        </div>
      )}
      {!isIOS && showSearch && (
        <div style={{
          flex: 1, display: "flex", alignItems: "center", height: 40,
          border: `1px solid ${tokens.color.border.secondaryIdle}`,
          borderRadius: tokens.radius.button, paddingLeft: 16, gap: 8,
        }}>
          <Icon name="search" size={24} color={tokens.color.label.baseSubtle} />
          <span style={{ flex: 1, fontFamily: tokens.font, fontSize: 16, color: tokens.color.label.baseSubtle }}>
            Placeholder
          </span>
          <div style={{ padding: "0 8px" }}>
            <Icon name="camera" size={24} color={tokens.color.label.baseSubtle} />
          </div>
        </div>
      )}
      {rightIcons.map((ic, i) => <TopNavigationIconButton key={i} icon={ic} />)}
    </div>
  );
}

TopNavigationBar.COMPONENT_SPEC = {
  figmaNode: "22052:9628",
  version: "Homebase App v1.0",
  props: {
    platform: { type: "enum", default: "iOS", options: ["iOS", "Android"] },
    title: { type: "string", default: "Title" },
    showSearch: { type: "boolean", default: false, description: "Android only" },
    showBackButton: { type: "boolean", default: true },
    rightIcons: { type: "array", default: ["cart"], description: "Array of icon names" },
  },
  dimensions: "Full width, ~68px height",
  platformDifferences: {
    iOS: "Centered title, 72px right padding",
    Android: "Left-aligned title, optional search bar with camera icon",
  },
  tokens: ["label.base", "border.secondaryIdle", "label.baseSubtle"],
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 3. NAVIGATION ICONS (iOS26)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const IOS26_NAV_ICONS = {
  Home: { icon: "heartUnfilled", label: "Home" },
  Discover: { icon: "search", label: "Discover" },
  Lists: { icon: "heartUnfilled", label: "Lists" },
  Account: { icon: "account", label: "Account" },
  Cart: { icon: "cart", label: "Cart" },
};

export function NavigationIconIOS26({ name = "Home", selected = false, size = 30, itemsInCart = false }) {
  const iconData = IOS26_NAV_ICONS[name] || IOS26_NAV_ICONS.Home;
  const color = selected ? tokens.color.brand.primary : "#404040";
  return (
    <div style={{ position: "relative", width: size, height: size, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Icon name={iconData.icon} size={size * 0.7} color={color} strokeWidth={selected ? 2 : 1.5} />
      {name === "Cart" && itemsInCart && (
        <div style={{
          position: "absolute", top: -3, right: -3, minWidth: 16, height: 16,
          borderRadius: 100, background: tokens.color.brand.primary,
          display: "flex", alignItems: "center", justifyContent: "center",
          padding: "0 3px",
        }}>
          <span style={{ fontFamily: tokens.font, fontSize: 10, color: tokens.color.label.inverse, lineHeight: 1 }}>1</span>
        </div>
      )}
    </div>
  );
}

NavigationIconIOS26.COMPONENT_SPEC = {
  figmaNode: "48518:533",
  version: "iOS26",
  platform: "iOS26 only — custom icon set, not standard Homebase system icons",
  props: {
    name: { type: "enum", default: "Home", options: ["Home", "Discover", "Account", "Lists", "Cart"] },
    selected: { type: "boolean", default: false },
    size: { type: "number", default: 30 },
    itemsInCart: { type: "boolean", default: false, description: "Cart badge overlay" },
  },
  dimensions: "30×30px",
  tokens: ["brand.primary (selected)", "#404040 (unselected)", "label.inverse (badge)"],
  conflicts: "Uses custom iOS26 icon set with outline/filled variants. Selected state uses heavier stroke (2 vs 1.5).",
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 4. TAB BAR BUTTON (with text)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export function TabBarButton({ name = "Home", selected = false, mode = "Light" }) {
  const iconData = IOS26_NAV_ICONS[name] || IOS26_NAV_ICONS.Home;
  const isDark = mode === "Dark";
  const textColor = selected ? tokens.color.brand.primary : (isDark ? "#BFBFBF" : "#404040");
  return (
    <div style={{
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      gap: 1, padding: "6px 8px 7px", width: 72, height: 54, position: "relative", boxSizing: "border-box",
    }}>
      {selected && (
        <div style={{
          position: "absolute", inset: 0, borderRadius: 100,
          background: isDark ? "rgba(18,18,18,0.3)" : "#EDEDED",
        }} />
      )}
      <NavigationIconIOS26 name={name} selected={selected} />
      <span style={{
        fontFamily: tokens.font, fontSize: 10, fontWeight: selected ? 600 : 400,
        color: textColor, textAlign: "center", position: "relative", zIndex: 1,
        lineHeight: "normal", width: "100%",
      }}>
        {iconData.label}
      </span>
    </div>
  );
}

TabBarButton.COMPONENT_SPEC = {
  figmaNode: "48486:839",
  version: "iOS26",
  platform: "iOS26 Bottom Navigation variant",
  props: {
    name: { type: "enum", default: "Home", options: ["Home", "Discover", "Lists", "Account", "Cart"] },
    selected: { type: "boolean", default: false },
    mode: { type: "enum", default: "Light", options: ["Light", "Dark"] },
  },
  dimensions: "72×54px",
  tokens: ["brand.primary (selected text)", "#EDEDED (light bg pill)", "rgba(18,18,18,0.3) (dark bg pill)"],
  typography: "Sofia Pro 10px, Semi Bold (selected) / Regular (idle)",
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 5. TAB BAR SEARCH BUTTON (separated variant)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export function TabBarSearchButton({ selected = false }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "center",
      width: 54, height: 54, position: "relative",
    }}>
      {selected && (
        <div style={{ position: "absolute", inset: 0, borderRadius: 100, background: "#EDEDED" }} />
      )}
      <Icon name="search" size={34} color={selected ? tokens.color.brand.primary : "#404040"} strokeWidth={selected ? 2 : 1.5} />
    </div>
  );
}

TabBarSearchButton.COMPONENT_SPEC = {
  figmaNode: "48486:828",
  version: "iOS26",
  platform: "iOS26 Bottom Navigation — separated search pill variant",
  props: {
    selected: { type: "boolean", default: false },
  },
  dimensions: "54×54px, icon 34×34px (larger than standard 30px tab icons)",
  tokens: ["brand.primary (selected)", "#404040 (idle)"],
  notes: "Icon-only button, no label. Used when search is separated into its own pill.",
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 6. BOTTOM NAVIGATION (iOS26)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export function BottomNavigationIOS26({ separateSearch = false, minimized = false, activeTab = "Home", tabs = ["Home", "Discover", "Lists", "Account", "Cart"] }) {
  const displayTabs = separateSearch ? tabs.filter(t => t !== "Lists") : tabs;
  return (
    <div style={{
      display: "flex", alignItems: "flex-start", paddingBottom: 25, paddingLeft: 25, paddingRight: 25,
      paddingTop: minimized ? 30 : 16, width: 402, boxSizing: "border-box",
      gap: separateSearch ? 16 : 0, justifyContent: separateSearch ? "flex-end" : "center",
    }}>
      <div style={{
        flex: 1, display: "flex", alignItems: "center", justifyContent: "center",
        position: "relative", borderRadius: 296, overflow: "visible",
      }}>
        <div style={{
          position: "absolute", inset: -4, borderRadius: 296,
          background: "linear-gradient(90deg, rgba(247,247,247,0.95), rgba(247,247,247,0.92))",
          boxShadow: "inset 0 0 0 0.5px rgba(255,255,255,0.4)",
        }} />
        {!minimized && displayTabs.map((tab) => (
          <TabBarButton key={tab} name={tab} selected={activeTab === tab} />
        ))}
        {minimized && (
          <div style={{ width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <NavigationIconIOS26 name={activeTab} selected={true} />
          </div>
        )}
      </div>
      {separateSearch && (
        <div style={{ position: "relative", display: "flex", alignItems: "center", paddingRight: 10 }}>
          <div style={{
            position: "absolute", inset: -4, borderRadius: 296,
            background: "linear-gradient(90deg, rgba(247,247,247,0.95), rgba(247,247,247,0.92))",
            boxShadow: "inset 0 0 0 0.5px rgba(255,255,255,0.4)",
          }} />
          <TabBarSearchButton selected={false} />
        </div>
      )}
    </div>
  );
}

BottomNavigationIOS26.COMPONENT_SPEC = {
  figmaNode: "48486:854",
  version: "iOS26",
  platform: "iOS26 ONLY — conflicts with existing Homebase bottom nav",
  documentation: "https://developer.apple.com/design/human-interface-guidelines/tab-bars",
  props: {
    separateSearch: { type: "boolean", default: false, description: "Separates search into its own pill" },
    minimized: { type: "boolean", default: false, description: "Collapses to single active icon" },
    activeTab: { type: "string", default: "Home" },
    tabs: { type: "array", default: ["Home", "Discover", "Lists", "Account", "Cart"] },
  },
  dimensions: "402px wide, 25px safe area bottom, 16-30px top padding",
  tokens: ["Frosted glass pill (gradient)", "#EDEDED (selection)", "brand.primary (selected text)"],
  conflicts: [
    "Uses frosted glass pill with backdrop-blur vs. existing flat white/transparent tab bar",
    "Uses Sofia Pro Semi Bold 10px for selected labels vs. existing Regular 400",
    "Uses fill pill (#EDEDED) selection vs. existing bottom-border indicator",
    "Safe area: 25px bottom vs. existing 34px",
    "Custom iOS26 icon set, not standard Homebase system icons",
  ],
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 7. STATUS BAR (iOS26)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export function StatusBarIOS26({ time = "9:41", size = "Pro" }) {
  const hasDynamicIsland = size !== "Pro";
  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "center",
      width: 390, padding: hasDynamicIsland ? "11px 16px" : "21px 16px 19px",
      gap: hasDynamicIsland ? 6 : 154, boxSizing: "border-box",
    }}>
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", height: 22, paddingTop: 2 }}>
        <span style={{ fontFamily: "'SF Pro', -apple-system, system-ui, sans-serif", fontSize: 17, fontWeight: 590, textAlign: "center", color: "#000" }}>
          {time}
        </span>
      </div>
      {hasDynamicIsland && (
        <div style={{ width: 125, height: 37, borderRadius: 100, background: "#000", flexShrink: 0 }} />
      )}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 7, height: 22, paddingTop: 1 }}>
        <svg width={19} height={12} viewBox="0 0 19 12"><rect x={0} y={8} width={3} height={4} rx={1} fill="#000"/><rect x={5} y={5} width={3} height={7} rx={1} fill="#000"/><rect x={10} y={2} width={3} height={10} rx={1} fill="#000"/><rect x={15} y={0} width={3} height={12} rx={1} fill="#000"/></svg>
        <svg width={17} height={12} viewBox="0 0 17 12"><path d="M8.5 12a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" fill="#000"/><path d="M4.5 7.5A5.5 5.5 0 018.5 6a5.5 5.5 0 014 1.5" stroke="#000" strokeWidth={1.5} strokeLinecap="round" fill="none"/><path d="M1 4a10 10 0 017.5-3A10 10 0 0116 4" stroke="#000" strokeWidth={1.5} strokeLinecap="round" fill="none"/></svg>
        <svg width={27} height={13} viewBox="0 0 27 13"><rect x={0.5} y={0.5} width={22} height={12} rx={3} stroke="#000" strokeOpacity={0.35} fill="none"/><rect x={2} y={2} width={19} height={9} rx={2} fill="#000"/><path d="M24 4.5v4a2 2 0 000-4z" fill="#000" fillOpacity={0.35}/></svg>
      </div>
    </div>
  );
}

StatusBarIOS26.COMPONENT_SPEC = {
  figmaNode: "48489:558",
  version: "iOS26",
  platform: "iOS 16 — Pro/Max (no island) vs. Standard (dynamic island spacer)",
  props: {
    time: { type: "string", default: "9:41" },
    size: { type: "enum", default: "Pro", options: ["Pro", "Standard"] },
  },
  dimensions: "390px wide, Pro: 21/19px v-padding, Standard: 11px v-padding, Dynamic Island: 125×37px",
  typography: "SF Pro Semibold 17px/22px, font-weight: 590",
  notes: "Uses SF Pro (Apple system font), not Sofia Pro. Includes cellular, WiFi, battery SVG icons.",
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 8. TOP BUTTONS (iOS26)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export function TopButtonIOS26({ type = "1 Symbol", label = "Label", iconName = "share", prominent = false }) {
  const isText = type === "Text" || type === "Text - Primary";
  const isPrimary = type === "Text - Primary" || prominent;
  const isBack = type === "Back";
  const bgStyle = isPrimary
    ? { background: "#007AFF", boxShadow: "0px 0px 2px rgba(0,0,0,0.1), 0px 1px 8px rgba(0,0,0,0.12)" }
    : { background: "linear-gradient(90deg, rgba(247,247,247,0.95), rgba(247,247,247,0.92))" };
  const textCol = isPrimary ? "#FFFFFF" : "#404040";
  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "center", gap: 12,
      height: 44, borderRadius: 296, position: "relative", padding: "0 4px",
      ...(!isText && !isBack ? { width: 44 } : { minWidth: 44 }),
    }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 296, ...bgStyle }} />
      {isBack && (
        <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 2, padding: "0 8px", height: 36, borderRadius: 100, color: textCol }}>
          <Icon name="arrowCTALeftIOS" size={20} color={textCol} />
          <span style={{ fontFamily: "'SF Pro', system-ui, sans-serif", fontSize: 17, fontWeight: 510 }}>{label}</span>
        </div>
      )}
      {isText && (
        <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", height: 36, borderRadius: 100, padding: "0 6px" }}>
          <span style={{ fontFamily: "'SF Pro', system-ui, sans-serif", fontSize: 17, fontWeight: 510, color: textCol }}>{label}</span>
        </div>
      )}
      {!isText && !isBack && (
        <div style={{ position: "relative", width: isPrimary ? 36 : 24, height: isPrimary ? 36 : 24, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon name={iconName} size={24} color={textCol} strokeWidth={1.5} />
        </div>
      )}
    </div>
  );
}

TopButtonIOS26.COMPONENT_SPEC = {
  figmaNode: "48620:1722",
  version: "iOS26",
  platform: "iOS26 navigation — frosted glass pill buttons",
  props: {
    type: { type: "enum", default: "1 Symbol", options: ["1 Symbol", "Text", "Text - Primary", "Back"] },
    label: { type: "string", default: "Label", description: "Text or Back label" },
    iconName: { type: "string", default: "share", description: "Icon name for Symbol types" },
    prominent: { type: "boolean", default: false, description: "Blue prominent style for 1 Symbol" },
  },
  dimensions: "44px height, r296 pill, Symbol: 44×44px, Text: auto width",
  tokens: ["Frosted glass gradient (standard)", "#007AFF (prominent)", "#404040 (text)", "#FFFFFF (primary text)"],
  typography: "SF Pro Medium 17px, font-weight: 510",
  conflicts: "Uses #007AFF (Apple system blue) for prominent, not #7B189F (Wayfair brand.primary)",
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 9. TOP TOOLBAR (iOS26)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export function TopToolbarIOS26({ style = "Default", title = "Title", subtitle = "Subtitle", showSubtitle = true }) {
  if (style === "Large Title") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 10, width: "100%", paddingBottom: 10 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 16px" }}>
          <TopButtonIOS26 type="Back" label="Label" />
          <div style={{ display: "flex", gap: 8 }}>
            <TopButtonIOS26 type="1 Symbol" iconName="share" />
            <TopButtonIOS26 type="1 Symbol" iconName="more" />
          </div>
        </div>
        <div style={{ padding: "0 16px" }}>
          <div style={{ fontFamily: "'SF Pro', system-ui, sans-serif", fontSize: 34, fontWeight: 700, lineHeight: "41px", color: "#333" }}>
            {title}
          </div>
          {showSubtitle && (
            <div style={{ fontFamily: "'SF Pro', system-ui, sans-serif", fontSize: 15, fontWeight: 510, lineHeight: "20px", color: "#999" }}>
              {subtitle}
            </div>
          )}
        </div>
      </div>
    );
  }
  if (style === "Compact Large") {
    return (
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 5, padding: "0 16px 10px", width: "100%", boxSizing: "border-box" }}>
        <div style={{ flex: 1, fontFamily: "'SF Pro', system-ui, sans-serif", fontSize: 34, fontWeight: 700, lineHeight: "41px", color: "#333" }}>
          {title}
        </div>
        <TopButtonIOS26 type="1 Symbol" iconName="upload" prominent={true} />
      </div>
    );
  }
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 16px 10px", width: "100%", boxSizing: "border-box", position: "relative" }}>
      <TopButtonIOS26 type="1 Symbol" iconName="arrowCTALeftIOS" />
      <div style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", fontFamily: "'SF Pro', system-ui, sans-serif", fontSize: 17, fontWeight: 590, lineHeight: "22px", color: "#333", textAlign: "center", whiteSpace: "nowrap" }}>
        {title}
      </div>
      <TopButtonIOS26 type="1 Symbol" iconName="upload" />
    </div>
  );
}

TopToolbarIOS26.COMPONENT_SPEC = {
  figmaNode: "48620:1551",
  version: "iOS26",
  platform: "iOS Navigation Bars — 5 styles",
  documentation: "https://developer.apple.com/design/human-interface-guidelines/navigation-bars",
  props: {
    style: { type: "enum", default: "Default", options: ["Default", "Compact Large", "Large Title", "Title 2 Line", "Title 2 Line Left"] },
    title: { type: "string", default: "Title" },
    subtitle: { type: "string", default: "Subtitle" },
    showSubtitle: { type: "boolean", default: true, description: "Large Title only" },
  },
  dimensions: "~400px wide, height varies by style",
  typography: {
    "Default": "SF Pro Semibold 17px/-0.43 tracking, centered",
    "Compact Large": "SF Pro Bold 34px/0.4 tracking, left-aligned",
    "Large Title": "SF Pro Bold 34px/0.4 tracking, below controls",
  },
  tokens: ["SF Pro font family (not Sofia Pro)", "#333 title", "#999 subtitle"],
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 10. DIVIDER
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export function Divider({ inset = "None", width = 320 }) {
  const pl = inset === "Left" ? 16 : inset === "Full" ? 16 : 0;
  const pr = inset === "Full" ? 16 : 0;
  return (
    <div style={{ width, paddingLeft: pl, paddingRight: pr, boxSizing: "border-box" }}>
      <div style={{ height: 1, background: tokens.color.background.neutralSubtle, width: "100%" }} />
    </div>
  );
}

Divider.COMPONENT_SPEC = {
  figmaNode: "21291:15204",
  version: "Homebase App v1.1.0",
  props: {
    inset: { type: "enum", default: "None", options: ["None", "Left", "Full"], description: "Left: 16px left, Full: 16px both sides" },
    width: { type: "number", default: 320, description: "Container width" },
  },
  dimensions: "1px height, full width of container",
  tokens: ["background.neutralSubtle (#D1D1D6)"],
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 11. DRAG INDICATOR
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export function DragIndicator({ orientation = "Horizontal", size = "Small" }) {
  const isVert = orientation === "Vertical";
  const dim = size === "Large" ? 80 : 40;
  return (
    <div style={{
      width: isVert ? 4 : dim, height: isVert ? dim : 4,
      display: "flex", alignItems: "center", justifyContent: "center",
      overflow: "hidden",
    }}>
      <div style={{
        width: isVert ? 4 : dim, height: isVert ? dim : 4,
        borderRadius: 4, background: tokens.color.background.inverseSubtle,
      }} />
    </div>
  );
}

DragIndicator.COMPONENT_SPEC = {
  figmaNode: "21461:4032",
  version: "Homebase App v1.0",
  props: {
    orientation: { type: "enum", default: "Horizontal", options: ["Horizontal", "Vertical"] },
    size: { type: "enum", default: "Small", options: ["Small", "Large"] },
  },
  dimensions: "H/Small: 40×4px, H/Large: 80×4px, V/Small: 4×40px, V/Large: 4×80px",
  tokens: ["background.inverseSubtle (#D1D1D6)", "borderRadius: 4px"],
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 12. NOTIFICATION BADGE
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export function NotificationBadge({ quantity = "#", maxValue = false, style: badgeStyle = "Primary" }) {
  const isPrimary = badgeStyle === "Primary";
  return (
    <div style={{
      display: "inline-flex", alignItems: "center", justifyContent: "center",
      background: isPrimary ? tokens.color.brand.primary : tokens.color.surface.base,
      borderRadius: 16, padding: "1px 6px", minHeight: 20,
    }}>
      <span style={{
        fontFamily: tokens.font, fontSize: 13, lineHeight: "19.5px",
        color: isPrimary ? tokens.color.label.inverse : tokens.color.label.base,
        textAlign: "center", whiteSpace: "nowrap",
      }}>
        {maxValue ? "99+" : quantity}
      </span>
    </div>
  );
}

NotificationBadge.COMPONENT_SPEC = {
  figmaNode: "21872:4743",
  version: "Homebase App v1.0",
  props: {
    quantity: { type: "string", default: "#", description: "Badge count text" },
    maxValue: { type: "boolean", default: false, description: "Shows '99+' when true" },
    style: { type: "enum", default: "Primary", options: ["Primary", "White"] },
  },
  dimensions: "Min 20px height, borderRadius: 16px, padding: 1px v / 6px h",
  tokens: ["brand.primary (Primary bg)", "surface.base (White bg)", "label.inverse", "label.base"],
  typography: "Sofia Pro Regular 13px/19.5px",
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 13. STRIKETHROUGH
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export function Strikethrough({ dimensions = 48 }) {
  const heights = { 24: 32, 36: 50, 48: 67, 64: 90, 100: 140, 150: 210 };
  const h = heights[dimensions] || 67;
  return (
    <div style={{
      width: dimensions, height: dimensions,
      display: "flex", alignItems: "center", justifyContent: "center",
      position: "relative", overflow: "hidden",
    }}>
      <div style={{
        width: 1, height: h, borderRadius: 50,
        background: tokens.color.label.disabled,
        border: `1px solid ${tokens.color.surface.base}`,
        transform: "rotate(-45deg)", transformOrigin: "center",
      }} />
    </div>
  );
}

Strikethrough.COMPONENT_SPEC = {
  figmaNode: "38048:154",
  version: "Homebase App v1.0.0",
  props: {
    dimensions: { type: "number", default: 48, options: [24, 36, 48, 64, 100, 150], description: "Square container size" },
  },
  dimensions: "Fixed -45° angle, 1px bar + 1px white border, heights scale with container size",
  tokens: ["label.disabled (#93939A)", "surface.base (#FFFFFF border)"],
  sizeMap: "24→32px, 36→50px, 48→67px, 64→90px, 100→140px, 150→210px",
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 14. TEXT ACTION (Link)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export function TextAction({ text = "Text Action (Link)", color = "Primary", size = "Paragraph", alignment = "Left", active = false }) {
  const colorMap = { Primary: tokens.color.label.primary, Label: tokens.color.label.base, Disabled: tokens.color.label.disabled };
  const sizeMap = { Paragraph: { fontSize: 16, lineHeight: "24px" }, Caption: { fontSize: 13, lineHeight: "19.5px" } };
  const alignMap = { Left: "left", Right: "right", Center: "center" };
  return (
    <div style={{
      display: "flex", justifyContent: alignment === "Right" ? "flex-end" : alignment === "Center" ? "center" : "flex-start",
      position: "relative", cursor: color === "Disabled" ? "default" : "pointer",
    }}>
      <span style={{
        fontFamily: tokens.font, fontWeight: 400, textDecoration: "underline",
        color: colorMap[color], textAlign: alignMap[alignment],
        ...sizeMap[size],
      }}>
        {text}
      </span>
      {active && color !== "Disabled" && (
        <div style={{ position: "absolute", inset: 0, background: tokens.color.label.base, opacity: 0.2 }} />
      )}
    </div>
  );
}

TextAction.COMPONENT_SPEC = {
  figmaNode: "27261:6934",
  version: "Homebase App v1.3.0",
  props: {
    text: { type: "string", default: "Text Action (Link)" },
    color: { type: "enum", default: "Primary", options: ["Primary", "Label", "Disabled"] },
    size: { type: "enum", default: "Paragraph", options: ["Paragraph", "Caption"] },
    alignment: { type: "enum", default: "Left", options: ["Left", "Right", "Center"] },
    active: { type: "boolean", default: false, description: "Pressed/active state overlay" },
  },
  dimensions: "Auto width, underline always on",
  tokens: ["label.primary (#7B189F)", "label.base (#211E22)", "label.disabled (#93939A)"],
  typography: "Paragraph: 16px/24px Regular, Caption: 13px/19.5px Regular",
  notes: "Active overlay: 20% opacity label.base. Label color variant uses base, not primary.",
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 15. TEXT REVEAL
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export function TextReveal({ open: initialOpen = false }) {
  const [open, setOpen] = useState(initialOpen);
  const fullText = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.";
  const truncated = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna ali...";
  return (
    <div style={{ width: 343, position: "relative" }}>
      <p style={{ fontFamily: tokens.font, fontSize: 16, lineHeight: "24px", color: tokens.color.label.base, margin: 0 }}>
        {open ? fullText : truncated}
      </p>
      <button
        onClick={() => setOpen(!open)}
        style={{
          position: "absolute", bottom: 0, right: 0,
          fontFamily: tokens.font, fontSize: 16, lineHeight: "24px",
          color: tokens.color.label.base, textDecoration: "underline",
          background: open ? "transparent" : `linear-gradient(90deg, transparent 0%, ${tokens.color.surface.base} 20%)`,
          border: "none", cursor: "pointer", padding: open ? 0 : "0 0 0 24px",
        }}
      >
        {open ? "Less" : "More"}
      </button>
    </div>
  );
}

TextReveal.COMPONENT_SPEC = {
  figmaNode: "27481:6755",
  version: "Homebase App v1.0.0",
  platform: "iOS only",
  props: {
    open: { type: "boolean", default: false, description: "Initial expanded state" },
  },
  dimensions: "343px wide, auto height",
  tokens: ["label.base (#211E22)", "surface.base (#FFFFFF gradient)"],
  typography: "Sofia Pro Regular 16px/24px",
  notes: "More/Less toggle uses label.base (not label.primary). Collapsed state has gradient fade behind 'More' link.",
};
