import { useState, useEffect } from "react";
import { tokens, icons } from "./tokens.js";
// Import primitives as needed
// import { Button, Chip, ... } from "./primitives.jsx";

// ============================================
// PDP DOMAIN MOLECULES
// Composed components for pdp flows
// ============================================


// ========== From molecules-batch-3-components.jsx ==========

// Clean, importable molecule components composed of Homebase primitives

// Load Poppins from Google Fonts (Sofia Pro fallback for prototyping)


// === ICON PATH DATA ===
const ICON_PATHS = {
  check: [{ d: "M 5 13 L 9 17 L 19 7", stroke: true }],
  chevronDown: [{ d: "M 17 10.5 L 12 15.5 L 7 10.5", stroke: true }],
  chevronRightFilled: [{ d: "M 9 17 L 14 12 L 9 7 L 9 17 Z", fill: true, stroke: true }],
  heartUnfilled: [{ d: "M 12 20 C 12 20 4 14 4 8.5 C 4 5.46 6.46 3 9.5 3 C 11.08 3 12 4 12 4 C 12 4 12.92 3 14.5 3 C 17.54 3 20 5.46 20 8.5 C 20 14 12 20 12 20 Z", stroke: true }],
  dismiss: [{ d: "M 8 8 L 16 16", stroke: true }, { d: "M 16 8 L 8 16", stroke: true }],
  arrowCTARightIOS: [{ d: "M 14 7 L 19 12 L 14 17", stroke: true }],
  image: [
    { d: "M 3 5 L 21 5 L 21 19 L 3 19 L 3 5 Z", stroke: true },
    { d: "M 8.5 10 C 9.33 10 10 9.33 10 8.5 C 10 7.67 9.33 7 8.5 7 C 7.67 7 7 7.67 7 8.5 C 7 9.33 7.67 10 8.5 10 Z", stroke: true },
    { d: "M 21 15 L 16 10 L 5 19", stroke: true }
  ],
  starFilled: [{ d: "M 12 2 L 15.09 8.26 L 22 9.27 L 17 14.14 L 18.18 21.02 L 12 17.77 L 5.82 21.02 L 7 14.14 L 2 9.27 L 8.91 8.26 L 12 2 Z", fill: true }],
  starUnfilled: [{ d: "M 12 2 L 15.09 8.26 L 22 9.27 L 17 14.14 L 18.18 21.02 L 12 17.77 L 5.82 21.02 L 7 14.14 L 2 9.27 L 8.91 8.26 L 12 2 Z", stroke: true }],
};

function Icon({ name, size = 24, color = "#211E22", strokeWidth = 1.5 }) {
  const paths = ICON_PATHS[name] || [];
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {paths.map((p, i) => (
        <path
          key={i}
          d={p.d}
          fill={p.fill ? color : "none"}
          stroke={p.stroke ? color : "none"}
          strokeWidth={p.stroke ? strokeWidth : 0}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}

// === PRIMITIVES (for reference and composition) ===
function TextHeading({ text = "Title", size = "Section Title", alignment = "left", color = tokens.color.label.base }) {
  const styles = {
    "Page Title": { fontSize: 27.126, lineHeight: "32.55px", fontWeight: 700 },
    "Section Title": { fontSize: 21.88, lineHeight: "28.44px", fontWeight: 700 },
    "Subsection Title": { fontSize: 17.5, lineHeight: "24.5px", fontWeight: 700 },
    "Bold Body": { fontSize: 16, lineHeight: "20px", fontWeight: 700 }
  };
  const s = styles[size] || styles["Section Title"];
  return <div style={{ fontFamily: tokens.font, fontSize: s.fontSize, lineHeight: s.lineHeight, fontWeight: s.fontWeight, color, textAlign: alignment }}>{text}</div>;
}

function TextBody({ text = "Body text", size = "Paragraph", color = tokens.color.label.base }) {
  const sz = size === "Caption" ? { fontSize: 13, lineHeight: "19.5px" } : { fontSize: 16, lineHeight: "24px" };
  return <p style={{ fontFamily: tokens.font, ...sz, fontWeight: 400, color, margin: 0 }}>{text}</p>;
}

function TextAction({ text = "See all", size = "Paragraph", color = tokens.color.label.primary }) {
  const sz = size === "Caption" ? { fontSize: 13, lineHeight: "19.5px" } : { fontSize: 16, lineHeight: "24px" };
  return <span style={{ fontFamily: tokens.font, ...sz, fontWeight: 400, color, textDecoration: "underline", cursor: "pointer" }}>{text}</span>;
}

function ImagePlaceholder({ width = "100%", height = 164, radius = 8 }) {
  return (
    <div style={{ width, height, borderRadius: radius, background: "#E8E0ED", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
      <Icon name="image" size={32} color="#C4B0D0" />
    </div>
  );
}

// === MOLECULE COMPONENTS ===

// Node: 28460:73563
export function ListingCollectionTopHeader({
  title = "Title",
  subtitle = "Subtitle",
  showSubtitle = true,
  showSponsored = true,
  showCta = true,
  ctaLabel = "See all"
}) {
  return (
    <div style={{
      display: "flex",
      gap: 16,
      alignItems: "flex-end",
      width: "100%",
      padding: "0 16px",
      boxSizing: "border-box"
    }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, flex: "1 0 0" }}>
        <TextHeading text={title} size="Section Title" />
        {showSubtitle && (
          <span style={{
            fontFamily: tokens.font,
            fontSize: 16,
            lineHeight: "20px",
            color: tokens.color.label.base
          }}>
            {subtitle}
          </span>
        )}
        {showSponsored && <Sponsored />}
      </div>
      {showCta && <TextAction text={ctaLabel} />}
    </div>
  );
}

// Node: 28460:121150
export function ListingCollectionInlineHeaderImage({ imageUrl = null }) {
  return (
    <div style={{
      width: 140,
      maxHeight: 70,
      background: "#A77AD7",
      borderRadius: 4,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: 8
    }}>
      {imageUrl ? (
        <img src={imageUrl} alt="Logo" style={{ maxWidth: "100%", maxHeight: "100%" }} />
      ) : (
        <span style={{
          fontFamily: tokens.font,
          fontSize: 9,
          fontWeight: 700,
          color: "#6A3084",
          textAlign: "center"
        }}>
          Logo or Badge
        </span>
      )}
    </div>
  );
}

// Node: 28460:121139
export function ListingCollectionInlineFixedScrollHeader({
  title = "Title",
  subtitle = "Subtitle",
  showSubtitle = true,
  showSponsored = true,
  showCta = true,
  showImage = true,
  backgroundColor = "None",
  horizontalAlignment = "Left",
  verticalAlignment = "Center",
  imageNode = null
}) {
  const bgMap = {
    None: "transparent",
    "Light Gray": tokens.color.surface.neutralSubtle,
    "Light Brand": tokens.color.surface.primarySubtle
  };
  const bg = bgMap[backgroundColor] || "transparent";
  const hasBg = backgroundColor !== "None";
  const alignItems = horizontalAlignment === "Center" ? "center" : "flex-start";
  const justifyContent = verticalAlignment === "Center" ? "center" : verticalAlignment === "Bottom" ? "flex-end" : "flex-start";

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      gap: 16,
      height: 380,
      background: bg,
      borderRadius: hasBg ? 8 : 0,
      padding: hasBg ? 16 : "0 16px 0 0",
      alignItems,
      justifyContent,
      boxSizing: "border-box"
    }}>
      <div style={{
        display: "flex",
        flexDirection: "column",
        gap: 16,
        flex: "1 0 0",
        width: "100%",
        alignItems,
        justifyContent
      }}>
        {showImage && (imageNode || <ListingCollectionInlineHeaderImage />)}
        <div style={{
          display: "flex",
          flexDirection: "column",
          gap: 8,
          width: "100%",
          alignItems
        }}>
          <TextHeading
            text={title}
            size="Section Title"
            alignment={horizontalAlignment === "Center" ? "center" : "left"}
          />
          {showSubtitle && (
            <span style={{
              fontFamily: tokens.font,
              fontSize: 16,
              lineHeight: "20px",
              color: tokens.color.label.base,
              textAlign: horizontalAlignment === "Center" ? "center" : "left",
              width: "100%"
            }}>
              {subtitle}
            </span>
          )}
          {showCta && <TextAction text="See all" />}
        </div>
      </div>
      {showSponsored && <Sponsored />}
    </div>
  );
}

// Node: 28501:80903
export function CardRow({ cardCount = 4, cardRenderer = null }) {
  const defaultCard = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, minWidth: 164, flex: "1 0 0" }}>
      <ImagePlaceholder height={164} radius={8} />
      <span style={{ fontFamily: tokens.font, fontSize: 16, lineHeight: "24px", color: tokens.color.label.base }}>Product Name</span>
    </div>
  );

  return (
    <div style={{
      display: "flex",
      gap: 16,
      overflowX: "auto",
      paddingLeft: 16,
      paddingBottom: 8,
      width: "100%"
    }}>
      {Array.from({ length: cardCount }).map((_, i) => (
        <div key={i}>
          {cardRenderer ? cardRenderer(i) : defaultCard()}
        </div>
      ))}
      <div style={{ minWidth: 32, flexShrink: 0 }} />
    </div>
  );
}

// Node: 14577:20318 (composed root)
export function ListingCollectionCarousel({
  header = "Top",
  containerWidth = 375,
  showHeader = true,
  headerProps = {},
  cardCount = 4,
  cardRenderer = null
}) {
  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      gap: 8,
      width: containerWidth,
      overflow: "hidden"
    }}>
      {showHeader && header === "Top" && <ListingCollectionTopHeader {...headerProps} />}
      {showHeader && header === "Inline Scroll" && (
        <div style={{ display: "flex", gap: 16, paddingLeft: 16, overflowX: "auto" }}>
          <div style={{ flexShrink: 0, width: 200 }}>
            <ListingCollectionInlineFixedScrollHeader {...headerProps} />
          </div>
          <CardRow cardCount={cardCount} cardRenderer={cardRenderer} />
        </div>
      )}
      {(header === "Top" || !showHeader) && <CardRow cardCount={cardCount} cardRenderer={cardRenderer} />}
    </div>
  );
}

// Node: 28158:15695
export function ListingCollectionCondensedGridDisplay({
  title = "Title",
  subtitle = "Subtitle",
  showTitle = true,
  showSubtitle = true,
  titlePosition = "top",
  gridItems = null
}) {
  const TitleSection = () => (
    <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
      {showTitle && (
        <div style={{ display: "flex", gap: 2, alignItems: "center" }}>
          <TextHeading text={title} size="Section Title" />
          <Icon name="arrowCTARightIOS" size={24} color={tokens.color.label.base} />
        </div>
      )}
      {showSubtitle && <TextBody text={subtitle} />}
    </div>
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4, width: 343 }}>
      {titlePosition === "top" && <TitleSection />}
      <div style={{
        display: "flex",
        flexWrap: "wrap",
        gap: 2,
        borderRadius: 8,
        overflow: "hidden"
      }}>
        {gridItems || [0, 1, 2, 3].map(i => (
          <div key={i} style={{ flex: "1 0 calc(50% - 1px)", minWidth: 160 }}>
            <ImagePlaceholder height={164} radius={0} />
          </div>
        ))}
      </div>
      {titlePosition === "bottom" && <TitleSection />}
    </div>
  );
}

// Node: 28875:152835
export function ListingCollectionCondensedGridCTAOverlay({
  isOpen = true,
  title = "Title",
  onClose = null,
  gridContent = null
}) {
  if (!isOpen) return null;

  return (
    <div style={{
      position: "relative",
      width: 375,
      height: 400,
      borderRadius: "8px 8px 0 0",
      overflow: "hidden"
    }}>
      <div style={{
        position: "absolute",
        inset: 0,
        background: tokens.color.veil,
        zIndex: 1
      }} />
      <div style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: 350,
        background: "#FFFFFF",
        borderRadius: "8px 8px 0 0",
        zIndex: 2,
        display: "flex",
        flexDirection: "column"
      }}>
        <div style={{
          display: "flex",
          justifyContent: "center",
          padding: "10px 0"
        }}>
          <div style={{
            width: 40,
            height: 4,
            borderRadius: 4,
            background: tokens.color.border.base
          }} />
        </div>
        <div style={{
          display: "flex",
          alignItems: "center",
          height: 48,
          paddingRight: 16
        }}>
          <div
            style={{
              width: 48,
              height: 48,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer"
            }}
            onClick={onClose}
          >
            <Icon name="dismiss" size={24} color={tokens.color.label.baseSubtle} />
          </div>
        </div>
        <div style={{ padding: "8px 16px 24px" }}>
          <TextHeading text={title} size="Page Title" />
        </div>
        <div style={{ flex: 1, overflow: "auto", padding: "0 16px" }}>
          {gridContent || (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {[0, 1, 2, 3].map(i => (
                <div key={i} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <ImagePlaceholder height={164} radius={8} />
                  <span style={{ fontFamily: tokens.font, fontSize: 16, lineHeight: "24px" }}>Product {i + 1}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Node: 2668:320209
export function MediaTrayCarousel({ imageCount = 4, images = null }) {
  const [current, setCurrent] = useState(0);

  return (
    <div style={{ position: "relative", width: 375, height: 375, overflow: "hidden" }}>
      <div style={{
        display: "flex",
        transition: "transform 0.3s ease",
        transform: `translateX(-${current * 375}px)`
      }}>
        {Array.from({ length: imageCount }).map((_, i) => (
          <div
            key={i}
            style={{
              width: 375,
              height: 375,
              flexShrink: 0,
              background: i % 2 === 0 ? "#E8E0ED" : "#D8CDE5",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}
          >
            {images && images[i] ? (
              <img src={images[i]} alt={`Image ${i + 1}`} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            ) : (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                <Icon name="image" size={48} color="#A77AD7" />
                <span style={{ fontFamily: tokens.font, fontSize: 13, color: "#7B5E9B" }}>Image {i + 1}</span>
              </div>
            )}
          </div>
        ))}
      </div>
      <div style={{
        position: "absolute",
        bottom: 12,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        gap: 6
      }}>
        {Array.from({ length: imageCount }).map((_, i) => (
          <div
            key={i}
            onClick={() => setCurrent(i)}
            style={{
              width: i === current ? 20 : 6,
              height: 6,
              borderRadius: 3,
              background: i === current ? "#FFFFFF" : "rgba(255,255,255,0.5)",
              cursor: "pointer",
              transition: "all 0.2s"
            }}
          />
        ))}
      </div>
      <div style={{
        position: "absolute",
        bottom: 12,
        right: 12,
        background: tokens.color.veil,
        borderRadius: 50,
        padding: "3px 8px 1px",
        backdropFilter: "blur(5px)"
      }}>
        <span style={{
          fontFamily: tokens.font,
          fontSize: 13,
          lineHeight: "19.5px",
          color: "#FFFFFF"
        }}>
          {current + 1}/{imageCount}
        </span>
      </div>
    </div>
  );
}

// Node: 24631:8850
export function ValueProp({ text = "Value prop text", size = "Paragraph" }) {
  return (
    <div style={{ display: "flex", gap: 8, width: "100%" }}>
      <div style={{ flexShrink: 0, width: 24, height: 24 }}>
        <Icon name="check" size={24} color={tokens.color.label.base} />
      </div>
      <TextBody text={text} size={size} />
    </div>
  );
}

// Node: 24631:8932
export function ValuePropList({
  title = "Title",
  showTitle = true,
  showLink = true,
  propCount = 5,
  size = "Paragraph",
  linkText = "Plain Text CTA",
  valueProps = null
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, width: 343 }}>
      {showTitle && <TextHeading text={title} size="Subsection Title" />}
      <div style={{
        display: "flex",
        flexDirection: "column",
        gap: size === "Caption" ? 16 : 12
      }}>
        {valueProps ? valueProps : Array.from({ length: propCount }).map((_, i) => (
          <ValueProp
            key={i}
            text={`Value prop ${i + 1} can be two lines of text maximum`}
            size={size}
          />
        ))}
        {showLink && (
          <TextAction
            text={linkText}
            size={size === "Caption" ? "Caption" : "Paragraph"}
            color={tokens.color.label.base}
          />
        )}
      </div>
    </div>
  );
}

// Node: 29701:90305
export function Sponsored() {
  return <TextBody text="Sponsored" size="Caption" color={tokens.color.label.baseSubtle} />;
}

// Node: 32534:14576
export function FAQ({
  question = "A question goes here?",
  answer = "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  defaultOpen = false
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 4,
        width: "100%",
        cursor: "pointer"
      }}
      onClick={() => setOpen(!open)}
    >
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <TextHeading text={question} size="Bold Body" />
        <div style={{
          flexShrink: 0,
          width: 24,
          height: 24,
          transition: "transform 0.2s",
          transform: open ? "rotate(180deg)" : "rotate(0deg)"
        }}>
          <Icon name="chevronDown" size={24} color={tokens.color.label.base} />
        </div>
      </div>
      {open && <TextBody text={answer} />}
    </div>
  );
}

// Node: 32534:14676
export function FAQList({
  title = "Frequently Asked Questions",
  faqCount = 5,
  faqs = null
}) {
  const defaultQuestions = [
    { q: "What happens after I buy?", a: "After your purchase is confirmed, we'll send you an email with tracking information and estimated delivery dates." },
    { q: "How do returns work?", a: "Most items can be returned within 30 days. Some oversized items have different return policies." },
    { q: "Do you offer assembly?", a: "Yes, we offer in-home assembly for select furniture items at checkout." },
    { q: "Is financing available?", a: "We offer several financing options including monthly payment plans." },
    { q: "How can I track my order?", a: "You can track your order in the app under My Orders, or via the link in your confirmation email." },
  ];

  const questions = faqs || defaultQuestions;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, width: 343 }}>
      <TextHeading text={title} size="Subsection Title" />
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {questions.slice(0, faqCount).map((faq, i) => (
          <FAQ
            key={i}
            question={faq.q}
            answer={faq.a}
            defaultOpen={i === 0}
          />
        ))}
      </div>
    </div>
  );
}

export { tokens, Icon, TextHeading, TextBody, TextAction, ImagePlaceholder };

// ========== From molecules-batch-4-components.jsx ==========

// Deeply hierarchical composition: ListingPricing > PricingGroup > variations + overlays

// Load Poppins (Sofia Pro fallback for prototyping)
const fl = document.createElement("link");
fl.href = "https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap";
fl.rel = "stylesheet";
if (!document.querySelector('link[href*="Poppins"]')) document.head.appendChild(fl);

// === ICON PATH DATA (subset from homebase-icons.js) ===
const ICON_PATHS = {
  information: [
    { d: "M 21 12 C 21 16.97 16.97 21 12 21 C 7.03 21 3 16.97 3 12 C 3 7.03 7.03 3 12 3 C 16.97 3 21 7.03 21 12 Z", stroke: true },
    { d: "M 12 11.54 L 12 15.54", stroke: true },
    { d: "M 12 8.5 L 12 8.5", stroke: true },
  ],
  tag: [
    { d: "M 11.77 4.22 L 4.23 4 L 4 11.54 L 12.2 20.24 L 19.96 12.93 L 11.77 4.22 Z", stroke: true },
    { d: "M 9.48 9.23 C 9.48 9.51 9.26 9.73 8.98 9.73 C 8.7 9.73 8.48 9.51 8.48 9.23 C 8.48 8.95 8.7 8.73 8.98 8.73 C 9.26 8.73 9.48 8.95 9.48 9.23 Z", fill: true, stroke: true },
  ],
  timer: [
    { d: "M 11.5 8 L 11.5 12.5 L 16 12.5", stroke: true },
    { d: "M 21 12 C 21 16.97 16.97 21 12 21 C 7.03 21 3 16.97 3 12 C 3 7.03 7.03 3 12 3 C 16.97 3 21 7.03 21 12 Z", stroke: true },
  ],
  alert: [
    { d: "M 12 3 L 21.5 19 L 2.5 19 Z", stroke: true },
    { d: "M 12 12.99 L 12 7.99", stroke: true },
    { d: "M 12 15.99 L 12 15.99", stroke: true },
  ],
  chevronDown: [
    { d: "M 17 10.5 L 12 15.5 L 7 10.5", stroke: true },
  ],
};

const Icon2 = ({ name, color = "#211E22", size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    {(ICON_PATHS[name] || []).map((p, i) => (
      <path key={i} d={p.d}
        stroke={p.stroke ? color : undefined}
        fill={p.fill ? color : "none"}
        strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
      />
    ))}
  </svg>
);

// === DESIGN TOKENS ===

// ========================
// MOLECULE: Pro Icon
// ========================
export function ProIcon({ size = "pdp" }) {
  const w = size === "pdp" ? 23 : 17;
  const h = size === "pdp" ? 29 : 21.4;
  return (
    <svg width={w} height={h} viewBox="0 0 23 29" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M11.5 0L14.2 10.2H23L16.4 16.5L18.9 27L11.5 20.5L4.1 27L6.6 16.5L0 10.2H8.8L11.5 0Z" fill="#7B189F"/>
      <text x="11.5" y="18" textAnchor="middle" fontSize="8" fontWeight="700" fill="#FFFFFF" fontFamily="Poppins, sans-serif">P</text>
    </svg>
  );
}

ProIcon.SPEC = {
  figmaNode: "4575:185030",
  type: "molecule",
  primitives: ["SVG raster asset"],
  description: "Star-shaped icon with 'P' glyph indicating Professional pricing. Sized contextually: 17x21px on listing cards, 23x29px on PDP.",
  props: {
    size: { type: "string", values: ["compact", "pdp"], default: "pdp" },
  },
  notes: "Not composed from text primitives. This is a vector asset with brand.primary fill (#7B189F)."
};

// ========================
// MOLECULE: Pricing Prefix
// ========================
export function PricingPrefix({ text = "From", sale = false, size = "compact" }) {
  return (
    <span style={{
      fontFamily: T.font,
      fontWeight: 700,
      fontSize: size === "compact" ? 17.5 : 27.34,
      lineHeight: size === "compact" ? "20px" : "32px",
      color: sale ? T.color.sale : T.color.base,
      whiteSpace: "nowrap"
    }}>
      {text}
    </span>
  );
}

PricingPrefix.SPEC = {
  figmaNode: "7946:1595",
  type: "molecule",
  primitives: ["Text Body (Bold)"],
  description: "'From' label before price in range scenarios. Inherits font size and color from pricing context.",
  props: {
    text: { type: "string", default: "From" },
    sale: { type: "boolean", default: false },
    size: { type: "string", values: ["compact", "pdp"], default: "compact" },
  },
  notes: "Inherits size from context (17.5 or 27.34). Inherits color from context (base or sale)."
};

// ========================
// MOLECULE: Pricing Suffix
// ========================
export function PricingSuffix({ suffix = "/sq. ft.", sale = false, size = "compact" }) {
  const text = suffix === "per roll" ? " per roll" : suffix === "per box" ? " per box" : "/sq. ft.";
  return (
    <span style={{
      fontFamily: T.font,
      fontWeight: 700,
      fontSize: size === "compact" ? 17.5 : 27.34,
      lineHeight: size === "compact" ? "20px" : "32px",
      color: sale ? T.color.sale : T.color.base,
      whiteSpace: "nowrap"
    }}>
      {text}
    </span>
  );
}

PricingSuffix.SPEC = {
  figmaNode: "4575:183900",
  type: "molecule",
  primitives: ["Text Body (Bold)"],
  description: "Unit label after price. Three variants: /sq. ft., per roll, per box. Inherits sizing from context.",
  props: {
    suffix: { type: "string", values: ["/sq. ft.", "per roll", "per box"], default: "/sq. ft." },
    sale: { type: "boolean", default: false },
    size: { type: "string", values: ["compact", "pdp"], default: "compact" },
  },
  notes: "Inherits size (17.5/20 or 27.34/32) and color (base or sale) from parent pricing context."
};

// ========================
// MOLECULE: Pricing Variation Listing Card
// ========================
export function PricingVariationListingCard({ price = "$999.99", endPrice = "$1,499.99", sale = false, priceFormat = "Fixed" }) {
  return (
    <div style={{
      display: "flex",
      alignItems: "baseline",
      fontFamily: T.font,
      fontWeight: 700,
      fontSize: 17.5,
      lineHeight: "20px",
      color: sale ? T.color.sale : T.color.base,
      whiteSpace: "nowrap"
    }}>
      <span>{price}</span>
      {priceFormat === "Range" && (
        <>
          <span style={{ margin: "0 1px" }}>{"\u2013"}</span>
          <span>{endPrice}</span>
        </>
      )}
    </div>
  );
}

PricingVariationListingCard.SPEC = {
  figmaNode: "2760:323666",
  type: "molecule",
  primitives: ["Text Body (Bold, 17.5/20)"],
  description: "Primary price display for listing cards. 17.5px Bold. Supports Fixed and Range formats. Color switches to sale red when sale=true.",
  props: {
    price: { type: "string", default: "$999.99" },
    endPrice: { type: "string", default: "$1,499.99" },
    sale: { type: "boolean", default: false },
    priceFormat: { type: "string", values: ["Fixed", "Range"], default: "Fixed" },
  },
  notes: "Custom size 17.5/20 (matches $font-size--2000 weight but uses 20px LH instead of 24.5px). Color: label.base (#211E22) default, label.sale (#990E35) when sale=true."
};

// ========================
// MOLECULE: Pricing Variation PDP
// ========================
export function PricingVariationPDP({ price = "$999.99", sale = false }) {
  return (
    <div style={{
      display: "flex",
      alignItems: "baseline",
      fontFamily: T.font,
      fontWeight: 700,
      fontSize: 27.34,
      lineHeight: "32px",
      color: sale ? T.color.sale : T.color.base,
      whiteSpace: "nowrap"
    }}>
      <span>{price}</span>
    </div>
  );
}

PricingVariationPDP.SPEC = {
  figmaNode: "2873:323549",
  type: "molecule",
  primitives: ["Text Body (Bold, 27.34/32)"],
  description: "Primary price display for PDP. 27.34px Bold. Larger scale for detail page prominence. Fixed format only.",
  props: {
    price: { type: "string", default: "$999.99" },
    sale: { type: "boolean", default: false },
  },
  notes: "Custom 27.34/32 size (matches $font-size--4000 scale but uses Figma fractional value). Color: label.base or label.sale."
};

// ========================
// MOLECULE: Pricing Variation Previous
// ========================
export function PricingVariationPrevious({
  price = "$9,999.99",
  large = false,
  percentOff = "50% off",
  showPercentageOff = false,
  showPrefix = false,
  prefixText = "Was",
  showSuffix = false,
  suffixText = "/ea"
}) {
  return (
    <div style={{
      display: "flex",
      gap: 4,
      alignItems: "baseline",
      fontFamily: T.font,
      fontWeight: 400,
      fontSize: large ? 16 : 13,
      lineHeight: large ? "16px" : "19.5px",
      color: T.color.subtle,
      whiteSpace: "nowrap"
    }}>
      {showPrefix && <span>{prefixText}</span>}
      <span style={{ textDecoration: "line-through" }}>{price}</span>
      {showSuffix && <span>{suffixText}</span>}
      {showPercentageOff && <span style={{ color: T.color.sale, lineHeight: "20px" }}>{percentOff}</span>}
    </div>
  );
}

PricingVariationPrevious.SPEC = {
  figmaNode: "2760:323710",
  type: "molecule",
  primitives: ["Text Body (Regular, Caption or Paragraph)"],
  description: "Strikethrough previous price. Small (13px) in compact, Large (16px) in PDP. Sale context adds % off in sale red. Optional prefix/suffix.",
  props: {
    price: { type: "string", default: "$9,999.99" },
    large: { type: "boolean", default: false },
    percentOff: { type: "string", default: "50% off" },
    showPercentageOff: { type: "boolean", default: false },
    showPrefix: { type: "boolean", default: false },
    prefixText: { type: "string", default: "Was" },
    showSuffix: { type: "boolean", default: false },
    suffixText: { type: "string", default: "/ea" },
  },
  notes: "Small: 13/19.5, Large: 16/16. Color: label.baseSubtle (#4D4A4F). Percentage off uses label.sale (#990E35)."
};

// ========================
// MOLECULE: Pricing Variation Secondary
// ========================
export function PricingVariationSecondary({ price = "$149.99", label = "per item", large = false }) {
  return (
    <div style={{
      display: "flex",
      gap: 2,
      alignItems: "baseline",
      fontFamily: T.font,
      fontWeight: 400,
      fontSize: large ? 16 : 13,
      lineHeight: large ? "24px" : "19.5px",
      color: T.color.subtle,
      whiteSpace: "nowrap"
    }}>
      <span>{price}</span>
      <span>{label}</span>
    </div>
  );
}

PricingVariationSecondary.SPEC = {
  figmaNode: "2760:323749",
  type: "molecule",
  primitives: ["Text Body (Regular, Caption or Paragraph)"],
  description: "Per-item price for multi-packs. Subtle color, caption-sized in compact context, paragraph-sized in PDP.",
  props: {
    price: { type: "string", default: "$149.99" },
    label: { type: "string", default: "per item" },
    large: { type: "boolean", default: false },
  },
  notes: "Gap between price and label: 2px. Compact: 13/19.5, PDP: 16/24. Color: label.baseSubtle (#4D4A4F)."
};

// ========================
// MOLECULE: Promo Message
// ========================
export function PromoMessage({ label = "Pro Price" }) {
  const isSaleType = label === "Sale" || label === "Pro Price + Sale" || label === "Open Box";
  return (
    <div style={{ display: "flex", alignItems: "baseline" }}>
      <span style={{
        fontFamily: T.font,
        fontWeight: 700,
        fontSize: 16,
        lineHeight: "20px",
        color: isSaleType ? T.color.sale : T.color.base,
        whiteSpace: "nowrap"
      }}>
        {label === "Open Box" ? "Open Box Price" : label}
      </span>
    </div>
  );
}

PromoMessage.SPEC = {
  figmaNode: "4575:185520",
  type: "molecule",
  primitives: ["Text Body (Bold, 16/20)"],
  description: "Contextual pricing label. Bold 16px. 'Pro Price' uses base color; 'Sale', 'Pro Price + Sale', and 'Open Box' use sale red.",
  props: {
    label: { type: "string", values: ["Pro Price", "Sale", "Pro Price + Sale", "Open Box"], default: "Pro Price" },
  },
  notes: "Label variant determines both text content and color. Only 'Pro Price' uses label.base; all others use label.sale (#990E35)."
};

// ========================
// MOLECULE: Flash Deal Percentage Off
// ========================
export function FlashDealPercentageOff({ text = "50% off" }) {
  return (
    <div style={{ display: "inline-flex", position: "relative", overflow: "hidden", borderRadius: 2 }}>
      <div style={{ background: T.color.sale, padding: "2px 8px" }}>
        <span style={{
          fontFamily: T.font,
          fontWeight: 400,
          fontSize: 13,
          lineHeight: "19.5px",
          color: T.color.inverse,
          whiteSpace: "nowrap",
          position: "relative",
          zIndex: 2
        }}>
          {text}
        </span>
      </div>
    </div>
  );
}

FlashDealPercentageOff.SPEC = {
  figmaNode: "31986:199230",
  type: "molecule",
  primitives: ["Infobadge (Sale variation, Prominent emphasis)"],
  description: "Infobadge primitive with sale background and inverse text. 13/19.5 Regular on sale red bg, 2px radius.",
  props: {
    text: { type: "string", default: "50% off" },
  },
  notes: "Locked-down Infobadge composition. Background: background.sale (#990E35), Text: label.inverse (#FFFFFF), Radius: borderRadius.small (2px). No other emphasis or variation should be used."
};

// ========================
// MOLECULE: Flash Deal Event Timer Badge
// ========================
export function FlashDealEventTimerBadge({ eventText = "Event Text", timer = "09:42:42" }) {
  return (
    <div style={{ display: "flex", overflow: "hidden", borderRadius: 2, position: "relative" }}>
      <div style={{ background: T.color.sale, padding: "2px 8px", display: "flex", flexDirection: "column" }}>
        <span style={{
          fontFamily: T.font,
          fontWeight: 600,
          fontSize: 13,
          lineHeight: "19.5px",
          color: T.color.inverse,
          whiteSpace: "nowrap",
          position: "relative",
          zIndex: 2
        }}>
          {eventText}{" "}
        </span>
        <span style={{
          fontFamily: T.font,
          fontWeight: 400,
          fontSize: 13,
          lineHeight: "19.5px",
          color: T.color.inverse,
          whiteSpace: "nowrap",
          position: "relative",
          zIndex: 2
        }}>
          Ends in {timer}
        </span>
      </div>
    </div>
  );
}

FlashDealEventTimerBadge.SPEC = {
  figmaNode: "33437:2177",
  type: "molecule",
  primitives: ["Infobadge (Sale variation, Prominent emphasis, multi-line)"],
  description: "Multi-line Infobadge. Event name in SemiBold, timer in Regular. Both 13px on sale red background. Width adapts to content (112px default in Figma).",
  props: {
    eventText: { type: "string", default: "Event Text" },
    timer: { type: "string", default: "09:42:42" },
  },
  notes: "Extended Infobadge primitive with two-line layout. Line 1: Semi Bold (600), Line 2: Regular (400). Background: background.sale, Text: label.inverse, Radius: 2px."
};

// ========================
// MOLECULE: VAT Pricing Message
// ========================
export function VatPricingMessage({ text = "incl. VAT, excl. delivery" }) {
  return (
    <span style={{
      fontFamily: T.font,
      fontWeight: 400,
      fontSize: 13,
      lineHeight: "19.5px",
      color: T.color.base
    }}>
      {text}
    </span>
  );
}

VatPricingMessage.SPEC = {
  figmaNode: "31964:171529",
  type: "molecule",
  primitives: ["Text Body (Regular, Caption, base color)"],
  description: "UK/IE regional message. Caption-sized body text in base color.",
  props: {
    text: { type: "string", default: "incl. VAT, excl. delivery" },
  },
  notes: "Font: Regular, 13/19.5. Color: label.base (#211E22)."
};

// ========================
// MOLECULE: Pricing Message
// ========================
export function PricingMessage({ type = "Bulk % Off", text }) {
  return (
    <span style={{
      fontFamily: T.font,
      fontWeight: 400,
      fontSize: 13,
      lineHeight: "19.5px",
      color: T.color.subtle
    }}>
      {text || (type === "Bulk Price" ? "$99.99 when you buy 20+" : "Up to 5% off with bulk pricing")}
    </span>
  );
}

PricingMessage.SPEC = {
  figmaNode: "2760:323754",
  type: "molecule",
  primitives: ["Text Body (Regular, Caption, Muted color)"],
  description: "Bulk pricing promotional copy. Subtle color, caption size. Two type variants.",
  props: {
    type: { type: "string", values: ["Bulk % Off", "Bulk Price"], default: "Bulk % Off" },
    text: { type: "string", optional: true },
  },
  notes: "Font: Regular, 13/19.5. Color: label.baseSubtle (#4D4A4F). Type 'Bulk % Off': 'Up to 5% off with bulk pricing'. Type 'Bulk Price': '$99.99 when you buy 20+'."
};

// ========================
// MOLECULE: Open Box Price
// ========================
export function OpenBoxPrice({ price = "$120.15" }) {
  return (
    <div style={{
      display: "flex",
      gap: 4,
      alignItems: "baseline",
      fontFamily: T.font,
      fontWeight: 400,
      fontSize: 13,
      lineHeight: "19.5px",
      color: T.color.sale,
      whiteSpace: "nowrap",
      flexWrap: "wrap"
    }}>
      <span>Open Box:</span>
      <span>{price}</span>
    </div>
  );
}

OpenBoxPrice.SPEC = {
  figmaNode: "34020:66963",
  type: "molecule",
  primitives: ["Text Body (Regular, Caption, Sale color)"],
  description: "Sale-colored alternative price for open box items. Caption-sized, wrapping allowed.",
  props: {
    price: { type: "string", default: "$120.15" },
  },
  notes: "Font: Regular, 13/19.5. Color: label.sale (#990E35). Gap: 4px. Layout: inline flex-wrap, baseline-aligned."
};

// ========================
// MOLECULE: Brand New Price
// ========================
export function BrandNewPrice({ price = "$499.99" }) {
  return (
    <div style={{
      display: "flex",
      gap: 4,
      alignItems: "baseline",
      fontFamily: T.font,
      fontWeight: 400,
      fontSize: 13,
      lineHeight: "19.5px",
      color: T.color.base,
      whiteSpace: "nowrap",
      flexWrap: "wrap"
    }}>
      <span>Buy New:</span>
      <span style={{ textDecoration: "underline", cursor: "pointer" }}>{price}</span>
    </div>
  );
}

BrandNewPrice.SPEC = {
  figmaNode: "34020:66974",
  type: "molecule",
  primitives: ["Text Body (Regular, Caption, base)", "Link Small (underline)"],
  description: "Link to new item price when viewing open box. Base color with underlined price. Caption-sized.",
  props: {
    price: { type: "string", default: "$499.99" },
  },
  notes: "Font: Regular, 13/19.5. Color: label.base (#211E22). Price has text-decoration: underline. Gap: 4px."
};

// ========================
// MOLECULE: Pricing Group
// ========================
export function PricingGroup({
  size = "compact",
  sale = false,
  proPricing = false,
  prefix = false,
  suffix = false,
  pricePerItem = false,
  showPrevious = true,
  flashDeal = false,
  priceFormat = "Fixed"
}) {
  if (size === "compact") {
    return (
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0px 4px", alignItems: "baseline" }}>
        {proPricing && <div style={{ alignSelf: "center", marginRight: 2 }}><ProIcon size="compact" /></div>}
        {prefix && <PricingPrefix sale={sale} size="compact" />}
        <PricingVariationListingCard sale={sale} priceFormat={priceFormat} />
        {suffix && <PricingSuffix sale={sale} size="compact" />}
        {pricePerItem && <PricingVariationSecondary />}
        {showPrevious && <PricingVariationPrevious />}
        {flashDeal && <FlashDealPercentageOff />}
      </div>
    );
  }

  // PDP (Full)
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "0px 8px", alignItems: "baseline" }}>
      <div style={{ display: "flex", gap: 4, alignItems: "baseline" }}>
        {proPricing && <div style={{ alignSelf: "center", marginRight: 2 }}><ProIcon size="pdp" /></div>}
        <PricingVariationPDP sale={sale} />
        {suffix && <PricingSuffix sale={sale} size="pdp" />}
      </div>
      {pricePerItem && <PricingVariationSecondary large />}
      {showPrevious && <PricingVariationPrevious large showPercentageOff={sale} />}
      {flashDeal && <FlashDealPercentageOff />}
    </div>
  );
}

PricingGroup.SPEC = {
  figmaNode: "implied from Listing Pricing structure",
  type: "molecule",
  primitives: [
    "ProIcon",
    "PricingPrefix",
    "PricingVariationListingCard",
    "PricingVariationPDP",
    "PricingSuffix",
    "PricingVariationSecondary",
    "PricingVariationPrevious",
    "FlashDealPercentageOff"
  ],
  description: "Context-aware inline layout composing pricing variations. Compact (Listing Card): 4px gap, baseline-aligned, wrapping. Full (PDP): 8px gap, larger scale.",
  props: {
    size: { type: "string", values: ["compact", "pdp"], default: "compact" },
    sale: { type: "boolean", default: false },
    proPricing: { type: "boolean", default: false },
    prefix: { type: "boolean", default: false },
    suffix: { type: "boolean", default: false },
    pricePerItem: { type: "boolean", default: false },
    showPrevious: { type: "boolean", default: true },
    flashDeal: { type: "boolean", default: false },
    priceFormat: { type: "string", values: ["Fixed", "Range"], default: "Fixed" },
  },
  notes: "Compact: flexbox baseline-aligned, 4px gap, wraps. PDP: 8px gap, larger typography. ProIcon renders at start if proPricing=true. FlashDealPercentageOff renders inline when flashDeal=true."
};

// ========================
// ROOT MOLECULE: Listing Pricing
// ========================
export function ListingPricing({
  size = "compact",
  sale = false,
  error = false,
  prefix = false,
  suffix = false,
  proPricing = false,
  pricePerItem = false,
  flashDeal = false,
  vatMessageUkIe = false,
  openBoxPrice = false,
  openBoxLabel = false,
  bulkPricing = false,
  loyaltyPricing = false,
  financingPriceTransformation = false,
}) {
  // Error state (Compact only)
  if (error && size === "compact") {
    return (
      <div style={{ display: "flex", gap: 4, alignItems: "center", overflow: "hidden", borderRadius: 8 }}>
        <Icon name="alert" color={T.color.negative} size={24} />
        <div style={{ display: "flex", gap: 4, alignItems: "center", flexWrap: "wrap" }}>
          <span style={{ fontFamily: T.font, fontSize: 16, lineHeight: "24px", color: T.color.negative }}>
            Price failed to load.
          </span>
          <span style={{ fontFamily: T.font, fontSize: 16, lineHeight: "24px", color: T.color.base, textDecoration: "underline", cursor: "pointer" }}>
            Retry
          </span>
        </div>
      </div>
    );
  }

  // Compact (Listing Card)
  if (size === "compact") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <PricingGroup
          size="compact"
          sale={sale}
          proPricing={proPricing}
          prefix={prefix}
          suffix={suffix}
          pricePerItem={pricePerItem}
          flashDeal={flashDeal && !sale}
        />
        {vatMessageUkIe && <VatPricingMessage />}
        {flashDeal && sale && <FlashDealEventTimerBadge />}
        {bulkPricing && <PricingMessage />}
        {openBoxPrice && <OpenBoxPrice />}
      </div>
    );
  }

  // PDP (Full)
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4, width: 343 }}>
      <div style={{ display: "flex", justifyContent: sale ? "space-between" : "flex-start", gap: 4, alignItems: "flex-start", width: "100%" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 4, flex: "1 0 0", minWidth: 0 }}>
          <PricingGroup
            size="pdp"
            sale={sale}
            proPricing={proPricing}
            suffix={suffix}
            pricePerItem={pricePerItem}
            flashDeal={flashDeal}
          />
          {vatMessageUkIe && <VatPricingMessage />}
          {openBoxLabel && !sale && <BrandNewPrice />}
          {sale && <PromoMessage label={openBoxLabel ? "Open Box" : "Sale"} />}
          {sale && openBoxLabel && <PromoMessage label="Open Box" />}
          {flashDeal && sale && <FlashDealEventTimerBadge />}
          {sale && vatMessageUkIe && <VatPricingMessage />}
          {sale && openBoxLabel && <BrandNewPrice />}
        </div>
        {financingPriceTransformation && (
          <div style={{ display: "flex", alignItems: "flex-start", flexShrink: 0 }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: 35, padding: "0 4px" }}>
              <div style={{ flex: 1, width: 1, background: T.color.border }} />
              <span style={{ fontFamily: T.font, fontSize: 13, lineHeight: "15px", color: "#363438", textAlign: "center", padding: "2px 0" }}>or</span>
              <div style={{ flex: 1, width: 1, background: T.color.border }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0 1px", alignItems: "flex-end" }}>
                <span style={{ fontFamily: T.font, fontWeight: 700, fontSize: 17.5, lineHeight: "24.5px", color: T.color.base, paddingRight: 4 }}>$10/mo.</span>
                <span style={{ fontFamily: T.font, fontWeight: 700, fontSize: 17.5, lineHeight: "24.5px", color: T.color.base }}>for 48 mos.</span>
              </div>
              <span style={{ fontFamily: T.font, fontWeight: 400, fontSize: 13, lineHeight: "19.5px", color: T.color.base }}>
                suggested payments with the{"\n"}Wayfair Credit Card
              </span>
              <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 2 }}>
                <div style={{ width: 23, height: 14, borderRadius: 4, border: `0.34px solid ${T.color.border}`, background: "#DDD", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontSize: 5, fontWeight: 700, color: T.color.base, fontFamily: T.font }}>W</span>
                </div>
                <span style={{ fontFamily: T.font, fontWeight: 400, fontSize: 13, lineHeight: "19.5px", color: T.color.primary, textDecoration: "underline", cursor: "pointer" }}>Apply now</span>
              </div>
            </div>
            <div style={{ marginLeft: 4, cursor: "pointer" }}>
              <Icon name="information" color={T.color.subtle} size={18} />
            </div>
          </div>
        )}
      </div>
      {proPricing && (
        <span style={{ fontFamily: T.font, fontWeight: 400, fontSize: 16, lineHeight: "24px", color: T.color.sale }}>
          Pro savings applied. Consumers pay $999.99
        </span>
      )}
      {loyaltyPricing && (
        <span style={{ fontFamily: T.font, fontWeight: 400, fontSize: 16, lineHeight: "24px", color: T.color.sale }}>
          Member savings applied! Non members pay $999.99
        </span>
      )}
      {bulkPricing && <PricingMessage />}
    </div>
  );
}

ListingPricing.SPEC = {
  figmaNode: "3422:341765",
  type: "molecule",
  primitives: [
    "PricingGroup",
    "PromoMessage",
    "FlashDealEventTimerBadge",
    "VatPricingMessage",
    "PricingMessage",
    "OpenBoxPrice",
    "BrandNewPrice",
    "HBIcon (alert, information)"
  ],
  description: "Root pricing composition. Orchestrates all sub-components based on boolean props and size prop. Compact: Listing Card context. Full: PDP context with 343px width and optional financing side-by-side.",
  props: {
    size: { type: "string", values: ["compact", "pdp"], default: "compact" },
    sale: { type: "boolean", default: false },
    error: { type: "boolean", default: false },
    prefix: { type: "boolean", default: false },
    suffix: { type: "boolean", default: false },
    proPricing: { type: "boolean", default: false },
    pricePerItem: { type: "boolean", default: false },
    flashDeal: { type: "boolean", default: false },
    vatMessageUkIe: { type: "boolean", default: false },
    openBoxPrice: { type: "boolean", default: false },
    openBoxLabel: { type: "boolean", default: false },
    bulkPricing: { type: "boolean", default: false },
    loyaltyPricing: { type: "boolean", default: false },
    financingPriceTransformation: { type: "boolean", default: false },
  },
  notes: `COMPOSITION TREE & MUTUAL EXCLUSIVITY:

Listing Pricing (root: 3422:341765)
├── Error State (Compact only, overrides all pricing if error=true)
├── Pricing Group (context-aware inline layout, gap 4px compact / 8px PDP)
│   ├── Pro Icon — conditional (proPricing)
│   ├── Prefix — conditional (prefix), "From"
│   ├── Listing Card Price (17.5px) OR PDP Price (27.34px) — mutually exclusive by size
│   ├── Suffix — conditional (suffix), "/sq. ft." | " per roll" | " per box"
│   ├── Secondary Price — conditional (pricePerItem), per-item pricing
│   ├── Previous Price — strikethrough, shows % off on PDP when sale=true
│   └── Flash Deal Percentage Off — inline when flashDeal=true AND sale=false (Compact)
├── Promotional Overlays (stack below Pricing Group)
│   ├── Promo Message — "Sale" | "Pro Price" | "Open Box" (sale-colored except Pro Price)
│   ├── Flash Deal Event Timer Badge — when flashDeal=true AND sale=true
│   └── Open Box Price / Brand New Price — openBoxPrice (Compact) or openBoxLabel (PDP)
├── Supporting Elements
│   ├── VAT Pricing Message — UK/IE markets (vatMessageUkIe)
│   ├── Pricing Message — bulk pricing copy (bulkPricing)
│   ├── Pricing Context Message — Pro / Member savings (proPricing / loyaltyPricing, PDP only)
│   └── Financing Price Transformation — PDP only, side-by-side with "or" divider (financingPriceTransformation)

RENDERING ORDER & CONTEXT DIFFERENCES:

Compact (Listing Card):
- Direction: column, gap 4px
- Pricing Group: inline flex-wrap, baseline-aligned, gap 4px, wraps parent width
- Error state replaces entire pricing block
- Flash Deal: Percentage Off inline when !sale, Event Timer Badge below when sale
- Open Box: renders as OpenBoxPrice line below group

Full (PDP):
- Direction: column, gap 4px, width 343px
- Top row: Pricing + Financing side-by-side (if enabled), otherwise stacked
- Pricing sub-column: flex column, gap 4px
- Flash Deal: Percentage Off inline in group, Event Timer Badge below promo message when sale
- Open Box: renders as "Open Box Price" promo message + "Buy New: $xxx" link
- Context messages (Pro, Loyalty) follow below pricing column
- Financing appears to right with vertical "or" divider

MUTUALLY EXCLUSIVE STATES:
- Listing Card Price vs PDP Price: determined by size prop
- Flash Deal inline vs stacked: inline when !sale, stacked when sale
- OpenBoxPrice (Compact) vs OpenBoxLabel (PDP): different rendering strategies
- Error state (Compact only) overrides all pricing

STACKABLE ELEMENTS (can appear together):
- proPricing + sale + flashDeal + bulkPricing (all compatible)
- vatMessageUkIe + any other state
- suffix + prefix + pricePerItem (all compatible)
- loyaltyPricing + proPricing (rare but technically allowed in implementation)

CONDITIONAL RENDERING LOGIC:
1. Compact: error=true → render Error State only, skip everything else
2. sale=true → all pricing text uses #990E35; Flash Deal Event Timer appears below Pricing Group
3. sale=false → Flash Deal Percentage Off appears inline in Pricing Group
4. proPricing adds Pro Icon inline at start of Pricing Group + context message (PDP only)
5. openBoxPrice (Compact) renders Open Box Price line below group
6. openBoxLabel (PDP) renders "Open Box Price" promo + "Buy New" link
7. bulkPricing renders Pricing Message below
8. vatMessageUkIe renders VAT message below Pricing Group
9. financingPriceTransformation (PDP only) renders side-by-side with vertical divider`
};

// ========== From molecules-batch-5-components.jsx ==========

// ═══════════════════════════════════════════════════════════════════════════════
// HOMEBASE MOLECULES — BATCH 5: PRICING EXTENSIONS, CART & INVENTORY
// ═══════════════════════════════════════════════════════════════════════════════
// Primitives Source: Homebase App Components (mN0VlXdyPJ8XLn5BOotiGm)
// Version: Batch 5 — April 2026
//
// Components in this file:
// - CustomBadge
// - SpecialPromotionalOfferType
// - SpecialOffers (composed)
// - FinancingDivider
// - FinancingTitle (embedded in FinancingMessage)
// - CreditCardIllustration
// - FinancingMessage (composed, aka FinancingPriceTransformationMessage)
// - Banner
// - AddToCartButton
// - InventoryWidget

// Load Poppins (Sofia Pro fallback for prototyping)

// ─── Design Tokens ───────────────────────────────────────────────────────────

// ─── Icon SVG Paths (from homebase-icons.js) ─────────────────────────────────
const ICON_PATHS = {
  check: [{ d: "M 17 7 L 10.45 16.74 L 6 12.2", stroke: true }],
  chevronDown: [{ d: "M 17 10.5 L 12 15.5 L 7 10.5", stroke: true }],
  chevronUp: [{ d: "M 7.03 13.5 L 12.03 8.5 L 17.03 13.5", stroke: true }],
  information: [
    { d: "M 21 12 C 21 16.97 16.97 21 12 21 C 7.03 21 3 16.97 3 12 C 3 7.03 7.03 3 12 3 C 16.97 3 21 7.03 21 12 Z", stroke: true },
    { d: "M 12 11.54 L 12 15.54", stroke: true },
    { d: "M 12 8.5 L 12 8.5", stroke: true },
  ],
  creditCard: [
    { d: "M 4 6 L 20 6 C 20.55 6 21 6.45 21 7 L 21 17 C 21 17.55 20.55 18 20 18 L 4 18 C 3.45 18 3 17.55 3 17 L 3 7 C 3 6.45 3.45 6 4 6 Z", stroke: true },
    { d: "M 3 10.37 L 21 10.37", stroke: true },
  ],
  cart: [
    { d: "M 7.5 13 L 5.45 3 L 3 3", stroke: true },
    { d: "M 19.02 17.96 L 5.09 17.96 L 7.5 13.04 L 19.02 13.04 L 21 5.04 L 6.45 5.04", stroke: true },
    { d: "M 8.5 20 C 8.5 20.28 8.28 20.5 8 20.5 C 7.72 20.5 7.5 20.28 7.5 20 C 7.5 19.72 7.72 19.5 8 19.5 C 8.28 19.5 8.5 19.72 8.5 20 Z", fill: true, stroke: true },
    { d: "M 16.5 20 C 16.5 20.28 16.28 20.5 16 20.5 C 15.72 20.5 15.5 20.28 15.5 20 C 15.5 19.72 15.72 19.5 16 19.5 C 16.28 19.5 16.5 19.72 16.5 20 Z", fill: true, stroke: true },
  ],
  tag: [
    { d: "M 11.77 4.22 L 4.23 4 L 4 11.54 L 12.2 20.24 L 19.96 12.93 L 11.77 4.22 Z", stroke: true },
    { d: "M 9.48 9.23 C 9.48 9.51 9.26 9.73 8.98 9.73 C 8.7 9.73 8.48 9.51 8.48 9.23 C 8.48 8.95 8.7 8.73 8.98 8.73 C 9.26 8.73 9.48 8.95 9.48 9.23 Z", fill: true, stroke: true },
  ],
};

function Icon({ name, size = 24, color = T.color.label.base, style: extraStyle }) {
  const paths = ICON_PATHS[name];
  if (!paths) return null;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={extraStyle}>
      {paths.map((p, i) => (
        <path key={i} d={p.d}
          stroke={p.stroke ? color : "none"}
          strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
          fill={p.fill ? color : "none"} />
      ))}
    </svg>
  );
}

// Wayfair Pinwheel Loading Mark (for AddToCartButton)
const WayfairPinwheel = ({ color = "#FFFFFF", size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" style={{ animation: "spin 1.2s ease-in-out infinite" }}>
    <path d="M10 2C10 2 12.5 5.5 10 10C7.5 5.5 10 2 10 2Z" fill={color} opacity="0.9"/>
    <path d="M18 10C18 10 14.5 12.5 10 10C14.5 7.5 18 10 18 10Z" fill={color} opacity="0.7"/>
    <path d="M10 18C10 18 7.5 14.5 10 10C12.5 14.5 10 18 10 18Z" fill={color} opacity="0.5"/>
    <path d="M2 10C2 10 5.5 7.5 10 10C5.5 12.5 2 10 2 10Z" fill={color} opacity="0.3"/>
  </svg>
);

// ═══════════════════════════════════════════════════════════════════════════════
// COMPONENT_SPEC: CustomBadge
// ═══════════════════════════════════════════════════════════════════════════════
// Node: 33437:108432
// Type: Molecule
// Primitives: Text Body (Caption 13/19.5), SVG chevron tail
//
// Description:
// Pennant-shaped badge with colored background, left-rounded corners, and chevron tail on right.
// Used within Special Promotional Offer Type for coupon/promotion indicators.
//
// Props:
// - label: string (default: "Extra 25% off with Code")
// - badgeColor: color (default: "#C8FFCD" - light green)
// - borderColor: color (default: "#4DA35D" - Green/30)
//
// Dimensions:
// - Border: 1.5px solid (left, top, bottom only)
// - Border Radius: 4px (top-left, bottom-left corners only)
// - Padding: 8px left, 4px right
// - Font: Sofia Pro Regular 13/19.5
// - Text Color: #211E22 (label.base)
// - Chevron Tail: ~11px wide SVG, same fill/stroke as badge
// ═══════════════════════════════════════════════════════════════════════════════

export function CustomBadge({
  label = "Extra 25% off with Code",
  badgeColor = "#C8FFCD",
  borderColor = "#4DA35D"
}) {
  return (
    <div style={{ display: "inline-flex", alignItems: "center", borderRadius: T.radius.small }}>
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "center",
        background: badgeColor,
        borderLeft: `1.5px solid ${borderColor}`,
        borderTop: `1.5px solid ${borderColor}`,
        borderBottom: `1.5px solid ${borderColor}`,
        borderTopLeftRadius: T.radius.small,
        borderBottomLeftRadius: T.radius.small,
        paddingLeft: 8, paddingRight: 4,
        fontFamily: T.font, fontSize: 13, lineHeight: "19.5px", fontWeight: 400,
        color: T.color.label.base, whiteSpace: "nowrap",
      }}>
        {label}
      </div>
      {/* Chevron tail */}
      <svg width="11" height="100%" viewBox="0 0 11 24" style={{ display: "block", flexShrink: 0 }}>
        <path d="M0 0 L0 24 L11 12 Z" fill={badgeColor} stroke={borderColor} strokeWidth="1.5"
          strokeLinejoin="round" strokeLinecap="round" />
      </svg>
    </div>
  );
}

// COMPONENT_SPEC for CustomBadge
export const CUSTOM_BADGE_SPEC = {
  name: "CustomBadge",
  node: "33437:108432",
  type: "molecule",
  primitives: ["Text Body (Caption)", "SVG chevron tail"],
  props: {
    label: { type: "string", default: "Extra 25% off with Code" },
    badgeColor: { type: "color", default: "#C8FFCD" },
    borderColor: { type: "color", default: "#4DA35D" },
  },
  dimensions: {
    border: "1.5px solid (left, top, bottom)",
    borderRadius: "4px (left corners only)",
    padding: "8px left, 4px right",
    font: "Sofia Pro Regular 13/19.5",
    textColor: "#211E22",
    chevronWidth: "~11px",
  },
  notes: "Pennant-shaped badge. Asymmetric design with chevron tail on right. Used in promotional offers."
};

// ═══════════════════════════════════════════════════════════════════════════════
// COMPONENT_SPEC: SpecialPromotionalOfferType
// ═══════════════════════════════════════════════════════════════════════════════
// Node: 34006:66755
// Type: Molecule
// Primitives: Custom Badge, Multi Select (checkbox), Text Body (Caption), Text Action, Divider
//
// Description:
// Single promotional offer line. Can be Default (with optional coupon checkbox) or Tiered
// (with quantity breakpoints and savings).
//
// Props:
// - offerType: "Default" | "Tiered" (default: "Default")
// - coupon: boolean (default: true) - shows checkbox for Default type
// - badgeLabel: string (default: "Coupon")
// - secondaryText: string (default: "Click for 20% off in cart")
// - showSecondaryText: boolean (default: true)
// - showLink: boolean (default: true)
// - linkText: string (default: "Shop all eligible items")
// - tiers: array of {qty, savings} objects for Tiered type
//
// Dimensions:
// - Container Gap: 4px vertical
// - Row Gap: 8px horizontal (between badge and text)
// - Checkbox: 24×24px cropped container, 20×20px control
// - Tiered Tier Gap: 12px horizontal, 4px between tier rows
// - Tier Divider: 1px vertical, #D1D1D6, 39px tall
// ═══════════════════════════════════════════════════════════════════════════════

export function SpecialPromotionalOfferType({
  offerType = "Default", // Default | Tiered
  coupon = true,
  badgeLabel = "Coupon",
  secondaryText = "Click for 20% off in cart",
  showSecondaryText = true,
  showLink = true,
  linkText = "Shop all eligible items",
  tiers = [
    { qty: "Buy 2", savings: "Save $200" },
    { qty: "Buy 3", savings: "Save $600" },
    { qty: "Buy 4+", savings: "Save $1,000" },
  ],
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4, fontFamily: T.font }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 }}>
        {offerType === "Default" && coupon && (
          <div style={{ width: 24, height: 24, overflow: "hidden", position: "relative", flexShrink: 0 }}>
            {/* Cropped Multi Select checkbox */}
            <div style={{
              width: 20, height: 20, background: T.color.brand.primary, border: `1.5px solid ${T.color.brand.primary}`,
              borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center",
              position: "absolute", top: 2, left: 2,
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M 17 7 L 10.45 16.74 L 6 12.2" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        )}
        <CustomBadge label={badgeLabel} />
        {showSecondaryText && offerType === "Default" && (
          <span style={{ fontSize: 13, lineHeight: "19.5px", color: T.color.label.base, whiteSpace: "nowrap" }}>
            {secondaryText}
          </span>
        )}
      </div>
      {showSecondaryText && offerType === "Tiered" && (
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "4px 12px" }}>
          {tiers.map((tier, i) => (
            <div key={i} style={{ display: "contents" }}>
              <div style={{ fontSize: 13, lineHeight: "19.5px", color: T.color.label.base }}>
                <span>{tier.qty}</span><br/>
                <span style={{ fontWeight: 600 }}>{tier.savings}</span>
              </div>
              {i < tiers.length - 1 && (
                <div style={{ width: 0, height: 39, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div style={{ width: 1, height: 39, background: T.color.border.base, transform: "rotate(0deg)" }} />
                </div>
              )}
            </div>
          ))}
        </div>
      )}
      {showLink && (
        <span style={{
          fontSize: 13, lineHeight: "19.5px", color: T.color.label.base,
          textDecoration: "underline", cursor: "pointer",
        }}>
          {linkText}
        </span>
      )}
    </div>
  );
}

// COMPONENT_SPEC for SpecialPromotionalOfferType
export const SPECIAL_PROMOTIONAL_OFFER_TYPE_SPEC = {
  name: "SpecialPromotionalOfferType",
  node: "34006:66755",
  type: "molecule",
  primitives: ["CustomBadge", "Multi Select (checkbox)", "Text Body (Caption)", "Text Action", "Divider"],
  props: {
    offerType: { type: "enum", options: ["Default", "Tiered"], default: "Default" },
    coupon: { type: "boolean", default: true },
    badgeLabel: { type: "string", default: "Coupon" },
    secondaryText: { type: "string", default: "Click for 20% off in cart" },
    showSecondaryText: { type: "boolean", default: true },
    showLink: { type: "boolean", default: true },
    linkText: { type: "string", default: "Shop all eligible items" },
    tiers: { type: "array", default: "[{qty, savings}...]" },
  },
  notes: "Two variants: Default (simple badge + text) and Tiered (quantity breakpoints with savings)."
};

// ═══════════════════════════════════════════════════════════════════════════════
// COMPONENT_SPEC: SpecialOffers
// ═══════════════════════════════════════════════════════════════════════════════
// Node: 34006:67261
// Type: Molecule (Composed)
// Primitives: SpecialPromotionalOfferType, Text Action, Divider, Chevron icons
//
// Description:
// Expandable container holding multiple SpecialPromotionalOfferType instances with
// expand/collapse functionality. Renders as a sibling block below Listing Pricing on PDP.
// On PLP, shows condensed version (single offer line, no expand/collapse).
//
// Props:
// - state: "Collapsed" | "Expanded" (default: "Collapsed")
// - offerCount: number (default: 2) - count shown in "Show more offers (N)"
//
// Layout:
// - Width: 354px
// - Gap: 8px (Collapsed), 12px (Expanded)
// - Show/Hide Link: Text Action 16/24, underline, #7B189F + chevron icon
// - Dividers: 1px full-width, #D1D1D6 between offers when expanded
//
// Attachment:
// Renders as sibling block below Listing Pricing within pricing section on PDP.
// Shares same 16px page margins as Listing Pricing. Not a child of Listing Pricing.
// ═══════════════════════════════════════════════════════════════════════════════

export function SpecialOffers({ state = "Collapsed", offerCount = 2 }) {
  const [expanded, setExpanded] = useState(state === "Expanded");
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: expanded ? 12 : 8, width: 354, fontFamily: T.font }}>
      {/* Primary offer (always visible) */}
      <SpecialPromotionalOfferType offerType="Default" coupon={true} badgeLabel="Coupon" secondaryText="Click for 20% off in cart" />

      {!expanded && (
        <div onClick={() => setExpanded(true)} style={{ display: "flex", alignItems: "center", cursor: "pointer" }}>
          <span style={{ fontSize: 16, lineHeight: "24px", color: T.color.label.primary, textDecoration: "underline" }}>
            Show more offers ({offerCount})
          </span>
          <Icon name="chevronDown" size={24} color={T.color.label.primary} />
        </div>
      )}

      {expanded && (
        <>
          {/* Divider */}
          <div style={{ height: 1, background: T.color.border.base, width: "100%" }} />
          {/* Tiered offer */}
          <SpecialPromotionalOfferType offerType="Tiered" coupon={false} badgeLabel="Extra 25% off with Code" showLink={true} />
          {/* Divider */}
          <div style={{ height: 1, background: T.color.border.base, width: "100%" }} />
          {/* Bundle offer */}
          <SpecialPromotionalOfferType offerType="Default" coupon={false} badgeLabel="Bundle & Save" secondaryText="Buy 3 eligible items, get 20% off in cart" />

          <div onClick={() => setExpanded(false)} style={{ display: "flex", alignItems: "center", cursor: "pointer" }}>
            <span style={{ fontSize: 16, lineHeight: "24px", color: T.color.label.primary, textDecoration: "underline" }}>
              Show less
            </span>
            <Icon name="chevronUp" size={24} color={T.color.label.primary} />
          </div>
        </>
      )}
    </div>
  );
}

// COMPONENT_SPEC for SpecialOffers
export const SPECIAL_OFFERS_SPEC = {
  name: "SpecialOffers",
  node: "34006:67261",
  type: "molecule",
  composed: true,
  primitives: ["SpecialPromotionalOfferType", "Text Action (Paragraph)", "Chevron Down/Up icons", "Divider"],
  props: {
    state: { type: "enum", options: ["Collapsed", "Expanded"], default: "Collapsed" },
    offerCount: { type: "number", default: 2 },
  },
  layout: {
    width: "354px",
    gapCollapsed: "8px",
    gapExpanded: "12px",
  },
  notes: "Renders as sibling block below Listing Pricing on PDP (not a child). Shares 16px page margins. Condensed version on PLP shows single offer without expand/collapse."
};

// ═══════════════════════════════════════════════════════════════════════════════
// COMPONENT_SPEC: FinancingDivider
// ═══════════════════════════════════════════════════════════════════════════════
// Node: 31462:455
// Type: Molecule (Subcomponent)
// Primitives: Divider (1px), Text Body (Caption 13/19.5)
//
// Description:
// "or" divider that separates cash price from financing option. Two horizontal lines
// flanking centered text.
//
// Dimensions:
// - Width: 60px
// - Height: 16px
// - Text: "or"
// - Line Color: #D1D1D6
// - Text Color: #363438 (Neutral/70)
// ═══════════════════════════════════════════════════════════════════════════════

export function FinancingDivider() {
  return (
    <div style={{ display: "flex", alignItems: "center", width: 60, height: 16 }}>
      <div style={{ flex: 1, height: 1, background: T.color.border.base }} />
      <span style={{ fontSize: 13, lineHeight: "19.5px", color: T.color.neutral[70], padding: "0 4px", fontFamily: T.font }}>or</span>
      <div style={{ flex: 1, height: 1, background: T.color.border.base }} />
    </div>
  );
}

// COMPONENT_SPEC for FinancingDivider
export const FINANCING_DIVIDER_SPEC = {
  name: "FinancingDivider",
  node: "31462:455",
  type: "molecule",
  primitives: ["Divider", "Text Body (Caption)"],
  dimensions: {
    width: "60px",
    height: "16px",
    lineColor: "#D1D1D6",
    textColor: "#363438",
  },
  notes: "Visual separator between cash price and financing option. Shows 'or' between two divider lines."
};

// ═══════════════════════════════════════════════════════════════════════════════
// COMPONENT_SPEC: FinancingTitle
// ═══════════════════════════════════════════════════════════════════════════════
// Node: 31508:97891
// Type: Molecule (Subcomponent)
// Primitives: Text Heading (Subsection Title 17.5/24.5 Bold)
//
// Description:
// Title text for financing message. In Filled config uses Body Bold (16/24) instead of
// Subsection. Character count prop affects sizing.
//
// Props:
// - characterCount: "≤29" | "30+" (affects font size in some configs)
//
// Note: This is embedded within FinancingMessage component. Not exported separately
// in the original implementation.
// ═══════════════════════════════════════════════════════════════════════════════

// FinancingTitle is embedded in FinancingMessage, not a separate export

export const FINANCING_TITLE_SPEC = {
  name: "FinancingTitle",
  node: "31508:97891",
  type: "molecule",
  primitives: ["Text Heading (Subsection Title)", "Text Body (Bold)"],
  props: {
    characterCount: { type: "enum", options: ["≤29", "30+"], default: "≤29" },
  },
  notes: "Embedded in FinancingMessage. Base: Subsection Title 17.5/24.5 Bold. Filled: Body Bold 16/24."
};

// ═══════════════════════════════════════════════════════════════════════════════
// COMPONENT_SPEC: CreditCardIllustration
// ═══════════════════════════════════════════════════════════════════════════════
// Node: 31477:4307
// Type: Molecule (Icon/Illustration)
// Primitives: Custom SVG illustration
//
// Description:
// Wayfair-branded credit card illustration. Custom SVG with purple branding.
//
// Dimensions:
// - Default: 26×25.6px
// - Scalable via size prop
// ═══════════════════════════════════════════════════════════════════════════════

export function CreditCardIllustration({ size = 26 }) {
  return (
    <svg width={size} height={size * 0.98} viewBox="0 0 26 26" fill="none">
      <rect x="2" y="5" width="22" height="16" rx="2" fill={T.color.brand.primary} opacity="0.15"/>
      <rect x="2" y="5" width="22" height="16" rx="2" stroke={T.color.brand.primary} strokeWidth="1.5"/>
      <line x1="2" y1="11" x2="24" y2="11" stroke={T.color.brand.primary} strokeWidth="1.5"/>
      <rect x="5" y="14" width="8" height="2" rx="1" fill={T.color.brand.primary} opacity="0.4"/>
    </svg>
  );
}

// COMPONENT_SPEC for CreditCardIllustration
export const CREDIT_CARD_ILLUSTRATION_SPEC = {
  name: "CreditCardIllustration",
  node: "31477:4307",
  type: "molecule",
  primitives: ["Custom SVG"],
  props: {
    size: { type: "number", default: 26 },
  },
  dimensions: {
    default: "26×25.6px",
  },
  notes: "Wayfair-branded credit card illustration. Purple (#7B189F) color scheme."
};

// ═══════════════════════════════════════════════════════════════════════════════
// COMPONENT_SPEC: FinancingMessage (aka FinancingPriceTransformationMessage)
// ═══════════════════════════════════════════════════════════════════════════════
// Node: 31508:97989 (composed), 31462:470 (base message)
// Type: Molecule (Composed)
// Primitives: Text Heading (Subsection/Body Bold), Text Body, Text Action, FinancingDivider,
//             CreditCardIllustration, Information icon
//
// Description:
// Shows financing options below the price. Includes "or" divider, title, subtitle, credit
// card illustration, apply link, and disclosure icon. Attaches below Listing Pricing as a
// direct child within the pricing block on PDP.
//
// Props:
// - config: "None" | "Filled" (default: "None")
//   - None: Shows placeholder Title/Subtitle/Link
//   - Filled: Shows real content with 343px locked width
// - title: string (used when config="None")
// - subtitle: string (used when config="None")
// - linkText: string (used when config="None")
// - showCreditCard: boolean (default: true)
// - showInfoIcon: boolean (default: true)
// - showSubtitle: boolean (default: true)
// - showLink: boolean (default: true)
// - filledTitle: string (used when config="Filled")
// - filledSubtitle: string (used when config="Filled")
// - filledLinkText: string (used when config="Filled")
//
// Layout:
// - Padding: 12px vertical
// - Subtitle max-width: 178px (base), full-width (filled)
// - Illustration + Link gap: 4px
// - Link + Icon gap: 8px
// - Width: auto (None), 343px (Filled)
//
// Attachment:
// Renders as direct child appended below Listing Pricing. The "or" divider visually
// connects cash price above to financing option below. Shares same container width
// as Listing Pricing (343px on mobile).
// ═══════════════════════════════════════════════════════════════════════════════

export function FinancingMessage({
  config = "None", // None | Filled
  title = "Title",
  subtitle = "Subtitle",
  linkText = "Link",
  showCreditCard = true,
  showInfoIcon = true,
  showSubtitle = true,
  showLink = true,
  filledTitle = "$44/mo. suggested payments w/12 mo. financing¹",
  filledSubtitle = "financing with suggested payments¹",
  filledLinkText = "Apply Now",
}) {
  const isFilled = config === "Filled";
  const displayTitle = isFilled ? filledTitle : title;
  const displaySubtitle = isFilled ? filledSubtitle : subtitle;
  const displayLink = isFilled ? filledLinkText : linkText;

  return (
    <div style={{ display: "flex", flexDirection: "column", fontFamily: T.font, width: isFilled ? 343 : "auto" }}>
      <FinancingDivider />
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "12px 0" }}>
        {/* Title */}
        <div style={{
          fontWeight: isFilled ? 700 : 700, fontSize: isFilled ? 16 : 17.5,
          lineHeight: isFilled ? "24px" : "24.5px", color: T.color.label.base,
        }}>
          {displayTitle}
        </div>
        {/* Subtitle + Link + Icon row */}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: 8, maxWidth: isFilled ? "100%" : 178 }}>
          {showSubtitle && (
            <span style={{ fontSize: 16, lineHeight: "24px", color: T.color.label.base }}>
              {displaySubtitle}
            </span>
          )}
          <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
            <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
              {showCreditCard && <CreditCardIllustration size={26} />}
              {showLink && (
                <span style={{
                  fontSize: 16, lineHeight: "24px", color: T.color.label.primary,
                  textDecoration: "underline", cursor: "pointer", whiteSpace: "nowrap",
                }}>
                  {displayLink}
                </span>
              )}
            </div>
            {showInfoIcon && (
              <Icon name="information" size={24} color={T.color.label.base} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// COMPONENT_SPEC for FinancingMessage
export const FINANCING_MESSAGE_SPEC = {
  name: "FinancingMessage",
  alias: "FinancingPriceTransformationMessage",
  node: "31508:97989",
  type: "molecule",
  composed: true,
  primitives: [
    "FinancingDivider", "FinancingTitle", "CreditCardIllustration",
    "Text Body (Paragraph)", "Text Action", "Information icon"
  ],
  props: {
    config: { type: "enum", options: ["None", "Filled"], default: "None" },
    title: { type: "string", default: "Title" },
    subtitle: { type: "string", default: "Subtitle" },
    linkText: { type: "string", default: "Link" },
    showCreditCard: { type: "boolean", default: true },
    showInfoIcon: { type: "boolean", default: true },
    showSubtitle: { type: "boolean", default: true },
    showLink: { type: "boolean", default: true },
    filledTitle: { type: "string", default: "$44/mo. suggested payments w/12 mo. financing¹" },
    filledSubtitle: { type: "string", default: "financing with suggested payments¹" },
    filledLinkText: { type: "string", default: "Apply Now" },
  },
  layout: {
    padding: "12px vertical",
    subtitleMaxWidth: "178px (base), full-width (filled)",
    illustrationLinkGap: "4px",
    linkIconGap: "8px",
    widthNone: "auto",
    widthFilled: "343px",
  },
  notes: "Renders as direct child below Listing Pricing. The 'or' divider connects cash price to financing option. Shares 343px container width with Listing Pricing on mobile."
};

// ═══════════════════════════════════════════════════════════════════════════════
// COMPONENT_SPEC: Banner
// ═══════════════════════════════════════════════════════════════════════════════
// Node: 1381:99118
// Type: Molecule
// Primitives: Image (Homebase primitive)
//
// Description:
// Full-width promotional image banner. Supports full-bleed (edge-to-edge) and padded
// (16px margin) layouts. Renders as standalone block on any surface (PDP, Homepage, PLP).
//
// Props:
// - isFullBleed: boolean (default: false)
// - height: number (default: 100) - banner height in px
// - imageSrc: string | null (default: null) - image URL
//
// Dimensions:
// - Container Width: 375px
// - Image Height: 100px (default)
// - Padded Margin: 16px left/right
// - Full Bleed Margin: 0
// - Border Radius: None
//
// Relationship to Homebase Primitive Banner:
// This is the SF App Components implementation of a promotional banner. The Homebase
// primitive Banner may differ in implementation details but serves the same purpose.
// This version is specifically designed for app promotional use cases with mobile-first
// dimensions (375px container, 100px height default).
// ═══════════════════════════════════════════════════════════════════════════════

export function Banner({ isFullBleed = false, height = 100, imageSrc = null }) {
  return (
    <div style={{ width: 375, padding: isFullBleed ? 0 : "0 16px", boxSizing: "border-box", fontFamily: T.font }}>
      <div style={{
        width: "100%", height, overflow: "hidden",
        background: imageSrc ? "transparent" : `linear-gradient(135deg, ${T.color.brand.primary}22, ${T.color.sale.subtle})`,
        display: "flex", alignItems: "center", justifyContent: "center",
        position: "relative",
      }}>
        {imageSrc ? (
          <img src={imageSrc} alt="Promotional banner" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        ) : (
          <div style={{ textAlign: "center" }}>
            <Icon name="tag" size={32} color={T.color.label.baseSubtle} />
            <div style={{ fontSize: 13, color: T.color.label.baseSubtle, marginTop: 4 }}>Banner Image Slot</div>
          </div>
        )}
      </div>
    </div>
  );
}

// COMPONENT_SPEC for Banner
export const BANNER_SPEC = {
  name: "Banner",
  node: "1381:99118",
  type: "molecule",
  primitives: ["Image (Homebase)"],
  props: {
    isFullBleed: { type: "boolean", default: false },
    height: { type: "number", default: 100 },
    imageSrc: { type: "string", default: null },
  },
  dimensions: {
    containerWidth: "375px",
    imageHeight: "100px (default)",
    paddedMargin: "16px L/R",
    fullBleedMargin: "0",
    borderRadius: "none",
  },
  notes: "Standalone promotional banner. SF App Components version differs from Homebase primitive Banner in mobile-first sizing (375px, 100px). Renders independently on any surface."
};

// ═══════════════════════════════════════════════════════════════════════════════
// COMPONENT_SPEC: AddToCartButton
// ═══════════════════════════════════════════════════════════════════════════════
// Node: 2613:319725
// Type: Molecule
// Primitives: Button (Homebase), Loading Component (Wayfair Pinwheel), Tap Target
//
// Description:
// Critical conversion element. Primary action button on PDP and PLP product cards.
// Supports Primary/Secondary prominence, Default/Condensed treatment, and five states:
// Static, Adding, Added, Disabled, OutOfStock.
//
// Props:
// - prominence: "Primary" | "Secondary" (default: "Primary")
// - state: "Static" | "Adding" | "Added" | "Disabled" | "OutOfStock" (default: "Static")
// - treatment: "Default" | "Condensed" (default: "Default")
//
// All States:
// - Static: Default resting state, ready for interaction
// - Adding: Processing add-to-cart. Shows Wayfair pinwheel spinner. Non-interactive.
// - Added: Confirmation state after successful add. Same visual as Static (transitions back)
// - Disabled: Present but non-interactive (e.g., variant selection required)
// - OutOfStock: Product unavailable. Shows "Out of Stock" text. Cursor: not-allowed.
//
// Dimensions:
// - Height: 48px (Default), 32px (Condensed)
// - Padding: 24px (Primary Default), 32px (Secondary Default), 12px (Condensed both)
// - Border Radius: 50px (pill)
// - Border: 1px solid (Secondary only)
// - Tap Target: 48×48px (Condensed only)
// - Min Width: 180px (Default), 100px (Condensed)
//
// Typography:
// - Font: Sofia Pro Regular
// - Size: 16px
// - Line Height: 24px
// - Weight: 400
//
// Loading State:
// - Uses Wayfair pinwheel mark (not generic spinner)
// - Primary: white pinwheel on disabled gray
// - Secondary: purple pinwheel on subtle gray
// - Size: 20×20px
// - Animation: rotate 1.2s ease-in-out infinite
//
// Interaction with Inventory Widget:
// - In Stock → Static
// - Low Stock / Low Stock + Qty → Static (with urgency signal above)
// - Out of Stock → OutOfStock
// - Backordered → Disabled or custom "Backorder" label
// - Variant not selected → Disabled
//
// Relationship to Homebase Button Primitive:
// This is a locked variant of the Homebase Button primitive with specific size, label,
// and state patterns for e-commerce cart actions. Key differences:
// - Locked border-radius: 50px (pill)
// - Locked label patterns: "Add to Cart" / "Out of Stock"
// - Custom loading indicator: Wayfair pinwheel instead of generic spinner
// - E-commerce state logic: Adding/Added/OutOfStock states specific to cart actions
// - Treatment variations: Condensed (32px) for PLP cards, Default (48px) for PDP
// ═══════════════════════════════════════════════════════════════════════════════

export function AddToCartButton({
  prominence = "Primary", // Primary | Secondary
  state = "Static", // Static | Adding | Added | Disabled | OutOfStock
  treatment = "Default", // Default | Condensed
}) {
  const isPrimary = prominence === "Primary";
  const isCondensed = treatment === "Condensed";
  const h = isCondensed ? 32 : 48;
  const px = isCondensed ? 12 : isPrimary ? 24 : 32;

  let bg, border, textColor, label;

  switch (state) {
    case "Static":
      bg = isPrimary ? T.color.brand.primary : T.color.background.secondaryIdle;
      border = isPrimary ? "none" : `1px solid ${T.color.border.primary}`;
      textColor = isPrimary ? T.color.label.inverse : T.color.label.primary;
      label = "Add to Cart";
      break;
    case "Adding":
      bg = isPrimary ? T.color.background.disabled : (isCondensed ? T.color.background.disabledSubtle : T.color.background.disabledSubtle);
      border = isPrimary ? "none" : `1px solid ${T.color.border.disabled}`;
      textColor = isPrimary ? T.color.label.inverse : T.color.label.disabled;
      label = null; // show spinner
      break;
    case "Added":
      bg = isPrimary ? T.color.brand.primary : T.color.background.secondaryIdle;
      border = isPrimary ? "none" : `1px solid ${T.color.border.primary}`;
      textColor = isPrimary ? T.color.label.inverse : T.color.label.primary;
      label = "Add to Cart";
      break;
    case "Disabled":
      bg = isPrimary ? T.color.background.disabled : T.color.background.secondaryIdle;
      border = isPrimary ? "none" : `1px solid ${T.color.border.disabled}`;
      textColor = isPrimary ? T.color.label.inverse : T.color.label.disabled;
      label = "Add to Cart";
      break;
    case "OutOfStock":
      bg = T.color.background.disabledSubtle;
      border = `1px solid ${T.color.border.disabled}`;
      textColor = T.color.label.disabled;
      label = "Out of Stock";
      break;
    default:
      bg = T.color.brand.primary;
      border = "none";
      textColor = T.color.label.inverse;
      label = "Add to Cart";
  }

  const spinnerColor = isPrimary ? "#FFFFFF" : T.color.brand.primary;

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "stretch" }}>
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "center", gap: 4,
        height: h, paddingLeft: px, paddingRight: px,
        background: bg, border, borderRadius: T.radius.button,
        fontFamily: T.font, fontSize: 16, lineHeight: "24px", fontWeight: 400,
        color: textColor,
        cursor: state === "Disabled" || state === "OutOfStock" ? "not-allowed" : "pointer",
        boxSizing: "border-box", whiteSpace: "nowrap", overflow: "hidden",
        transition: "all 0.15s ease",
        minWidth: isCondensed ? 100 : 180,
      }}>
        {state === "Adding" ? (
          <WayfairPinwheel color={spinnerColor} size={20} />
        ) : (
          <span>{label}</span>
        )}
      </div>
    </div>
  );
}

// COMPONENT_SPEC for AddToCartButton
export const ADD_TO_CART_BUTTON_SPEC = {
  name: "AddToCartButton",
  node: "2613:319725",
  type: "molecule",
  primitives: ["Button (Homebase)", "Loading Component (Wayfair Pinwheel)", "Tap Target"],
  props: {
    prominence: { type: "enum", options: ["Primary", "Secondary"], default: "Primary" },
    state: { type: "enum", options: ["Static", "Adding", "Added", "Disabled", "OutOfStock"], default: "Static" },
    treatment: { type: "enum", options: ["Default", "Condensed"], default: "Default" },
  },
  states: {
    Static: { description: "Default resting state, ready for interaction", primaryBg: "#7B189F", primaryText: "#FFFFFF", secondaryBorder: "1px #7B189F", secondaryText: "#7B189F" },
    Adding: { description: "Processing add-to-cart. Shows Wayfair pinwheel spinner. Non-interactive.", primaryBg: "#93939A", secondaryBorder: "1px #93939A", spinner: true },
    Added: { description: "Confirmation after successful add. Same visual as Static (transitions back).", primaryBg: "#7B189F", primaryText: "#FFFFFF", secondaryBorder: "1px #7B189F", secondaryText: "#7B189F" },
    Disabled: { description: "Present but non-interactive (e.g., variant selection required).", primaryBg: "#93939A", primaryText: "#FFFFFF", secondaryBorder: "1px #93939A", secondaryText: "#93939A" },
    OutOfStock: { description: "Product unavailable. Shows 'Out of Stock' text. Cursor: not-allowed.", bg: "#F5F5F5", border: "1px #93939A", text: "#93939A" },
  },
  dimensions: {
    heightDefault: "48px",
    heightCondensed: "32px",
    paddingDefaultPrimary: "24px",
    paddingDefaultSecondary: "32px",
    paddingCondensed: "12px",
    borderRadius: "50px (pill)",
    borderSecondary: "1px solid",
    tapTarget: "48×48px (Condensed)",
    minWidthDefault: "180px",
    minWidthCondensed: "100px",
  },
  typography: {
    font: "Sofia Pro Regular",
    size: "16px",
    lineHeight: "24px",
    weight: "400",
  },
  loading: {
    indicator: "Wayfair Pinwheel",
    size: "20×20px",
    animation: "rotate 1.2s ease-in-out infinite",
    colorPrimary: "#FFFFFF",
    colorSecondary: "#7B189F",
  },
  inventoryInteraction: {
    InStock: "Static",
    LowStock: "Static (with urgency signal above)",
    OutOfStock: "OutOfStock",
    Backordered: "Disabled or custom 'Backorder' label",
    VariantNotSelected: "Disabled",
  },
  notes: "Locked variant of Homebase Button primitive. Key differences: locked border-radius (50px), locked labels ('Add to Cart'/'Out of Stock'), Wayfair pinwheel loading indicator, e-commerce-specific states (Adding/Added/OutOfStock). Default (48px) for PDP sticky footer, Condensed (32px) for PLP product cards."
};

// ═══════════════════════════════════════════════════════════════════════════════
// COMPONENT_SPEC: InventoryWidget
// ═══════════════════════════════════════════════════════════════════════════════
// Node: 2386:318864
// Type: Molecule
// Primitives: Infobadge (Neutral Subtle), Text Body (Paragraph 16/24)
//
// Description:
// Displays product availability status using badges and text. Five status types:
// Out of Stock, Out of Stock + Date, Low Stock, Low Stock + Qty, Backordered.
//
// Props:
// - statusType: "Out of Stock" | "Out of Stock + Date" | "Low Stock" | "Low Stock + Qty" | "Backordered"
//   (default: "Out of Stock")
// - date: string (default: "Sep 1, 2023") - used for "Out of Stock + Date"
// - remainingQty: number (default: 3) - used for "Low Stock + Qty"
//
// Status Type Breakdown:
// - Out of Stock: Infobadge (Neutral Subtle) only - "Out of Stock"
// - Out of Stock + Date: Badge + Text Body - "Out of Stock" badge + "Estimated Back in Stock {date}"
// - Low Stock: Text Body (Paragraph) only - "Low Stock"
// - Low Stock + Qty: Text Body (Paragraph) only - "{N} Left in Stock"
// - Backordered: Text Body (Paragraph) only - "Backordered"
//
// Dimensions:
// - Badge Font: 13px / 19.5px (Caption)
// - Badge Padding: 2px vertical, 8px horizontal
// - Badge Radius: 2px
// - Badge Background: #D1D1D6 (background.neutralSubtle)
// - Badge Text: #211E22 (label.base)
// - Text Font: 16px / 24px (Paragraph)
// - Text Color: #211E22 (label.base)
// - Date Row Gap: 8px (badge to text)
//
// Attachment:
// Renders inline within or adjacent to Listing Pricing on PDP. On PLP, Out of Stock
// badge appears within product card. Gates Add to Cart Button state.
// ═══════════════════════════════════════════════════════════════════════════════

export function InventoryWidget({
  statusType = "Out of Stock", // Out of Stock | Out of Stock + Date | Low Stock | Low Stock + Qty | Backordered
  date = "Sep 1, 2023",
  remainingQty = 3,
}) {
  const baseText = { fontFamily: T.font, fontSize: 16, lineHeight: "24px", color: T.color.label.base };
  const badgeStyle = {
    display: "inline-flex", alignItems: "center",
    padding: "2px 8px", borderRadius: 2,
    background: T.color.background.neutralSubtle,
    fontFamily: T.font, fontSize: 13, lineHeight: "19.5px",
    color: T.color.label.base, whiteSpace: "nowrap",
  };

  switch (statusType) {
    case "Out of Stock":
      return <div style={badgeStyle}>Out of Stock</div>;
    case "Out of Stock + Date":
      return (
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "4px 8px" }}>
          <div style={badgeStyle}>Out of Stock</div>
          <span style={baseText}>Estimated Back in Stock {date}</span>
        </div>
      );
    case "Low Stock":
      return <span style={baseText}>Low Stock</span>;
    case "Low Stock + Qty":
      return <span style={baseText}>{remainingQty} Left in Stock</span>;
    case "Backordered":
      return <span style={baseText}>Backordered</span>;
    default:
      return null;
  }
}

// COMPONENT_SPEC for InventoryWidget
export const INVENTORY_WIDGET_SPEC = {
  name: "InventoryWidget",
  node: "2386:318864",
  type: "molecule",
  primitives: ["Infobadge (Neutral Subtle)", "Text Body (Paragraph)"],
  props: {
    statusType: {
      type: "enum",
      options: ["Out of Stock", "Out of Stock + Date", "Low Stock", "Low Stock + Qty", "Backordered"],
      default: "Out of Stock"
    },
    date: { type: "string", default: "Sep 1, 2023" },
    remainingQty: { type: "number", default: 3 },
  },
  statusTypes: {
    "Out of Stock": "Badge only",
    "Out of Stock + Date": "Badge + estimated restock date text",
    "Low Stock": "Text-only urgency signal",
    "Low Stock + Qty": "Text with remaining quantity",
    "Backordered": "Text-only status",
  },
  dimensions: {
    badgeFont: "13px / 19.5px (Caption)",
    badgePadding: "2px vert, 8px horiz",
    badgeRadius: "2px",
    badgeBackground: "#D1D1D6 (Neutral Subtle)",
    badgeText: "#211E22 (Label Base)",
    textFont: "16px / 24px (Paragraph)",
    textColor: "#211E22 (Label Base)",
    dateGap: "8px",
  },
  notes: "Renders inline within/adjacent to Listing Pricing on PDP. On PLP, Out of Stock badge appears in product card. Gates AddToCartButton state."
};

// ═══════════════════════════════════════════════════════════════════════════════
// CSS ANIMATION KEYFRAMES
// ═══════════════════════════════════════════════════════════════════════════════
// Add this to your global styles or inject it:
// @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

export default {
  CustomBadge,
  SpecialPromotionalOfferType,
  SpecialOffers,
  FinancingDivider,
  CreditCardIllustration,
  FinancingMessage,
  Banner,
  AddToCartButton,
  InventoryWidget,
};

// ========== From molecules-batch-6-components.jsx ==========

// Components: Basket Pricing System, Basket Card, Saved Basket Card, Order Summary

// Load Poppins from Google Fonts (Sofia Pro fallback for prototyping)


// ============================================
// ICONS
// ============================================

const Icon = ({ name, color = tokens.color.label.base, size = 24 }) => {
  const paths = {
    information: [
      { d: "M 21 12 C 21 16.97 16.97 21 12 21 C 7.03 21 3 16.97 3 12 C 3 7.03 7.03 3 12 3 C 16.97 3 21 7.03 21 12 Z", stroke: true },
      { d: "M 12 11.54 L 12 15.54", stroke: true },
      { d: "M 12 8.5 L 12 8.5", stroke: true },
    ],
    decrease: [
      { d: "M 19.5 12 L 7.5 12", stroke: true },
    ],
    increase: [
      { d: "M 18 12 L 6 12", stroke: true },
      { d: "M 12 18 L 12 6", stroke: true },
    ],
    tag: [
      { d: "M 11.77 4.22 L 4.23 4 L 4 11.54 L 12.2 20.24 L 19.96 12.93 L 11.77 4.22 Z", stroke: true },
      { d: "M 9.48 9.23 C 9.48 9.51 9.26 9.73 8.98 9.73 C 8.7 9.73 8.48 9.51 8.48 9.23 C 8.48 8.95 8.7 8.73 8.98 8.73 C 9.26 8.73 9.48 8.95 9.48 9.23 Z", fill: true, stroke: true },
    ],
    protection: [
      { d: "M 14 9.5 L 11.7 13.5 L 10 11.5", stroke: true },
      { d: "M 4 5.5 C 4 10 4 16.5 12.2 20 C 16 18 21 15 20 5 C 16.5 6.5 13.5 4.33 12 3 C 9.5 6 6.5 5.5 4 5.5 Z", stroke: true },
    ],
  };

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {paths[name]?.map((p, i) => (
        <path
          key={i}
          d={p.d}
          stroke={p.stroke ? color : "none"}
          fill={p.fill ? color : "none"}
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
};

// ============================================
// PRIMITIVE COMPONENTS (from Homebase)
// ============================================

function Infobadge({ label = "Label", variation = "Primary", emphasis = "Subtle" }) {
  const config = {
    Primary: { Subtle: { bg: tokens.color.background.primarySubtle, text: tokens.color.label.base }, Prominent: { bg: tokens.color.background.primary, text: tokens.color.label.inverse } },
    Neutral: { Subtle: { bg: tokens.color.background.neutralSubtle, text: tokens.color.label.base }, Prominent: { bg: tokens.color.background.neutral, text: tokens.color.label.inverse } },
    Negative: { Subtle: { bg: tokens.color.background.negativeSubtle, text: tokens.color.label.base }, Prominent: { bg: tokens.color.background.negative, text: tokens.color.label.inverse } },
    Positive: { Subtle: { bg: tokens.color.background.positiveSubtle, text: tokens.color.label.base }, Prominent: { bg: tokens.color.background.positive, text: tokens.color.label.inverse } },
    Warning: { Subtle: { bg: tokens.color.background.warningSubtle, text: tokens.color.label.base }, Prominent: { bg: tokens.color.background.warning, text: tokens.color.label.inverse } },
    Sale: { Subtle: { bg: tokens.color.background.saleSubtle, text: tokens.color.label.base }, Prominent: { bg: tokens.color.background.sale, text: tokens.color.label.inverse } },
  };
  const { bg, text } = config[variation][emphasis];
  return (
    <div style={{ display: "inline-flex", padding: "2px 8px", borderRadius: tokens.radius.small, background: bg, fontFamily: tokens.font, fontSize: tokens.fontSize[500], lineHeight: `${tokens.lineHeight[500]}px`, color: text }}>
      {label}
    </div>
  );
}

function TextBody({ text = "Text", size = "paragraph", color = "label", style = "regular", align = "left" }) {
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
  const fontSize = size === "paragraph" ? tokens.fontSize[1000] : tokens.fontSize[500];
  const lineHeight = size === "paragraph" ? tokens.lineHeight[1000] : tokens.lineHeight[500];
  const fontWeight = style === "bold" ? tokens.fontWeight.bold : tokens.fontWeight.regular;
  const fontStyle = style === "italic" ? "italic" : "normal";
  return (
    <span style={{ fontFamily: tokens.font, fontSize, lineHeight: `${lineHeight}px`, fontWeight, fontStyle, color: colorMap[color], textAlign: align }}>
      {text}
    </span>
  );
}

function TextHeading({ text = "Heading", size = "subsection", align = "left" }) {
  const sizeMap = {
    page: { fontSize: tokens.fontSize[4000], lineHeight: tokens.lineHeight[4000] },
    section: { fontSize: tokens.fontSize[3500], lineHeight: tokens.lineHeight[3500] },
    subsection: { fontSize: tokens.fontSize[2000], lineHeight: tokens.lineHeight[2000] },
  };
  const { fontSize, lineHeight } = sizeMap[size];
  return (
    <div style={{ fontFamily: tokens.font, fontSize, lineHeight: `${lineHeight}px`, fontWeight: tokens.fontWeight.bold, color: tokens.color.label.base, textAlign: align }}>
      {text}
    </div>
  );
}

function TextAction({ text = "Action", size = "paragraph", underline = true }) {
  const fontSize = size === "caption" ? tokens.fontSize[500] : tokens.fontSize[1000];
  const lineHeight = size === "caption" ? tokens.lineHeight[500] : tokens.lineHeight[1000];
  return (
    <span style={{ fontFamily: tokens.font, fontSize, lineHeight: `${lineHeight}px`, color: tokens.color.label.primary, textDecoration: underline ? "underline" : "none", cursor: "pointer" }}>
      {text}
    </span>
  );
}

function Divider() {
  return <div style={{ height: 1, background: tokens.color.border.base }} />;
}

function Button({ variation = "secondary", size = "condensed", label = "Button", fullWidth = false }) {
  const h = size === "condensed" ? 32 : 48;
  const px = 32;
  let bg, border, textColor;

  if (variation === "secondary") {
    bg = tokens.color.background.secondaryIdle;
    border = `0.5px solid ${tokens.color.border.primary}`;
    textColor = tokens.color.label.primary;
  }

  return (
    <button style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      height: h,
      paddingLeft: px,
      paddingRight: px,
      width: fullWidth ? "100%" : "auto",
      background: bg,
      border,
      borderRadius: tokens.radius.button,
      fontFamily: tokens.font,
      fontSize: tokens.fontSize[1000],
      lineHeight: `${tokens.lineHeight[1000]}px`,
      fontWeight: tokens.fontWeight.regular,
      color: textColor,
      cursor: "pointer",
    }}>
      {label}
    </button>
  );
}

// ============================================
// BASKET PRICING SUB-COMPONENTS
// ============================================

function BasketCurrency() {
  return (
    <span style={{ fontFamily: tokens.font, fontSize: 21.9, lineHeight: "21.9px", fontWeight: tokens.fontWeight.semibold, color: tokens.color.label.base }}>$</span>
  );
}

BasketCurrency.SPEC = {
  variants: {},
  states: [],
  slots: {},
  tokens: ["color.label.base", "fontWeight.semibold"],
  primitives: {
    TextBody: { size: "custom 21.9px/21.9px", weight: "600", note: "Currency symbol, semi-bold not bold" },
  },
  notes: "Currency symbol component for basket pricing. Uses Semi Bold (600) weight vs Listing Pricing Bold (700) — deliberate cart de-emphasis.",
};

// ============================================

function BasketStrikethroughPrice({ amount = "9,999.99" }) {
  return (
    <span style={{ fontFamily: tokens.font, fontSize: 16, lineHeight: "16px", color: tokens.color.label.baseSubtle, textDecoration: "line-through" }}>
      ${amount}
    </span>
  );
}

BasketStrikethroughPrice.SPEC = {
  variants: {},
  states: [],
  slots: {
    amount: "Price value string",
  },
  tokens: ["color.label.baseSubtle", "fontSize.1000"],
  primitives: {
    TextBody: { size: "16px/16px", color: "baseSubtle", decoration: "line-through", note: "Previous price" },
  },
  notes: "Strikethrough price identical to Listing Pricing system.",
};

// ============================================

function BasketPricePerItem({ amount = "999.99" }) {
  return (
    <span style={{ fontFamily: tokens.font, fontSize: 16, lineHeight: "24px", color: tokens.color.label.baseSubtle }}>
      ${amount} per item
    </span>
  );
}

BasketPricePerItem.SPEC = {
  variants: {},
  states: [],
  slots: {
    amount: "Price value string",
  },
  tokens: ["color.label.baseSubtle", "fontSize.1000", "lineHeight.1000"],
  primitives: {
    TextBody: { size: "paragraph 16px/24px", color: "baseSubtle", note: "Unit price display" },
  },
  notes: "Cart-specific component. Not present in Listing Pricing.",
};

// ============================================

function BasketCustomerPrice({ amount = "9,999.99", showProBadge = false }) {
  return (
    <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
      {showProBadge && (
        <div style={{ width: 17, height: 21, background: tokens.color.brand.primary, borderRadius: "2px 2px 2px 8px", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ color: "#FFF", fontSize: 9, fontWeight: tokens.fontWeight.bold, fontFamily: tokens.font }}>PRO</span>
        </div>
      )}
      <BasketCurrency />
      <span style={{ fontFamily: tokens.font, fontSize: 21.9, lineHeight: "21.9px", fontWeight: tokens.fontWeight.semibold, color: tokens.color.label.base }}>{amount}</span>
    </div>
  );
}

BasketCustomerPrice.SPEC = {
  variants: {
    showProBadge: [true, false],
  },
  states: [],
  slots: {
    amount: "Price value string",
    proBadge: "Optional 17×21px Pro icon",
  },
  tokens: ["color.label.base", "color.brand.primary", "spacing.500", "fontWeight.semibold"],
  primitives: {
    BasketCurrency: { note: "Dollar sign" },
    TextBody: { size: "21.9px/21.9px", weight: "600", note: "Customer price value" },
  },
  notes: "Semi Bold (600) weight, not Bold (700). Key difference from Listing Pricing.",
};

// ============================================

function BasketPromoCode({ amount = "9,999.99" }) {
  return (
    <span style={{ fontFamily: tokens.font, fontSize: 13, lineHeight: "19.5px", color: tokens.color.label.baseSubtle }}>
      Promo code: -${amount}
    </span>
  );
}

BasketPromoCode.SPEC = {
  variants: {},
  states: [],
  slots: {
    amount: "Discount amount string",
  },
  tokens: ["color.label.baseSubtle", "fontSize.500", "lineHeight.500"],
  primitives: {
    TextBody: { size: "caption", color: "baseSubtle", note: "Promo code discount line" },
  },
  notes: "Cart-specific discount line. Not in Listing Pricing.",
};

// ============================================

function BasketPromoBadge() {
  return <Infobadge label="Extra 00% Off with Code" variation="Sale" emphasis="Subtle" />;
}

BasketPromoBadge.SPEC = {
  variants: {},
  states: [],
  slots: {
    label: "Promo message text",
  },
  tokens: ["color.background.saleSubtle", "color.label.base"],
  primitives: {
    Infobadge: { variation: "Sale", emphasis: "Subtle", note: "Sale badge for promo offers" },
  },
  notes: "Uses Sale/Subtle infobadge. Cart-specific.",
};

// ============================================

function BasketBulkSavingsBadge() {
  return <Infobadge label="Bulk Savings Applied" variation="Primary" emphasis="Subtle" />;
}

BasketBulkSavingsBadge.SPEC = {
  variants: {},
  states: [],
  slots: {
    label: "Bulk savings message",
  },
  tokens: ["color.background.primarySubtle", "color.label.base"],
  primitives: {
    Infobadge: { variation: "Primary", emphasis: "Subtle", note: "Primary badge for bulk savings" },
  },
  notes: "Uses Primary/Subtle infobadge. Cart-specific.",
};

// ============================================

function BasketFlashDeals({ time = "00:00:00" }) {
  return <Infobadge label={`Flash Deal - Ends in ${time}`} variation="Sale" emphasis="Prominent" />;
}

BasketFlashDeals.SPEC = {
  variants: {},
  states: [],
  slots: {
    time: "Countdown timer string (HH:MM:SS)",
  },
  tokens: ["color.background.sale", "color.label.inverse"],
  primitives: {
    Infobadge: { variation: "Sale", emphasis: "Prominent", note: "Prominent sale badge with countdown" },
  },
  notes: "Uses Sale/Prominent (white text on red bg). Includes countdown timer.",
};

// ============================================

function BasketQuoteDiscount({ quoteId = "12345678", amount = "99.99" }) {
  return (
    <span style={{ fontFamily: tokens.font, fontSize: 13, lineHeight: "19.5px", color: tokens.color.label.baseSubtle }}>
      Quote #{quoteId}: -${amount}
    </span>
  );
}

BasketQuoteDiscount.SPEC = {
  variants: {},
  states: [],
  slots: {
    quoteId: "Quote number string",
    amount: "Discount amount string",
  },
  tokens: ["color.label.baseSubtle", "fontSize.500", "lineHeight.500"],
  primitives: {
    TextBody: { size: "caption", color: "baseSubtle", note: "Quote discount line" },
  },
  notes: "Cart-specific discount line. Not in Listing Pricing.",
};

// ============================================

function BasketEmployeeDiscount({ amount = "99.99" }) {
  return (
    <span style={{ fontFamily: tokens.font, fontSize: 13, lineHeight: "19.5px", color: tokens.color.label.baseSubtle }}>
      Employee Discount: -${amount}
    </span>
  );
}

BasketEmployeeDiscount.SPEC = {
  variants: {},
  states: [],
  slots: {
    amount: "Discount amount string",
  },
  tokens: ["color.label.baseSubtle", "fontSize.500", "lineHeight.500"],
  primitives: {
    TextBody: { size: "caption", color: "baseSubtle", note: "Employee discount line" },
  },
  notes: "Cart-specific discount line. Not in Listing Pricing.",
};

// ============================================

function BasketPricing({
  customerPrice = "9,999.99",
  showProBadge = false,
  showStrikethrough = true,
  strikethroughPrice = "9,999.99",
  showPricePerItem = true,
  perItemPrice = "999.99",
  showFlashDeal = false,
  flashDealTime = "00:00:00",
  showPromoBadge = true,
  showBulkSavings = true,
  showPromoCode = true,
  promoCodeAmount = "9,999.99",
  showQuoteDiscount = false,
  quoteId = "12345678",
  quoteAmount = "99.99",
  showEmployeeDiscount = false,
  employeeAmount = "99.99"
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 4, alignItems: "baseline" }}>
        <BasketCustomerPrice amount={customerPrice} showProBadge={showProBadge} />
        {showStrikethrough && <BasketStrikethroughPrice amount={strikethroughPrice} />}
      </div>
      {showPricePerItem && <BasketPricePerItem amount={perItemPrice} />}
      {showFlashDeal && <BasketFlashDeals time={flashDealTime} />}
      {showPromoBadge && <BasketPromoBadge />}
      {showBulkSavings && <BasketBulkSavingsBadge />}
      {showPromoCode && <BasketPromoCode amount={promoCodeAmount} />}
      {showQuoteDiscount && <BasketQuoteDiscount quoteId={quoteId} amount={quoteAmount} />}
      {showEmployeeDiscount && <BasketEmployeeDiscount amount={employeeAmount} />}
    </div>
  );
}

BasketPricing.SPEC = {
  variants: {
    showProBadge: [true, false],
    showStrikethrough: [true, false],
    showPricePerItem: [true, false],
    showFlashDeal: [true, false],
    showPromoBadge: [true, false],
    showBulkSavings: [true, false],
    showPromoCode: [true, false],
    showQuoteDiscount: [true, false],
    showEmployeeDiscount: [true, false],
  },
  states: [],
  slots: {
    customerPrice: "Current price with optional Pro badge",
    strikethroughPrice: "Previous/list price",
    pricePerItem: "Unit price display",
    flashDeals: "Flash deal badge with countdown",
    promoBadge: "Promo code offer badge",
    bulkSavingsBadge: "Bulk savings badge",
    promoCode: "Applied promo code discount line",
    quoteDiscount: "Quote discount line",
    employeeDiscount: "Employee discount line",
  },
  tokens: ["spacing.500"],
  primitives: {
    BasketCustomerPrice: { note: "Main customer-facing price, Semi Bold 600" },
    BasketStrikethroughPrice: { note: "Previous price" },
    BasketPricePerItem: { note: "Per-item price (cart-specific)" },
    BasketFlashDeals: { note: "Flash deal badge (Sale/Prominent)" },
    BasketPromoBadge: { note: "Promo offer badge (Sale/Subtle)" },
    BasketBulkSavingsBadge: { note: "Bulk savings badge (Primary/Subtle)" },
    BasketPromoCode: { note: "Applied promo code line" },
    BasketQuoteDiscount: { note: "Quote discount line" },
    BasketEmployeeDiscount: { note: "Employee discount line" },
  },
  notes: "Parallel to Listing Pricing but distinct. Customer Price uses Semi Bold (600) vs Listing Bold (700). Includes cart-specific elements: price per item, promo code, quote, employee discount. Flash deals, promo badges, bulk savings badges not in Listing Pricing. Vertical gap 2px between lines.",
};

// ============================================
// BASKET CARD SUBTITLE
// ============================================

function BasketCardSubtitle({ manufacturer = "Manufacturer Name", storeName = "Store Name", showStore = true }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center" }}>
      <span style={{ fontFamily: tokens.font, fontSize: 13, lineHeight: "19.5px", color: tokens.color.label.baseSubtle, paddingRight: 5 }}>
        {manufacturer}
      </span>
      {showStore && (
        <>
          <span style={{ fontFamily: tokens.font, fontSize: 13, color: tokens.color.label.baseSubtle, padding: "0 5px" }}>|</span>
          <span style={{ fontFamily: tokens.font, fontSize: 13, lineHeight: "19.5px", color: tokens.color.label.baseSubtle }}>
            Added from {storeName}
          </span>
        </>
      )}
    </div>
  );
}

BasketCardSubtitle.SPEC = {
  variants: {
    showStore: [true, false],
  },
  states: [],
  slots: {
    manufacturer: "Manufacturer name (126px max width)",
    storeName: "Store name for 'Added from' label",
    separator: "Pipe character separator",
  },
  tokens: ["color.label.baseSubtle", "fontSize.500", "lineHeight.500"],
  primitives: {
    TextBody: { size: "caption", color: "baseSubtle", note: "Manufacturer and store names" },
  },
  notes: "Cart-specific subtitle. Wraps with 5px gap around separator. Manufacturer capped at 126px width.",
};

// ============================================
// PLACEHOLDER HELPERS FOR BASKET CARD DEMO
// ============================================

function PlaceholderImage({ size = 120 }) {
  return (
    <div style={{ width: size, height: size, background: tokens.color.surface.neutralSubtle, borderRadius: tokens.radius.medium, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: tokens.color.label.baseSubtle }}>
      {size}×{size}
    </div>
  );
}

function ReviewStars({ size = "small" }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <div style={{ display: "flex", gap: 4 }}>
        {[...Array(5)].map((_, i) => (
          <span key={i} style={{ color: tokens.color.label.base, fontSize: size === "small" ? 16 : 32 }}>★</span>
        ))}
      </div>
      <TextBody text="(123)" size="caption" color="muted" />
    </div>
  );
}

function SelectedChoices() {
  return <TextBody text="Color: Beige, Size: Queen" size="caption" color="muted" />;
}

function NumericStepper() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, height: 40, width: 108 }}>
      <button style={{ width: 40, height: 40, borderRadius: tokens.radius.button, border: `1px solid ${tokens.color.border.tertiaryIdle}`, background: tokens.color.background.tertiaryIdle, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
        <Icon name="decrease" color={tokens.color.label.base} size={24} />
      </button>
      <span style={{ fontFamily: tokens.font, fontSize: 16, fontWeight: tokens.fontWeight.bold, color: tokens.color.label.base }}>1</span>
      <button style={{ width: 40, height: 40, borderRadius: tokens.radius.button, border: `1px solid ${tokens.color.border.tertiaryIdle}`, background: tokens.color.background.tertiaryIdle, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
        <Icon name="increase" color={tokens.color.label.base} size={24} />
      </button>
    </div>
  );
}

function ShippingWidget() {
  return (
    <div style={{ padding: 16, background: tokens.color.surface.neutralSubtle, borderRadius: tokens.radius.medium }}>
      <TextBody text="FREE Delivery: Mon, Mar 24" size="paragraph" color="label" style="bold" />
    </div>
  );
}

function StatusMessage() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, padding: 12, background: tokens.color.surface.neutralSubtle, borderRadius: tokens.radius.medium }}>
      <Icon name="information" color={tokens.color.label.base} size={24} />
      <TextBody text="Item price has changed since you added it to your cart" size="caption" color="label" />
    </div>
  );
}

function AddOnService({ name = "Protection Plan", price = "$49.99", icon = "protection" }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, height: 48, padding: 12, background: tokens.color.surface.neutralSubtle, borderRadius: tokens.radius.medium }}>
      <div style={{ width: 20, height: 20, border: `1.5px solid ${tokens.color.border.tertiaryIdle}`, borderRadius: 2 }} />
      <Icon name={icon} color={tokens.color.label.base} size={24} />
      <div style={{ flex: 1 }}>
        <TextBody text={name} size="caption" color="label" />
      </div>
      <TextBody text={price} size="caption" color="label" />
      <TextAction text="Details" size="caption" />
    </div>
  );
}

// ============================================
// BASKET CARD (ACTIVE)
// ============================================

function BasketCard({
  showInventory = true,
  showPartOfSet = true,
  showPersonalization = true,
  showStatusMessage = true,
  showServices = true
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, width: 375, fontFamily: tokens.font }}>
      {showStatusMessage && <StatusMessage />}
      <div style={{ display: "flex", gap: 16 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 2, width: 120 }}>
          <PlaceholderImage size={120} />
          {showInventory && <TextBody text="2 Left in Stock" size="paragraph" color="label" />}
          {showPartOfSet && <Infobadge label="Part of Set" variation="Neutral" emphasis="Subtle" />}
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <TextBody text="Product Name" size="paragraph" color="label" />
            <BasketCardSubtitle />
            <ReviewStars />
            <SelectedChoices />
            {showPersonalization && <TextBody text="Personalize: Letter: S, Last Name: Smith" size="caption" color="muted" />}
          </div>
          <BasketPricing />
          <NumericStepper />
          <TextAction text="Save for Later" size="caption" />
          <TextAction text="Remove" size="caption" />
        </div>
      </div>
      <ShippingWidget />
      {showServices && (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <AddOnService name="Professional Assembly" price="$95.99" icon="tag" />
          <AddOnService />
        </div>
      )}
    </div>
  );
}

BasketCard.SPEC = {
  variants: {
    display: ["cart", "descoped"],
    showInventory: [true, false],
    showPartOfSet: [true, false],
    showPersonalization: [true, false],
    showStatusMessage: [true, false],
    showServices: [true, false],
  },
  states: [],
  slots: {
    statusMessage: "Error/notification bar at top",
    image: "120×120px product image with flag and favorite button",
    inventoryWidget: "Stock level message",
    partOfSetBadge: "Neutral/Subtle infobadge",
    productName: "Paragraph text",
    subtitle: "Manufacturer + store name",
    reviews: "Review stars with count",
    selectedChoices: "Variant selections (caption)",
    personalization: "Custom text (caption)",
    pricing: "BasketPricing composition",
    numericStepper: "Quantity control",
    saveForLater: "Text action link",
    remove: "Text action link",
    shippingWidget: "Delivery promise",
    services: "Add-on services list",
  },
  tokens: ["spacing.500", "spacing.1000", "spacing.2000"],
  primitives: {
    BasketPricing: { note: "Full pricing composition with all toggles" },
    BasketCardSubtitle: { note: "Manufacturer + store" },
    TextBody: { note: "Product name (paragraph), choices/personalization (caption)" },
    ReviewStars: { size: "small", note: "Rating display" },
    Infobadge: { variation: "Neutral", emphasis: "Subtle", note: "Part of Set badge" },
    TextAction: { size: "caption", note: "Save for Later and Remove links" },
    Icon: { name: "information", note: "Status message icon" },
  },
  notes: "Mobile layout (≤639px): 3 rows stacked. Image 120×120px, 8px radius. Image-content gap 16px. Zone B (info) internal gap 2px. Zone D (pricing) gap 2px. Zone E (actions) gap 8px. Row gap 8px between image/info, shipping, services. Tablet+ (≥640px) uses 2-column layout with 200×200px image (DESCOPED). Full slot composition includes image, title, subtitle, pricing, numeric stepper, reviews, action buttons, shipping, services. Status messages and inventory widget are optional toggles.",
};

// ============================================
// SAVED BASKET CARD
// ============================================

function SavedBasketCard({ containerSize = "mobile" }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, width: containerSize === "mobile" ? 375 : 640, fontFamily: tokens.font }}>
      <div style={{ display: "flex", gap: 16 }}>
        <PlaceholderImage size={120} />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <TextBody text="Product Name" size="paragraph" color="label" />
            <BasketCardSubtitle />
            <SelectedChoices />
          </div>
          <BasketPricing
            showProBadge={true}
            showStrikethrough={true}
            showPricePerItem={true}
            showFlashDeal={true}
            showBulkSavings={false}
            showPromoCode={false}
            showPromoBadge={false}
            showQuoteDiscount={false}
            showEmployeeDiscount={false}
          />
        </div>
      </div>
      <Button variation="secondary" size="condensed" label="Add to Cart" fullWidth={true} />
      <div style={{ textAlign: "center" }}>
        <TextAction text="Remove" size="caption" />
      </div>
    </div>
  );
}

SavedBasketCard.SPEC = {
  variants: {
    containerSize: ["mobile", "tablet"],
  },
  states: [],
  slots: {
    image: "120×120px product image (200×200px on tablet+)",
    productName: "Paragraph text",
    subtitle: "Manufacturer + store name",
    selectedChoices: "Variant selections (caption)",
    pricing: "Reduced BasketPricing (customer + strikethrough + per item + flash deal only)",
    addToCartButton: "Secondary button, condensed 32px, full width",
    remove: "Text action link (centered)",
  },
  tokens: ["spacing.500", "spacing.1000", "spacing.2000"],
  primitives: {
    BasketPricing: { toggles: "customer, strikethrough, pricePerItem, flashDeal", note: "Reduced pricing vs active card" },
    BasketCardSubtitle: { note: "Manufacturer + store" },
    TextBody: { note: "Product name (paragraph), choices (caption)" },
    Button: { variation: "secondary", size: "condensed", note: "Add to Cart CTA" },
    TextAction: { size: "caption", note: "Remove link" },
  },
  notes: "Simplified version of BasketCard. Missing: reviews, personalization, numeric stepper, shipping widget, services, inventory, part of set badge, status messages. Pricing is reduced (no bulk savings, promo code, quote, employee discount). Primary action is Add to Cart button (secondary condensed 32px pill, full width). Mobile (≤639px): 2 rows, image 120px. Tablet+ (≥640px): 3 columns, image 200px. Remove link is centered below Add to Cart.",
};

// ============================================
// ORDER SUMMARY
// ============================================

function OrderSummary({
  itemCount = 2,
  showProSavings = false,
  showBulkSavings = false,
  showPromoCode = false,
  promoCodeName = "WeWinTogether",
  showBonusCredits = false,
  showGiftCard = false,
  showEmployeeDiscount = false,
  employeeQuote = "191319414",
  showWayfairRewards = false,
  showLoyaltyBanner = false,
  savingsAmount = "100"
}) {
  const LineItem = ({ label, value, sub, showRemove = false }) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <TextBody text={label} size="paragraph" color="label" />
        <TextBody text={value} size="paragraph" color="label" />
      </div>
      {sub && (
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <TextBody text={sub} size="caption" color="muted" />
          {showRemove && <TextAction text="Remove" size="caption" />}
        </div>
      )}
    </div>
  );

  return (
    <div style={{ width: 343, background: tokens.color.surface.base, padding: "16px 32px", fontFamily: tokens.font, display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <TextHeading text={`Order Summary (${itemCount})`} size="subsection" align="center" />

        {showLoyaltyBanner && (
          <div style={{ background: tokens.color.background.premiumShipping, borderRadius: tokens.radius.medium, padding: "8px 8px", display: "flex", alignItems: "center", gap: 4 }}>
            <span style={{ fontSize: 20 }}>💎</span>
            <span style={{ fontSize: 13, flex: 1, fontFamily: tokens.font }}>
              You'll earn an <span style={{ textDecoration: "underline" }}>estimated</span>{" "}
              <span style={{ fontWeight: tokens.fontWeight.semibold, color: tokens.color.brand.primary }}>$XX.XX</span> in Wayfair Rewards!
            </span>
          </div>
        )}

        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <LineItem label="Item Subtotal (x)" value="$582.97" />
            <LineItem label="Services (x)" value="$14.99" />
            {showProSavings && <LineItem label="Pro Savings" value="-$10.99" />}
            {showBulkSavings && <LineItem label="Bulk Savings" value="-$10.99" />}
            <LineItem label="Delivery" value="FREE" />
            {showPromoCode && <LineItem label="Promo Code" value="-$99.99" sub={promoCodeName} showRemove={true} />}
            {showBonusCredits && <LineItem label="Bonus Credits" value="-$99.99" sub="Remaining $20.00" showRemove={true} />}
            {showGiftCard && <LineItem label="Gift Card **** ADD" value="-$99.99" sub="Remaining $1.00" showRemove={true} />}
            {showEmployeeDiscount && <LineItem label="Employee Discount" value="-$99.99" sub={`Quote (#${employeeQuote})`} showRemove={true} />}
            {showWayfairRewards && <LineItem label="Wayfair Rewards" value="-$99.99" sub="Remaining $0.00" showRemove={true} />}
            <LineItem label="Tax" value="$37.38" />
          </div>

          <Divider />

          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <TextBody text="Total" size="subsection" style="bold" />
            <TextBody text="$635.34" size="subsection" style="bold" />
          </div>

          <div style={{ textAlign: "center", fontSize: 13, padding: 4 }}>
            <span style={{ fontFamily: tokens.font }}>You are saving </span>
            <span style={{ fontFamily: tokens.font, fontWeight: tokens.fontWeight.semibold, color: tokens.color.label.positive }}>${savingsAmount}</span>
            <span style={{ fontFamily: tokens.font }}> on this order!</span>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <Button variation="secondary" size="condensed" label="Apply Gift Card ($1)" fullWidth={true} />
        <Button variation="secondary" size="condensed" label="Add Gift Card/Promo Code" fullWidth={true} />
      </div>
    </div>
  );
}

OrderSummary.SPEC = {
  variants: {
    showProSavings: [true, false],
    showBulkSavings: [true, false],
    showPromoCode: [true, false],
    showBonusCredits: [true, false],
    showGiftCard: [true, false],
    showEmployeeDiscount: [true, false],
    showWayfairRewards: [true, false],
    showLoyaltyBanner: [true, false],
  },
  states: [],
  slots: {
    title: "Subsection Title heading with item count",
    loyaltyBanner: "Optional premium shipping background banner with gem icon",
    lineItems: "Item subtotal, services, savings, delivery, discounts, tax (all with label/value pairs)",
    divider: "1px border.base divider",
    total: "Bold subsection title for total line",
    savingsBanner: "Centered caption with positive amount in green Semi Bold",
    giftCardButton: "Secondary condensed button",
    promoCodeButton: "Secondary condensed button",
  },
  tokens: [
    "spacing.500",
    "spacing.1000",
    "spacing.1500",
    "spacing.2000",
    "color.surface.base",
    "color.background.premiumShipping",
    "color.label.positive",
    "radius.medium",
  ],
  primitives: {
    TextHeading: { size: "subsection", align: "center", note: "Order Summary (count) title" },
    TextBody: { size: "paragraph/caption", note: "Line labels and values" },
    TextAction: { size: "caption", note: "Remove links for discount lines" },
    Divider: { note: "1px separator before total" },
    Button: { variation: "secondary", size: "condensed", note: "Gift card and promo code CTAs" },
  },
  notes: "Width 343px. Padding 16px vertical, 32px horizontal. Title centered Bold 17.5px. Line items 16px paragraph left/right-aligned. Sub-labels 13px caption baseSubtle with optional Remove link. Divider 1px border.base. Total Bold 17.5px space-between. Savings banner caption centered with positive amount in label.positive Semi Bold. Loyalty banner uses background.premiumShipping with 33×34px gem icon. Section gap 16px, line item gap 12px, container gap 12px. Always-visible lines: Item Subtotal, Services, Delivery, Tax, Total, Savings Banner. Optional lines with Remove: Promo Code, Bonus Credits, Gift Card, Employee Discount, Wayfair Rewards.",
};

// ============================================

export {
  BasketCurrency,
  BasketStrikethroughPrice,
  BasketPricePerItem,
  BasketCustomerPrice,
  BasketPromoCode,
  BasketPromoBadge,
  BasketBulkSavingsBadge,
  BasketFlashDeals,
  BasketQuoteDiscount,
  BasketEmployeeDiscount,
  BasketPricing,
  BasketCardSubtitle,
  BasketCard,
  SavedBasketCard,
  OrderSummary,
};

// ========== From molecules-batch-8-components.jsx ==========

// ═══════════════════════════════════════════════════════════════════
// PDP: Contact Info, Listing Title, Table List, Vizcon
// Reviews: Review Card, Reviews Header
// Homescreen: Free Shipping Eyebrow Banner, In Your Cart
// ═══════════════════════════════════════════════════════════════════

// Load Poppins (Sofia Pro fallback for prototyping)
  return <div style={{ display: "flex", gap, alignItems: "center", paddingBottom: 2 }}>{stars}</div>;
};

const Button2 = ({ variation = "primary", size = "default", label = "Label", condensed = false }) => {
  const h = condensed ? 32 : size === "condensed" ? 40 : 48;
  const px = condensed ? 12 : 32;
  const bg = variation === "primary" ? T.color.background.primary : "transparent";
  const border = variation === "secondary" ? `1px solid ${T.color.border.primary}` : "none";
  const textColor = variation === "primary" ? T.color.label.inverse : T.color.label.primary;
  return (
    <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", height: h, paddingLeft: px, paddingRight: px, background: bg, border, borderRadius: T.radius.button, fontFamily: T.font, fontSize: 16, lineHeight: "24px", fontWeight: 400, color: textColor, cursor: "pointer", whiteSpace: "nowrap", boxSizing: "border-box" }}>
      {label}
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════
// CONTACT INFO
// ═══════════════════════════════════════════════════════════════════

export const CONTACT_INFO_SPEC = {
  name: "ContactInfo",
  type: "molecule",
  figmaNode: "12571:1823",
  primitives: ["TextHeading", "TextBody", "Button", "Icon"],
  props: {
    buttons: { type: "array", default: ["secondary", "primary"], description: "Button variation stack (1-4 buttons)" },
  },
  tokens: {
    background: "surface.neutralSubtle (#F5F5F5)",
    borderRadius: "borderRadius.medium (8px)",
    padding: "40px vertical, 24px horizontal",
    gap: "10px between all children",
  },
  behavior: "Help module for PDP. Stacks 1-4 CTA buttons with icons. Icons are instance-swapped per button (phone, chat, email, etc.). Buttons are full-width. Button1 defaults to secondary, Button2 to primary.",
};

export function ContactInfo({ buttons = ["secondary", "primary"] }) {
  return (
    <div style={{ width: 343, background: T.color.surface.neutralSubtle, borderRadius: T.radius.medium, padding: `${T.spacing[5000]}px ${T.spacing[3000]}px`, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
      <TextHeading size="subsection" align="center">Need Help?</TextHeading>
      <TextBody align="center">Our experts are here to help!</TextBody>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, width: "100%", paddingTop: 14 }}>
        {buttons.map((v, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "center", height: 48, borderRadius: T.radius.button, background: v === "primary" ? T.color.background.primary : "transparent", border: v === "secondary" ? `1px solid ${T.color.border.primary}` : "none", fontFamily: T.font, fontSize: 16, lineHeight: "24px", fontWeight: 400, color: v === "primary" ? T.color.label.inverse : T.color.label.primary, cursor: "pointer", gap: 4 }}>
            <Icon name={i === 0 ? "phone" : "chat"} size={24} color={v === "primary" ? T.color.label.inverse : T.color.label.primary} />
            {i === 0 ? "Call Now" : "Chat Now"}
          </div>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// LISTING TITLE
// ═══════════════════════════════════════════════════════════════════

export const LISTING_TITLE_SPEC = {
  name: "ListingTitle",
  type: "molecule",
  figmaNode: "12184:24555",
  primitives: ["TextHeading", "TextBody", "TextAction"],
  props: {
    title: { type: "string", default: "Product Title" },
    brand: { type: "string", default: "Brand Name" },
  },
  tokens: {
    gap: "spacing.500 (4px)",
  },
  behavior: "Product identity header. Title uses Subsection Title weight (17.5px/24.5px Bold). Brand name is always an underlined link (TextAction). No color variants.",
};

export function ListingTitle({ title = "Product Title", brand = "Brand Name" }) {
  return (
    <div style={{ width: 343, display: "flex", flexDirection: "column", gap: T.spacing[500] }}>
      <TextHeading size="subsection">{title}</TextHeading>
      <div style={{ fontFamily: T.font, fontSize: 16, lineHeight: "24px", fontWeight: 400, color: T.color.label.base }}>
        By <TextAction>{brand}</TextAction>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// TABLE LIST ROW
// ═══════════════════════════════════════════════════════════════════

export const TABLE_LIST_ROW_SPEC = {
  name: "TableListRow",
  type: "molecule",
  figmaNode: "2668:321638",
  primitives: ["TextBody"],
  props: {
    term: { type: "string", default: "Term" },
    details: { type: "string", default: "Details" },
  },
  tokens: {
    height: "64px",
    termBg: "surface.neutralSubtle (#F5F5F5)",
    detailsBg: "surface.base (#FFFFFF)",
    border: "1px solid #C1C3CD (tableRow)",
    padding: "16px top, 16px L/R, 24px bottom",
  },
  behavior: "Base row for TableList. Two equal-width columns. Term cell always has subtle background, details cell always white. Both use paragraph body text.",
  diagnostic: "Border uses #C1C3CD (labeled color/border/Base in SF file) which differs from Homebase border.base (#D1D1D6). Legacy token from pre-migration.",
};

export function TableListRow({ term = "Term", details = "Details" }) {
  return (
    <div style={{ display: "flex", height: 64, width: "100%" }}>
      <div style={{ flex: 1, background: T.color.surface.neutralSubtle, borderTop: `1px solid ${T.color.border.tableRow}`, padding: "16px 16px 24px 16px", overflow: "hidden" }}>
        <TextBody>{term}</TextBody>
      </div>
      <div style={{ flex: 1, background: T.color.surface.base, borderTop: `1px solid ${T.color.border.tableRow}`, padding: "16px 16px 24px 16px", overflow: "hidden" }}>
        <TextBody>{details}</TextBody>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// TABLE LIST
// ═══════════════════════════════════════════════════════════════════

export const TABLE_LIST_SPEC = {
  name: "TableList",
  type: "molecule",
  figmaNode: "12593:81210",
  primitives: ["TableListRow", "Divider"],
  props: {
    rows: { type: "array", default: [{ term: "Width", details: '60"' }], description: "Array of {term, details} objects (1-8 rows)" },
  },
  tokens: {
    width: "343px",
  },
  behavior: "Specs/dimensions display. Stacks TableListRow components vertically (rows touch, no gap). Row 1 always visible, rows 2-8 toggle via boolean props in Figma. Bottom divider always present after last row.",
};

export function TableList({ rows = [{ term: "Width", details: '60"' }, { term: "Height", details: '32"' }, { term: "Depth", details: '24"' }, { term: "Weight", details: "45 lbs" }] }) {
  return (
    <div style={{ width: 343, display: "flex", flexDirection: "column" }}>
      {rows.map((r, i) => <TableListRow key={i} term={r.term} details={r.details} />)}
      <Divider />
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// BASE VIZCON
// ═══════════════════════════════════════════════════════════════════

export const BASE_VIZCON_SPEC = {
  name: "BaseVizcon",
  type: "molecule",
  figmaNode: "16011:25427",
  primitives: ["Image", "TextBody"],
  props: {
    label: { type: "string", default: "Lorem ipsum dolor sit amet" },
  },
  tokens: {
    width: "348px",
    gap: "spacing.2000 (16px)",
    imageSize: "40×40px",
    imageRadius: "0 (none)",
  },
  behavior: "Base row for Vizcon. 40×40 square image (no border radius) + TextBody paragraph. Image is instance-swapped in Figma for color swatches, material thumbnails, or dimensional icons.",
  optionTypes: {
    colorSwatches: "Image slot holds solid color fill (40×40 square)",
    materialSwatches: "Image slot holds texture thumbnail (40×40 square)",
    sizeOptions: "Image slot holds dimensional icon or text (40×40 square)",
  },
};

export function BaseVizcon({ label = "Lorem ipsum dolor sit amet, consectetur" }) {
  return (
    <div style={{ display: "flex", gap: T.spacing[2000], alignItems: "center", width: 348 }}>
      <Image radius={0} size={40} />
      <TextBody>{label}</TextBody>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// VIZCON
// ═══════════════════════════════════════════════════════════════════

export const VIZCON_SPEC = {
  name: "Vizcon",
  type: "molecule",
  figmaNode: "8708:42377",
  primitives: ["TextHeading", "BaseVizcon", "TextAction"],
  props: {
    items: { type: "array", default: ["Material: Oak veneer", "Dimensions: 60\" W × 32\" H"], description: "Array of attribute strings" },
    expanded: { type: "boolean", default: false, description: "Initial expand/collapse state (becomes useState in implementation)" },
  },
  tokens: {
    gap: "spacing.2000 (16px)",
  },
  behavior: "Visual configuration / At a Glance. Stacks BaseVizcon rows vertically with 'At a Glance' heading. If items > 4, shows 'See More'/'See Less' toggle. Collapsed state shows first 4 items + 'See More' link. Expanded state shows all items + 'See Less' link. If items <= 4, no toggle appears.",
  renderingLogic: {
    colorSwatches: "BaseVizcon Image primitive holds solid color fill. Example: 40×40 square filled with #990E35 for a red fabric swatch. Label text describes available colors.",
    sizePills: "BaseVizcon Image primitive can hold a dimensional icon or text representation (e.g., 'L', 'XL'). Often paired with Selectable or Pill primitives with locked props for size selection UI elsewhere.",
    materialThumbnails: "BaseVizcon Image primitive holds texture/material thumbnail. Example: 40×40 wood grain image for 'Oak veneer'. Label describes material properties.",
  },
  diagnostic: "Figma prop 'error' exists but set to False with no True variant visible. Placeholder for future error state.",
};

export function Vizcon({ items = ["Material: Oak veneer", "Dimensions: 60\" W × 32\" H", "Assembly: Required", "Color: Natural walnut", "Finish: Matte lacquer", "Origin: Made in USA", "Warranty: 5-year limited", "Care: Wipe with damp cloth"], expanded: initExpanded = false }) {
  const [expanded, setExpanded] = useState(initExpanded);
  const showMore = items.length > 4;
  const visible = expanded ? items : items.slice(0, 4);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: T.spacing[2000] }}>
      <TextHeading size="subsection">At a Glance</TextHeading>
      {visible.map((item, i) => <BaseVizcon key={i} label={item} />)}
      {showMore && (
        <div onClick={() => setExpanded(!expanded)} style={{ cursor: "pointer" }}>
          <TextAction>{expanded ? "See Less" : "See More"}</TextAction>
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// REVIEW CARD
// ═══════════════════════════════════════════════════════════════════

export const REVIEW_CARD_SPEC = {
  name: "ReviewCard",
  type: "molecule",
  figmaNode: "2676:321383",
  primitives: ["ReviewStars", "TextBody", "TextReveal", "Carousel", "Image", "TextAction", "Divider"],
  props: {
    rating: { type: "number", default: 3.5 },
    date: { type: "string", default: "03/15/2026", description: "MM/DD/YYYY format recommended" },
    text: { type: "string", default: "Lorem ipsum..." },
    customer: { type: "string", default: "Customer" },
    location: { type: "string", default: "City, ST" },
    showPhotos: { type: "boolean", default: true },
  },
  tokens: {
    width: "343px",
    gap: "spacing.2000 (16px)",
    paddingBottom: "spacing.2000 (16px)",
  },
  behavior: "Individual review card. Top row: stars (left) + date (right, space-between). Stars are always black (non-interactive) at 16px with 4px gap and 2px bottom padding. Date uses baseSubtle color, right-aligned. Review text uses TextReveal (collapsed: truncated with 'More' overlay, expanded: full text with 'Less' link). Optional photo carousel: 3x images, 8px gap, 72px height, medium radius (8px). Customer row: name + location (12px gap, baseSubtle) + 'Verified Buyer' link (24px gap). Customer row has 8px top padding, 16px bottom padding. Bottom divider is full width.",
  diagnostic: "Stars use Black (#211E22) not Primary purple. This is correct per Homebase ReviewStars spec: non-interactive stars use Black. Date field is raw text string in Figma (##/##/####), no format validation. Customer line height is 20px (not standard 24px) to tighten spacing.",
};

export function ReviewCard({ rating = 3.5, date = "03/15/2026", text = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna ali...", customer = "Customer", location = "City, ST", showPhotos = true }) {
  const [showMore, setShowMore] = useState(false);
  return (
    <div style={{ width: 343, display: "flex", flexDirection: "column", gap: T.spacing[2000], paddingBottom: T.spacing[2000] }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <StarRow rating={rating} size={16} color={T.color.label.base} />
        <TextBody color={T.color.label.baseSubtle}>{date}</TextBody>
      </div>
      <div style={{ position: "relative" }}>
        <TextBody>{showMore ? text + " Full review text continues here with more detailed feedback about the product quality and experience." : text}</TextBody>
        <span onClick={() => setShowMore(!showMore)} style={{ position: showMore ? "relative" : "absolute", bottom: showMore ? undefined : 0, right: showMore ? undefined : 0, background: showMore ? "transparent" : T.color.surface.base, paddingLeft: showMore ? 0 : 4, cursor: "pointer" }}>
          <TextAction>{showMore ? "Less" : "More"}</TextAction>
        </span>
      </div>
      {showPhotos && (
        <div style={{ display: "flex", gap: T.spacing[1000], height: 72 }}>
          {[0, 1, 2].map(i => <Image key={i} radius={T.radius.medium} size={72} />)}
        </div>
      )}
      <div style={{ display: "flex", gap: T.spacing[3000], paddingTop: T.spacing[1000], paddingBottom: T.spacing[2000] }}>
        <div style={{ display: "flex", gap: T.spacing[1500] }}>
          <TextBody color={T.color.label.baseSubtle}>{customer}</TextBody>
          <TextBody color={T.color.label.baseSubtle}>{location}</TextBody>
        </div>
        <TextAction>Verified Buyer</TextAction>
      </div>
      <Divider />
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// REVIEWS HEADER
// ═══════════════════════════════════════════════════════════════════

export const REVIEWS_HEADER_SPEC = {
  name: "ReviewsHeader",
  type: "molecule",
  figmaNode: "2531:318992",
  primitives: ["ReviewStars", "TextBody", "TextAction", "Divider (vertical pill)"],
  props: {
    size: { type: "string", default: "small", options: ["small", "large"] },
    rating: { type: "number", default: 3.5 },
    count: { type: "number", default: 861 },
  },
  tokens: {
    gap: "spacing.1000 (8px)",
  },
  behavior: "Two size variants. Small: purple stars (16px) + rating number (16px/24px Regular) + vertical divider pill (1px × 16px) + review count link (underline). Large: black stars (32px) + bold rating number (27.126px/32.55px Bold), no divider or count link.",
  reviewStarsComposition: {
    small: "Uses ReviewStars primitive with color: Primary (#7B189F), size: 16px, interactive variant with 48×48px tap target. Composes 5 stars horizontally with 4px gap. Rating number (e.g., '3.5') appears to the right using TextBody paragraph. Vertical divider (1px × 16px, borderRadius 100px) separates rating from review count. Review count is a TextAction underline link (e.g., '861 Reviews').",
    large: "Uses ReviewStars primitive with color: Black (#211E22), size: 32px, non-interactive display variant. Composes 5 stars horizontally with 4px gap. Rating number (e.g., '4.1') appears to the right using TextBody page title weight (27.126px/32.55px Bold). No divider or review count in large variant.",
  },
  diagnostic: "Small variant stars are Primary purple (#7B189F) because they are interactive (48×48px tap target). Large variant stars are Black (#211E22) because they are display-only. This pattern is consistent with Homebase ReviewStars spec.",
};

export function ReviewsHeader({ size = "small", rating = 3.5, count = 861 }) {
  if (size === "large") {
    return (
      <div style={{ display: "flex", alignItems: "center", gap: T.spacing[1000] }}>
        <StarRow rating={rating} size={32} color={T.color.label.base} gap={4} />
        <span style={{ fontFamily: T.font, fontSize: T.type.pageTitle.size, lineHeight: T.type.pageTitle.lh, fontWeight: 700, color: T.color.label.base }}>{rating.toFixed(1)}</span>
      </div>
    );
  }
  return (
    <div style={{ display: "flex", alignItems: "center", gap: T.spacing[1000] }}>
      <div style={{ display: "flex", alignItems: "center", gap: T.spacing[1000], height: 48, position: "relative" }}>
        <StarRow rating={rating} size={16} color={T.color.label.primary} gap={4} />
        <TextBody>{rating.toFixed(1)}</TextBody>
      </div>
      <div style={{ width: 1, height: 16, background: T.color.border.base, borderRadius: 100 }} />
      <TextAction>{count} Reviews</TextAction>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// FREE SHIPPING EYEBROW BANNER
// ═══════════════════════════════════════════════════════════════════

export const FREE_SHIPPING_EYEBROW_BANNER_SPEC = {
  name: "FreeShippingEyebrowBanner",
  type: "molecule",
  figmaNode: "12314:14693",
  primitives: ["TextBody", "Divider", "Icon (shipping)"],
  props: {},
  tokens: {
    width: "375px (full device width)",
    background: "surface.base (#FFFFFF)",
    padding: "8px vertical",
    gap: "spacing.1000 (8px)",
    divider: "2px height (thicker than standard 1px)",
  },
  behavior: "Page-top banner. Centered horizontal row: shipping icon + caption text. Bottom divider is 2px (not standard 1px). Icon-to-text gap is 8px. Text uses Caption size (13px/19.5px Regular), centered.",
  diagnostic: "Bottom divider is 2px, not the standard 1px strokeWeight.small. May be intentional for visual weight at page top. Shipping icon used here matches standard 24×24 'shipping' icon from Homebase icon library (not the custom 'Shipping Accent Icon' mentioned in early notes).",
};

export function FreeShippingEyebrowBanner() {
  return (
    <div style={{ width: 375, display: "flex", flexDirection: "column" }}>
      <div style={{ background: T.color.surface.base, display: "flex", justifyContent: "center", alignItems: "center", padding: "8px 0", gap: T.spacing[1000] }}>
        <Icon name="shipping" size={24} color={T.color.label.base} />
        <TextBody size="caption">FREE Shipping Over $35*</TextBody>
      </div>
      <div style={{ height: 2, background: T.color.border.base }} />
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// IN YOUR CART CONTENT
// ═══════════════════════════════════════════════════════════════════

export const IN_YOUR_CART_CONTENT_SPEC = {
  name: "InYourCartContent",
  type: "molecule",
  figmaNode: "15442:7893",
  primitives: ["TextBody", "Button", "Image"],
  props: {
    subtotal: { type: "string", default: "$500.00" },
    items: { type: "string", default: "5 items" },
    imageCount: { type: "string", default: "1-2", options: ["1-2", "3+"], description: "Controls image layout" },
  },
  tokens: {
    width: "314px (within card padding)",
    gap: "spacing.2000 (16px)",
    textColumnWidth: "140px fixed",
    buttonSize: "113px wide, 32px tall",
  },
  behavior: "Horizontal layout: Text+CTA column (140px fixed width) | Images (flex). Text column: 'Subtotal: $X' (Bold 16px, wrapping flex) + 'N items' (Regular 16px/20px, note: 20px line height not standard 24px). Button: 113×32px primary fill, 'Check Out' label. Image area: if 1-2 items, single 96×96 image (4px radius). If 3+ items, 3-grid layout: large left image (flex) + 2 stacked right images (43px each), 4px gap between all images.",
  diagnostic: "Item count line height is 20px (not standard 24px). Tightens spacing between subtotal and item count. 3-grid image layout uses corner-specific rounding: left image gets bottom-left/top-left rounding, right images get top-right and bottom-right respectively, creating visually cohesive rounded grid.",
};

export function InYourCartContent({ subtotal = "$500.00", items = "5 items", imageCount = "1-2" }) {
  return (
    <div style={{ display: "flex", gap: T.spacing[2000], alignItems: "center", width: "100%" }}>
      <div style={{ width: 140, display: "flex", flexDirection: "column", justifyContent: "space-between", alignSelf: "stretch" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: T.spacing[500] }}>
          <div style={{ fontFamily: T.font, fontSize: 16, lineHeight: "24px", fontWeight: 700, color: T.color.label.base, display: "flex", flexWrap: "wrap", gap: T.spacing[500] }}>
            <span>Subtotal:</span><span style={{ flex: 1 }}>{subtotal}</span>
          </div>
          <TextBody>{items}</TextBody>
        </div>
        <div style={{ paddingTop: 8 }}>
          <Button2 variation="primary" label="Check Out" condensed />
        </div>
      </div>
      <div style={{ flex: 1, display: "flex", justifyContent: "flex-end" }}>
        {imageCount === "3+" ? (
          <div style={{ display: "flex", gap: 4, height: 90 }}>
            <Image radius={T.radius.small} size={90} />
            <div style={{ display: "flex", flexDirection: "column", gap: 4, width: 43 }}>
              <Image radius={T.radius.small} size={43} />
              <Image radius={T.radius.small} size={43} />
            </div>
          </div>
        ) : (
          <Image radius={T.radius.small} size={96} />
        )}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// IN YOUR CART
// ═══════════════════════════════════════════════════════════════════

export const IN_YOUR_CART_SPEC = {
  name: "InYourCart",
  type: "molecule",
  figmaNode: "15490:5675",
  primitives: ["TextHeading", "ContentCard", "InYourCartContent"],
  props: {
    itemCount: { type: "string", default: "1-2", options: ["1-2", "3+"] },
  },
  tokens: {
    width: "343px",
    gap: "spacing.2000 (16px)",
    cardBorder: "1px solid border.base (#D1D1D6)",
    cardRadius: "borderRadius.small (4px)",
    cardPadding: "24px all sides",
  },
  behavior: "Composed molecule. Section Title heading ('In Your Cart', 21.88px/28.44px Bold) + ContentCard (Subtle: white bg, 1px border, 4px radius, 24px padding) containing InYourCartContent base component. If itemCount is '1-2', shows single product image. If '3+', shows 3-grid image layout.",
  diagnostic: "No empty state defined. Assumes items always exist. ContentCard uses borderRadius.small (4px) per Batch 2 ContentCard spec.",
};

export function InYourCart({ itemCount = "1-2" }) {
  return (
    <div style={{ width: 343, display: "flex", flexDirection: "column", gap: T.spacing[2000] }}>
      <TextHeading size="section">In Your Cart</TextHeading>
      <div style={{ background: T.color.surface.base, border: `1px solid ${T.color.border.base}`, borderRadius: T.radius.small, padding: T.spacing[3000] }}>
        <InYourCartContent subtotal="$500.00" items={itemCount === "3+" ? "5 items" : "2 items"} imageCount={itemCount} />
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// EXPORTS
// ═══════════════════════════════════════════════════════════════════

export default {
  ContactInfo,
  ListingTitle,
  TableListRow,
  TableList,
  BaseVizcon,
  Vizcon,
  ReviewCard,
  ReviewsHeader,
  FreeShippingEyebrowBanner,
  InYourCartContent,
  InYourCart,
};
