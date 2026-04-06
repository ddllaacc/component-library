import { useState } from "react";

// Homebase Batch 1 Components — extracted from Figma HB V2 App Components
// Chip, Flag, Review Stars, Infobadge, Text Heading, Text Body, Favorite Button

// Load Poppins from Google Fonts (Sofia Pro fallback for prototyping)
const fontLink = document.createElement("link");
fontLink.href = "https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap";
fontLink.rel = "stylesheet";
if (!document.querySelector('link[href*="Poppins"]')) {
  document.head.appendChild(fontLink);
}

const tokens = {
  color: {
    brand: { primary: "#7B189F", hover: "#893CAA", active: "#5C1277" },
    sale: { primary: "#990E35" },
    negative: { primary: "#9B1000" },
    positive: { primary: "#245728" },
    warning: { primary: "#BD5500" },
    label: {
      base: "#211E22",
      baseSubtle: "#4D4A4F",
      inverse: "#FFFFFF",
      primary: "#7B189F",
      sale: "#990E35",
      negative: "#9B1000",
      positive: "#245728",
      warning: "#BD5500",
      disabled: "#93939A",
    },
    background: {
      tertiaryIdle: "#FFFFFF",
      tertiaryActive: "#D1D1D6",
      disabledSubtle: "#F5F5F5",
      primarySubtle: "#E5D1EC",
      neutralSubtle: "#D1D1D6",
      negativeSubtle: "#F8C4C4",
      positiveSubtle: "#B3DBB3",
      warningSubtle: "#FFC494",
      saleSubtle: "#F2D0D9",
      primary: "#7B189F",
      neutral: "#4D4A4F",
      negative: "#9B1000",
      positive: "#245728",
      warning: "#BD5500",
      sale: "#990E35",
      inverseProminent: "#211E22",
    },
    border: {
      tertiaryIdle: "#4D4A4F",
      tertiaryActive: "#363438",
      disabled: "#93939A",
    },
  },
  spacing: { 500: 4, 1000: 8, 1500: 12, 2000: 16, 2500: 20, 3000: 24, 4000: 32 },
  radius: { small: 4, button: 50, pill: 100 },
  font: "'Poppins', 'Sofia Pro', -apple-system, BlinkMacSystemFont, sans-serif",
};

// --- ICONS ---

const CloseIcon = ({ color = "currentColor", size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M8 8l8 8M16 8l-8 8" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const HeartFilledIcon = ({ color = "#7B189F", size = 24, filled = false }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M 11.94 20 C 11.81 20 11.69 19.95 11.6 19.86 L 4.21 12.2 C 3.42 11.27 3 10.12 3 8.95 C 3 6.22 5.16 4 7.83 4 C 9.54 4 11.09 4.93 11.94 6.4 C 12.8 4.93 14.35 4 16.05 4 C 18.71 4 20.88 6.22 20.88 8.95 C 20.88 10.12 20.46 11.27 19.69 12.17 L 12.28 19.85 C 12.19 19.94 12.07 20 11.94 20 Z"
      stroke={color}
      strokeWidth="1.5"
      fill={filled ? color : "none"}
    />
  </svg>
);

const Star = ({ filled = "full", size = 16, color = "#211E22" }) => (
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
        <path
          d="M8 1.5l1.76 3.57 3.94.57-2.85 2.78.67 3.93L8 10.67l-3.52 1.68.67-3.93L2.3 5.64l3.94-.57L8 1.5z"
          stroke={color}
          strokeWidth="1"
          fill="none"
        />
        <clipPath id={`half-${size}`}>
          <rect x="0" y="0" width="8" height="16"/>
        </clipPath>
        <path
          d="M8 1.5l1.76 3.57 3.94.57-2.85 2.78.67 3.93L8 10.67l-3.52 1.68.67-3.93L2.3 5.64l3.94-.57L8 1.5z"
          fill={color}
          clipPath={`url(#half-${size})`}
        />
      </>
    )}
  </svg>
);

// --- CHIP ---

function Chip({ label = "Label", state = "idle" }) {
  const isDisabled = state === "disabled";
  const isActive = state === "active";

  const bg = isDisabled
    ? tokens.color.background.disabledSubtle
    : isActive
    ? tokens.color.background.tertiaryActive
    : tokens.color.background.tertiaryIdle;

  const border = isDisabled
    ? tokens.color.border.disabled
    : isActive
    ? tokens.color.border.tertiaryActive
    : tokens.color.border.tertiaryIdle;

  const color = isDisabled ? tokens.color.label.disabled : tokens.color.label.base;

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        paddingLeft: 12,
        paddingRight: 2,
        paddingTop: 2,
        paddingBottom: 2,
        borderRadius: tokens.radius.pill,
        border: `1px solid ${border}`,
        background: bg,
        fontFamily: tokens.font,
        fontSize: 16,
        lineHeight: "24px",
        color,
        gap: 0,
        cursor: isDisabled ? "not-allowed" : "pointer",
      }}
    >
      <span>{label}</span>
      <CloseIcon color={color} size={24} />
    </div>
  );
}

Chip.SPEC = {
  variants: { state: ["idle", "active", "disabled"] },
  states: ["idle", "active", "disabled"],
  slots: {},
  tokens: [
    "color.background.tertiaryIdle",
    "color.background.tertiaryActive",
    "color.background.disabledSubtle",
    "color.border.tertiaryIdle",
    "color.border.tertiaryActive",
    "color.border.disabled",
    "color.label.base",
    "color.label.disabled",
    "radius.pill",
    "font",
  ],
  node: "22181:9664",
  version: "v2.0.0",
};

// --- FLAG ---

function Flag({ label = "Label", variant = "default", corner = "tr" }) {
  const backgrounds = {
    default: tokens.color.label.baseSubtle,
    primary: tokens.color.brand.primary,
    sale: tokens.color.sale.primary,
    blur: "rgba(77, 74, 79, 0.5)",
    custom: tokens.color.background.inverseProminent,
  };

  const radii = {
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
        padding: 4,
        background: backgrounds[variant],
        borderRadius: radii[corner],
        fontFamily: tokens.font,
        fontSize: 13,
        lineHeight: "19.5px",
        color: tokens.color.label.inverse,
        ...(isBlur && { backdropFilter: "blur(5px)", WebkitBackdropFilter: "blur(5px)" }),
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
  slots: {},
  tokens: [
    "color.label.baseSubtle",
    "color.brand.primary",
    "color.sale.primary",
    "color.background.inverseProminent",
    "color.label.inverse",
    "radius.small",
    "font",
  ],
  node: "21621:2787",
  version: "v2.1.0",
};

// --- REVIEW STARS ---

function ReviewStars({
  rating = 3.5,
  size = "small",
  interactive = false,
  showCount = true,
  count = "121",
  labelSize = "paragraph",
}) {
  const starSize = size === "large" ? 32 : 16;
  const color = interactive ? tokens.color.label.primary : tokens.color.label.base;

  const fontSize =
    size === "large" && labelSize === "paragraph"
      ? 27.126
      : labelSize === "caption"
      ? 13
      : 16;

  const lineHeight =
    size === "large" && labelSize === "paragraph"
      ? "32.55px"
      : labelSize === "caption"
      ? "19.5px"
      : "24px";

  const fontWeight = size === "large" && labelSize === "paragraph" ? 700 : 400;

  return (
    <div style={{ display: "flex", alignItems: "center", gap: tokens.spacing[1000] }}>
      <div style={{ display: "flex", gap: tokens.spacing[500], paddingBottom: 2 }}>
        {[1, 2, 3, 4, 5].map((i) => {
          const fillType =
            i <= Math.floor(rating)
              ? "full"
              : i === Math.ceil(rating) && rating % 1 !== 0
              ? "half"
              : "empty";
          return <Star key={i} size={starSize} color={color} filled={fillType} />;
        })}
      </div>
      {showCount && (
        <span
          style={{
            fontFamily: tokens.font,
            fontSize,
            fontWeight,
            lineHeight,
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
    interactive: [true, false],
    labelSize: ["paragraph", "caption"],
  },
  states: ["idle", "active"],
  slots: {},
  tokens: [
    "color.label.base",
    "color.label.primary",
    "spacing.500",
    "spacing.1000",
    "font",
  ],
  node: "21430:3860",
  version: "v2.1.0",
};

// --- INFOBADGE ---

function Infobadge({ label = "Label", variation = "primary", emphasis = "subtle" }) {
  const subtleBgs = {
    primary: tokens.color.background.primarySubtle,
    neutral: tokens.color.background.neutralSubtle,
    negative: tokens.color.background.negativeSubtle,
    positive: tokens.color.background.positiveSubtle,
    warning: tokens.color.background.warningSubtle,
    sale: tokens.color.background.saleSubtle,
  };

  const prominentBgs = {
    primary: tokens.color.background.primary,
    neutral: tokens.color.background.neutral,
    negative: tokens.color.background.negative,
    positive: tokens.color.background.positive,
    warning: tokens.color.background.warning,
    sale: tokens.color.background.sale,
  };

  const isSubtle = emphasis === "subtle";
  const bg = isSubtle ? subtleBgs[variation] : prominentBgs[variation];
  const textColor = isSubtle ? tokens.color.label.base : tokens.color.label.inverse;

  return (
    <div
      style={{
        display: "inline-flex",
        padding: "2px 8px",
        borderRadius: 2,
        background: bg,
        fontFamily: tokens.font,
        fontSize: 13,
        lineHeight: "19.5px",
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
  slots: {},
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
    "font",
  ],
  node: "21519:2813",
  version: "v2.0.0",
};

// --- TEXT HEADING ---

function TextHeading({ text = "Heading", size = "page", align = "left" }) {
  const sizes = {
    page: { fontSize: 27.126, lineHeight: "32.55px" },
    section: { fontSize: 21.88, lineHeight: "28.44px" },
    subsection: { fontSize: 17.5, lineHeight: "24.5px" },
  };

  const s = sizes[size];

  return (
    <div
      style={{
        fontFamily: tokens.font,
        fontSize: s.fontSize,
        lineHeight: s.lineHeight,
        fontWeight: 700,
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
  slots: {},
  tokens: ["color.label.base", "font"],
  node: "21275:776",
  version: "v1.3.0",
};

// --- TEXT BODY ---

function TextBody({
  text = "Text",
  size = "paragraph",
  color = "label",
  style = "regular",
  align = "left",
}) {
  const colors = {
    label: tokens.color.label.base,
    muted: tokens.color.label.baseSubtle,
    sale: tokens.color.label.sale,
    error: tokens.color.label.negative,
    success: tokens.color.label.positive,
    white: tokens.color.label.inverse,
    primary: tokens.color.label.primary,
    disabled: tokens.color.label.disabled,
  };

  const fontSize = size === "caption" ? 13 : 16;
  const lineHeight = size === "caption" ? "19.5px" : "24px";
  const fontWeight = style === "bold" ? 700 : 400;
  const fontStyle = style === "italic" ? "italic" : "normal";

  return (
    <div
      style={{
        fontFamily: tokens.font,
        fontSize,
        lineHeight,
        fontWeight,
        fontStyle,
        color: colors[color],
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
  slots: {},
  tokens: [
    "color.label.base",
    "color.label.baseSubtle",
    "color.label.sale",
    "color.label.negative",
    "color.label.positive",
    "color.label.inverse",
    "color.label.primary",
    "color.label.disabled",
    "font",
  ],
  node: "21258:1753",
  version: "v1.3.0",
};

// --- FAVORITE BUTTON ---

function FavoriteButton({ selected = false }) {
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
        position: "relative",
      }}
    >
      <HeartFilledIcon color={tokens.color.label.primary} size={24} filled={selected} />
    </div>
  );
}

FavoriteButton.SPEC = {
  variants: { selected: [true, false] },
  states: [],
  slots: {},
  tokens: ["color.label.primary", "radius.button"],
  node: "21683:30656",
  version: "v1.0.0",
};

export { Chip, Flag, ReviewStars, Infobadge, TextHeading, TextBody, FavoriteButton };
