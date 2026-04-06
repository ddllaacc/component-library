import { useState, useEffect } from "react";
import { tokens, icons } from "./tokens.js";
// Import primitives as needed
// import { Button, Chip, ... } from "./primitives.jsx";

// ============================================
// CART DOMAIN MOLECULES
// Composed components for cart flows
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
  creditCard: [
    { d: "M 4 6 L 20 6 C 20.55 6 21 6.45 21 7 L 21 17 C 21 17.55 20.55 18 20 18 L 4 18 C 3.45 18 3 17.55 3 17 L 3 7 C 3 6.45 3.45 6 4 6 Z", stroke: true },
    { d: "M 3 10.37 L 21 10.37", stroke: true },
  ],
  protection: [
    { d: "M 14 9.5 L 11.7 13.5 L 10 11.5", stroke: true },
    { d: "M 4 5.5 C 4 10 4 16.5 12.2 20 C 16 18 21 15 20 5 C 16.5 6.5 13.5 4.33 12 3 C 9.5 6 6.5 5.5 4 5.5 Z", stroke: true },
  ],
  installation: [
    { d: "M 6.25 9.45 L 9.45 6.24 L 5.95 2.74 C 5.95 2.74 8.8 1.83 11 3.99 C 13.08 6.01 12.52 8.51 12.52 8.51 L 19.8 15.79 C 20.83 16.82 20.81 18.54 19.68 19.67 C 18.54 20.8 16.82 20.82 15.8 19.8 L 8.51 12.51 C 8.51 12.51 6.03 13.07 3.99 11 C 1.83 8.8 2.74 5.94 2.74 5.94 L 6.25 9.45 Z", stroke: true },
  ],
  cartAdd: [
    { d: "M 7.5 13 L 5.45 3 L 3 3", stroke: true },
    { d: "M 19.02 17.96 L 5.09 17.96 L 7.5 13.04 L 19.02 13.04 L 21 5.04", stroke: true },
    { d: "M 8.5 20 C 8.5 20.28 8.28 20.5 8 20.5 C 7.72 20.5 7.5 20.28 7.5 20 C 7.5 19.72 7.72 19.5 8 19.5 C 8.28 19.5 8.5 19.72 8.5 20 Z", fill: true, stroke: true },
    { d: "M 16.5 20 C 16.5 20.28 16.28 20.5 16 20.5 C 15.72 20.5 15.5 20.28 15.5 20 C 15.5 19.72 15.72 19.5 16 19.5 C 16.28 19.5 16.5 19.72 16.5 20 Z", fill: true, stroke: true },
  ],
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

// === HELPER COMPONENTS FOR CHECKOUT ===
function Divider({ inset = "none" }) {
  const ml = inset === "left" || inset === "full" ? 16 : 0;
  const mr = inset === "full" ? 16 : 0;
  return <div style={{ height: 1, background: tokens.color.border.base, marginLeft: ml, marginRight: mr }} />;
}

function Image({ src, size = 60, radius = 8 }) {
  return (
    <div style={{ width: size, height: size, borderRadius: radius, overflow: "hidden", flexShrink: 0, background: "#E8E8E8" }}>
      {src ? <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : (
        <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon name="image" size={size * 0.4} color="#C4B0D0" />
        </div>
      )}
    </div>
  );
}

function TextInput({ label = "Label", value = "", state = "idle" }) {
  const dividerColors = { idle: "#4D4A4F", active: "#5C1277", error: "#9B1000", disabled: "#93939A" };
  const labelColors = { idle: "#4D4A4F", active: "#4D4A4F", error: "#9B1000", disabled: "#93939A" };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4, width: "100%" }}>
      <div style={{ display: "flex", flexDirection: "column", paddingTop: value ? 4 : 20 }}>
        {value && (
          <span style={{ fontFamily: tokens.font, fontSize: 13, lineHeight: "19.5px", color: labelColors[state] }}>{label}</span>
        )}
        <span style={{ fontFamily: tokens.font, fontSize: 16, lineHeight: "24px", color: state === "disabled" ? "#93939A" : "#211E22", minHeight: 24 }}>
          {value || <span style={{ color: "#4D4A4F" }}>{label}</span>}
        </span>
      </div>
      <div style={{ height: 1, background: dividerColors[state] }} />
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
// CHECKOUT COMPONENTS
// ═══════════════════════════════════════════════════════════════════

/**
 * CH.1 Checkout / Payment
 * Payment method card with optional financing section
 */
export function CheckoutPayment({
  cardType = "Mastercard",
  lastFour = "2938",
  expiry = "08/24",
  name = "John Smith",
  showFinancing = true
}) {
  return (
    <div style={{ width: 350, borderRadius: tokens.radius.medium, overflow: "hidden" }}>
      <div style={{ background: tokens.color.surface.neutralSubtle, padding: 16, borderRadius: tokens.radius.medium, display: "flex", flexDirection: "column" }}>
        {/* Card Info Section */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <TextBody text="Payment Method" size="Paragraph" />
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              {/* Card thumbnail */}
              <div style={{ width: 55, height: 34, borderRadius: 4, border: `1px solid ${tokens.color.border.base}`, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
                <Icon name="creditCard" color="#211E22" size={22} />
              </div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <TextBody text={`${cardType} **** ${lastFour}`} />
                <TextBody text={`Exp: ${expiry} · ${name}`} />
              </div>
            </div>
          </div>
          <div style={{ paddingTop: 25 }}>
            <Icon name="arrowCTARightIOS" color="#211E22" size={24} />
          </div>
        </div>

        {/* Financing Divider */}
        {showFinancing && (
          <div style={{ marginTop: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, height: 16 }}>
              <div style={{ flex: 1, height: 1, background: tokens.color.border.base }} />
              <TextBody text="or" size="Caption" color="#363438" />
              <div style={{ flex: 1, height: 1, background: tokens.color.border.base }} />
            </div>
            <div style={{ textAlign: "center", padding: "4px 0", marginTop: 4 }}>
              <span style={{ fontFamily: tokens.font, fontSize: 13, lineHeight: "19.5px", color: "#211E22" }}>
                Pay over time with partners like{" "}
              </span>
              <span style={{ fontFamily: tokens.font, fontSize: 13, fontWeight: 700, color: "#211E22" }}>Affirm</span>
              <span style={{ fontFamily: tokens.font, fontSize: 13, color: "#211E22" }}>, </span>
              <span style={{ fontFamily: tokens.font, fontSize: 13, fontWeight: 700, color: "#211E22" }}>Klarna</span>
              <span style={{ fontFamily: tokens.font, fontSize: 13, color: "#211E22" }}> & </span>
              <span style={{ fontFamily: tokens.font, fontSize: 13, fontWeight: 600, color: "#211E22" }}>Afterpay</span>
              <div style={{ marginTop: 2 }}>
                <TextAction text="See our financing options" size="Caption" />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* COMPONENT_SPEC: CheckoutPayment
name: Checkout / Payment
figma_node: 18273:33812
figma_file: cUhCYZ9AC3kT5u5bAmKpSw
component_type: molecule
surface: checkout_payment_step

props:
  cardType: { type: string, default: "Mastercard", description: "Payment method brand" }
  lastFour: { type: string, default: "2938", description: "Last 4 digits of card" }
  expiry: { type: string, default: "08/24", description: "Expiration date MM/YY" }
  name: { type: string, default: "John Smith", description: "Cardholder name" }
  showFinancing: { type: bool, default: true, description: "Show BNPL financing section" }

primitives:
  - TextBody:
      locked_props: { size: "paragraph", fontStyle: "bold" }
      usage: "Payment Method" title
  - TextBody:
      locked_props: { size: "paragraph", color: "label.base" }
      usage: Card number, expiry, name display
  - TextBody:
      locked_props: { size: "caption", color: "#363438" }
      usage: Financing "or" divider text
  - TextAction:
      locked_props: { size: "caption", color: "label.primary" }
      usage: "See our financing options" link
  - Icon:
      locked_props: { name: "creditCard", size: 22, color: "#211E22" }
      usage: Card brand icon in 55×34px thumbnail
  - Icon:
      locked_props: { name: "arrowCTARightIOS", size: 24, color: "#211E22" }
      usage: Navigation chevron

layout:
  container_width: 350px
  background: surface.neutralSubtle (#F5F5F5)
  border_radius: borderRadius.medium (8px)
  padding: 16px all sides
  card_thumbnail: 55×34px, 4px radius, 1px border #D1D1D6, white bg
  card_to_info_gap: spacing.1000 (8px)
  title_to_card_gap: spacing.500 (4px)

typography:
  title: Sofia Pro Bold, 16px/24px, #211E22
  card_number: Sofia Pro Regular, 16px/24px, #211E22
  card_details: Sofia Pro Regular, 16px/24px, #211E22
  financing_text: Sofia Pro Regular, 13px/19.5px, #211E22
  financing_link: Sofia Pro Regular, 13px/19.5px, #7B189F, underline
  divider_or: Sofia Pro Regular, 13px/19.5px, #363438

flags:
  - new_pattern: Payment card thumbnail (55×34px) with brand logo. Not in existing Homebase Image variants.
  - new_pattern: Financing "or" divider (centered text between two horizontal rules). Custom composition.
  - token_gap: "#363438 (Neutral/70)" used for "or" text. Not a standard semantic label token.
*/

/**
 * CH.2 Checkout / Product
 * Product line item with image, details, price, and remove action
 */
export function CheckoutProduct({
  productName = "Product Name",
  option = "Option",
  qty = 1,
  price = "$9,999.99",
  showRemove = true,
  src = null
}) {
  return (
    <div style={{ width: 342, display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
      <div style={{ display: "flex", gap: 8, alignItems: "flex-start", width: 262 }}>
        <Image src={src} size={60} radius={8} />
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <TextBody text={productName} />
          <TextBody text={option} size="Caption" color={tokens.color.label.baseSubtle} />
          <TextBody text={`Qty: ${qty}`} size="Caption" color={tokens.color.label.baseSubtle} />
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
        <span style={{ fontFamily: tokens.font, fontSize: 16, lineHeight: "24px", fontWeight: 700, color: tokens.color.label.base }}>{price}</span>
        {showRemove && <TextAction text="Remove" size="Caption" />}
      </div>
    </div>
  );
}

/* COMPONENT_SPEC: CheckoutProduct
name: Checkout / Product
figma_node: 18268:5227
figma_file: cUhCYZ9AC3kT5u5bAmKpSw
component_type: molecule
surface: checkout_order_review

props:
  productName: { type: string, default: "Product Name", description: "Product title" }
  option: { type: string, default: "Option", description: "Selected variant/option" }
  qty: { type: number, default: 1, description: "Quantity" }
  price: { type: string, default: "$9,999.99", description: "Line item price" }
  showRemove: { type: bool, default: true, description: "Show Remove link" }
  src: { type: string, default: null, description: "Product image URL" }

primitives:
  - Image:
      locked_props: { size: 60, radius: 8 }
      usage: Product thumbnail with borderRadius.medium
  - TextBody:
      locked_props: { size: "paragraph", color: "label.base" }
      usage: Product name
  - TextBody:
      locked_props: { size: "caption", color: "label.baseSubtle" }
      usage: Option and quantity display (×2)
  - TextBody:
      locked_props: { size: "paragraph", bold: true, align: "right" }
      usage: Price display
  - TextAction:
      locked_props: { size: "caption", color: "label.primary" }
      usage: "Remove" link

layout:
  container_width: 342px
  layout: flex row, space-between
  image_size: 60×60px
  image_radius: borderRadius.medium (8px)
  image_to_info_gap: spacing.1000 (8px)
  info_width: flex (fills remaining ~194px)

typography:
  product_name: Sofia Pro Regular, 16px/24px, #211E22
  option: Sofia Pro Regular, 13px/19.5px, #4D4A4F
  quantity: Sofia Pro Regular, 13px/19.5px, #4D4A4F
  price: Sofia Pro Bold, 16px/24px, #211E22, right-aligned
  remove: Sofia Pro Regular, 13px/19.5px, #7B189F, underline

relationship:
  similar_to: Basket Card (E.3) Zone A + B, simplified for checkout
  differences: No Favorite/Flag/Reviews, no Numeric Stepper, Remove is TextAction link
*/

/**
 * CH.3 Checkout / Service
 * Service line item (protection/assembly) attached to products
 */
export function CheckoutService({
  service = "Protection",
  serviceName = "5 Year Protection",
  provider = "by Allstate",
  price = "$999.99",
  showRemove = true
}) {
  const iconName = service === "Protection" ? "protection" : "installation";
  return (
    <div style={{ width: 282, display: "flex", justifyContent: "space-between", alignItems: "center", paddingLeft: 0 }}>
      <div style={{ display: "flex", gap: 8, alignItems: "flex-start", width: 210 }}>
        <Icon name={iconName} color="#211E22" size={24} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <TextBody text={serviceName} />
          <TextBody text={provider} size="Caption" color={tokens.color.label.baseSubtle} />
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
        <span style={{ fontFamily: tokens.font, fontSize: 16, lineHeight: "24px", fontWeight: 700, color: tokens.color.label.base, textAlign: "right" }}>{price}</span>
        {showRemove && <TextAction text="Remove" size="Caption" />}
      </div>
    </div>
  );
}

/* COMPONENT_SPEC: CheckoutService
name: Checkout / Service
figma_node: 18272:5451
figma_file: cUhCYZ9AC3kT5u5bAmKpSw
component_type: molecule
surface: checkout_services

props:
  service: { type: enum, default: "Protection", options: ["Protection", "Assembly"], description: "Service type" }
  serviceName: { type: string, default: "5 Year Protection", description: "Service display name" }
  provider: { type: string, default: "by Allstate", description: "Provider attribution" }
  price: { type: string, default: "$999.99", description: "Service price" }
  showRemove: { type: bool, default: true, description: "Show Remove link" }

primitives:
  - Icon:
      locked_props: { name: "protection", size: 24, color: "#211E22", strokeWidth: 1.5 }
      usage: Shield icon for protection services
  - Icon:
      locked_props: { name: "installation", size: 24, color: "#211E22", strokeWidth: 1.5 }
      usage: Wrench icon for assembly services
  - TextBody:
      locked_props: { size: "paragraph", color: "label.base" }
      usage: Service name
  - TextBody:
      locked_props: { size: "caption", color: "label.baseSubtle" }
      usage: Provider attribution
  - TextBody:
      locked_props: { size: "paragraph", bold: true, align: "right" }
      usage: Price display
  - TextAction:
      locked_props: { size: "caption", color: "label.primary" }
      usage: "Remove" link

layout:
  container_width: 282px
  context_indent: 68px from left (aligns under product info in context)
  layout: flex row, space-between
  icon_size: 24×24px
  icon_to_text_gap: spacing.1000 (8px)
  info_width: ~163px
  price_to_remove_gap: spacing.500 (4px)

typography:
  service_name: Sofia Pro Regular, 16px/24px, #211E22
  provider: Sofia Pro Regular, 13px/19.5px, #4D4A4F
  price: Sofia Pro Bold, 16px/24px, #211E22, right-aligned
  remove: Sofia Pro Regular, 13px/19.5px, #7B189F, underline

relationship:
  differs_from: Cart Services List (E.6) uses MultiSelect checkboxes on #F5F5F5 cards
  context: Rendered indented 68px when child of product line item
*/

/**
 * CH.4 Checkout / Order Summary
 * Order totals with optional line items and rewards banner
 */
export function CheckoutOrderSummary({
  itemCount = 3,
  showServices = true,
  showProSavings = false,
  showBulkSavings = false,
  showPromoCode = false,
  showGiftCard = false,
  showEmployeeDiscount = false,
  showRewards = true
}) {
  const OrderSummaryLine = ({ label, value, bold = false, sub = false, color }) => (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8, minHeight: 24 }}>
      <TextBody text={label} size={sub ? "Caption" : "Paragraph"} color={color || tokens.color.label.base} />
      <span style={{ fontFamily: tokens.font, fontSize: sub ? 13 : 16, lineHeight: sub ? "19.5px" : "24px", fontWeight: bold ? 700 : 400, color: color || tokens.color.label.base, textAlign: "right", whiteSpace: "nowrap" }}>
        {value}
      </span>
    </div>
  );

  return (
    <div style={{ width: 375, padding: "16px 40px", display: "flex", flexDirection: "column", gap: 16 }}>
      {/* Title */}
      <TextHeading text={`Order Summary (${itemCount})`} size="Section Title" alignment="center" />

      {/* Rewards Banner */}
      {showRewards && (
        <div style={{ background: tokens.color.surface.primarySubtle, borderRadius: 8, padding: "4px 0", display: "flex", alignItems: "center", gap: 7, height: 55 }}>
          <div style={{ width: 33, height: 31, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <path d="M14 2L17.5 9.5L26 10.5L20 16.5L21.5 25L14 21L6.5 25L8 16.5L2 10.5L10.5 9.5L14 2Z" fill="#7B189F" opacity="0.3"/>
              <path d="M14 5L16.5 10.5L22.5 11.5L18 15.5L19 21.5L14 18.5L9 21.5L10 15.5L5.5 11.5L11.5 10.5L14 5Z" fill="#7B189F"/>
            </svg>
          </div>
          <span style={{ fontFamily: tokens.font, fontSize: 13, lineHeight: "19.5px", color: "#211E22", flex: 1 }}>
            You'll earn an <span style={{ textDecoration: "underline" }}>estimated</span>{" "}
            <span style={{ fontWeight: 600, color: "#7B189F" }}>$XX.XX</span>{" "}
            in Wayfair Rewards!
          </span>
        </div>
      )}

      {/* Line Items */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <OrderSummaryLine label={`Item Subtotal (${itemCount})`} value="$9,999.99" />
        {showServices && <OrderSummaryLine label="Services (2)" value="$9,999.99" />}
        {showProSavings && <OrderSummaryLine label="Pro Savings" value="-$100.00" color={tokens.color.label.positive} />}
        {showBulkSavings && <OrderSummaryLine label="Bulk Savings" value="-$50.00" color={tokens.color.label.positive} />}
        <OrderSummaryLine label="Delivery" value="FREE" />
        {showPromoCode && (
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <TextBody text="Promo Code" />
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <TextBody text="-$25.00" />
              <TextAction text="Remove" size="Caption" />
            </div>
          </div>
        )}
        {showGiftCard && (
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <TextBody text="Gift Card" />
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <TextBody text="-$50.00" />
              <TextAction text="Remove" size="Caption" />
            </div>
          </div>
        )}
        {showEmployeeDiscount && <OrderSummaryLine label="Employee Discount" value="-$99.99" />}
        <OrderSummaryLine label="Tax" value="$9,999.99" />

        {/* Total */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <Divider />
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontFamily: tokens.font, fontSize: 20, fontWeight: 700, color: "#211E22", lineHeight: "20px" }}>Total</span>
              <span style={{ fontFamily: tokens.font, fontSize: 20, fontWeight: 700, color: "#211E22", lineHeight: "20px", textAlign: "right" }}>$9,999.99</span>
            </div>
            <div style={{ textAlign: "center", padding: "4px 0" }}>
              <span style={{ fontFamily: tokens.font, fontSize: 13, color: "#211E22" }}>You are saving </span>
              <span style={{ fontFamily: tokens.font, fontSize: 13, fontWeight: 600, color: "#247139" }}>$100</span>
              <span style={{ fontFamily: tokens.font, fontSize: 13, color: "#211E22" }}> on this order!</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* COMPONENT_SPEC: CheckoutOrderSummary
name: Checkout / Order Summary
figma_node: 18273:33526
figma_file: cUhCYZ9AC3kT5u5bAmKpSw
component_type: molecule
surface: checkout_order_totals

props:
  itemCount: { type: number, default: 3, description: "Number of items" }
  showServices: { type: bool, default: true, description: "Show services line" }
  showProSavings: { type: bool, default: false, description: "Show Pro savings line" }
  showBulkSavings: { type: bool, default: false, description: "Show bulk savings line" }
  showPromoCode: { type: bool, default: false, description: "Show promo code + Remove" }
  showGiftCard: { type: bool, default: false, description: "Show gift card + Remove" }
  showEmployeeDiscount: { type: bool, default: false, description: "Show employee discount line" }
  showRewards: { type: bool, default: true, description: "Show rewards banner" }

primitives:
  - TextHeading:
      locked_props: { size: "section", align: "center" }
      usage: "Order Summary (X)" title
  - TextBody:
      locked_props: { size: "paragraph", color: "label.base" }
      usage: Line labels and values (×N)
  - TextBody:
      locked_props: { size: "caption" }
      usage: Savings text, rewards text
  - TextAction:
      locked_props: { size: "caption", color: "label.primary" }
      usage: "Remove" links on promo/gift card/rewards lines
  - Divider:
      locked_props: { inset: "none" }
      usage: Full-width divider above total

layout:
  container_width: 375px
  padding: 16px vertical, 40px horizontal
  section_gap: spacing.2000 (16px)
  line_item_gap: spacing.1000 (8px)
  rewards_banner: bg surface.primarySubtle (#F8F3FA), 8px radius, 55px height, 7px inner gap
  gem_icon: 33×31px
  divider: 1px, border.base (#D1D1D6), full width
  total_to_savings_gap: spacing.500 (4px)

typography:
  title: Sofia Pro Bold, 21.88px/28.44px, #211E22, center
  line_labels: Sofia Pro Regular, 16px/24px, #211E22
  line_values: Sofia Pro Regular, 16px/24px, #211E22, right-aligned
  remove_links: Sofia Pro Regular, 13px/19.5px, #7B189F, underline
  total_label: Sofia Pro Bold, 20px/20px, #211E22
  total_value: Sofia Pro Bold, 20px/20px, #211E22, right-aligned
  savings_amount: Sofia Pro Semi Bold, 13px/19.5px, #247139
  savings_text: Sofia Pro Regular, 13px/19.5px, #211E22
  rewards_amount: Sofia Pro Semi Bold, 13px/19.5px, #7B189F
  rewards_text: Sofia Pro Regular, 13px/19.5px, #211E22
  estimated: Sofia Pro Regular, 13px/19.5px, #211E22, underline

line_items_order:
  - Item Subtotal (X) — always shown
  - Services (X) — conditional
  - Pro Savings — conditional
  - Bulk Savings — conditional
  - Delivery — always shown
  - Promo Code — conditional, has Remove
  - Gift Card — conditional, has Remove
  - Employee Discount — conditional
  - Wayfair Rewards — conditional, has Remove
  - Tax — always shown
  - [Divider]
  - Total — always shown
  - Savings Banner — always shown

flags:
  - token_gap: Total uses Bold 20px/20px, not a standard TextHeading size. Recommend adding "Body Title" (20px) to type scale.
  - new_pattern: Rewards Banner (gem icon + mixed-weight inline text on primarySubtle bg). Custom composition.
  - relationship: Shares structure with Cart Order Summary (E.5), but Checkout includes Rewards Banner

relationship:
  similar_to: Cart Order Summary (E.5, node 32098:10441)
  differences: Checkout has Rewards Banner, Cart has secondary buttons for gift card/promo
*/

/**
 * CH.5 Checkout / Donation
 * Charitable donation add-on with amount input
 */
export function CheckoutDonation({
  org = "Community Solutions",
  amount = "$1",
  showAddToCart = true,
  src = null
}) {
  return (
    <div style={{ width: 375, display: "flex", gap: 16, alignItems: "flex-start" }}>
      <Image src={src} size={120} radius={8} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, width: "100%" }}>
          <TextBody text={`Donation to ${org}`} size="Caption" />
          <TextInput label="Amount" value={amount} state="idle" />
        </div>
        {showAddToCart && (
          <div style={{ marginTop: 8, display: "flex", justifyContent: "flex-end" }}>
            <div style={{
              display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 4,
              height: 32, paddingLeft: 12, paddingRight: 12,
              border: `1px solid ${tokens.color.border.primary}`,
              borderRadius: tokens.radius.button,
              background: "#FFFFFF",
              cursor: "pointer",
            }}>
              <Icon name="cartAdd" color={tokens.color.label.primary} size={24} />
              <span style={{ fontFamily: tokens.font, fontSize: 16, lineHeight: "24px", fontWeight: 400, color: tokens.color.label.primary }}>
                Add to Cart
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* COMPONENT_SPEC: CheckoutDonation
name: Checkout / Donation
figma_node: 18274:34314
figma_file: cUhCYZ9AC3kT5u5bAmKpSw
component_type: molecule
surface: checkout_donation_addon

props:
  org: { type: string, default: "Community Solutions", description: "Charity name" }
  amount: { type: string, default: "$1", description: "Donation amount" }
  showAddToCart: { type: bool, default: true, description: "Show Add to Cart button" }
  src: { type: string, default: null, description: "Charity organization image URL" }

primitives:
  - Image:
      locked_props: { size: 120, radius: 8 }
      usage: Charity organization image with borderRadius.medium
  - TextBody:
      locked_props: { size: "caption", color: "label.base" }
      usage: "Donation to {org}" label
  - TextInput:
      locked_props: { state: "idle", variation: "regular", lines: "single" }
      usage: Amount input field
  - Icon:
      locked_props: { name: "cartAdd", size: 24, color: "label.primary" }
      usage: Cart icon in button
  - Icon:
      locked_props: { name: "arrowCTARightIOS", size: 24, rotated: 180deg }
      usage: Dropdown indicator in TextInput (suggests selector behavior)

layout:
  container_width: 375px
  layout: horizontal flex, 16px gap
  image_size: 120×120px
  image_radius: borderRadius.medium (8px)
  info_section: flex column, right-aligned end
  label_to_input_gap: spacing.1000 (8px)
  button_width: content-fit (~146px)
  button_height: 32px (condensed)
  button_radius: radius.button (50px, pill)
  button_tap_target: 48×48px

typography:
  org_label: Sofia Pro Regular, 13px/19.5px, #211E22
  input_float_label: Sofia Pro Regular, 13px/19.5px, #4D4A4F
  input_value: Sofia Pro Regular, 16px/24px, #211E22
  input_divider: 1px, #4D4A4F
  button_text: Sofia Pro Regular, 16px/24px, #7B189F

flags:
  - new_pattern: Currency TextInput with dropdown indicator (arrow rotated 180°). May need dedicated "Amount Selector" sub-component.
  - new_pattern: Horizontal Image + Form layout (120px media + TextInput + Button). Not seen elsewhere in Homebase/Core.
  - context: "Add to Cart" uses Secondary + Condensed + cartAdd icon (same as Saved Basket Card's ATC, but for donation)

relationship:
  button_similar_to: Saved Basket Card ATC button (Secondary + Condensed + cartAdd)
  context: Donation add-on, not product purchase
*/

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
  CheckoutPayment,
  CheckoutProduct,
  CheckoutService,
  CheckoutOrderSummary,
  CheckoutDonation,
};
