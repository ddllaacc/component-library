import { useState, useEffect } from "react";

// ═══════════════════════════════════════════════════════════════════
// Homebase Core Components — Batch 8
// PDP: Contact Info, Listing Title, Table List, Vizcon
// Reviews: Review Card, Reviews Header
// Homescreen: Free Shipping Eyebrow Banner, In Your Cart
// Figma File: jjLXa6QT9O4FD45VdekQwi
// ═══════════════════════════════════════════════════════════════════

// Load Poppins (Sofia Pro fallback for prototyping)
const fontLink = document.createElement("link");
fontLink.href = "https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap";
fontLink.rel = "stylesheet";
if (!document.querySelector('link[href*="Poppins"]')) document.head.appendChild(fontLink);

// ─── Tokens ──────────────────────────────────────────────────────
const T = {
  color: {
    brand: { primary: "#7B189F", hover: "#893CAA", active: "#5C1277" },
    sale: { primary: "#990E35" },
    label: { base: "#211E22", baseSubtle: "#4D4A4F", inverse: "#FFFFFF", primary: "#7B189F", disabled: "#93939A" },
    background: { primary: "#7B189F", disabled: "#93939A", secondaryIdle: "#FFFFFF" },
    border: { base: "#D1D1D6", primary: "#7B189F", tableRow: "#C1C3CD" },
    surface: { base: "#FFFFFF", neutralSubtle: "#F5F5F5", primarySubtle: "#F8F3FA" },
  },
  spacing: { 500: 4, 1000: 8, 1500: 12, 2000: 16, 2500: 20, 3000: 24, 4000: 32, 5000: 40 },
  radius: { small: 4, medium: 8, large: 12, button: 50, round: 9999 },
  font: "'Poppins', -apple-system, BlinkMacSystemFont, sans-serif",
  type: {
    pageTitle: { size: 27.126, lh: "32.55px", weight: 700 },
    sectionTitle: { size: 21.88, lh: "28.44px", weight: 700 },
    subsectionTitle: { size: 17.5, lh: "24.5px", weight: 700 },
    paragraph: { size: 16, lh: "24px", weight: 400 },
    paragraphBold: { size: 16, lh: "24px", weight: 700 },
    caption: { size: 13, lh: "19.5px", weight: 400 },
    captionBold: { size: 13, lh: "19.5px", weight: 700 },
  },
};

// ─── Icon SVG Paths (inlined from homebase-icons.js) ─────────────
const ICONS = {
  phone: [{ d: "M 16.75 13.22 L 21 16.42 L 17.38 20.04 C 10.95 19.08 4.96 13.09 4 6.66 L 7.57 3 L 10.77 7.25 L 8.85 9.11 C 9.29 12.04 12.01 14.76 14.94 15.2 L 16.76 13.24 L 16.75 13.22 Z", stroke: true }],
  chat: [{ d: "M 4 4 L 4 15 L 8 15 L 8 19 L 12 15 L 20 15 L 20 4 L 4 4 Z", stroke: true }],
  email: [{ d: "M 21 6 L 12 13.34 C 12 13.34 6.51 8.87 3 6", stroke: true }, { d: "M 3 6 L 21 6 L 21 18 L 3 18 L 3 6 Z", stroke: true }],
  starFilled: [{ d: "M 10 9.5 L 12 3.5 L 14 9.5 L 20.5 9.5 L 15.5 13.5 L 17.5 20 L 12 16 L 6.5 20 L 8.5 13.5 L 3.5 9.5 L 10 9.5 Z", fill: true, stroke: true }],
  starUnfilled: [{ d: "M 10 9.5 L 12 3.5 L 14 9.5 L 20.5 9.5 L 15.5 13.5 L 17.5 20 L 12 16 L 6.5 20 L 8.5 13.5 L 3.5 9.5 L 10 9.5 Z", stroke: true }],
  shipping: [
    { d: "M 7.62 16.5 C 7.62 17.33 6.95 18 6.12 18 C 5.29 18 4.62 17.33 4.62 16.5 C 4.62 15.67 5.29 15 6.12 15 C 6.95 15 7.62 15.67 7.62 16.5 Z", fill: true, stroke: true },
    { d: "M 19.23 16.5 C 19.23 17.33 18.56 18 17.73 18 C 16.9 18 16.23 17.33 16.23 16.5 C 16.23 15.67 16.9 15 17.73 15 C 18.56 15 19.23 15.67 19.23 16.5 Z", fill: true, stroke: true },
    { d: "M 3 5 L 13 5 L 13 15 L 3 15 L 3 5 Z", stroke: true },
    { d: "M 16.34 7 L 13 7 L 13 15 L 21 15 L 21 11.65 L 16.34 7 Z", stroke: true },
  ],
  cart: [
    { d: "M 7.5 13 L 5.45 3 L 3 3", stroke: true },
    { d: "M 19.02 17.96 L 5.09 17.96 L 7.5 13.04 L 19.02 13.04 L 21 5.04 L 6.45 5.04", stroke: true },
    { d: "M 8.5 20 C 8.5 20.28 8.28 20.5 8 20.5 C 7.72 20.5 7.5 20.28 7.5 20 C 7.5 19.72 7.72 19.5 8 19.5 C 8.28 19.5 8.5 19.72 8.5 20 Z", fill: true, stroke: true },
    { d: "M 16.5 20 C 16.5 20.28 16.28 20.5 16 20.5 C 15.72 20.5 15.5 20.28 15.5 20 C 15.5 19.72 15.72 19.5 16 19.5 C 16.28 19.5 16.5 19.72 16.5 20 Z", fill: true, stroke: true },
  ],
  image: [
    { d: "M 4 4 L 4 20 L 20 20 L 20 4 L 4 4 Z", stroke: true },
    { d: "M 4 20 L 10.5 12.5 L 14 15.5 L 17 14.5 L 20 18.5", stroke: true },
    { d: "M 16.5 8.8 L 15.8 9.5 L 16.5 10.2 L 17.2 9.5 L 16.5 8.8 Z", fill: true, stroke: true },
  ],
  chevronRightFilled: [{ d: "M 9 17 L 14 12 L 9 7 L 9 17 Z", fill: true, stroke: true }],
  check: [{ d: "M 17 7 L 10.45 16.74 L 6 12.2", stroke: true }],
};

const Icon = ({ name, size = 24, color = "#211E22", strokeWidth = 1.5 }) => {
  const paths = ICONS[name];
  if (!paths) return null;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      {paths.map((p, i) => (
        <path key={i} d={p.d}
          fill={p.fill ? color : "none"}
          stroke={p.stroke ? color : "none"}
          strokeWidth={p.strokeWidth || strokeWidth}
          strokeLinecap="round" strokeLinejoin="round" />
      ))}
    </svg>
  );
};

// ─── Shared Primitives ───────────────────────────────────────────
const TextHeading = ({ children, size = "subsection", align = "left", color = T.color.label.base }) => {
  const s = size === "page" ? T.type.pageTitle : size === "section" ? T.type.sectionTitle : T.type.subsectionTitle;
  return <div style={{ fontFamily: T.font, fontSize: s.size, lineHeight: s.lh, fontWeight: s.weight, color, textAlign: align }}>{children}</div>;
};

const TextBody = ({ children, size = "paragraph", fontStyle = "regular", color = T.color.label.base, align = "left", decoration = "none" }) => {
  const s = size === "caption" ? T.type.caption : T.type.paragraph;
  const w = fontStyle === "bold" ? 700 : fontStyle === "italic" ? 400 : 400;
  return <p style={{ fontFamily: T.font, fontSize: s.size, lineHeight: s.lh, fontWeight: w, color, textAlign: align, fontStyle: fontStyle === "italic" ? "italic" : "normal", textDecoration: decoration, margin: 0 }}>{children}</p>;
};

const TextAction = ({ children, size = "paragraph", color = T.color.label.base }) => {
  const s = size === "caption" ? T.type.caption : T.type.paragraph;
  return <span style={{ fontFamily: T.font, fontSize: s.size, lineHeight: s.lh, fontWeight: 400, color, textDecoration: "underline", cursor: "pointer" }}>{children}</span>;
};

const Divider = ({ inset = "none", color = T.color.border.base }) => {
  const ml = inset === "left" || inset === "full" ? 16 : 0;
  const mr = inset === "full" ? 16 : 0;
  return <div style={{ height: 1, background: color, marginLeft: ml, marginRight: mr }} />;
};

const HBImage = ({ radius = 0, size = 96, src }) => (
  <div style={{ width: size, height: size, borderRadius: radius, overflow: "hidden", background: "#E8E8EC", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
    {src ? <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      : <Icon name="image" size={Math.min(size * 0.5, 24)} color="#93939A" />}
  </div>
);

const ReviewStar = ({ fill = "full", size = 16, color = T.color.label.base }) => {
  const starPath = "M 10 9.5 L 12 3.5 L 14 9.5 L 20.5 9.5 L 15.5 13.5 L 17.5 20 L 12 16 L 6.5 20 L 8.5 13.5 L 3.5 9.5 L 10 9.5 Z";
  if (fill === "empty") return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d={starPath} stroke={color} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
  if (fill === "half") return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <defs><clipPath id={`half-${size}`}><rect x="0" y="0" width="12" height="24" /></clipPath></defs>
      <path d={starPath} stroke={color} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d={starPath} fill={color} clipPath={`url(#half-${size})`} />
    </svg>
  );
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d={starPath} fill={color} stroke={color} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

const StarRow = ({ rating = 3.5, size = 16, color = T.color.label.base, gap = 4 }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    const f = rating >= i ? "full" : rating >= i - 0.5 ? "half" : "empty";
    stars.push(<ReviewStar key={i} fill={f} size={size} color={color} />);
  }
  return <div style={{ display: "flex", gap, alignItems: "center", paddingBottom: 2 }}>{stars}</div>;
};

const HBButton = ({ variation = "primary", size = "default", label = "Label", condensed = false }) => {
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
// 1. CONTACT INFO
// Primitives: TextHeading (subsection), TextBody (paragraph), Button (secondary + primary)
// ═══════════════════════════════════════════════════════════════════
const ContactInfo = ({ buttons = ["secondary", "primary"] }) => (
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

// ═══════════════════════════════════════════════════════════════════
// 2. LISTING TITLE
// Primitives: TextHeading (subsection), TextBody (paragraph) with TextAction inline
// ═══════════════════════════════════════════════════════════════════
const ListingTitle = ({ title = "Product Title", brand = "Brand Name" }) => (
  <div style={{ width: 343, display: "flex", flexDirection: "column", gap: T.spacing[500] }}>
    <TextHeading size="subsection">{title}</TextHeading>
    <div style={{ fontFamily: T.font, fontSize: 16, lineHeight: "24px", fontWeight: 400, color: T.color.label.base }}>
      By <TextAction>{brand}</TextAction>
    </div>
  </div>
);

// ═══════════════════════════════════════════════════════════════════
// 3. TABLE LIST (Row + Composed)
// Primitives: TextBody (paragraph), Divider
// ═══════════════════════════════════════════════════════════════════
const TableListRow = ({ term = "Term", details = "Details" }) => (
  <div style={{ display: "flex", height: 64, width: "100%" }}>
    <div style={{ flex: 1, background: T.color.surface.neutralSubtle, borderTop: `1px solid ${T.color.border.tableRow}`, padding: "16px 16px 24px 16px", overflow: "hidden" }}>
      <TextBody>{term}</TextBody>
    </div>
    <div style={{ flex: 1, background: T.color.surface.base, borderTop: `1px solid ${T.color.border.tableRow}`, padding: "16px 16px 24px 16px", overflow: "hidden" }}>
      <TextBody>{details}</TextBody>
    </div>
  </div>
);

const TableList = ({ rows = [{ term: "Width", details: '60"' }, { term: "Height", details: '32"' }, { term: "Depth", details: '24"' }, { term: "Weight", details: "45 lbs" }] }) => (
  <div style={{ width: 343, display: "flex", flexDirection: "column" }}>
    {rows.map((r, i) => <TableListRow key={i} term={r.term} details={r.details} />)}
    <Divider />
  </div>
);

// ═══════════════════════════════════════════════════════════════════
// 4. VIZCON (Base + Composed)
// Primitives: Image (none radius, 40×40), TextBody (paragraph), TextHeading (subsection), TextAction
// ═══════════════════════════════════════════════════════════════════
const BaseVizCon = ({ label = "Lorem ipsum dolor sit amet, consectetur" }) => (
  <div style={{ display: "flex", gap: T.spacing[2000], alignItems: "center", width: 348 }}>
    <HBImage radius={0} size={40} />
    <TextBody>{label}</TextBody>
  </div>
);

const Vizcon = ({ items = ["Material: Oak veneer", "Dimensions: 60\" W × 32\" H", "Assembly: Required", "Color: Natural walnut", "Finish: Matte lacquer", "Origin: Made in USA", "Warranty: 5-year limited", "Care: Wipe with damp cloth"], expanded: initExpanded = false }) => {
  const [expanded, setExpanded] = useState(initExpanded);
  const showMore = items.length > 4;
  const visible = expanded ? items : items.slice(0, 4);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: T.spacing[2000] }}>
      <TextHeading size="subsection">At a Glance</TextHeading>
      {visible.map((item, i) => <BaseVizCon key={i} label={item} />)}
      {showMore && (
        <div onClick={() => setExpanded(!expanded)} style={{ cursor: "pointer" }}>
          <TextAction>{expanded ? "See Less" : "See More"}</TextAction>
        </div>
      )}
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════
// 5. REVIEW CARD
// Primitives: ReviewStars (small, black), TextBody (paragraph), TextReveal,
//             Carousel (small gap, Image medium radius), TextAction, Divider
// ═══════════════════════════════════════════════════════════════════
const ReviewCard = ({ rating = 3.5, date = "03/15/2026", text = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna ali...", customer = "Customer", location = "City, ST", showPhotos = true }) => {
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
          {[0, 1, 2].map(i => <HBImage key={i} radius={T.radius.medium} size={72} />)}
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
};

// ═══════════════════════════════════════════════════════════════════
// 6. REVIEWS HEADER
// Primitives: ReviewStars (small/primary + large/black), TextBody, Divider (vertical pill)
// ═══════════════════════════════════════════════════════════════════
const ReviewsHeader = ({ size = "small", rating = 3.5, count = 861 }) => {
  if (size === "large") return (
    <div style={{ display: "flex", alignItems: "center", gap: T.spacing[1000] }}>
      <StarRow rating={rating} size={32} color={T.color.label.base} gap={4} />
      <span style={{ fontFamily: T.font, fontSize: T.type.pageTitle.size, lineHeight: T.type.pageTitle.lh, fontWeight: 700, color: T.color.label.base }}>{rating.toFixed(1)}</span>
    </div>
  );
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
};

// ═══════════════════════════════════════════════════════════════════
// 7. FREE SHIPPING EYEBROW BANNER
// Primitives: TextBody (caption), Divider, custom shipping SVG icon
// ═══════════════════════════════════════════════════════════════════
const FreeShippingBanner = () => (
  <div style={{ width: 375, display: "flex", flexDirection: "column" }}>
    <div style={{ background: T.color.surface.base, display: "flex", justifyContent: "center", alignItems: "center", padding: "8px 0", gap: T.spacing[1000] }}>
      <Icon name="shipping" size={24} color={T.color.label.base} />
      <TextBody size="caption">FREE Shipping Over $35*</TextBody>
    </div>
    <div style={{ height: 2, background: T.color.border.base }} />
  </div>
);

// ═══════════════════════════════════════════════════════════════════
// 8. IN YOUR CART (Content + Composed)
// Primitives: TextHeading (section), ContentCard (subtle), TextBody (paragraph + bold),
//             Button (primary condensed), Image (small radius)
// ═══════════════════════════════════════════════════════════════════
const InYourCartContent = ({ subtotal = "$500.00", items = "5 items", imageCount = "1-2" }) => (
  <div style={{ display: "flex", gap: T.spacing[2000], alignItems: "center", width: "100%" }}>
    <div style={{ width: 140, display: "flex", flexDirection: "column", justifyContent: "space-between", alignSelf: "stretch" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: T.spacing[500] }}>
        <div style={{ fontFamily: T.font, fontSize: 16, lineHeight: "24px", fontWeight: 700, color: T.color.label.base, display: "flex", flexWrap: "wrap", gap: T.spacing[500] }}>
          <span>Subtotal:</span><span style={{ flex: 1 }}>{subtotal}</span>
        </div>
        <TextBody>{items}</TextBody>
      </div>
      <div style={{ paddingTop: 8 }}>
        <HBButton variation="primary" label="Check Out" condensed />
      </div>
    </div>
    <div style={{ flex: 1, display: "flex", justifyContent: "flex-end" }}>
      {imageCount === "3+" ? (
        <div style={{ display: "flex", gap: 4, height: 90 }}>
          <HBImage radius={T.radius.small} size={90} />
          <div style={{ display: "flex", flexDirection: "column", gap: 4, width: 43 }}>
            <HBImage radius={T.radius.small} size={43} />
            <HBImage radius={T.radius.small} size={43} />
          </div>
        </div>
      ) : (
        <HBImage radius={T.radius.small} size={96} />
      )}
    </div>
  </div>
);

const InYourCart = ({ itemCount = "1-2" }) => (
  <div style={{ width: 343, display: "flex", flexDirection: "column", gap: T.spacing[2000] }}>
    <TextHeading size="section">In Your Cart</TextHeading>
    <div style={{ background: T.color.surface.base, border: `1px solid ${T.color.border.base}`, borderRadius: T.radius.small, padding: T.spacing[3000] }}>
      <InYourCartContent subtotal="$500.00" items={itemCount === "3+" ? "5 items" : "2 items"} imageCount={itemCount} />
    </div>
  </div>
);

// ═══════════════════════════════════════════════════════════════════
// LIBRARY SHELL
// ═══════════════════════════════════════════════════════════════════
const SectionHeader = ({ title, subtitle, nodeId, primitives }) => (
  <div style={{ marginBottom: 24 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
      <h2 style={{ fontSize: 22, fontWeight: 700, margin: 0, fontFamily: T.font, color: T.color.label.base }}>{title}</h2>
      <span style={{ fontSize: 11, background: T.color.surface.primarySubtle, color: T.color.brand.primary, padding: "2px 8px", borderRadius: 9999, fontWeight: 600, fontFamily: T.font }}>{nodeId}</span>
    </div>
    <p style={{ fontSize: 13, color: T.color.label.baseSubtle, margin: 0, fontFamily: T.font, lineHeight: 1.5 }}>{subtitle}</p>
    {primitives && (
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 8 }}>
        {primitives.map((p, i) => (
          <span key={i} style={{ fontSize: 11, background: "#F0E8F5", color: "#5C1277", padding: "2px 8px", borderRadius: 4, fontFamily: T.font, fontWeight: 500 }}>{p}</span>
        ))}
      </div>
    )}
  </div>
);

const ComponentFrame = ({ children, bg = "#FFFFFF", label, maxWidth }) => (
  <div style={{ marginBottom: 24 }}>
    {label && <div style={{ fontSize: 11, fontWeight: 600, color: T.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8, fontFamily: T.font }}>{label}</div>}
    <div style={{ background: bg, borderRadius: 12, border: "1px solid #F0F0F0", padding: 24, display: "flex", justifyContent: "center", overflow: "auto", maxWidth: maxWidth }}>
      {children}
    </div>
  </div>
);

const SECTIONS = [
  { id: "pdp", label: "PDP Components" },
  { id: "reviews", label: "Reviews" },
  { id: "home", label: "Homescreen" },
];

export default function Batch8Library() {
  const [activeSection, setActiveSection] = useState("pdp");
  const [vizExpanded, setVizExpanded] = useState(false);
  const [reviewSize, setReviewSize] = useState("small");
  const [cartItems, setCartItems] = useState("1-2");

  return (
    <div style={{ fontFamily: T.font, background: "#FAFAFA", minHeight: "100vh", padding: 40, color: T.color.label.base }}>
      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        * { box-sizing: border-box; }
      `}</style>

      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: 40 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
            <span style={{ fontSize: 14, color: T.color.label.baseSubtle, fontFamily: T.font }}>Homebase App — Storefront</span>
            <span style={{ fontSize: 11, background: T.color.surface.primarySubtle, color: T.color.brand.primary, padding: "2px 8px", borderRadius: 9999, fontWeight: 600, fontFamily: T.font }}>Batch 8</span>
          </div>
          <h1 style={{ fontSize: 32, fontWeight: 700, lineHeight: 1.2, marginBottom: 8, fontFamily: T.font }}>Core Components — PDP, Reviews & Homescreen</h1>
          <p style={{ fontSize: 14, color: T.color.label.baseSubtle, lineHeight: 1.5, maxWidth: 700, fontFamily: T.font }}>
            Molecules composed from Homebase primitives. Covers Contact Info, Listing Title, Table List, Vizcon, Review Card, Reviews Header, Free Shipping Banner, and In Your Cart.
          </p>
        </div>

        {/* Section Nav */}
        <div style={{ display: "flex", gap: 8, marginBottom: 32 }}>
          {SECTIONS.map(s => (
            <button key={s.id} onClick={() => setActiveSection(s.id)} style={{
              padding: "8px 18px", borderRadius: 9999, border: "none", fontSize: 14, fontWeight: 500, fontFamily: T.font, cursor: "pointer",
              background: activeSection === s.id ? T.color.brand.primary : "#F0F0F0",
              color: activeSection === s.id ? "#FFFFFF" : T.color.label.base,
              transition: "all 0.15s ease",
            }}>{s.label}</button>
          ))}
        </div>

        {/* PDP SECTION */}
        {activeSection === "pdp" && (
          <div>
            {/* Contact Info */}
            <SectionHeader title="Contact Info" nodeId="12571:1823" subtitle="Help module for PDP. Stacks 1-4 CTA buttons with icons. Uses neutral subtle surface."
              primitives={["TextHeading (subsection)", "TextBody (paragraph)", "Button (secondary)", "Button (primary)", "Icon (phone)", "Icon (chat)"]} />
            <div style={{ display: "flex", gap: 24, flexWrap: "wrap", marginBottom: 48 }}>
              <ComponentFrame label="Default (2 buttons)">
                <ContactInfo />
              </ComponentFrame>
              <ComponentFrame label="Single CTA">
                <ContactInfo buttons={["primary"]} />
              </ComponentFrame>
            </div>

            {/* Listing Title */}
            <SectionHeader title="Listing Title" nodeId="12184:24555" subtitle="Product identity header. Title uses Subsection Title weight, brand name is a TextAction (underline link)."
              primitives={["TextHeading (subsection)", "TextBody (paragraph)", "TextAction (paragraph)"]} />
            <ComponentFrame label="Default" maxWidth={400}>
              <ListingTitle title="Kora 84'' Upholstered Sofa" brand="Mercury Row®" />
            </ComponentFrame>
            <div style={{ marginBottom: 48 }} />

            {/* Table List */}
            <SectionHeader title="Table List" nodeId="12593:81210" subtitle="Specs/dimensions display. Row base: split term (neutralSubtle bg) and details (white bg). 1-8 rows with bottom divider."
              primitives={["TextBody (paragraph)", "Divider (none inset)"]} />
            <div style={{ display: "flex", gap: 24, flexWrap: "wrap", marginBottom: 48 }}>
              <ComponentFrame label="Row (Base)">
                <TableListRow term="Width" details='60"' />
              </ComponentFrame>
              <ComponentFrame label="Composed (4 rows)">
                <TableList />
              </ComponentFrame>
            </div>

            {/* Vizcon */}
            <SectionHeader title="Vizcon" nodeId="8708:42377" subtitle="Visual configuration / At a Glance. Each row: 40×40 Image (no radius) + TextBody. See More/Less toggle at 4+ items. Base: 16011:25427."
              primitives={["TextHeading (subsection)", "Image (none radius, 40px)", "TextBody (paragraph)", "TextAction (paragraph)"]} />
            <div style={{ display: "flex", gap: 24, flexWrap: "wrap", alignItems: "flex-start", marginBottom: 48 }}>
              <ComponentFrame label="4 and Below (collapsed)">
                <Vizcon items={["Material: Oak veneer", "Dimensions: 60\" W × 32\" H", "Assembly: Required", "Color: Natural walnut"]} />
              </ComponentFrame>
              <ComponentFrame label="Above 4 (expandable)">
                <Vizcon />
              </ComponentFrame>
            </div>
          </div>
        )}

        {/* REVIEWS SECTION */}
        {activeSection === "reviews" && (
          <div>
            {/* Review Card */}
            <SectionHeader title="Review Card" nodeId="2676:321383" subtitle="Individual review. Stars + date row, TextReveal body, optional photo carousel (small gap, 8px radius images), customer info row, bottom divider."
              primitives={["ReviewStars (small, black)", "TextBody (paragraph)", "TextReveal", "Carousel (small)", "Image (medium radius)", "TextAction (paragraph)", "Divider"]} />
            <div style={{ display: "flex", gap: 24, flexWrap: "wrap", marginBottom: 48, alignItems: "flex-start" }}>
              <ComponentFrame label="With Photos">
                <ReviewCard />
              </ComponentFrame>
              <ComponentFrame label="Without Photos">
                <ReviewCard showPhotos={false} rating={5} date="01/20/2026" customer="Sarah" location="Portland, OR" text="Absolutely love this piece! The quality exceeded my expectations and it fits perfectly in our living room." />
              </ComponentFrame>
            </div>

            {/* Reviews Header */}
            <SectionHeader title="Reviews Header" nodeId="2531:318992" subtitle="Two sizes. Small: purple stars + rating + divider pill + review count link. Large: black stars (32px) + bold rating number."
              primitives={["ReviewStars (small, primary)", "ReviewStars (large, black)", "TextBody (paragraph)", "TextAction (paragraph)", "Divider (vertical pill)"]} />
            <div style={{ display: "flex", gap: 16, marginBottom: 16, fontFamily: T.font }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: T.color.label.baseSubtle }}>Size</span>
              {["small", "large"].map(s => (
                <button key={s} onClick={() => setReviewSize(s)} style={{
                  padding: "6px 14px", borderRadius: 9999, border: "none", fontSize: 13, fontWeight: 500, fontFamily: T.font, cursor: "pointer",
                  background: reviewSize === s ? T.color.brand.primary : "#F5F5F5",
                  color: reviewSize === s ? "#FFFFFF" : T.color.label.base,
                }}>{s.charAt(0).toUpperCase() + s.slice(1)}</button>
              ))}
            </div>
            <ComponentFrame label={reviewSize === "small" ? "Small (PDP inline)" : "Large (Reviews section header)"}>
              <ReviewsHeader size={reviewSize} rating={4.1} count={861} />
            </ComponentFrame>
            <div style={{ marginBottom: 48 }} />
          </div>
        )}

        {/* HOMESCREEN SECTION */}
        {activeSection === "home" && (
          <div>
            {/* Free Shipping Banner */}
            <SectionHeader title="Free Shipping Eyebrow Banner" nodeId="12314:14693" subtitle="Full-width eyebrow. Shipping icon + caption text, bottom divider (2px). White background, centered layout."
              primitives={["TextBody (caption)", "Divider", "Icon (shipping — custom accent vector)"]} />
            <ComponentFrame label="Default">
              <FreeShippingBanner />
            </ComponentFrame>
            <div style={{ marginBottom: 48 }} />

            {/* In Your Cart */}
            <SectionHeader title="In Your Cart" nodeId="15490:5675" subtitle="Cart summary card. SectionTitle heading, ContentCard (subtle) wrapper, condensed primary Button. Image layout switches at 3+ items. Content base: 15442:7893."
              primitives={["TextHeading (section)", "ContentCard (subtle, non-interactive)", "TextBody (paragraph + bold)", "Button (primary, condensed)", "Image (small radius)"]} />
            <div style={{ display: "flex", gap: 16, marginBottom: 16, fontFamily: T.font }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: T.color.label.baseSubtle }}>Items</span>
              {["1-2", "3+"].map(s => (
                <button key={s} onClick={() => setCartItems(s)} style={{
                  padding: "6px 14px", borderRadius: 9999, border: "none", fontSize: 13, fontWeight: 500, fontFamily: T.font, cursor: "pointer",
                  background: cartItems === s ? T.color.brand.primary : "#F5F5F5",
                  color: cartItems === s ? "#FFFFFF" : T.color.label.base,
                }}>{s} items</button>
              ))}
            </div>
            <ComponentFrame label={cartItems === "1-2" ? "1-2 Items (single image)" : "3+ Items (grid layout)"}>
              <InYourCart itemCount={cartItems} />
            </ComponentFrame>
            <div style={{ marginBottom: 48 }} />
          </div>
        )}

        {/* Specs Panel */}
        <div style={{ marginTop: 32 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16, fontFamily: T.font }}>Token Reference</h2>
          <div style={{ background: "#FFFFFF", borderRadius: 16, padding: 24, border: "1px solid #F0F0F0", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
            <div>
              <h3 style={{ fontSize: 13, fontWeight: 600, color: T.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 12, fontFamily: T.font }}>Typography Used</h3>
              <table style={{ fontSize: 14, lineHeight: "28px", width: "100%", fontFamily: T.font }}>
                <tbody>
                  <tr><td style={{ color: T.color.label.baseSubtle }}>Section Title</td><td style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>21.88px / 28.44px / 700</td></tr>
                  <tr><td style={{ color: T.color.label.baseSubtle }}>Subsection Title</td><td style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>17.5px / 24.5px / 700</td></tr>
                  <tr><td style={{ color: T.color.label.baseSubtle }}>Paragraph</td><td style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>16px / 24px / 400</td></tr>
                  <tr><td style={{ color: T.color.label.baseSubtle }}>Paragraph Bold</td><td style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>16px / 24px / 700</td></tr>
                  <tr><td style={{ color: T.color.label.baseSubtle }}>Caption</td><td style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>13px / 19.5px / 400</td></tr>
                  <tr><td style={{ color: T.color.label.baseSubtle }}>Page Title (rating)</td><td style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>27.126px / 32.55px / 700</td></tr>
                </tbody>
              </table>
            </div>
            <div>
              <h3 style={{ fontSize: 13, fontWeight: 600, color: T.color.label.disabled, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 12, fontFamily: T.font }}>Colors & Surfaces</h3>
              <table style={{ fontSize: 14, lineHeight: "28px", width: "100%", fontFamily: T.font }}>
                <tbody>
                  <tr><td style={{ color: T.color.label.baseSubtle }}>label.base</td><td style={{ fontWeight: 600 }}>#211E22</td></tr>
                  <tr><td style={{ color: T.color.label.baseSubtle }}>label.baseSubtle</td><td style={{ fontWeight: 600 }}>#4D4A4F</td></tr>
                  <tr><td style={{ color: T.color.label.baseSubtle }}>label.primary</td><td style={{ fontWeight: 600 }}>#7B189F</td></tr>
                  <tr><td style={{ color: T.color.label.baseSubtle }}>border.base</td><td style={{ fontWeight: 600 }}>#D1D1D6</td></tr>
                  <tr><td style={{ color: T.color.label.baseSubtle }}>surface.neutralSubtle</td><td style={{ fontWeight: 600 }}>#F5F5F5</td></tr>
                  <tr><td style={{ color: T.color.label.baseSubtle }}>Table row border</td><td style={{ fontWeight: 600 }}>#C1C3CD</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
