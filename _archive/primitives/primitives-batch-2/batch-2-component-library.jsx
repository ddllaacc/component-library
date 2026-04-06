import { useState, useEffect } from "react";

// Homebase Batch 2: Structural Components — extracted from Figma HB V2 App Components
// Components: Accordion, Content Card, Tabs, Carousel, Image, Image Stepper

// Load Poppins from Google Fonts (Sofia Pro fallback for prototyping)
const fontLink = document.createElement("link");
fontLink.href = "https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap";
fontLink.rel = "stylesheet";
if (!document.querySelector('link[href*="Poppins"]')) {
  document.head.appendChild(fontLink);
}

// ─── ICON PATH DATA (from homebase-icons.js) ───
const ICONS = {
  chevronDown: { paths: [{ d: "M 17 10.5 L 12 15.5 L 7 10.5", stroke: true }] },
  chevronUp: { paths: [{ d: "M 7.03 13.5 L 12.03 8.5 L 17.03 13.5", stroke: true }] },
  chevronCarouselLeft: { paths: [{ d: "M 14.5 19 L 7.5 12 L 14.5 5", stroke: true }] },
  chevronCarouselRight: { paths: [{ d: "M 9.5 19 L 16.5 12 L 9.5 5", stroke: true }] },
  chevronRightFilled: { paths: [{ d: "M 9 17 L 14 12 L 9 7 L 9 17 Z", fill: true, stroke: true }] },
  dismiss: { paths: [{ d: "M 16 16 L 8 8", stroke: true }, { d: "M 8 16 L 16 8", stroke: true }] },
};

// ─── DESIGN TOKENS ───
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

// ─── ICON COMPONENT ───
function Icon({ name, size = 24, color = "currentColor", strokeWidth = 1.5 }) {
  const icon = ICONS[name];
  if (!icon) return null;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
      {icon.paths.map((p, i) => (
        <path
          key={i}
          d={p.d}
          stroke={p.stroke ? color : "none"}
          fill={p.fill ? color : "none"}
          strokeWidth={p.strokeWidth || strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}

// ─── SLOT PLACEHOLDER ───
function SlotPlaceholder({ label = "Swap", height = 48 }) {
  return (
    <div style={{
      background: "#F4EBFF",
      border: "1px dashed #9778B9",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      height,
      width: "100%",
      color: "#9778B9",
      fontSize: 12,
      fontFamily: tokens.font,
      gap: 4,
      borderRadius: 2,
    }}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9778B9" strokeWidth="1.5">
        <path d="M12 2l2 7h7l-5.5 4 2 7L12 16l-5.5 4 2-7L3 9h7z" />
      </svg>
      {label}
    </div>
  );
}

// ─── DIVIDER ───
function Divider({ marginX = 16 }) {
  return (
    <div style={{ paddingLeft: marginX, paddingRight: marginX, width: "100%" }}>
      <div style={{ height: 1, background: tokens.color.border.base, width: "100%" }} />
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 1. ACCORDION
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function HBAccordion({
  title = "Title",
  expanded = false,
  hasDivider = true,
  showIcon = false,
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
          gap: 8,
          alignItems: "flex-start",
          flex: 1,
          paddingLeft: 16,
          paddingTop: 16,
          paddingBottom: 16,
        }}>
          {showIcon && (
            <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke={tokens.color.label.base} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
              <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
            </svg>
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
        <div style={{ padding: 16, flexShrink: 0 }}>
          <Icon name={expanded ? "chevronUp" : "chevronDown"} color={tokens.color.label.base} />
        </div>
      </div>

      {/* Collapsed Divider */}
      {!expanded && hasDivider && <Divider />}

      {/* Expanded Content */}
      {expanded && (
        <div style={{
          padding: "8px 16px 16px 16px",
          width: "100%",
          boxSizing: "border-box",
        }}>
          {children || <SlotPlaceholder label="Content Slot" height={100} />}
        </div>
      )}

      {/* Expanded Divider */}
      {expanded && hasDivider && <Divider />}
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 2. CONTENT CARD
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function HBContentCard({
  emphasis = "Subtle",
  interactive = false,
  size = "Default",
  slot1 = true,
  slot2 = true,
  slot3 = true,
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
      gap: interactive ? 16 : 0,
      width: "100%",
      boxSizing: "border-box",
      cursor: interactive ? "pointer" : "default",
      position: "relative",
      overflow: "hidden",
      transform: active ? "scale(0.95)" : "scale(1)",
      transition: "transform 0.1s ease",
    }}>
      {/* Content slots */}
      <div style={{
        display: "flex",
        flexDirection: "column",
        gap: 4,
        flex: 1,
        minWidth: 0,
      }}>
        {children ? children : (
          <>
            {slot1 && <SlotPlaceholder label="Slot 1" height={isCondensed ? 40 : 48} />}
            {!isCondensed && slot2 && <SlotPlaceholder label="Slot 2" height={48} />}
            {!isCondensed && slot3 && <SlotPlaceholder label="Slot 3" height={48} />}
          </>
        )}
      </div>

      {/* Arrow CTA */}
      {interactive && (
        <Icon name="chevronRightFilled" size={24} color={tokens.color.label.baseSubtle} />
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

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 3. TABS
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
              paddingLeft: 16,
              paddingRight: 16,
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

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 4. CAROUSEL
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function HBCarousel({
  items = 3,
  spacingSize = "Large",
  paddingLead = true,
  showPeek = false,
  rows = 1,
  children = null,
}) {
  const gap = spacingSize === "Large" ? 16 : 8;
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
          <SlotPlaceholder label={`R${rowIdx + 1}C${i + 1}`} height="100%" />
        </div>
      ))}
      {showPeek && (
        <div style={{
          flexShrink: 0,
          width: spacingSize === "Large" ? 200 : 32,
        }}>
          <SlotPlaceholder label="Peek" height="100%" />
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

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 5. IMAGE
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function HBImage({
  borderRadius = "None",
  showOverlay = false,
  size = 150,
  src = null,
}) {
  const radiusMap = {
    None: 0,
    Small: 2,
    Medium: 4,
    Large: 8,
    Round: 50,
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
      {/* Placeholder image or real image */}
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

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 6. IMAGE STEPPER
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
        paddingLeft: 8,
        paddingRight: 8,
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
          borderRadius: 50,
          background: tokens.color.background.veil,
          backdropFilter: "blur(2.5px)",
          WebkitBackdropFilter: "blur(2.5px)",
          zIndex: 1,
        }} />
      </div>
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// LIBRARY VIEW
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const SECTIONS = [
  { id: "accordion", label: "Accordion" },
  { id: "contentCard", label: "Content Card" },
  { id: "tabs", label: "Tabs" },
  { id: "carousel", label: "Carousel" },
  { id: "image", label: "Image" },
  { id: "imageStepper", label: "Image Stepper" },
];

function SectionHeader({ title, subtitle }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <h2 style={{
        fontFamily: tokens.font,
        fontSize: 24,
        fontWeight: 700,
        color: tokens.color.label.base,
        margin: 0,
        lineHeight: "32px",
      }}>{title}</h2>
      {subtitle && (
        <p style={{
          fontFamily: tokens.font,
          fontSize: 14,
          color: tokens.color.label.baseSubtle,
          margin: "4px 0 0 0",
          lineHeight: "20px",
        }}>{subtitle}</p>
      )}
    </div>
  );
}

function DemoCard({ label, children, bg = "#FFFFFF" }) {
  return (
    <div style={{
      background: bg,
      borderRadius: 12,
      border: `1px solid ${tokens.color.border.base}22`,
      padding: 24,
      display: "flex",
      flexDirection: "column",
      gap: 12,
    }}>
      <span style={{
        fontFamily: tokens.font,
        fontSize: 11,
        fontWeight: 600,
        color: tokens.color.label.disabled,
        textTransform: "uppercase",
        letterSpacing: "0.05em",
      }}>{label}</span>
      {children}
    </div>
  );
}

// ─── ACCORDION SECTION ───
function AccordionSection() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div>
      <SectionHeader title="Accordion" subtitle="Expandable/collapsible rows with optional left icon. Content slot accepts any child component." />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        <DemoCard label="Collapsed + Expanded">
          <div style={{ border: `1px solid ${tokens.color.border.base}`, borderRadius: 8, overflow: "hidden" }}>
            {["Product Overview", "Dimensions", "Customer Reviews"].map((t, i) => (
              <HBAccordion
                key={i}
                title={t}
                expanded={openIdx === i}
                hasDivider={true}
                onToggle={() => setOpenIdx(openIdx === i ? -1 : i)}
              >
                <p style={{
                  fontFamily: tokens.font, fontSize: 14, lineHeight: "20px",
                  color: tokens.color.label.baseSubtle, margin: 0,
                }}>
                  This is the expanded content area for "{t}". Any component can be placed here.
                </p>
              </HBAccordion>
            ))}
          </div>
        </DemoCard>

        <DemoCard label="With Left Icon">
          <div style={{ border: `1px solid ${tokens.color.border.base}`, borderRadius: 8, overflow: "hidden" }}>
            <HBAccordion title="Installation Services" expanded={false} showIcon={true} hasDivider={true} onToggle={() => {}} />
            <HBAccordion title="Delivery Options" expanded={true} showIcon={true} hasDivider={true} onToggle={() => {}}>
              <p style={{
                fontFamily: tokens.font, fontSize: 14, lineHeight: "20px",
                color: tokens.color.label.baseSubtle, margin: 0,
              }}>
                Content slot with icon variant. The left icon is swappable.
              </p>
            </HBAccordion>
          </div>
        </DemoCard>
      </div>

      <SpecTable rows={[
        ["Height", "56px (title row)"],
        ["Padding", "16px all sides"],
        ["Icon Size", "24 × 24px"],
        ["Icon Gap", "8px"],
        ["Title Font", "Sofia Pro Regular, 16/24"],
        ["Title Color", "#211E22 (label.base)"],
        ["Divider", "1px #D1D1D6 (border.base), 16px horizontal inset"],
        ["Content Padding", "8px top, 16px sides/bottom"],
        ["Chevron", "chevronDown (collapsed) / chevronUp (expanded)"],
        ["Left Element", "Optional: Icon or Multi Select"],
        ["Content Slot", "Instance swap — accepts any child component"],
      ]} />
    </div>
  );
}

// ─── CONTENT CARD SECTION ───
function ContentCardSection() {
  const [activeCard, setActiveCard] = useState(null);

  return (
    <div>
      <SectionHeader title="Content Card" subtitle="Flexible container with up to 3 slots. Supports Subtle (bordered) and Prominent (filled) emphasis, interactive and condensed variants." />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        <DemoCard label="Subtle (Default)">
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div>
              <span style={{ fontFamily: tokens.font, fontSize: 12, color: tokens.color.label.baseSubtle, marginBottom: 4, display: "block" }}>Non-Interactive</span>
              <HBContentCard emphasis="Subtle" />
            </div>
            <div>
              <span style={{ fontFamily: tokens.font, fontSize: 12, color: tokens.color.label.baseSubtle, marginBottom: 4, display: "block" }}>Interactive + Idle</span>
              <HBContentCard emphasis="Subtle" interactive={true} />
            </div>
            <div onMouseDown={() => setActiveCard("subtle-active")} onMouseUp={() => setActiveCard(null)} onMouseLeave={() => setActiveCard(null)}>
              <span style={{ fontFamily: tokens.font, fontSize: 12, color: tokens.color.label.baseSubtle, marginBottom: 4, display: "block" }}>Interactive + Active (hold)</span>
              <HBContentCard emphasis="Subtle" interactive={true} active={activeCard === "subtle-active"} />
            </div>
          </div>
        </DemoCard>

        <DemoCard label="Prominent">
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div>
              <span style={{ fontFamily: tokens.font, fontSize: 12, color: tokens.color.label.baseSubtle, marginBottom: 4, display: "block" }}>Non-Interactive</span>
              <HBContentCard emphasis="Prominent" />
            </div>
            <div>
              <span style={{ fontFamily: tokens.font, fontSize: 12, color: tokens.color.label.baseSubtle, marginBottom: 4, display: "block" }}>Interactive + Idle</span>
              <HBContentCard emphasis="Prominent" interactive={true} />
            </div>
          </div>
        </DemoCard>

        <DemoCard label="Condensed">
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <HBContentCard emphasis="Subtle" size="Condensed" />
            <HBContentCard emphasis="Prominent" size="Condensed" interactive={true} />
          </div>
        </DemoCard>

        <DemoCard label="With Content">
          <HBContentCard emphasis="Subtle" interactive={true}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <HBImage borderRadius="Medium" size={48} />
              <div>
                <p style={{ fontFamily: tokens.font, fontSize: 14, fontWeight: 700, color: tokens.color.label.base, margin: 0 }}>Product Name</p>
                <p style={{ fontFamily: tokens.font, fontSize: 12, color: tokens.color.label.baseSubtle, margin: 0 }}>Brand Name</p>
              </div>
            </div>
          </HBContentCard>
        </DemoCard>
      </div>

      <SpecTable rows={[
        ["Border Radius", "4px (medium)"],
        ["Padding (Default)", "24px all sides"],
        ["Padding (Condensed)", "12px vertical, 24px horizontal"],
        ["Subtle Background", "#FFFFFF (surface.base)"],
        ["Subtle Border", "1px solid #D1D1D6 (border.base)"],
        ["Prominent Background", "#F5F5F5 (surface.neutralSubtle)"],
        ["Prominent Border", "none"],
        ["Slot Gap", "4px between slots"],
        ["Arrow Icon", "chevronRightFilled, 24px, #4D4A4F"],
        ["Active Overlay", "#211E22 at 20% opacity"],
        ["Active Scale", "0.95×"],
        ["Slot 1", "Instance swap — required"],
        ["Slot 2/3", "Instance swap — optional, Default size only"],
      ]} />
    </div>
  );
}

// ─── TABS SECTION ───
function TabsSection() {
  const [fixedIdx, setFixedIdx] = useState(0);
  const [scrollIdx, setScrollIdx] = useState(0);

  return (
    <div>
      <SectionHeader title="Tabs" subtitle="Segmented tab bar. Fixed mode distributes equally; Scrollable mode fits content width." />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        <DemoCard label="Fixed (5 tabs)">
          <HBTabs
            labels={["Shop", "Rooms", "Discover", "Cart", "Account"]}
            selectedIndex={fixedIdx}
            resizing="Fixed"
            onSelect={setFixedIdx}
          />
        </DemoCard>

        <DemoCard label="Fixed (3 tabs)">
          <HBTabs
            labels={["Details", "Reviews", "Q&A"]}
            selectedIndex={fixedIdx > 2 ? 0 : fixedIdx}
            resizing="Fixed"
            onSelect={setFixedIdx}
          />
        </DemoCard>

        <DemoCard label="Scrollable">
          <div style={{ maxWidth: 300, overflow: "hidden" }}>
            <HBTabs
              labels={["All", "Sofas", "Tables", "Chairs", "Lighting", "Rugs", "Decor"]}
              selectedIndex={scrollIdx}
              resizing="Scrollable"
              onSelect={setScrollIdx}
            />
          </div>
        </DemoCard>

        <DemoCard label="2 Tabs">
          <HBTabs
            labels={["Photos", "Videos"]}
            selectedIndex={0}
            resizing="Fixed"
            onSelect={() => {}}
          />
        </DemoCard>
      </div>

      <SpecTable rows={[
        ["Height", "48px"],
        ["Padding Top", "12px"],
        ["Padding Horizontal", "16px per segment"],
        ["Background", "#FFFFFF (surface.base)"],
        ["Selected Border", "2px solid #7B189F (border.primary)"],
        ["Unselected Border", "1px solid #D1D1D6 (border.base)"],
        ["Selected Font", "Sofia Pro Bold, 16/24, #7B189F"],
        ["Unselected Font", "Sofia Pro Regular, 16/24, #4D4A4F"],
        ["Fixed Layout", "flex: 1 per segment (equal width)"],
        ["Scrollable Layout", "flex: 0 0 auto (content-fit)"],
        ["Visible Tabs", "2–5 visible, optional show/hide for segments 3–5"],
      ]} />
    </div>
  );
}

// ─── CAROUSEL SECTION ───
function CarouselSection() {
  return (
    <div>
      <SectionHeader title="Carousel" subtitle="Horizontally scrolling slot container. Supports 1–3 rows, large/small spacing, optional peek element and leading padding." />

      <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 24 }}>
        <DemoCard label="Large Spacing (3 columns, with padding)">
          <HBCarousel items={3} spacingSize="Large" paddingLead={true} rows={1} />
        </DemoCard>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          <DemoCard label="Small Spacing (3 columns)">
            <HBCarousel items={3} spacingSize="Small" paddingLead={true} rows={1} />
          </DemoCard>

          <DemoCard label="Large + Peek">
            <HBCarousel items={2} spacingSize="Large" paddingLead={true} showPeek={true} rows={1} />
          </DemoCard>
        </div>

        <DemoCard label="2 Rows">
          <HBCarousel items={3} spacingSize="Large" paddingLead={true} rows={2} />
        </DemoCard>
      </div>

      <SpecTable rows={[
        ["Height", "176px (container)"],
        ["Large Gap", "16px between items, 16px leading padding"],
        ["Small Gap", "8px between items, 8px leading padding"],
        ["Columns", "2–7 per row, flex: 1 each"],
        ["Rows", "1–3 (Row 2/3 toggled via showRow2/showRow3)"],
        ["Peek Width", "200px (Large) / 32px (Small)"],
        ["Leading Padding", "Optional, matches gap size"],
        ["Slot Content", "Instance swap per cell — accepts any child component"],
      ]} />
    </div>
  );
}

// ─── IMAGE SECTION ───
function ImageSection() {
  return (
    <div>
      <SectionHeader title="Image" subtitle="Aspect-ratio preserving image container with 6 border radius variants and optional overlay." />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        <DemoCard label="Border Radius Variants">
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "flex-start" }}>
            {["None", "Small", "Medium", "Large", "Round", "Top Only"].map(r => (
              <div key={r} style={{ textAlign: "center" }}>
                <HBImage borderRadius={r} size={100} />
                <p style={{ fontFamily: tokens.font, fontSize: 11, color: tokens.color.label.baseSubtle, margin: "6px 0 0 0" }}>{r}</p>
              </div>
            ))}
          </div>
        </DemoCard>

        <DemoCard label="With Overlay">
          <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
            <div style={{ textAlign: "center" }}>
              <HBImage borderRadius="None" size={100} showOverlay={false} />
              <p style={{ fontFamily: tokens.font, fontSize: 11, color: tokens.color.label.baseSubtle, margin: "6px 0 0 0" }}>No Overlay</p>
            </div>
            <div style={{ textAlign: "center" }}>
              <HBImage borderRadius="None" size={100} showOverlay={true} />
              <p style={{ fontFamily: tokens.font, fontSize: 11, color: tokens.color.label.baseSubtle, margin: "6px 0 0 0" }}>Overlay On</p>
            </div>
          </div>
        </DemoCard>

        <DemoCard label="Sizes">
          <div style={{ display: "flex", gap: 16, alignItems: "flex-end" }}>
            {[48, 80, 120, 150].map(s => (
              <div key={s} style={{ textAlign: "center" }}>
                <HBImage borderRadius="Medium" size={s} />
                <p style={{ fontFamily: tokens.font, fontSize: 11, color: tokens.color.label.baseSubtle, margin: "6px 0 0 0" }}>{s}px</p>
              </div>
            ))}
          </div>
        </DemoCard>
      </div>

      <SpecTable rows={[
        ["Default Size", "150 × 150px"],
        ["Aspect Ratio", "1:1 (maintained via internal ratio keeper)"],
        ["None Radius", "0px"],
        ["Small Radius", "2px ($border-radius--small)"],
        ["Medium Radius", "4px ($border-radius--medium)"],
        ["Large Radius", "8px ($border-radius--large)"],
        ["Round Radius", "50px ($border-radius--button)"],
        ["Top Only", "8px top-left + top-right, 0 bottom"],
        ["Overlay", "#211E22 at 3% opacity"],
        ["Image Content", "Swappable via instance swap slot"],
      ]} />
    </div>
  );
}

// ─── IMAGE STEPPER SECTION ───
function ImageStepperSection() {
  return (
    <div>
      <SectionHeader title="Image Stepper" subtitle="Frosted glass page indicator pill for media trays. Shows current/total count with optional 99+ max-value truncation." />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        <DemoCard label="Standard" bg="#777">
          <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
            <div style={{ textAlign: "center" }}>
              <HBImageStepper current={1} total={5} />
              <p style={{ fontFamily: tokens.font, fontSize: 11, color: "#ccc", margin: "8px 0 0 0" }}>1/5</p>
            </div>
            <div style={{ textAlign: "center" }}>
              <HBImageStepper current={3} total={12} />
              <p style={{ fontFamily: tokens.font, fontSize: 11, color: "#ccc", margin: "8px 0 0 0" }}>3/12</p>
            </div>
            <div style={{ textAlign: "center" }}>
              <HBImageStepper current={1} total={99} />
              <p style={{ fontFamily: tokens.font, fontSize: 11, color: "#ccc", margin: "8px 0 0 0" }}>1/99</p>
            </div>
          </div>
        </DemoCard>

        <DemoCard label="Max Value (99+)" bg="#777">
          <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
            <div style={{ textAlign: "center" }}>
              <HBImageStepper current={1} total={150} maxValue={true} />
              <p style={{ fontFamily: tokens.font, fontSize: 11, color: "#ccc", margin: "8px 0 0 0" }}>maxValue=true</p>
            </div>
          </div>
        </DemoCard>

        <DemoCard label="In Context (on Image)" bg="#333">
          <div style={{ position: "relative", width: 200, height: 200, borderRadius: 8, overflow: "hidden", background: "#555" }}>
            <HBImage borderRadius="Large" size={200} />
            <div style={{ position: "absolute", bottom: 12, left: "50%", transform: "translateX(-50%)" }}>
              <HBImageStepper current={2} total={8} />
            </div>
          </div>
        </DemoCard>
      </div>

      <SpecTable rows={[
        ["Font", "Sofia Pro Regular, 13/19.5 (#500 scale)"],
        ["Text Color", "#FFFFFF (label.inverse)"],
        ["Background", "rgba(77,74,79,0.5) ($veil-1000)"],
        ["Border Radius", "50px (round)"],
        ["Padding", "8px horizontal, 3px top, 1px bottom"],
        ["Backdrop Filter", "blur(2.5px)"],
        ["Max Value", "Shows '99+' when maxValue=true"],
        ["Format", "{current}/{total}"],
      ]} />
    </div>
  );
}

// ─── SPEC TABLE HELPER ───
function SpecTable({ rows }) {
  return (
    <div style={{ marginTop: 24, borderRadius: 12, border: `1px solid ${tokens.color.border.base}22`, overflow: "hidden" }}>
      <table style={{
        width: "100%",
        borderCollapse: "collapse",
        fontFamily: tokens.font,
        fontSize: 13,
      }}>
        <thead>
          <tr style={{ background: "#FAFAFA" }}>
            <th style={{ padding: "10px 16px", textAlign: "left", fontWeight: 600, color: tokens.color.label.disabled, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.05em", borderBottom: "1px solid #F0F0F0" }}>Property</th>
            <th style={{ padding: "10px 16px", textAlign: "left", fontWeight: 600, color: tokens.color.label.disabled, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.05em", borderBottom: "1px solid #F0F0F0" }}>Value</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([prop, val], i) => (
            <tr key={i} style={{ borderBottom: i < rows.length - 1 ? "1px solid #F0F0F0" : "none" }}>
              <td style={{ padding: "8px 16px", color: tokens.color.label.baseSubtle }}>{prop}</td>
              <td style={{ padding: "8px 16px", fontWeight: 600, fontVariantNumeric: "tabular-nums", color: tokens.color.label.base }}>{val}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// MAIN LIBRARY COMPONENT
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export default function Batch2Library() {
  const [activeSection, setActiveSection] = useState("accordion");

  const sectionComponents = {
    accordion: AccordionSection,
    contentCard: ContentCardSection,
    tabs: TabsSection,
    carousel: CarouselSection,
    image: ImageSection,
    imageStepper: ImageStepperSection,
  };

  const ActiveComponent = sectionComponents[activeSection];

  return (
    <div style={{
      fontFamily: tokens.font,
      background: "#FAFAFA",
      minHeight: "100vh",
      padding: 40,
      color: tokens.color.label.base,
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: 40 }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 8 }}>
            <h1 style={{
              fontFamily: tokens.font,
              fontSize: 32,
              fontWeight: 700,
              color: tokens.color.label.base,
              margin: 0,
            }}>Homebase Components</h1>
            <span style={{
              fontFamily: tokens.font,
              fontSize: 14,
              fontWeight: 600,
              color: tokens.color.label.primary,
              background: tokens.color.surface.primarySubtle,
              padding: "2px 10px",
              borderRadius: 50,
            }}>Batch 2: Structural</span>
          </div>
          <p style={{
            fontFamily: tokens.font,
            fontSize: 14,
            color: tokens.color.label.baseSubtle,
            margin: 0,
          }}>Accordion, Content Card, Tabs, Carousel, Image, Image Stepper</p>
        </div>

        {/* Navigation */}
        <div style={{
          display: "flex",
          gap: 8,
          marginBottom: 32,
          flexWrap: "wrap",
        }}>
          {SECTIONS.map(s => (
            <button
              key={s.id}
              onClick={() => setActiveSection(s.id)}
              style={{
                padding: "8px 18px",
                borderRadius: 50,
                border: "none",
                fontSize: 14,
                fontWeight: activeSection === s.id ? 700 : 400,
                fontFamily: tokens.font,
                cursor: "pointer",
                background: activeSection === s.id ? tokens.color.brand.primary : tokens.color.surface.base,
                color: activeSection === s.id ? tokens.color.label.inverse : tokens.color.label.base,
                transition: "all 0.15s ease",
                boxShadow: activeSection === s.id ? "none" : `0 0 0 1px ${tokens.color.border.base}`,
              }}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Active Section */}
        <ActiveComponent />
      </div>
    </div>
  );
}
