import { useState, useEffect } from "react";

// Homebase Core Components — Batch 3
// Source: Figma SF App Components Library (jjLXa6QT9O4FD45VdekQwi)
// Molecules composed of Homebase Primitives

const fontLink = document.createElement("link");
fontLink.href = "https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap";
fontLink.rel = "stylesheet";
if (!document.querySelector('link[href*="Poppins"]')) { document.head.appendChild(fontLink); }

const tokens = {
  color: {
    brand: { primary: "#7B189F", hover: "#893CAA", active: "#5C1277" },
    sale: { primary: "#990E35" },
    label: { base: "#211E22", baseSubtle: "#4D4A4F", inverse: "#FFFFFF", primary: "#7B189F", disabled: "#93939A", speedShipping: "#247139" },
    background: { primary: "#7B189F", sale: "#990E35", speedShipping: "#EDF7EC", premiumShipping: "#F8F3FA", neutralSubtle: "#F5F5F5", primarySubtle: "#F8F3FA", secondaryIdle: "#FFFFFF" },
    border: { base: "#D1D1D6", primary: "#7B189F", secondaryIdle: "#4D4A4F" },
    surface: { base: "#FFFFFF", neutralSubtle: "#F5F5F5", primarySubtle: "#F8F3FA" },
    veil: "rgba(77, 74, 79, 0.5)",
  },
  spacing: { 500: 4, 1000: 8, 1500: 12, 2000: 16, 2500: 20, 3000: 24, 4000: 32 },
  radius: { small: 4, medium: 8, large: 12, button: 50 },
  font: "'Poppins', -apple-system, BlinkMacSystemFont, sans-serif",
};

// === ICON PATH DATA (from homebase-icons.js) ===
const ICON_PATHS = {
  check: [{ d: "M 5 13 L 9 17 L 19 7", stroke: true }],
  chevronDown: [{ d: "M 17 10.5 L 12 15.5 L 7 10.5", stroke: true }],
  chevronRightFilled: [{ d: "M 9 17 L 14 12 L 9 7 L 9 17 Z", fill: true, stroke: true }],
  heartUnfilled: [{ d: "M 12 20 C 12 20 4 14 4 8.5 C 4 5.46 6.46 3 9.5 3 C 11.08 3 12 4 12 4 C 12 4 12.92 3 14.5 3 C 17.54 3 20 5.46 20 8.5 C 20 14 12 20 12 20 Z", stroke: true }],
  dismiss: [{ d: "M 8 8 L 16 16", stroke: true }, { d: "M 16 8 L 8 16", stroke: true }],
  arrowCTARightIOS: [{ d: "M 14 7 L 19 12 L 14 17", stroke: true }],
  image: [{ d: "M 3 5 L 21 5 L 21 19 L 3 19 L 3 5 Z", stroke: true }, { d: "M 8.5 10 C 9.33 10 10 9.33 10 8.5 C 10 7.67 9.33 7 8.5 7 C 7.67 7 7 7.67 7 8.5 C 7 9.33 7.67 10 8.5 10 Z", stroke: true }, { d: "M 21 15 L 16 10 L 5 19", stroke: true }],
  starFilled: [{ d: "M 12 2 L 15.09 8.26 L 22 9.27 L 17 14.14 L 18.18 21.02 L 12 17.77 L 5.82 21.02 L 7 14.14 L 2 9.27 L 8.91 8.26 L 12 2 Z", fill: true }],
  starUnfilled: [{ d: "M 12 2 L 15.09 8.26 L 22 9.27 L 17 14.14 L 18.18 21.02 L 12 17.77 L 5.82 21.02 L 7 14.14 L 2 9.27 L 8.91 8.26 L 12 2 Z", stroke: true }],
};

function HBIcon({ name, size = 24, color = "#211E22", strokeWidth = 1.5 }) {
  const paths = ICON_PATHS[name] || [];
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {paths.map((p, i) => (
        <path key={i} d={p.d} fill={p.fill ? color : "none"} stroke={p.stroke ? color : "none"} strokeWidth={p.stroke ? strokeWidth : 0} strokeLinecap="round" strokeLinejoin="round" />
      ))}
    </svg>
  );
}

// === PRIMITIVES ===
function HBTextHeading({ text = "Title", size = "Section Title", alignment = "left", color: c = tokens.color.label.base }) {
  const styles = { "Page Title": { fontSize: 27.126, lineHeight: "32.55px", fontWeight: 700 }, "Section Title": { fontSize: 21.88, lineHeight: "28.44px", fontWeight: 700 }, "Subsection Title": { fontSize: 17.5, lineHeight: "24.5px", fontWeight: 700 }, "Bold Body": { fontSize: 16, lineHeight: "20px", fontWeight: 700 } };
  const s = styles[size] || styles["Section Title"];
  return <div style={{ fontFamily: tokens.font, fontSize: s.fontSize, lineHeight: s.lineHeight, fontWeight: s.fontWeight, color: c, textAlign: alignment }}>{text}</div>;
}

function HBTextBody({ text = "Body text", size = "Paragraph", color: c = tokens.color.label.base }) {
  const sz = size === "Caption" ? { fontSize: 13, lineHeight: "19.5px" } : { fontSize: 16, lineHeight: "24px" };
  return <p style={{ fontFamily: tokens.font, ...sz, fontWeight: 400, color: c, margin: 0 }}>{text}</p>;
}

function HBTextAction({ text = "See all", size = "Paragraph", color: c = tokens.color.label.primary }) {
  const sz = size === "Caption" ? { fontSize: 13, lineHeight: "19.5px" } : { fontSize: 16, lineHeight: "24px" };
  return <span style={{ fontFamily: tokens.font, ...sz, fontWeight: 400, color: c, textDecoration: "underline", cursor: "pointer" }}>{text}</span>;
}

function HBFlag({ label = "Sale", flagStyle = "Sale", cornerRounding = "Bottom Left" }) {
  const bgMap = { Default: "#4D4A4F", Primary: "#7B189F", Sale: "#990E35", Custom: "#211E22" };
  const radiusMap = { "Top Right": "0 4px 0 0", "Top Left": "4px 0 0 0", "Bottom Right": "0 0 4px 0", "Bottom Left": "0 0 0 4px" };
  return (
    <div style={{ display: "inline-flex", padding: 4, background: bgMap[flagStyle] || "#990E35", borderRadius: radiusMap[cornerRounding], overflow: "hidden" }}>
      <span style={{ fontFamily: tokens.font, fontSize: 13, lineHeight: "19.5px", fontWeight: 400, color: "#FFFFFF" }}>{label}</span>
    </div>
  );
}

function HBFavoriteButton() {
  return (
    <div style={{ width: 32, height: 32, borderRadius: 50, background: "rgba(255,255,255,0.9)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
      <HBIcon name="heartUnfilled" size={24} color={tokens.color.brand.primary} />
    </div>
  );
}

function HBSponsored() { return <HBTextBody text="Sponsored" size="Caption" color={tokens.color.label.baseSubtle} />; }

function HBImagePlaceholder({ width = "100%", height = 164, radius = 8 }) {
  return (
    <div style={{ width, height, borderRadius: radius, background: "#E8E0ED", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
      <HBIcon name="image" size={32} color="#C4B0D0" />
    </div>
  );
}

function HBReviewStars({ rating = 3.5, count = 125 }) {
  return (
    <div style={{ display: "flex", gap: 8, alignItems: "center", height: 24 }}>
      <div style={{ display: "flex", gap: 4, paddingBottom: 2 }}>
        {[1,2,3,4,5].map(i => <HBIcon key={i} name={i <= Math.floor(rating) ? "starFilled" : "starUnfilled"} size={16} color="#211E22" />)}
      </div>
      <span style={{ fontFamily: tokens.font, fontSize: 13, lineHeight: "19.5px", color: "#211E22" }}>{count}</span>
    </div>
  );
}

function ListingCard({ showFlag = true, showFavorite = true, showReviews = true }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, minWidth: 164, flex: "1 0 0" }}>
      <div style={{ position: "relative", width: "100%" }}>
        <HBImagePlaceholder height={164} radius={8} />
        {showFlag && <div style={{ position: "absolute", bottom: 0, left: 0 }}><HBFlag label="Sale" flagStyle="Sale" cornerRounding="Bottom Left" /></div>}
        {showFavorite && <div style={{ position: "absolute", top: 8, right: 8 }}><HBFavoriteButton /></div>}
      </div>
      <span style={{ fontFamily: tokens.font, fontSize: 13, lineHeight: "19.5px", color: tokens.color.label.baseSubtle }}>3 Colors, 2 Sizes</span>
      <span style={{ fontFamily: tokens.font, fontSize: 16, lineHeight: "24px", color: tokens.color.label.base }}>Product Name</span>
      <span style={{ fontFamily: tokens.font, fontSize: 13, lineHeight: "19.5px", color: tokens.color.label.baseSubtle }}>Manufacturer Name</span>
      <div style={{ display: "flex", gap: 4, alignItems: "baseline", flexWrap: "wrap" }}>
        <span style={{ fontFamily: tokens.font, fontSize: 17.5, lineHeight: "20px", fontWeight: 700, color: tokens.color.label.base }}>$999.99</span>
        <span style={{ fontFamily: tokens.font, fontSize: 13, lineHeight: "19.5px", color: tokens.color.label.baseSubtle, textDecoration: "line-through" }}>$1,299.99</span>
      </div>
      {showReviews && <HBReviewStars rating={3.5} count={125} />}
      <span style={{ fontFamily: tokens.font, fontSize: 13, lineHeight: "19.5px", fontWeight: 700, color: tokens.color.label.speedShipping, background: tokens.color.background.speedShipping, padding: "0 4px", alignSelf: "flex-start" }}>FREE Fast Delivery</span>
    </div>
  );
}

// === 1. LISTING COLLECTION CAROUSEL (14577:20318) ===
function ListingCollectionTopHeader({ title = "Title", subtitle = "Subtitle", showSubtitle = true, showSponsored = true, showCta = true, ctaLabel = "See all" }) {
  return (
    <div style={{ display: "flex", gap: 16, alignItems: "flex-end", width: "100%", padding: "0 16px", boxSizing: "border-box" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, flex: "1 0 0" }}>
        <HBTextHeading text={title} size="Section Title" />
        {showSubtitle && <span style={{ fontFamily: tokens.font, fontSize: 16, lineHeight: "20px", color: tokens.color.label.base }}>{subtitle}</span>}
        {showSponsored && <HBSponsored />}
      </div>
      {showCta && <HBTextAction text={ctaLabel} />}
    </div>
  );
}

function ListingCollectionInlineHeader({ title = "Title", subtitle = "Subtitle", showSubtitle = true, showSponsored = true, showCta = true, showImage = true, backgroundColor = "None", horizontalAlignment = "Left", verticalAlignment = "Center" }) {
  const bgMap = { None: "transparent", "Light Gray": tokens.color.surface.neutralSubtle, "Light Brand": tokens.color.surface.primarySubtle };
  const bg = bgMap[backgroundColor] || "transparent";
  const hasBg = backgroundColor !== "None";
  const alignItems = horizontalAlignment === "Center" ? "center" : "flex-start";
  const justifyContent = verticalAlignment === "Center" ? "center" : verticalAlignment === "Bottom" ? "flex-end" : "flex-start";
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, height: 380, background: bg, borderRadius: hasBg ? 8 : 0, padding: hasBg ? 16 : "0 16px 0 0", alignItems, justifyContent, boxSizing: "border-box" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 16, flex: "1 0 0", width: "100%", alignItems, justifyContent }}>
        {showImage && <div style={{ width: 140, maxHeight: 70, background: "#A77AD7", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", padding: 8 }}><span style={{ fontFamily: tokens.font, fontSize: 9, fontWeight: 700, color: "#6A3084", textAlign: "center" }}>Logo or Badge</span></div>}
        <div style={{ display: "flex", flexDirection: "column", gap: 8, width: "100%", alignItems }}>
          <HBTextHeading text={title} size="Section Title" alignment={horizontalAlignment === "Center" ? "center" : "left"} />
          {showSubtitle && <span style={{ fontFamily: tokens.font, fontSize: 16, lineHeight: "20px", color: tokens.color.label.base, textAlign: horizontalAlignment === "Center" ? "center" : "left", width: "100%" }}>{subtitle}</span>}
          {showCta && <HBTextAction text="See all" />}
        </div>
      </div>
      {showSponsored && <HBSponsored />}
    </div>
  );
}

function CardRow({ cardCount = 4 }) {
  return (
    <div style={{ display: "flex", gap: 16, overflowX: "auto", paddingLeft: 16, paddingBottom: 8, width: "100%" }}>
      {Array.from({ length: cardCount }).map((_, i) => <ListingCard key={i} />)}
      <div style={{ minWidth: 32, flexShrink: 0 }} />
    </div>
  );
}

function ListingCollectionCarousel({ header = "Top", containerWidth = 375, showHeader = true }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, width: containerWidth, overflow: "hidden" }}>
      {showHeader && header === "Top" && <ListingCollectionTopHeader />}
      {showHeader && header === "Inline Scroll" && (
        <div style={{ display: "flex", gap: 16, paddingLeft: 16, overflowX: "auto" }}>
          <div style={{ flexShrink: 0, width: 200 }}><ListingCollectionInlineHeader /></div>
          <CardRow cardCount={3} />
        </div>
      )}
      {(header === "Top" || !showHeader) && <CardRow cardCount={4} />}
    </div>
  );
}

// === 2. CONDENSED GRID DISPLAY (28158:15695) ===
function ListingCollectionCondensedGrid({ title = "Title", subtitle = "Subtitle", showTitle = true, showSubtitle = true, titlePosition = "top" }) {
  const TitleSection = () => (
    <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
      {showTitle && <div style={{ display: "flex", gap: 2, alignItems: "center" }}><HBTextHeading text={title} size="Section Title" /><HBIcon name="arrowCTARightIOS" size={24} color={tokens.color.label.base} /></div>}
      {showSubtitle && <HBTextBody text={subtitle} />}
    </div>
  );
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4, width: 343 }}>
      {titlePosition === "top" && <TitleSection />}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 2, borderRadius: 8, overflow: "hidden" }}>
        {[0,1,2,3].map(i => <div key={i} style={{ flex: "1 0 calc(50% - 1px)", minWidth: 160 }}><HBImagePlaceholder height={164} radius={0} /></div>)}
      </div>
      {titlePosition === "bottom" && <TitleSection />}
    </div>
  );
}

function CTAOverlay({ isOpen = true }) {
  if (!isOpen) return null;
  return (
    <div style={{ position: "relative", width: 375, height: 400, borderRadius: "8px 8px 0 0", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: tokens.color.veil, zIndex: 1 }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 350, background: "#FFFFFF", borderRadius: "8px 8px 0 0", zIndex: 2, display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", justifyContent: "center", padding: "10px 0" }}><div style={{ width: 40, height: 4, borderRadius: 4, background: tokens.color.border.base }} /></div>
        <div style={{ display: "flex", alignItems: "center", height: 48, paddingRight: 16 }}>
          <div style={{ width: 48, height: 48, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}><HBIcon name="dismiss" size={24} color={tokens.color.label.baseSubtle} /></div>
        </div>
        <div style={{ padding: "8px 16px 24px" }}><HBTextHeading text="Title" size="Page Title" /></div>
        <div style={{ flex: 1, overflow: "auto", padding: "0 16px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {[0,1,2,3].map(i => <ListingCard key={i} showFlag={false} showReviews={false} />)}
          </div>
        </div>
      </div>
    </div>
  );
}

// === 3. MEDIA TRAY CAROUSEL (2668:320209) ===
function MediaTrayCarousel({ imageCount = 4 }) {
  const [current, setCurrent] = useState(0);
  return (
    <div style={{ position: "relative", width: 375, height: 375, overflow: "hidden" }}>
      <div style={{ display: "flex", transition: "transform 0.3s ease", transform: `translateX(-${current * 375}px)` }}>
        {Array.from({ length: imageCount }).map((_, i) => (
          <div key={i} style={{ width: 375, height: 375, flexShrink: 0, background: i % 2 === 0 ? "#E8E0ED" : "#D8CDE5", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
              <HBIcon name="image" size={48} color="#A77AD7" />
              <span style={{ fontFamily: tokens.font, fontSize: 13, color: "#7B5E9B" }}>Image {i + 1}</span>
            </div>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", bottom: 12, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 6 }}>
        {Array.from({ length: imageCount }).map((_, i) => (
          <div key={i} onClick={() => setCurrent(i)} style={{ width: i === current ? 20 : 6, height: 6, borderRadius: 3, background: i === current ? "#FFFFFF" : "rgba(255,255,255,0.5)", cursor: "pointer", transition: "all 0.2s" }} />
        ))}
      </div>
      <div style={{ position: "absolute", bottom: 12, right: 12, background: tokens.color.veil, borderRadius: 50, padding: "3px 8px 1px", backdropFilter: "blur(5px)" }}>
        <span style={{ fontFamily: tokens.font, fontSize: 13, lineHeight: "19.5px", color: "#FFFFFF" }}>{current + 1}/{imageCount}</span>
      </div>
    </div>
  );
}

// === 4. VALUE PROP LIST (24631:8932) ===
function ValueProp({ text = "Value prop text", size = "Paragraph" }) {
  return (
    <div style={{ display: "flex", gap: 8, width: "100%" }}>
      <div style={{ flexShrink: 0, width: 24, height: 24 }}><HBIcon name="check" size={24} color={tokens.color.label.base} /></div>
      <HBTextBody text={text} size={size} />
    </div>
  );
}

function ValuePropList({ title = "Title", showTitle = true, showLink = true, propCount = 5, size = "Paragraph", linkText = "Plain Text CTA" }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, width: 343 }}>
      {showTitle && <HBTextHeading text={title} size="Subsection Title" />}
      <div style={{ display: "flex", flexDirection: "column", gap: size === "Caption" ? 16 : 12 }}>
        {Array.from({ length: propCount }).map((_, i) => <ValueProp key={i} text={`Value prop ${i + 1} can be two lines of text maximum`} size={size} />)}
        {showLink && <HBTextAction text={linkText} size={size === "Caption" ? "Caption" : "Paragraph"} color={tokens.color.label.base} />}
      </div>
    </div>
  );
}

// === 5. SPONSORED (29701:90305) — defined as HBSponsored above ===

// === 6. FAQ LIST (32534:14676) ===
function FAQ({ question = "A question goes here?", answer = "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4, width: "100%", cursor: "pointer" }} onClick={() => setOpen(!open)}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <HBTextHeading text={question} size="Bold Body" />
        <div style={{ flexShrink: 0, width: 24, height: 24, transition: "transform 0.2s", transform: open ? "rotate(180deg)" : "rotate(0deg)" }}><HBIcon name="chevronDown" size={24} color={tokens.color.label.base} /></div>
      </div>
      {open && <HBTextBody text={answer} />}
    </div>
  );
}

function FAQList({ title = "Frequently Asked Questions", faqCount = 5 }) {
  const questions = [
    { q: "What happens after I buy?", a: "After your purchase is confirmed, we'll send you an email with tracking information and estimated delivery dates." },
    { q: "How do returns work?", a: "Most items can be returned within 30 days. Some oversized items have different return policies." },
    { q: "Do you offer assembly?", a: "Yes, we offer in-home assembly for select furniture items at checkout." },
    { q: "Is financing available?", a: "We offer several financing options including monthly payment plans." },
    { q: "How can I track my order?", a: "You can track your order in the app under My Orders, or via the link in your confirmation email." },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, width: 343 }}>
      <HBTextHeading text={title} size="Subsection Title" />
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {questions.slice(0, faqCount).map((faq, i) => <FAQ key={i} question={faq.q} answer={faq.a} defaultOpen={i === 0} />)}
      </div>
    </div>
  );
}

// === LIBRARY VIEW ===
function SectionHeader({ title, subtitle, nodeId }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, margin: 0, color: tokens.color.label.base }}>{title}</h2>
        <span style={{ fontSize: 11, fontWeight: 500, color: tokens.color.label.disabled, fontFamily: "monospace", background: "#F5F5F5", padding: "2px 8px", borderRadius: 4 }}>{nodeId}</span>
      </div>
      {subtitle && <p style={{ fontSize: 14, color: tokens.color.label.baseSubtle, margin: "4px 0 0" }}>{subtitle}</p>}
    </div>
  );
}

function ComponentCard({ title, children, primitives = [], width }) {
  return (
    <div style={{ background: "#FFFFFF", borderRadius: 16, border: "1px solid #F0F0F0", overflow: "hidden", marginBottom: 24 }}>
      <div style={{ padding: "16px 24px", borderBottom: "1px solid #F0F0F0", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
        <span style={{ fontSize: 14, fontWeight: 600, color: tokens.color.label.base }}>{title}</span>
        {primitives.length > 0 && <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>{primitives.map((p, i) => <span key={i} style={{ fontSize: 10, fontWeight: 500, color: tokens.color.brand.primary, background: tokens.color.surface.primarySubtle, padding: "2px 6px", borderRadius: 4, whiteSpace: "nowrap" }}>{p}</span>)}</div>}
      </div>
      <div style={{ padding: 24, display: "flex", justifyContent: "center", background: `repeating-conic-gradient(#FAFAFA 0% 25%, transparent 0% 50%) 0 0 / 20px 20px`, overflowX: "auto" }}>
        <div style={{ width: width || "auto" }}>{children}</div>
      </div>
    </div>
  );
}

export default function Batch3Library() {
  const [activeSection, setActiveSection] = useState("carousel");
  const sections = [
    { id: "carousel", label: "Listing Collection Carousel" },
    { id: "grid", label: "Condensed Grid Display" },
    { id: "media", label: "Media Tray Carousel" },
    { id: "valueprop", label: "Value Prop List" },
    { id: "sponsored", label: "Sponsored" },
    { id: "faq", label: "FAQ List" },
  ];

  return (
    <div style={{ fontFamily: tokens.font, background: "#FAFAFA", minHeight: "100vh", padding: 40, color: tokens.color.label.base }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ marginBottom: 40 }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 4 }}>
            <h1 style={{ fontSize: 28, fontWeight: 700, margin: 0 }}>Core Components: Batch 3</h1>
            <span style={{ fontSize: 13, fontWeight: 500, color: tokens.color.label.disabled }}>SF App Components Library</span>
          </div>
          <p style={{ fontSize: 14, color: tokens.color.label.baseSubtle, margin: "4px 0 16px" }}>Layout containers, media, content lists, and disclosure patterns. Molecules composed of Homebase primitives.</p>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {sections.map(s => (
              <button key={s.id} onClick={() => setActiveSection(s.id)} style={{ padding: "6px 14px", borderRadius: 50, border: "none", fontSize: 13, fontWeight: 500, fontFamily: tokens.font, cursor: "pointer", background: activeSection === s.id ? tokens.color.brand.primary : "#F5F5F5", color: activeSection === s.id ? "#FFFFFF" : tokens.color.label.base, transition: "all 0.15s ease" }}>{s.label}</button>
            ))}
          </div>
        </div>

        {activeSection === "carousel" && <div>
          <SectionHeader title="Listing Collection Carousel" subtitle="Horizontal scrolling product carousel with configurable headers. Layout container with slot-based card rows." nodeId="14577:20318" />
          <ComponentCard title="Top Header" primitives={["Text Heading", "Text Body", "Text Action", "Sponsored"]}><div style={{ width: 375, background: "#FFF", padding: "16px 0" }}><ListingCollectionTopHeader title="best sellers" subtitle="Our most popular products right now" /></div></ComponentCard>
          <ComponentCard title="Top Header: No Subtitle, No Sponsored" primitives={["Text Heading", "Text Action"]}><div style={{ width: 375, background: "#FFF", padding: "16px 0" }}><ListingCollectionTopHeader title="recently viewed" showSubtitle={false} showSponsored={false} /></div></ComponentCard>
          <ComponentCard title="Inline Fixed Scroll Header Variants" primitives={["Text Heading", "Text Body", "Text Action", "Image", "Sponsored"]} width={700}>
            <div style={{ display: "flex", gap: 16 }}>
              <div style={{ width: 200 }}><ListingCollectionInlineHeader title="Featured" subtitle="Curated for you" backgroundColor="None" /></div>
              <div style={{ width: 200 }}><ListingCollectionInlineHeader title="Top Picks" subtitle="Editor's choice" backgroundColor="Light Gray" horizontalAlignment="Center" /></div>
              <div style={{ width: 200 }}><ListingCollectionInlineHeader title="Sale" subtitle="Up to 50% off" backgroundColor="Light Brand" horizontalAlignment="Center" verticalAlignment="Bottom" /></div>
            </div>
          </ComponentCard>
          <ComponentCard title="Full Carousel: 375px, Top Header" primitives={["Text Heading", "Text Action", "Image", "Flag", "Favorite Button", "Review Stars", "Text Body"]} width={375}><div style={{ background: "#FFF", borderRadius: 8, overflow: "hidden" }}><ListingCollectionCarousel header="Top" containerWidth={375} /></div></ComponentCard>
        </div>}

        {activeSection === "grid" && <div>
          <SectionHeader title="Listing Collection Condensed Grid Display" subtitle="2x2 image-only grid with title + arrow CTA. Title can be positioned top or bottom." nodeId="28158:15695" />
          <ComponentCard title="Title Position: Top" primitives={["Text Heading", "Text Body", "Image", "Arrow CTA Right"]}><ListingCollectionCondensedGrid titlePosition="top" /></ComponentCard>
          <ComponentCard title="Title Position: Bottom" primitives={["Text Heading", "Text Body", "Image", "Arrow CTA Right"]}><ListingCollectionCondensedGrid titlePosition="bottom" /></ComponentCard>
          <ComponentCard title="CTA Overlay (Bottom Sheet)" primitives={["Bottom Sheet", "Drag Indicator", "Text Heading", "Listing Card", "Dismiss"]} width={375}><CTAOverlay isOpen={true} /></ComponentCard>
        </div>}

        {activeSection === "media" && <div>
          <SectionHeader title="Media Tray Carousel" subtitle="Full-width image carousel with instance swap slots. 4-8 images, 1:1 aspect ratio at 375x375." nodeId="2668:320209" />
          <ComponentCard title="4 Images" primitives={["Image (instance swap)", "Image Stepper"]} width={375}><MediaTrayCarousel imageCount={4} /></ComponentCard>
          <ComponentCard title="8 Images" primitives={["Image (instance swap)", "Image Stepper"]} width={375}><MediaTrayCarousel imageCount={8} /></ComponentCard>
        </div>}

        {activeSection === "valueprop" && <div>
          <SectionHeader title="Value Prop List" subtitle="Checklist-style value propositions with optional title and CTA link. Paragraph and Caption sizes." nodeId="24631:8932" />
          <ComponentCard title="Subcomponent: Value Prop" primitives={["Check icon", "Text Body"]} width={343}><ValueProp text="Value prop can be two lines of text maximum" /></ComponentCard>
          <ComponentCard title="Paragraph Size: 5 Props + CTA" primitives={["Text Heading", "Check icon", "Text Body", "Text Action"]} width={343}><ValuePropList size="Paragraph" propCount={5} /></ComponentCard>
          <ComponentCard title="Caption Size: 5 Props + CTA" primitives={["Text Heading", "Check icon", "Text Body", "Text Action"]} width={343}><ValuePropList size="Caption" propCount={5} title="Benefits" /></ComponentCard>
          <ComponentCard title="Minimal: 2 Props, No Title, No CTA" primitives={["Check icon", "Text Body"]} width={343}><ValuePropList showTitle={false} showLink={false} propCount={2} /></ComponentCard>
        </div>}

        {activeSection === "sponsored" && <div>
          <SectionHeader title="Sponsored" subtitle="Simple caption-size label. Wraps Text Body primitive with locked-down props." nodeId="29701:90305" />
          <ComponentCard title="Sponsored Label" primitives={["Text Body (Caption, BaseSubtle)"]}><div style={{ padding: 16, background: "#FFF", borderRadius: 8 }}><HBSponsored /></div></ComponentCard>
          <ComponentCard title="In Context: Below Section Header" primitives={["Text Heading", "Text Body"]}><div style={{ width: 343, background: "#FFF", padding: 16, borderRadius: 8 }}><div style={{ display: "flex", flexDirection: "column", gap: 4 }}><HBTextHeading text="recommended for you" size="Section Title" /><HBSponsored /></div></div></ComponentCard>
        </div>}

        {activeSection === "faq" && <div>
          <SectionHeader title="FAQ List" subtitle="Expandable question/answer pairs with Text Reveal pattern. 2-5 FAQs per list." nodeId="32534:14676" />
          <ComponentCard title="Subcomponent: FAQ (Expanded)" primitives={["Text Heading (Bold Body)", "Text Body", "Text Reveal", "Chevron Down"]} width={343}><div style={{ background: "#FFF", padding: 16, borderRadius: 8 }}><FAQ question="What happens after I buy?" defaultOpen={true} /></div></ComponentCard>
          <ComponentCard title="Subcomponent: FAQ (Collapsed)" primitives={["Text Heading (Bold Body)", "Chevron Down"]} width={343}><div style={{ background: "#FFF", padding: 16, borderRadius: 8 }}><FAQ question="How do returns work?" defaultOpen={false} /></div></ComponentCard>
          <ComponentCard title="FAQ List: 5 Questions" primitives={["Text Heading (Subsection Title)", "Text Body", "Text Reveal"]} width={343}><div style={{ background: "#FFF", padding: 16, borderRadius: 8 }}><FAQList faqCount={5} /></div></ComponentCard>
          <ComponentCard title="FAQ List: 3 Questions" primitives={["Text Heading", "Text Body", "Text Reveal"]} width={343}><div style={{ background: "#FFF", padding: 16, borderRadius: 8 }}><FAQList faqCount={3} /></div></ComponentCard>
        </div>}

        {/* Specs */}
        <div style={{ marginTop: 48, padding: 24, background: "#FFFFFF", borderRadius: 16, border: "1px solid #F0F0F0" }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16 }}>Primitive Usage Summary</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
            <div>
              <h3 style={{ fontSize: 13, fontWeight: 600, color: tokens.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 12 }}>Primitives Referenced</h3>
              <table style={{ fontSize: 14, lineHeight: "28px", width: "100%" }}><tbody>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Text Heading</td><td style={{ fontWeight: 600 }}>Page Title, Section Title, Subsection Title, Bold Body</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Text Body</td><td style={{ fontWeight: 600 }}>Paragraph (16/24), Caption (13/19.5)</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Text Action</td><td style={{ fontWeight: 600 }}>Underlined link, Paragraph + Caption</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Text Reveal</td><td style={{ fontWeight: 600 }}>Collapse/expand for FAQ answers</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Flag</td><td style={{ fontWeight: 600 }}>Sale (locked in listing cards)</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Favorite Button</td><td style={{ fontWeight: 600 }}>Heart icon, semi-transparent bg</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Image</td><td style={{ fontWeight: 600 }}>1:1 aspect, 8px radius, instance swap</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>Review Stars</td><td style={{ fontWeight: 600 }}>Small 16px, non-interactive, black</td></tr>
              </tbody></table>
            </div>
            <div>
              <h3 style={{ fontSize: 13, fontWeight: 600, color: tokens.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 12 }}>Icons Used</h3>
              <table style={{ fontSize: 14, lineHeight: "28px", width: "100%" }}><tbody>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>check</td><td style={{ fontWeight: 600 }}>Value Prop checkmark</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>chevronDown</td><td style={{ fontWeight: 600 }}>FAQ expand/collapse</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>arrowCTARightIOS</td><td style={{ fontWeight: 600 }}>Condensed Grid nav arrow</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>heartUnfilled</td><td style={{ fontWeight: 600 }}>Favorite button</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>dismiss</td><td style={{ fontWeight: 600 }}>CTA Overlay close</td></tr>
                <tr><td style={{ color: tokens.color.label.baseSubtle }}>starFilled / Unfilled</td><td style={{ fontWeight: 600 }}>Review stars</td></tr>
              </tbody></table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
