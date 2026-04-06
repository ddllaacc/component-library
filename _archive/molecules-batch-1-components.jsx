import { useState, useEffect } from "react";

// Core Batch 1 — Molecule Components Library
// Source: Figma SF App Components Library (jjLXa6QT9O4FD45VdekQwi)
// Molecules composed from Homebase Primitives
// Date: April 2026

// Load Poppins from Google Fonts (Sofia Pro fallback for prototyping)
const fontLink = document.createElement("link");
fontLink.href = "https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap";
fontLink.rel = "stylesheet";
if (!document.querySelector('link[href*="Poppins"]')) {
  document.head.appendChild(fontLink);
}

// ─── SHARED DESIGN TOKENS ───
const T = {
  color: {
    brand: { primary: "#7B189F", hover: "#893CAA", active: "#5C1277" },
    sale: { primary: "#990E35" },
    label: { base: "#211E22", baseSubtle: "#4D4A4F", inverse: "#FFFFFF", primary: "#7B189F", disabled: "#93939A" },
    background: { disabled: "#93939A", base: "#FFFFFF", neutralSubtle: "#F5F5F5" },
    border: { base: "#D1D1D6", primary: "#7B189F" },
    surface: { primarySubtle: "#F8F3FA", neutralSubtle: "#F5F5F5" },
  },
  spacing: { 500: 4, 1000: 8, 1500: 12, 2000: 16, 2500: 20, 3000: 24, 4000: 32 },
  radius: { small: 4, medium: 8, large: 12, button: 50, round: 9999 },
  font: "'Poppins', 'Sofia Pro', -apple-system, BlinkMacSystemFont, sans-serif",
  type: {
    sectionTitle: { size: 21.88, lh: 28.44, weight: 700 },
    subsectionTitle: { size: 17.5, lh: 24.5, weight: 700 },
    paragraph: { size: 16, lh: 24, weight: 400 },
    paragraphBold: { size: 16, lh: 24, weight: 700 },
    caption: { size: 13, lh: 19.5, weight: 400 },
    captionBold: { size: 13, lh: 19.5, weight: 700 },
    captionItalic: { size: 13, lh: 19.5, weight: 400, italic: true },
  },
  shadow: { low: "0px 1px 2px 0px rgba(33,30,34,0.2)" },
};

// ─── INLINED ICONS ───
const ICONS = {
  information: [
    { d: "M 21 12 C 21 16.97 16.97 21 12 21 C 7.03 21 3 16.97 3 12 C 3 7.03 7.03 3 12 3 C 16.97 3 21 7.03 21 12 Z", stroke: true },
    { d: "M 12 11.54 L 12 15.54", stroke: true },
    { d: "M 12 8.5 L 12 8.5", stroke: true },
  ],
  chevronRightIOS: [
    { d: "M 14 7 L 19 12 L 14 17", stroke: true },
  ],
};

const Icon = ({ paths, size = 24, color = "#211E22", strokeWidth = 1.5 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    {paths.map((p, i) => (
      <path key={i} d={p.d}
        stroke={p.stroke ? color : "none"}
        fill={p.fill ? color : "none"}
        strokeWidth={p.strokeWidth || strokeWidth}
        strokeLinecap="round" strokeLinejoin="round" />
    ))}
  </svg>
);

// ─── PLACEHOLDER IMAGE ───
const PlaceholderImg = ({ w = 150, h = 150, radius = 0, label }) => (
  <div style={{
    width: w, height: h, borderRadius: radius, overflow: "hidden",
    background: `linear-gradient(135deg, #E8E0EC 0%, #D4C8DA 100%)`,
    display: "flex", alignItems: "center", justifyContent: "center",
    flexShrink: 0, position: "relative",
  }}>
    <svg width={Math.min(w,h)*0.3} height={Math.min(w,h)*0.3} viewBox="0 0 24 24" fill="none" opacity={0.4}>
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="#7B189F" strokeWidth="1.5"/>
      <path d="M3 16l5-5 4 4 3-3 6 6" stroke="#7B189F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="8.5" cy="9.5" r="1.5" fill="#7B189F" opacity="0.5"/>
    </svg>
    {label && <div style={{ position: "absolute", bottom: 4, fontSize: 9, color: "#7B189F", opacity: 0.5 }}>{label}</div>}
  </div>
);

const PlaceholderIllustration = ({ size = 64 }) => (
  <div style={{
    width: size, height: size, borderRadius: size/2,
    background: "linear-gradient(135deg, #E5D1EC 0%, #F8F3FA 100%)",
    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
    border: "1px dashed #D1D1D6",
  }}>
    <span style={{ fontSize: 10, color: "#7B189F", fontWeight: 600, textAlign: "center", lineHeight: "12px" }}>WF<br/>Illus.</span>
  </div>
);


// ═══════════════════════════════════════════════════════════════
// COMPONENT 1: COLLECTION HEADING
// ═══════════════════════════════════════════════════════════════

function CollectionHeading({ alignment = "Left", hasTitle = true, hasSubtitle = true, hasCtaLink = false }) {
  const align = alignment === "Center" ? "center" : alignment === "Right" ? "right" : "left";
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: T.spacing[500], width: 343, alignItems: alignment === "Center" ? "center" : alignment === "Right" ? "flex-end" : "flex-start" }}>
      <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
        {hasTitle && (
          <div style={{ fontFamily: T.font, fontSize: T.type.sectionTitle.size, lineHeight: `${T.type.sectionTitle.lh}px`, fontWeight: T.type.sectionTitle.weight, color: T.color.label.base, textAlign: align }}>
            Title
          </div>
        )}
        {hasSubtitle && (
          <div style={{ fontFamily: T.font, fontSize: T.type.paragraph.size, lineHeight: `${T.type.paragraph.lh}px`, fontWeight: T.type.paragraph.weight, color: T.color.label.base, textAlign: align }}>
            Subtitle
          </div>
        )}
      </div>
      {hasCtaLink && (
        <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: T.spacing[500], height: 48, paddingLeft: 32, paddingRight: 32, background: T.color.brand.primary, borderRadius: T.radius.button, fontFamily: T.font, fontSize: 16, lineHeight: "24px", fontWeight: 400, color: T.color.label.inverse, whiteSpace: "nowrap" }}>
          Button Label
        </div>
      )}
    </div>
  );
}

CollectionHeading.SPEC = {
  node: "20141:1899",
  type: "SF App Sub-Component",
  variants: {
    alignment: ["Left", "Center", "Right"],
    hasTitle: [true, false],
    hasSubtitle: [true, false],
    hasCtaLink: [true, false],
  },
  states: ["idle"],
  slots: {
    title: "Section title text",
    subtitle: "Optional subtitle text",
    ctaButton: "Optional primary CTA button",
  },
  tokens: [
    "label.base #211E22",
    "brand.primary #7B189F (CTA bg)",
    "label.inverse #FFFFFF (CTA text)",
    "spacing.500 4px (title/subtitle gap, heading/CTA gap)",
    "radius.button 50px (CTA pill)",
  ],
  primitives: {
    TextHeading: { size: "Section Title", weight: "Bold", note: "21.88/28.44 title" },
    TextBody: { size: "Paragraph", color: "Label", note: "16/24 subtitle" },
    Button: { variation: "Primary", state: "Idle", note: "CTA slot, 48px height, pill radius" },
  },
  notes: "Section header for Collection components. Text alignment propagates to all text elements. CTA button optional.",
};


// ═══════════════════════════════════════════════════════════════
// COMPONENT 2: RESPONSIVE IMAGE CARD
// ═══════════════════════════════════════════════════════════════

function ResponsiveImageCard({ textAlignment = "Left", bgColor = "Default", hasEyebrow = true, hasTitle = true, hasSubtitle = true }) {
  const align = textAlignment === "Center" ? "center" : textAlignment === "Right" ? "right" : "left";
  const isWhite = bgColor === "White";
  return (
    <div style={{
      display: "flex", flexDirection: "column", gap: T.spacing[500], width: 90, alignItems: "flex-start",
      ...(isWhite ? { background: "#FFF", padding: 8, borderRadius: T.radius.medium } : { paddingBottom: 4 }),
    }}>
      <PlaceholderImg w={isWhite ? 74 : 90} h={isWhite ? 74 : 90} radius={T.radius.large} />
      {hasEyebrow && (
        <div style={{ fontFamily: T.font, fontSize: T.type.paragraph.size, lineHeight: `${T.type.paragraph.lh}px`, fontWeight: 400, color: T.color.label.baseSubtle, textAlign: align, width: "100%" }}>Eyebrow</div>
      )}
      {hasTitle && (
        <div style={{ fontFamily: T.font, fontSize: T.type.paragraph.size, lineHeight: `${T.type.paragraph.lh}px`, fontWeight: 700, color: T.color.label.base, textAlign: align, width: "100%" }}>Title</div>
      )}
      {hasSubtitle && (
        <div style={{ fontFamily: T.font, fontSize: T.type.paragraph.size, lineHeight: `${T.type.paragraph.lh}px`, fontWeight: 400, color: T.color.label.base, textAlign: align, width: "100%" }}>Subtitle</div>
      )}
    </div>
  );
}

ResponsiveImageCard.SPEC = {
  node: "1381:98374",
  type: "SF App Sub-Component",
  variants: {
    textAlignment: ["Left", "Center", "Right"],
    bgColor: ["Default", "White"],
    hasEyebrow: [true, false],
    hasTitle: [true, false],
    hasSubtitle: [true, false],
  },
  states: ["idle"],
  slots: {
    image: "1:1 aspect ratio image (any aspect supported)",
    eyebrow: "Optional muted label above title",
    title: "Bold primary text",
    subtitle: "Regular body text",
  },
  tokens: [
    "label.base #211E22 (title, subtitle)",
    "label.baseSubtle #4D4A4F (eyebrow)",
    "background.base #FFFFFF (White bg variant)",
    "spacing.500 4px (text stacking gap)",
    "radius.medium 8px (White bg container)",
    "radius.large 12px (image corners)",
  ],
  primitives: {
    Image: { borderRadius: "Large", aspect: "1:1", note: "12px radius, fills card width (90px or 74px if White bg)" },
    TextBody_Eyebrow: { size: "Paragraph", color: "Muted", fontStyle: "Regular", note: "16/24 #4D4A4F" },
    TextBody_Title: { size: "Paragraph", color: "Label", fontStyle: "Bold", note: "16/24 Bold #211E22" },
    TextBody_Subtitle: { size: "Paragraph", color: "Label", fontStyle: "Regular", note: "16/24 #211E22" },
  },
  notes: "Flexible image card for carousels/grids. Default width 90px. White bg adds 8px padding + 8px radius. Eyebrow typically hidden in carousel contexts.",
};


// ═══════════════════════════════════════════════════════════════
// COMPONENT 3: COMPACT IMAGE CARD
// ═══════════════════════════════════════════════════════════════

function CompactImageCard({ textAlignment = "Left", bgColor = "White", hasTitle = true, hasSubtitle = true }) {
  const align = textAlignment === "Center" ? "center" : textAlignment === "Right" ? "right" : "left";
  const isWhite = bgColor === "White";
  return (
    <div style={{
      display: "flex", gap: T.spacing[2000], alignItems: "center", width: textAlignment === "Left" ? 167 : 212,
      ...(isWhite ? { background: "#FFF", padding: 8, borderRadius: T.radius.medium } : {}),
    }}>
      <PlaceholderImg w={64} h={64} radius={0} />
      <div style={{ flex: "1 0 0", display: "flex", flexDirection: "column", gap: T.spacing[500], justifyContent: "center" }}>
        {hasTitle && (
          <div style={{ fontFamily: T.font, fontSize: T.type.paragraph.size, lineHeight: `${T.type.paragraph.lh}px`, fontWeight: 700, color: T.color.label.base, textAlign: align }}>Title</div>
        )}
        {hasSubtitle && (
          <div style={{ fontFamily: T.font, fontSize: T.type.paragraph.size, lineHeight: `${T.type.paragraph.lh}px`, fontWeight: 400, color: T.color.label.base, textAlign: align }}>Subtitle</div>
        )}
      </div>
    </div>
  );
}

CompactImageCard.SPEC = {
  node: "1381:99288",
  type: "SF App Sub-Component",
  variants: {
    textAlignment: ["Left", "Center", "Right"],
    bgColor: ["White", "Transparent"],
    hasTitle: [true, false],
    hasSubtitle: [true, false],
  },
  states: ["idle"],
  slots: {
    image: "64×64px fixed square image",
    title: "Bold primary text",
    subtitle: "Regular body text",
  },
  tokens: [
    "label.base #211E22 (title, subtitle)",
    "background.base #FFFFFF (White bg variant)",
    "spacing.500 4px (text stacking gap)",
    "spacing.2000 16px (image-to-text gap)",
    "radius.medium 8px (White bg container)",
  ],
  primitives: {
    Image: { borderRadius: "None", size: "64×64px", note: "Fixed square, no rounding, no overlay" },
    TextBody_Title: { size: "Paragraph", color: "Label", fontStyle: "Bold", note: "16/24 Bold #211E22" },
    TextBody_Subtitle: { size: "Paragraph", color: "Label", fontStyle: "Regular", note: "16/24 #211E22" },
  },
  notes: "Horizontal layout card: image left, text right. Width 167px (Left align) or 212px (Center/Right). White bg adds 8px padding.",
};


// ═══════════════════════════════════════════════════════════════
// COMPONENT 4: COLLECTION CAROUSEL (sub component)
// ═══════════════════════════════════════════════════════════════

function CollectionCarousel({ cardCount = 4 }) {
  return (
    <div style={{ display: "flex", gap: T.spacing[2000], overflow: "hidden", width: 343 }}>
      {Array.from({ length: cardCount }).map((_, i) => (
        <ResponsiveImageCard key={i} hasEyebrow={false} />
      ))}
    </div>
  );
}

CollectionCarousel.SPEC = {
  node: "28813:20938",
  type: "SF App Sub-Component",
  variants: {
    cardCount: "number (default 4)",
  },
  states: ["idle"],
  slots: {
    cards: "ResponsiveImageCard × N",
  },
  tokens: [
    "spacing.2000 16px (card gap)",
  ],
  primitives: {
    Carousel: { spacingSize: "Large", paddingLead: "16px", note: "Horizontal scroll container" },
    ResponsiveImageCard: { hasEyebrow: "false", note: "Eyebrow typically hidden in carousel" },
  },
  notes: "Horizontal scrolling container for ResponsiveImageCards. 16px gap between cards. Fills parent width (343px).",
};


// ═══════════════════════════════════════════════════════════════
// COMPONENT 5: COLLECTION GRID (sub component)
// ═══════════════════════════════════════════════════════════════

function CollectionGrid({ cardCount = 4 }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: T.spacing[1500], width: 343 }}>
      {Array.from({ length: cardCount }).map((_, i) => (
        <ResponsiveImageCard key={i} hasEyebrow={false} />
      ))}
    </div>
  );
}

CollectionGrid.SPEC = {
  node: "1381:100713",
  type: "SF App Sub-Component",
  variants: {
    cardCount: "number (default 4)",
  },
  states: ["idle"],
  slots: {
    cards: "ResponsiveImageCard × N",
  },
  tokens: [
    "spacing.1500 12px (grid gap)",
  ],
  primitives: {
    ResponsiveImageCard: { hasEyebrow: "false", note: "Eyebrow typically hidden in grid. Cards fill grid cells." },
  },
  notes: "2-column CSS grid for ResponsiveImageCards. 12px gap. 343px container width.",
};


// ═══════════════════════════════════════════════════════════════
// COMPONENT 6: COLLECTION (composed root)
// ═══════════════════════════════════════════════════════════════

function Collection({ layout = "Carousel", hasHeading = true }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: T.spacing[1000], width: 343 }}>
      {hasHeading && <CollectionHeading hasCtaLink={false} />}
      {layout === "Carousel" ? <CollectionCarousel /> : <CollectionGrid />}
    </div>
  );
}

Collection.SPEC = {
  node: "1381:102248",
  type: "SF App Component (Composed)",
  variants: {
    layout: ["Carousel", "Grid"],
    hasHeading: [true, false],
  },
  states: ["idle"],
  slots: {
    heading: "CollectionHeading (optional)",
    content: "CollectionCarousel or CollectionGrid",
  },
  tokens: [
    "spacing.1000 8px (heading-to-content gap)",
    "spacing.1500 12px (grid gap)",
    "spacing.2000 16px (carousel gap)",
  ],
  primitives: {
    CollectionHeading: { alignment: "Left", note: "Optional section header" },
    CollectionCarousel: { note: "Horizontal scroll layout" },
    CollectionGrid: { note: "2-column grid layout" },
    ResponsiveImageCard: { note: "Card children in carousel/grid" },
  },
  notes: "Composed root component: heading + carousel or grid. 343px width. 8px gap between heading and content.",
};


// ═══════════════════════════════════════════════════════════════
// COMPONENT 7: COLLECTION CALLOUT
// ═══════════════════════════════════════════════════════════════

function CollectionCallout({ orientation = "Vertical", hasIllustration = true, heading = true, subtitle = true, link = true, infoIcon = true }) {
  const isVert = orientation === "Vertical";
  const isHorizMid = orientation === "Horizontal Middle";
  return (
    <div style={{
      display: "flex", gap: T.spacing[2000], width: isVert ? 150 : 230,
      flexDirection: isVert ? "column" : "row",
      alignItems: isVert ? "center" : isHorizMid ? "center" : "flex-start",
    }}>
      {hasIllustration && <PlaceholderIllustration />}
      <div style={{ display: "flex", flexDirection: "column", gap: T.spacing[1500], flex: isVert ? undefined : "1 0 0", alignItems: isVert ? "center" : "flex-start" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: T.spacing[500], width: "100%", alignItems: isVert ? "center" : "flex-start" }}>
          {heading && (
            <div style={{ fontFamily: T.font, fontSize: T.type.subsectionTitle.size, lineHeight: `${T.type.subsectionTitle.lh}px`, fontWeight: T.type.subsectionTitle.weight, color: T.color.label.base, textAlign: isVert ? "center" : "left" }}>Heading</div>
          )}
          {subtitle && (
            <div style={{ fontFamily: T.font, fontSize: T.type.paragraph.size, lineHeight: `${T.type.paragraph.lh}px`, fontWeight: 400, color: T.color.label.base, textAlign: isVert ? "center" : "left" }}>Subtitle</div>
          )}
        </div>
        <div style={{ display: "flex", gap: T.spacing[1500], alignItems: "center", justifyContent: isVert ? "center" : "flex-start", width: "100%" }}>
          {link && (
            <span style={{ fontFamily: T.font, fontSize: T.type.paragraph.size, lineHeight: "20px", color: T.color.label.primary, textDecoration: "underline" }}>Link</span>
          )}
          {infoIcon && <Icon paths={ICONS.information} size={24} color={T.color.label.baseSubtle} />}
        </div>
      </div>
    </div>
  );
}

CollectionCallout.SPEC = {
  node: "5287:188458",
  type: "SF App Component",
  variants: {
    orientation: ["Vertical", "Horizontal Middle", "Horizontal Top"],
    hasIllustration: [true, false],
    heading: [true, false],
    subtitle: [true, false],
    link: [true, false],
    infoIcon: [true, false],
  },
  states: ["idle"],
  slots: {
    illustration: "64×64px WF Accent Illustration (instance swap)",
    heading: "Subsection Title text",
    subtitle: "Paragraph body text",
    link: "Primary colored link text",
    infoIcon: "Information icon",
  },
  tokens: [
    "label.base #211E22 (heading, subtitle)",
    "label.baseSubtle #4D4A4F (info icon)",
    "label.primary #7B189F (link color)",
    "spacing.500 4px (heading/subtitle gap)",
    "spacing.1500 12px (text-to-link gap, link-to-icon gap)",
    "spacing.2000 16px (illustration-to-text gap)",
  ],
  primitives: {
    TextHeading: { size: "Subsection Title", weight: "Bold", note: "17.5/24.5 heading" },
    TextBody: { size: "Paragraph", color: "Label", note: "16/24 subtitle" },
    TextLink: { color: "Primary", textDecoration: "underline", note: "16/20 #7B189F link" },
    Icon_Information: { size: "24×24", color: "#4D4A4F", note: "Information icon, 1.5px stroke" },
    WF_Accent_Illustration: { size: "64×64", note: "Instance swap slot for Wayfair accent illustrations" },
  },
  notes: "Callout card with illustration, heading, subtitle, link, and info icon. Vertical (150px) or Horizontal (230px) layouts. Horizontal supports Middle or Top alignment.",
};


// ═══════════════════════════════════════════════════════════════
// COMPONENT 8: EDITORIAL MEDIA (sub component)
// ═══════════════════════════════════════════════════════════════

function EditorialMedia({ width = 300, height = 300 }) {
  return (
    <div style={{ width, overflow: "hidden", flexShrink: 0 }}>
      <PlaceholderImg w={width} h={height} radius={T.radius.medium} />
    </div>
  );
}

EditorialMedia.SPEC = {
  node: "24442:4744",
  type: "SF Web Sub-Component",
  variants: {
    type: ["Image", "Video (Image only in scope)"],
    width: "number (determined by parent)",
    height: "number (determined by parent)",
  },
  states: ["idle"],
  slots: {
    media: "Image with 8px radius",
  },
  tokens: [
    "radius.medium 8px (image corners)",
  ],
  primitives: {
    Image: { borderRadius: "Medium", fit: "cover", note: "8px radius, no overlay, fills container" },
  },
  notes: "Media container for Editorial component. Image-only (video out of scope). Aspect ratio determined by parent context.",
};


// ═══════════════════════════════════════════════════════════════
// COMPONENT 9: EDITORIAL TEXT (sub component)
// ═══════════════════════════════════════════════════════════════

function EditorialText({ centered = false }) {
  const align = centered ? "center" : "left";
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: centered ? 4 : 24, maxWidth: 382, width: "100%", alignItems: centered ? "center" : "flex-start" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: centered ? 4 : 16, width: "100%", alignItems: "flex-start" }}>
        <div style={{ fontFamily: T.font, fontSize: T.type.paragraph.size, lineHeight: `${T.type.paragraph.lh}px`, fontWeight: 400, color: T.color.label.baseSubtle, textAlign: align }}>
          Eyebrow Title
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: centered ? 0 : 8, width: "100%" }}>
          <div style={{ fontFamily: T.font, fontSize: 21.88, lineHeight: "28.44px", fontWeight: 700, color: T.color.label.base, textAlign: align }}>
            Title
          </div>
          <div style={{ fontFamily: T.font, fontSize: T.type.paragraph.size, lineHeight: `${T.type.paragraph.lh}px`, fontWeight: 400, color: T.color.label.base, textAlign: align }}>
            Subtitle text subtitle text subtitle text.
          </div>
        </div>
      </div>
      <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: T.spacing[500], height: 48, paddingLeft: 32, paddingRight: 32, background: T.color.brand.primary, borderRadius: T.radius.button, fontFamily: T.font, fontSize: 16, lineHeight: "24px", fontWeight: 400, color: T.color.label.inverse, whiteSpace: "nowrap" }}>
        CTA text
      </div>
    </div>
  );
}

EditorialText.SPEC = {
  node: "24442:4750",
  type: "SF Web Sub-Component",
  variants: {
    centered: [true, false],
  },
  states: ["idle"],
  slots: {
    eyebrow: "Muted paragraph text",
    title: "Section title heading (21.88/28.44 mobile, 25/36 desktop)",
    subtitle: "Paragraph body text",
    cta: "Primary button",
  },
  tokens: [
    "label.base #211E22 (title, subtitle)",
    "label.baseSubtle #4D4A4F (eyebrow)",
    "label.inverse #FFFFFF (CTA text)",
    "brand.primary #7B189F (CTA bg)",
    "spacing.500 4px (mobile text gaps)",
    "radius.button 50px (CTA pill)",
  ],
  primitives: {
    TextBody_Eyebrow: { size: "Paragraph", color: "Muted", note: "16/24 #4D4A4F eyebrow" },
    TextHeading_Title: { size: "Section Title", weight: "Bold", note: "21.88/28.44 mobile (25/36 desktop custom)" },
    TextBody_Subtitle: { size: "Paragraph", color: "Label", note: "16/24 #211E22 subtitle" },
    Button_CTA: { variation: "Primary", state: "Idle", note: "48px height, pill, primary fill" },
  },
  notes: "Text block for Editorial: eyebrow + title + subtitle + CTA. Max width 382px. Mobile: centered, 4px gaps. Desktop: left-aligned, 24px text-to-CTA gap, 16px text block gap.",
};


// ═══════════════════════════════════════════════════════════════
// COMPONENT 10: EDITORIAL (composed root)
// ═══════════════════════════════════════════════════════════════

function Editorial({ mediaPosition = "Top", wrapper = "Default" }) {
  const isTop = mediaPosition === "Top";
  return (
    <div style={{
      display: "flex", flexDirection: isTop ? "column" : "row", alignItems: "center",
      width: isTop ? 343 : 600, gap: 0,
      ...(wrapper === "Default" ? { padding: isTop ? "0 16px" : "0" } : {}),
    }}>
      {(isTop || mediaPosition === "Left") && <EditorialMedia width={isTop ? 343 : 300} height={isTop ? 200 : 250} />}
      <div style={{ flex: "1 0 0", display: "flex", alignItems: "center", justifyContent: "center", padding: isTop ? "8px 0 0" : "0 24px" }}>
        <EditorialText centered={isTop} />
      </div>
      {mediaPosition === "Right" && <EditorialMedia width={300} height={250} />}
    </div>
  );
}

Editorial.SPEC = {
  node: "24442:4825",
  type: "SF App/Web Component (Composed)",
  variants: {
    device: ["≤959 (mobile)", "≥960 (desktop)"],
    mediaPosition: ["Top (mobile only)", "Left-side", "Right-side"],
    mediaRatio: ["1/2", "2/3", "3/4", "Mobile"],
    wrapper: ["Default", "Full Bleed"],
  },
  states: ["idle"],
  slots: {
    media: "EditorialMedia (image with 8px radius)",
    text: "EditorialText (eyebrow + title + subtitle + CTA)",
  },
  tokens: [
    "radius.medium 8px (media corners)",
    "spacing.1000 8px (mobile top padding after media)",
  ],
  primitives: {
    EditorialMedia: { note: "Image container, 8px radius" },
    EditorialText: { centered: "true (mobile), false (desktop)", note: "Text block with CTA" },
    Image: { borderRadius: "Medium", note: "Media slot image" },
    TextBody: { note: "Eyebrow (Muted) + Subtitle (Label)" },
    TextHeading: { note: "Title (Section Title mobile, custom 25/36 desktop)" },
    Button: { variation: "Primary", note: "CTA button" },
  },
  notes: "Responsive editorial layout. Mobile (≤959): media top, text centered, 375px default width. Desktop (≥960): side-by-side, 1440px default width. Media ratios 1/2, 2/3, 3/4 control media width. Full Bleed removes margin on media side.",
};


// ═══════════════════════════════════════════════════════════════
// COMPONENT 11: CUSTOMER PHOTOS CAROUSEL
// ═══════════════════════════════════════════════════════════════

function CustomerPhotosCarousel({ imageCount = 5 }) {
  return (
    <div style={{ display: "flex", gap: T.spacing[1000], overflow: "hidden" }}>
      {Array.from({ length: imageCount }).map((_, i) => (
        <PlaceholderImg key={i} w={148} h={148} radius={0} label={`Photo ${i+1}`} />
      ))}
    </div>
  );
}

CustomerPhotosCarousel.SPEC = {
  node: "12586:78938",
  type: "SF App Component",
  variants: {
    imageCount: "number (default 5, max 9)",
    showImage6: [true, false],
    showImage7: [true, false],
    showImage8: [true, false],
    showImage9: [true, false],
  },
  states: ["idle"],
  slots: {
    images: "Image × 5-9 (148×148px each)",
  },
  tokens: [
    "spacing.1000 8px (image gap)",
  ],
  primitives: {
    Image: { borderRadius: "None", size: "148×148", note: "Fixed square, no rounding, no overlay" },
    Carousel: { spacingSize: "Small", gap: "8px", note: "Horizontal scroll container" },
  },
  notes: "Horizontal scrolling customer photos. 148×148px fixed square images, 0px radius. 8px gap. Default 5 images (4 visible + peek). Toggleable images 6–9 for up to 9 total.",
};


// ═══════════════════════════════════════════════════════════════
// COMPONENT 12: TESTIMONIAL (sub component)
// ═══════════════════════════════════════════════════════════════

function Testimonial({ quoteText = "\"A testimonial or quote from a real customer. Aim for four lines maximum.\"", customerName = "Customer Name" }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: T.spacing[500], width: 328 }}>
      <div style={{ fontFamily: T.font, fontSize: T.type.paragraph.size, lineHeight: `${T.type.paragraph.lh}px`, fontWeight: 400, color: T.color.label.base }}>
        {quoteText}
      </div>
      <div style={{ fontFamily: T.font, fontSize: T.type.caption.size, lineHeight: `${T.type.caption.lh}px`, fontWeight: 400, fontStyle: "italic", color: T.color.label.base }}>
        {customerName}
      </div>
    </div>
  );
}

Testimonial.SPEC = {
  node: "24631:7765",
  type: "Base Sub-Component",
  variants: {},
  states: ["idle"],
  slots: {
    quoteText: "Customer quote text (string)",
    customerName: "Customer name (string)",
  },
  tokens: [
    "label.base #211E22 (quote, name)",
    "spacing.500 4px (quote-to-name gap)",
  ],
  primitives: {
    TextBody_Quote: { size: "Paragraph", color: "Label", fontStyle: "Regular", note: "16/24 quote text" },
    TextBody_Name: { size: "Caption", color: "Label", fontStyle: "Italic", note: "13/19.5 customer name" },
  },
  notes: "Single testimonial: quote + customer name. 328px width. Quote ~4 lines max recommended.",
};


// ═══════════════════════════════════════════════════════════════
// COMPONENT 13: TESTIMONIAL LIST (composed root)
// ═══════════════════════════════════════════════════════════════

function TestimonialList({ hasTitle = true, testimonialCount = 3 }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: T.spacing[1000], width: 328 }}>
      {hasTitle && (
        <div style={{ fontFamily: T.font, fontSize: 20, lineHeight: "28.8px", fontWeight: 700, color: T.color.label.base }}>
          Title
        </div>
      )}
      <div style={{ display: "flex", flexDirection: "column", gap: T.spacing[1500] }}>
        {Array.from({ length: testimonialCount }).map((_, i) => <Testimonial key={i} />)}
      </div>
    </div>
  );
}

TestimonialList.SPEC = {
  node: "24631:7791",
  type: "SF App Component (Composed)",
  variants: {
    hasTitle: [true, false],
    testimonialCount: "number (1-5, default 3)",
    hasTestimonial2: [true, false],
    hasTestimonial3: [true, false],
    hasTestimonial4: [true, false],
    hasTestimonial5: [true, false],
  },
  states: ["idle"],
  slots: {
    title: "Optional heading",
    testimonials: "Testimonial × 1-5",
  },
  tokens: [
    "label.base #211E22 (title, quotes, names)",
    "spacing.500 4px (quote-to-name gap within testimonial)",
    "spacing.1000 8px (title-to-list gap)",
    "spacing.1500 12px (testimonial-to-testimonial gap)",
  ],
  primitives: {
    TextHeading_Title: { size: "20/28.8", weight: "Bold", note: "Custom subsection size (closest to Subsection Title)" },
    Testimonial: { note: "Sub-component, see Testimonial.SPEC" },
    TextBody_Quote: { size: "Paragraph", note: "16/24 quote (via Testimonial)" },
    TextBody_Name: { size: "Caption", fontStyle: "Italic", note: "13/19.5 name (via Testimonial)" },
  },
  notes: "Testimonial list with optional title. 328px width. Testimonial 1 always shown, 2–5 toggleable. 12px gap between testimonials. Title uses custom 20/28.8 Bold (not a standard TextHeading size).",
};


export {
  CollectionHeading,
  ResponsiveImageCard,
  CompactImageCard,
  CollectionCarousel,
  CollectionGrid,
  Collection,
  CollectionCallout,
  EditorialMedia,
  EditorialText,
  Editorial,
  CustomerPhotosCarousel,
  Testimonial,
  TestimonialList,
  T as tokens,
  ICONS,
  Icon,
  PlaceholderImg,
  PlaceholderIllustration,
};
