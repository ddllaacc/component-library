import { useState } from "react";

// Homebase Structural Components — Batch 2
// Extracted from Figma HB V2 App Components (mN0VlXdyPJ8XLn5BOotiGm)
// Components: Accordion, ContentCard, Tabs, Carousel, Image, ImageStepper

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
    label: { base: "#211E22", baseSubtle: "#4D4A4F", inverse: "#FFFFFF", primary: "#7B189F", disabled: "#93939A" },
    border: { base: "#D1D1D6", primary: "#7B189F", secondaryIdle: "#4D4A4F", tertiaryIdleSubtle: "#93939A" },
    surface: { base: "#FFFFFF", neutralSubtle: "#F5F5F5", primarySubtle: "#F8F3FA" },
    background: { primary: "#7B189F", disabled: "#93939A", veil: "rgba(77,74,79,0.5)" },
  },
  spacing: { 500: 4, 1000: 8, 1500: 12, 2000: 16, 2500: 20, 3000: 24, 4000: 32 },
  radius: { small: 2, medium: 4, large: 8, round: 50, button: 50 },
  font: "'Poppins', -apple-system, BlinkMacSystemFont, sans-serif",
};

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
// 1. HBAccordion
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function HBAccordion({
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
  name: "HBAccordion",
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
// 2. HBContentCard
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function HBContentCard({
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
  name: "HBContentCard",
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
// 3. HBTabs
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function HBTabs({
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
  name: "HBTabs",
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
// 4. HBCarousel
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function HBCarousel({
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
  name: "HBCarousel",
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
// 5. HBImage
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function HBImage({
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
  name: "HBImage",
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
// 6. HBImageStepper
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function HBImageStepper({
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
  name: "HBImageStepper",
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

export { HBAccordion, HBContentCard, HBTabs, HBCarousel, HBImage, HBImageStepper };
export { ACCORDION_SPEC, CONTENTCARD_SPEC, TABS_SPEC, CAROUSEL_SPEC, IMAGE_SPEC, IMAGESTEPPER_SPEC };
