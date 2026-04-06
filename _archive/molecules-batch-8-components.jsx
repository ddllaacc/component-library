import { useState } from "react";

// ═══════════════════════════════════════════════════════════════════
// Homebase Molecules — Batch 8
// PDP: Contact Info, Listing Title, Table List, Vizcon
// Reviews: Review Card, Reviews Header
// Homescreen: Free Shipping Eyebrow Banner, In Your Cart
// Source: SF App Components (jjLXa6QT9O4FD45VdekQwi)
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
  },
};

// ─── Icon SVG Paths ──────────────────────────────────────────────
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
      <HBImage radius={0} size={40} />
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
