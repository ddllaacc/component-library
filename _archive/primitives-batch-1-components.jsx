import { useState, useEffect } from "react";

// Homebase Primitives — Batch 1
// Extracted from Figma HB V2 App Components
// Components: Chip, Flag, ReviewStars, Infobadge, TextHeading, TextBody, FavoriteButton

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
