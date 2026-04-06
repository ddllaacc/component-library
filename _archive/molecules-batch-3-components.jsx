import { useState } from "react";

// Homebase Core Components — Batch 3 (Molecules)
// Extracted from Figma SF App Components Library (jjLXa6QT9O4FD45VdekQwi)
// Clean, importable molecule components composed of Homebase primitives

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
    sale: { primary: "#990E35" },
    label: {
      base: "#211E22",
      baseSubtle: "#4D4A4F",
      inverse: "#FFFFFF",
      primary: "#7B189F",
      disabled: "#93939A",
      speedShipping: "#247139"
    },
    background: {
      primary: "#7B189F",
      sale: "#990E35",
      speedShipping: "#EDF7EC",
      premiumShipping: "#F8F3FA",
      neutralSubtle: "#F5F5F5",
      primarySubtle: "#F8F3FA",
      secondaryIdle: "#FFFFFF"
    },
    border: { base: "#D1D1D6", primary: "#7B189F", secondaryIdle: "#4D4A4F" },
    surface: { base: "#FFFFFF", neutralSubtle: "#F5F5F5", primarySubtle: "#F8F3FA" },
    veil: "rgba(77, 74, 79, 0.5)",
  },
  spacing: { 500: 4, 1000: 8, 1500: 12, 2000: 16, 2500: 20, 3000: 24, 4000: 32 },
  radius: { small: 4, medium: 8, large: 12, button: 50 },
  font: "'Poppins', -apple-system, BlinkMacSystemFont, sans-serif",
};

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

function HBIcon({ name, size = 24, color = "#211E22", strokeWidth = 1.5 }) {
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
function HBTextHeading({ text = "Title", size = "Section Title", alignment = "left", color = tokens.color.label.base }) {
  const styles = {
    "Page Title": { fontSize: 27.126, lineHeight: "32.55px", fontWeight: 700 },
    "Section Title": { fontSize: 21.88, lineHeight: "28.44px", fontWeight: 700 },
    "Subsection Title": { fontSize: 17.5, lineHeight: "24.5px", fontWeight: 700 },
    "Bold Body": { fontSize: 16, lineHeight: "20px", fontWeight: 700 }
  };
  const s = styles[size] || styles["Section Title"];
  return <div style={{ fontFamily: tokens.font, fontSize: s.fontSize, lineHeight: s.lineHeight, fontWeight: s.fontWeight, color, textAlign: alignment }}>{text}</div>;
}

function HBTextBody({ text = "Body text", size = "Paragraph", color = tokens.color.label.base }) {
  const sz = size === "Caption" ? { fontSize: 13, lineHeight: "19.5px" } : { fontSize: 16, lineHeight: "24px" };
  return <p style={{ fontFamily: tokens.font, ...sz, fontWeight: 400, color, margin: 0 }}>{text}</p>;
}

function HBTextAction({ text = "See all", size = "Paragraph", color = tokens.color.label.primary }) {
  const sz = size === "Caption" ? { fontSize: 13, lineHeight: "19.5px" } : { fontSize: 16, lineHeight: "24px" };
  return <span style={{ fontFamily: tokens.font, ...sz, fontWeight: 400, color, textDecoration: "underline", cursor: "pointer" }}>{text}</span>;
}

function HBImagePlaceholder({ width = "100%", height = 164, radius = 8 }) {
  return (
    <div style={{ width, height, borderRadius: radius, background: "#E8E0ED", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
      <HBIcon name="image" size={32} color="#C4B0D0" />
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
        <HBTextHeading text={title} size="Section Title" />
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
      {showCta && <HBTextAction text={ctaLabel} />}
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
          <HBTextHeading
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
          {showCta && <HBTextAction text="See all" />}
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
      <HBImagePlaceholder height={164} radius={8} />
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
          <HBTextHeading text={title} size="Section Title" />
          <HBIcon name="arrowCTARightIOS" size={24} color={tokens.color.label.base} />
        </div>
      )}
      {showSubtitle && <HBTextBody text={subtitle} />}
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
            <HBImagePlaceholder height={164} radius={0} />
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
            <HBIcon name="dismiss" size={24} color={tokens.color.label.baseSubtle} />
          </div>
        </div>
        <div style={{ padding: "8px 16px 24px" }}>
          <HBTextHeading text={title} size="Page Title" />
        </div>
        <div style={{ flex: 1, overflow: "auto", padding: "0 16px" }}>
          {gridContent || (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {[0, 1, 2, 3].map(i => (
                <div key={i} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <HBImagePlaceholder height={164} radius={8} />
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
                <HBIcon name="image" size={48} color="#A77AD7" />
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
        <HBIcon name="check" size={24} color={tokens.color.label.base} />
      </div>
      <HBTextBody text={text} size={size} />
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
      {showTitle && <HBTextHeading text={title} size="Subsection Title" />}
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
          <HBTextAction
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
  return <HBTextBody text="Sponsored" size="Caption" color={tokens.color.label.baseSubtle} />;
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
        <HBTextHeading text={question} size="Bold Body" />
        <div style={{
          flexShrink: 0,
          width: 24,
          height: 24,
          transition: "transform 0.2s",
          transform: open ? "rotate(180deg)" : "rotate(0deg)"
        }}>
          <HBIcon name="chevronDown" size={24} color={tokens.color.label.base} />
        </div>
      </div>
      {open && <HBTextBody text={answer} />}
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
      <HBTextHeading text={title} size="Subsection Title" />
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

export { tokens, HBIcon, HBTextHeading, HBTextBody, HBTextAction, HBImagePlaceholder };
