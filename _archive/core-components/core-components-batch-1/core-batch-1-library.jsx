import { useState, useEffect } from "react";

// Core Batch 1 Component Library — Wayfair iOS App
// Source: Figma SF App Components Library (jjLXa6QT9O4FD45VdekQwi)
// Molecules composed from Homebase Primitives

// Load Poppins from Google Fonts (Sofia Pro fallback for prototyping)
const fontLink = document.createElement("link");
fontLink.href = "https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap";
fontLink.rel = "stylesheet";
if (!document.querySelector('link[href*="Poppins"]')) {
  document.head.appendChild(fontLink);
}

// ─── DESIGN TOKENS ───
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

// ─── ICON PATH DATA (from homebase-icons.js) ───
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
// Primitives: TextHeading (Section Title), TextBody (Paragraph), Button (Primary)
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

// ═══════════════════════════════════════════════════════════════
// COMPONENT 2: RESPONSIVE IMAGE CARD
// Primitives: Image (borderRadius=Large), TextBody (Paragraph, Bold, Muted)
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

// ═══════════════════════════════════════════════════════════════
// COMPONENT 3: COMPACT IMAGE CARD
// Primitives: Image (borderRadius=None, 64×64), TextBody (Paragraph, Bold)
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

// ═══════════════════════════════════════════════════════════════
// COMPONENT 4: COLLECTION CAROUSEL (sub component)
// Primitives: ResponsiveImageCard × N, horizontal scroll, 16px gap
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

// ═══════════════════════════════════════════════════════════════
// COMPONENT 5: COLLECTION GRID (sub component)
// Primitives: ResponsiveImageCard in 2-col grid, 12px gap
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

// ═══════════════════════════════════════════════════════════════
// COMPONENT 6: COLLECTION (composed)
// Primitives: CollectionHeading + CollectionCarousel or CollectionGrid
// ═══════════════════════════════════════════════════════════════

function Collection({ layout = "Carousel", hasHeading = true }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: T.spacing[1000], width: 343 }}>
      {hasHeading && <CollectionHeading hasCtaLink={false} />}
      {layout === "Carousel" ? <CollectionCarousel /> : <CollectionGrid />}
    </div>
  );
}


// ═══════════════════════════════════════════════════════════════
// COMPONENT 7: COLLECTION CALLOUT
// Primitives: TextHeading (Subsection Title), TextBody (Paragraph), TextLink, Icon (Information)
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


// ═══════════════════════════════════════════════════════════════
// COMPONENT 8: EDITORIAL TEXT (sub component)
// Primitives: TextBody (Paragraph, Muted), TextHeading (Section Title 25px desktop), TextBody, Button (Primary)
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

// ═══════════════════════════════════════════════════════════════
// COMPONENT 9: EDITORIAL MEDIA (sub component)
// Primitives: Image (borderRadius=Medium, 8px)
// ═══════════════════════════════════════════════════════════════

function EditorialMedia({ width = 300, height = 300 }) {
  return (
    <div style={{ width, overflow: "hidden", flexShrink: 0 }}>
      <PlaceholderImg w={width} h={height} radius={T.radius.medium} />
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// COMPONENT 10: EDITORIAL (composed)
// Primitives: EditorialMedia + EditorialText, responsive layout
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


// ═══════════════════════════════════════════════════════════════
// COMPONENT 11: CUSTOMER PHOTOS CAROUSEL
// Primitives: Image (borderRadius=None, 148×148) × N, 8px gap, horizontal scroll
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


// ═══════════════════════════════════════════════════════════════
// COMPONENT 12: TESTIMONIAL (sub component)
// Primitives: TextBody (Paragraph), TextBody (Caption, Italic)
// ═══════════════════════════════════════════════════════════════

function Testimonial() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: T.spacing[500], width: 328 }}>
      <div style={{ fontFamily: T.font, fontSize: T.type.paragraph.size, lineHeight: `${T.type.paragraph.lh}px`, fontWeight: 400, color: T.color.label.base }}>
        "A testimonial or quote from a real customer. Aim for four lines maximum."
      </div>
      <div style={{ fontFamily: T.font, fontSize: T.type.caption.size, lineHeight: `${T.type.caption.lh}px`, fontWeight: 400, fontStyle: "italic", color: T.color.label.base }}>
        Customer Name
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// COMPONENT 13: TESTIMONIAL LIST (composed)
// Primitives: TextHeading (Subsection Title 20px), Testimonial × N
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


// ═══════════════════════════════════════════════════════════════
// LIBRARY SHELL
// ═══════════════════════════════════════════════════════════════

const SECTIONS = [
  { id: "collection-heading", label: "Collection Heading" },
  { id: "responsive-image-card", label: "Responsive Image Card" },
  { id: "compact-image-card", label: "Compact Image Card" },
  { id: "collection", label: "Collection (Composed)" },
  { id: "collection-callout", label: "Collection Callout" },
  { id: "editorial", label: "Editorial" },
  { id: "customer-photos", label: "Customer Photos Carousel" },
  { id: "testimonial-list", label: "Testimonial List" },
];

function SectionHeader({ title, subtitle }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 22, fontWeight: 700, color: T.color.label.base, margin: 0, fontFamily: T.font }}>{title}</h2>
      {subtitle && <p style={{ fontSize: 13, color: T.color.label.baseSubtle, margin: "4px 0 0", fontFamily: T.font }}>{subtitle}</p>}
    </div>
  );
}

function SpecTable({ rows }) {
  return (
    <table style={{ fontSize: 13, lineHeight: "24px", width: "100%", borderCollapse: "collapse", fontFamily: T.font }}>
      <tbody>
        {rows.map(([k, v], i) => (
          <tr key={i} style={{ borderBottom: "1px solid #F0F0F0" }}>
            <td style={{ color: T.color.label.baseSubtle, padding: "6px 8px 6px 0", whiteSpace: "nowrap" }}>{k}</td>
            <td style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums", padding: "6px 0", color: T.color.label.base }}>{v}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function PrimitivesList({ items }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <div style={{ fontSize: 11, fontWeight: 600, color: T.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em", fontFamily: T.font, marginBottom: 4 }}>Homebase Primitives Used</div>
      {items.map((item, i) => (
        <div key={i} style={{ fontSize: 12, color: T.color.label.base, fontFamily: T.font, padding: "3px 8px", background: T.color.surface.primarySubtle, borderRadius: 4, display: "inline-block", marginBottom: 2 }}>
          <span style={{ fontWeight: 600, color: T.color.brand.primary }}>{item.name}</span>
          {item.props && <span style={{ color: T.color.label.baseSubtle }}> — {item.props}</span>}
        </div>
      ))}
    </div>
  );
}

function Card({ children, style: s }) {
  return (
    <div style={{
      background: "#FFFFFF", borderRadius: 16, border: "1px solid #F0F0F0",
      padding: 24, ...s,
    }}>
      {children}
    </div>
  );
}

function MatrixRow({ label, children }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: 16, padding: "16px 0", borderBottom: "1px solid #F5F5F5" }}>
      <div style={{ width: 120, fontSize: 12, fontWeight: 600, color: T.color.label.baseSubtle, fontFamily: T.font, paddingTop: 8, flexShrink: 0 }}>{label}</div>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", flex: 1, alignItems: "flex-start" }}>
        {children}
      </div>
    </div>
  );
}


export default function CoreBatch1Library() {
  const [activeSection, setActiveSection] = useState("collection-heading");

  return (
    <div style={{ fontFamily: T.font, background: "#FAFAFA", minHeight: "100vh", display: "flex" }}>
      {/* Sidebar */}
      <div style={{
        width: 220, minHeight: "100vh", background: "#FFFFFF", borderRight: "1px solid #F0F0F0",
        padding: "24px 0", position: "sticky", top: 0, flexShrink: 0, overflowY: "auto",
      }}>
        <div style={{ padding: "0 20px 20px", borderBottom: "1px solid #F0F0F0", marginBottom: 12 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: T.color.brand.primary }}>Core Components</div>
          <div style={{ fontSize: 11, color: T.color.label.baseSubtle, marginTop: 2 }}>Batch 1 — Molecules</div>
        </div>
        {SECTIONS.map(s => (
          <button key={s.id} onClick={() => setActiveSection(s.id)} style={{
            display: "block", width: "100%", textAlign: "left", padding: "8px 20px",
            fontFamily: T.font, fontSize: 13, fontWeight: activeSection === s.id ? 600 : 400,
            color: activeSection === s.id ? T.color.brand.primary : T.color.label.base,
            background: activeSection === s.id ? T.color.surface.primarySubtle : "transparent",
            border: "none", cursor: "pointer", borderRadius: 0,
            borderLeft: activeSection === s.id ? `3px solid ${T.color.brand.primary}` : "3px solid transparent",
          }}>
            {s.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={{ flex: 1, padding: 40, maxWidth: 960 }}>

        {/* ── COLLECTION HEADING ── */}
        {activeSection === "collection-heading" && (
          <div>
            <SectionHeader title="Collection Heading" subtitle="SF App Sub-Component · Node: 20141:1899" />
            <Card>
              <div style={{ fontSize: 11, fontWeight: 600, color: T.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 16 }}>Alignment × Content Matrix</div>
              <MatrixRow label="Left">
                <CollectionHeading alignment="Left" />
              </MatrixRow>
              <MatrixRow label="Center">
                <CollectionHeading alignment="Center" />
              </MatrixRow>
              <MatrixRow label="Right">
                <CollectionHeading alignment="Right" />
              </MatrixRow>
              <MatrixRow label="With CTA">
                <CollectionHeading alignment="Left" hasCtaLink={true} />
              </MatrixRow>
              <MatrixRow label="Title Only">
                <CollectionHeading alignment="Left" hasSubtitle={false} />
              </MatrixRow>
            </Card>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 24 }}>
              <Card><SpecTable rows={[
                ["Width", "343px (fills parent)"],
                ["Title/Subtitle Gap", "4px"],
                ["Heading-to-CTA Gap", "4px"],
                ["Title Font", "Sofia Pro Bold, 21.88/28.44"],
                ["Subtitle Font", "Sofia Pro Regular, 16/24"],
                ["Title Color", "#211E22"],
                ["CTA Button", "Primary, 48px h, pill"],
              ]} /></Card>
              <Card><PrimitivesList items={[
                { name: "TextHeading", props: "size=Section Title, weight=Bold" },
                { name: "TextBody", props: "size=Paragraph, color=Label" },
                { name: "Button", props: "variation=Primary (CTA slot)" },
              ]} /></Card>
            </div>
          </div>
        )}

        {/* ── RESPONSIVE IMAGE CARD ── */}
        {activeSection === "responsive-image-card" && (
          <div>
            <SectionHeader title="Responsive Image Card" subtitle="SF App Sub-Component · Node: 1381:98374 · Any aspect ratio image" />
            <Card>
              <div style={{ fontSize: 11, fontWeight: 600, color: T.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 16 }}>Alignment × BG Color Matrix</div>
              <MatrixRow label="Left / Default">
                <ResponsiveImageCard textAlignment="Left" bgColor="Default" />
              </MatrixRow>
              <MatrixRow label="Left / White">
                <ResponsiveImageCard textAlignment="Left" bgColor="White" />
              </MatrixRow>
              <MatrixRow label="Center / Default">
                <ResponsiveImageCard textAlignment="Center" bgColor="Default" />
              </MatrixRow>
              <MatrixRow label="Right / Default">
                <ResponsiveImageCard textAlignment="Right" bgColor="Default" />
              </MatrixRow>
              <MatrixRow label="No Eyebrow">
                <ResponsiveImageCard hasEyebrow={false} />
              </MatrixRow>
              <MatrixRow label="Title Only">
                <ResponsiveImageCard hasSubtitle={false} hasEyebrow={false} />
              </MatrixRow>
            </Card>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 24 }}>
              <Card><SpecTable rows={[
                ["Default Width", "90px (flexible)"],
                ["Image Aspect", "1:1 (any supported)"],
                ["Image Radius", "12px (Large)"],
                ["Text Gap", "4px"],
                ["White BG Padding", "8px"],
                ["White BG Radius", "8px (Medium)"],
                ["Eyebrow", "Sofia Pro Regular, 16/24, #4D4A4F"],
                ["Title", "Sofia Pro Bold, 16/24, #211E22"],
                ["Subtitle", "Sofia Pro Regular, 16/24, #211E22"],
              ]} /></Card>
              <Card><PrimitivesList items={[
                { name: "Image", props: "borderRadius=Large (12px), aspect=1:1" },
                { name: "TextBody", props: "size=Paragraph, color=Muted (eyebrow)" },
                { name: "TextBody", props: "size=Paragraph, fontStyle=Bold (title)" },
                { name: "TextBody", props: "size=Paragraph, color=Label (subtitle)" },
              ]} /></Card>
            </div>
          </div>
        )}

        {/* ── COMPACT IMAGE CARD ── */}
        {activeSection === "compact-image-card" && (
          <div>
            <SectionHeader title="Compact Image Card" subtitle="SF App Sub-Component · Node: 1381:99288" />
            <Card>
              <div style={{ fontSize: 11, fontWeight: 600, color: T.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 16 }}>Alignment × BG Matrix</div>
              <MatrixRow label="Left / White">
                <CompactImageCard textAlignment="Left" bgColor="White" />
              </MatrixRow>
              <MatrixRow label="Left / Transparent">
                <CompactImageCard textAlignment="Left" bgColor="Transparent" />
              </MatrixRow>
              <MatrixRow label="Center / White">
                <CompactImageCard textAlignment="Center" bgColor="White" />
              </MatrixRow>
              <MatrixRow label="Right / White">
                <CompactImageCard textAlignment="Right" bgColor="White" />
              </MatrixRow>
              <MatrixRow label="Title Only">
                <CompactImageCard hasSubtitle={false} />
              </MatrixRow>
            </Card>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 24 }}>
              <Card><SpecTable rows={[
                ["Width (Left)", "167px"],
                ["Width (Center/Right)", "212px"],
                ["Image Size", "64×64px"],
                ["Image Radius", "0px (None)"],
                ["Image-to-Text Gap", "16px"],
                ["White BG Padding", "8px"],
                ["White BG Radius", "8px (Medium)"],
                ["Title", "Sofia Pro Bold, 16/24, #211E22"],
                ["Subtitle", "Sofia Pro Regular, 16/24, #211E22"],
              ]} /></Card>
              <Card><PrimitivesList items={[
                { name: "Image", props: "borderRadius=None, 64×64px fixed" },
                { name: "TextBody", props: "size=Paragraph, fontStyle=Bold (title)" },
                { name: "TextBody", props: "size=Paragraph, color=Label (subtitle)" },
              ]} /></Card>
            </div>
          </div>
        )}

        {/* ── COLLECTION (COMPOSED) ── */}
        {activeSection === "collection" && (
          <div>
            <SectionHeader title="Collection" subtitle="SF App Component (Composed) · Node: 1381:102248" />
            <Card>
              <div style={{ fontSize: 11, fontWeight: 600, color: T.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 16 }}>Layout Variants</div>
              <MatrixRow label="Carousel">
                <Collection layout="Carousel" />
              </MatrixRow>
              <MatrixRow label="Grid">
                <Collection layout="Grid" />
              </MatrixRow>
              <MatrixRow label="No Heading">
                <Collection layout="Carousel" hasHeading={false} />
              </MatrixRow>
            </Card>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 24 }}>
              <Card><SpecTable rows={[
                ["Container Width", "343px (fills parent)"],
                ["Heading-to-Content Gap", "8px"],
                ["Carousel Card Gap", "16px"],
                ["Grid Columns", "2"],
                ["Grid Gap", "12px"],
                ["Sub-components", "CollectionHeading + Carousel/Grid"],
              ]} /></Card>
              <Card><PrimitivesList items={[
                { name: "CollectionHeading", props: "alignment=Left (default)" },
                { name: "CollectionCarousel", props: "horizontal scroll, 16px gap" },
                { name: "CollectionGrid", props: "2-col, 12px gap" },
                { name: "ResponsiveImageCard", props: "card children" },
              ]} /></Card>
            </div>
          </div>
        )}

        {/* ── COLLECTION CALLOUT ── */}
        {activeSection === "collection-callout" && (
          <div>
            <SectionHeader title="Collection Callout" subtitle="SF App Component · Node: 5287:188458" />
            <Card>
              <div style={{ fontSize: 11, fontWeight: 600, color: T.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 16 }}>Orientation Variants</div>
              <MatrixRow label="Vertical">
                <CollectionCallout orientation="Vertical" />
              </MatrixRow>
              <MatrixRow label="Horiz. Middle">
                <CollectionCallout orientation="Horizontal Middle" />
              </MatrixRow>
              <MatrixRow label="Horiz. Top">
                <CollectionCallout orientation="Horizontal Top" />
              </MatrixRow>
              <MatrixRow label="No Illustration">
                <CollectionCallout hasIllustration={false} />
              </MatrixRow>
              <MatrixRow label="Heading Only">
                <CollectionCallout subtitle={false} link={false} infoIcon={false} />
              </MatrixRow>
            </Card>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 24 }}>
              <Card><SpecTable rows={[
                ["Vertical Width", "150px"],
                ["Horizontal Width", "230px"],
                ["Illustration Size", "64×64px"],
                ["Illustration-to-Text Gap", "16px"],
                ["Heading-to-Subtitle Gap", "4px"],
                ["Text-to-Link Gap", "12px"],
                ["Link-to-Icon Gap", "12px"],
                ["Heading Font", "Sofia Pro Bold, 17.5/24.5"],
                ["Subtitle Font", "Sofia Pro Regular, 16/24"],
                ["Link Color", "#7B189F, underlined"],
              ]} /></Card>
              <Card><PrimitivesList items={[
                { name: "TextHeading", props: "size=Subsection Title (17.5/24.5)" },
                { name: "TextBody", props: "size=Paragraph, color=Label (subtitle)" },
                { name: "TextLink", props: "color=Primary, underline" },
                { name: "Icon", props: "information, 24×24, #4D4A4F" },
                { name: "WF Accent Illustration", props: "64×64 slot (instance swap)" },
              ]} /></Card>
            </div>
          </div>
        )}

        {/* ── EDITORIAL ── */}
        {activeSection === "editorial" && (
          <div>
            <SectionHeader title="Editorial" subtitle="SF App/Web Component · Node: 24442:4825 · Responsive" />
            <Card>
              <div style={{ fontSize: 11, fontWeight: 600, color: T.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 16 }}>Mobile Layout (≤959px)</div>
              <MatrixRow label="Top / Default">
                <Editorial mediaPosition="Top" wrapper="Default" />
              </MatrixRow>
              <MatrixRow label="Top / Full Bleed">
                <Editorial mediaPosition="Top" wrapper="Full Bleed" />
              </MatrixRow>
            </Card>
            <Card style={{ marginTop: 16 }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: T.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 16 }}>Desktop Layouts (≥960px, scaled)</div>
              <MatrixRow label="Left / Default">
                <Editorial mediaPosition="Left" wrapper="Default" />
              </MatrixRow>
              <MatrixRow label="Right / Default">
                <Editorial mediaPosition="Right" wrapper="Default" />
              </MatrixRow>
            </Card>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 24 }}>
              <Card><SpecTable rows={[
                ["Mobile Default Width", "375px (320–959)"],
                ["Desktop Default Width", "1440px (960–1780)"],
                ["Default Wrapper Margin", "72px (desktop)"],
                ["Media Ratios", "1/2, 2/3, 3/4, Mobile"],
                ["Media Positions", "Top, Left, Right"],
                ["Image Radius", "8px (Medium)"],
                ["Eyebrow Font", "Sofia Pro Regular, 16/24, #4D4A4F"],
                ["Title Font (desktop)", "Sofia Pro Bold, 25/36"],
                ["Title Font (mobile)", "Sofia Pro Bold, 21.88/28.44"],
                ["Content Max Width", "382px"],
                ["Text-to-CTA Gap", "24px (desktop) / 4px (mobile)"],
              ]} /></Card>
              <Card><PrimitivesList items={[
                { name: "EditorialMedia", props: "Image with borderRadius=Medium" },
                { name: "EditorialText", props: "eyebrow + title + subtitle + CTA" },
                { name: "TextBody", props: "Paragraph, Muted (eyebrow)" },
                { name: "TextHeading", props: "Section Title or Page Title" },
                { name: "TextBody", props: "Paragraph, Label (subtitle)" },
                { name: "Button", props: "variation=Primary (CTA slot)" },
                { name: "Image", props: "borderRadius=Medium (8px), 1:1 aspect" },
              ]} /></Card>
            </div>
          </div>
        )}

        {/* ── CUSTOMER PHOTOS CAROUSEL ── */}
        {activeSection === "customer-photos" && (
          <div>
            <SectionHeader title="Customer Photos Carousel" subtitle="SF App Component · Node: 12586:78938" />
            <Card>
              <div style={{ fontSize: 11, fontWeight: 600, color: T.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 16 }}>Default (5 images) + Extended</div>
              <MatrixRow label="5 Images">
                <CustomerPhotosCarousel imageCount={5} />
              </MatrixRow>
              <MatrixRow label="9 Images">
                <CustomerPhotosCarousel imageCount={9} />
              </MatrixRow>
              <MatrixRow label="4 Images">
                <CustomerPhotosCarousel imageCount={4} />
              </MatrixRow>
            </Card>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 24 }}>
              <Card><SpecTable rows={[
                ["Image Size", "148×148px"],
                ["Image Radius", "0px (None)"],
                ["Gap", "8px"],
                ["Layout", "Horizontal scroll"],
                ["Default Count", "5 (4 visible + peek)"],
                ["Max Images", "9 (toggle 6–9)"],
                ["Overflow", "Hidden (scroll)"],
              ]} /></Card>
              <Card><PrimitivesList items={[
                { name: "Image", props: "borderRadius=None, 148×148 fixed" },
                { name: "Carousel", props: "horizontal scroll, 8px gap" },
              ]} /></Card>
            </div>
          </div>
        )}

        {/* ── TESTIMONIAL LIST ── */}
        {activeSection === "testimonial-list" && (
          <div>
            <SectionHeader title="Testimonial List" subtitle="SF App Component · Node: 24631:7791" />
            <Card>
              <div style={{ fontSize: 11, fontWeight: 600, color: T.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 16 }}>Testimonial Count Variants</div>
              <MatrixRow label="3 Testimonials">
                <TestimonialList testimonialCount={3} />
              </MatrixRow>
              <MatrixRow label="1 Testimonial">
                <TestimonialList testimonialCount={1} />
              </MatrixRow>
              <MatrixRow label="No Title">
                <TestimonialList hasTitle={false} testimonialCount={2} />
              </MatrixRow>
            </Card>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 24 }}>
              <Card><SpecTable rows={[
                ["Container Width", "328px"],
                ["Title-to-List Gap", "8px"],
                ["Testimonial-to-Testimonial Gap", "12px"],
                ["Quote-to-Name Gap", "4px"],
                ["Title Font", "Sofia Pro Bold, 20/28.8"],
                ["Quote Font", "Sofia Pro Regular, 16/24, #211E22"],
                ["Name Font", "Sofia Pro Regular Italic, 13/19.5, #211E22"],
                ["Max Lines (quote)", "~4 recommended"],
                ["Testimonial Count", "1–5 (toggle 2–5)"],
              ]} /></Card>
              <Card><PrimitivesList items={[
                { name: "TextHeading", props: "size=20/28.8 Bold (custom subsection)" },
                { name: "TextBody", props: "size=Paragraph, color=Label (quote)" },
                { name: "TextBody", props: "size=Caption, fontStyle=Italic (name)" },
              ]} /></Card>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
