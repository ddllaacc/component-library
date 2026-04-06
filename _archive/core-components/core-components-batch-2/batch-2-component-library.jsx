import { useState } from "react";

// Homebase Core Components — Batch 2: Commerce Molecules
// Figma Source: jjLXa6QT9O4FD45VdekQwi (SF App Components Library)
// Primitives contract: component-contract.md

// Load Poppins (Sofia Pro fallback)
const fl = document.createElement("link");
fl.href = "https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap";
fl.rel = "stylesheet";
if (!document.querySelector('link[href*="Poppins"]')) document.head.appendChild(fl);

const F = "'Poppins', -apple-system, BlinkMacSystemFont, sans-serif";
const C = {
  base: "#211E22", subtle: "#4D4A4F", disabled: "#93939A", inverse: "#FFFFFF",
  primary: "#7B189F", primaryActive: "#5C1277", sale: "#990E35",
  negative: "#9B1000", positive: "#245728", warning: "#BD5500",
  border: "#D1D1D6", neutralSubtle: "#F5F5F5", surfacePrimarySubtle: "#F8F3FA",
  primarySubtle: "#E5D1EC", saleSubtle: "#F2D0D9", negativeSubtle: "#F8C4C4",
  positiveSubtle: "#B3DBB3", warningSubtle: "#FFC494",
  speedShipping: "#247139", speedShippingBg: "#EDF7EC",
  premiumShipping: "#7B189F", premiumShippingBg: "#F8F3FA",
};

// === ICON PATH DATA (from homebase-icons.js) ===
const ICONS = {
  heartUnfilled: { paths: [{ d: "M 11.94 20 C 11.81 20 11.69 19.95 11.6 19.86 L 4.21 12.2 C 3.42 11.27 3 10.12 3 8.95 C 3 6.22 5.16 4 7.83 4 C 9.54 4 11.09 4.93 11.94 6.4 C 12.8 4.93 14.35 4 16.05 4 C 18.71 4 20.88 6.22 20.88 8.95 C 20.88 10.12 20.46 11.27 19.69 12.17 L 12.28 19.85 C 12.19 19.95 12 20 11.94 20 Z", stroke: true }] },
  heartFilled: { paths: [{ d: "M 11.94 20 C 11.81 20 11.69 19.95 11.6 19.86 L 4.21 12.2 C 3.42 11.27 3 10.12 3 8.95 C 3 6.22 5.16 4 7.83 4 C 9.54 4 11.09 4.93 11.94 6.4 C 12.8 4.93 14.35 4 16.05 4 C 18.71 4 20.88 6.22 20.88 8.95 C 20.88 10.12 20.46 11.27 19.69 12.17 L 12.28 19.85 C 12.19 19.94 12.07 20 11.94 20 Z", fill: true, stroke: true }] },
  starFilled: { paths: [{ d: "M 10 9.5 L 12 3.5 L 14 9.5 L 20.5 9.5 L 15.5 13.5 L 17.5 20 L 12 16 L 6.5 20 L 8.5 13.5 L 3.5 9.5 L 10 9.5 Z", fill: true, stroke: true }] },
  starUnfilled: { paths: [{ d: "M 10 9.5 L 12 3.5 L 14 9.5 L 20.5 9.5 L 15.5 13.5 L 17.5 20 L 12 16 L 6.5 20 L 8.5 13.5 L 3.5 9.5 L 10 9.5 Z", stroke: true }] },
  arrowCTARightAndroidAndWeb: { paths: [{ d: "M 5 12 L 19 12", stroke: true }, { d: "M 14 7 L 19 12 L 14 17", stroke: true }] },
  image: { paths: [{ d: "M 4 4 L 4 20 L 20 20 L 20 4 L 4 4 Z", stroke: true }, { d: "M 4 20 L 10.5 12.5 L 14 15.5 L 17 14.5 L 20 18.5", stroke: true }, { d: "M 16.5 8.8 L 15.8 9.5 L 16.5 10.2 L 17.2 9.5 L 16.5 8.8 Z", fill: true, stroke: true }] },
};

const Icon = ({ name, size = 24, color = C.base, fillColor }) => {
  const icon = ICONS[name];
  if (!icon) return null;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {icon.paths.map((p, i) => (
        <path key={i} d={p.d}
          fill={p.fill ? (fillColor || color) : "none"}
          stroke={p.stroke ? color : "none"}
          strokeWidth={p.strokeWidth || 1.5}
          strokeLinecap="round" strokeLinejoin="round" />
      ))}
    </svg>
  );
};

// === PRIMITIVES USED BY MOLECULES ===

// Flag (Batch 1 primitive)
const Flag = ({ label = "Sale", variant = "sale", corner = "bl-tr" }) => {
  const bgs = { default: C.subtle, primary: C.primary, sale: C.sale, blur: "rgba(77,74,79,0.5)", custom: C.base };
  const radii = { "bl-tr": "0 4px 0 8px", "tl-tr": "4px 4px 0 0", "bl-br": "0 0 4px 4px" };
  return (
    <div style={{ display: "inline-flex", padding: 4, background: bgs[variant], borderRadius: radii[corner] || "0 4px 0 8px", fontFamily: F, fontSize: 13, lineHeight: "19.5px", color: C.inverse, ...(variant === "blur" ? { backdropFilter: "blur(5px)" } : {}) }}>
      {label}
    </div>
  );
};

// Infobadge (Batch 1 primitive)
const Infobadge = ({ label = "Label", variation = "primary", emphasis = "subtle" }) => {
  const subtle = { primary: { bg: C.primarySubtle, text: C.base }, neutral: { bg: C.border, text: C.base }, negative: { bg: C.negativeSubtle, text: C.base }, positive: { bg: C.positiveSubtle, text: C.base }, warning: { bg: C.warningSubtle, text: C.base }, sale: { bg: C.saleSubtle, text: C.base } };
  const prominent = { primary: { bg: C.primary, text: C.inverse }, neutral: { bg: C.subtle, text: C.inverse }, negative: { bg: C.negative, text: C.inverse }, positive: { bg: C.positive, text: C.inverse }, warning: { bg: C.warning, text: C.inverse }, sale: { bg: C.sale, text: C.inverse } };
  const s = emphasis === "prominent" ? prominent[variation] : subtle[variation];
  return (
    <div style={{ display: "inline-flex", padding: "2px 8px", borderRadius: 2, background: s.bg, fontFamily: F, fontSize: 13, lineHeight: "19.5px", color: s.text }}>
      {label}
    </div>
  );
};

// Review Stars (Batch 1 primitive)
const ReviewStars = ({ rating = 3.5, count = 125, size = 16, showCount = true }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) stars.push("full");
    else if (i === Math.ceil(rating) && rating % 1 !== 0) stars.push("half");
    else stars.push("empty");
  }
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, height: 24 }}>
      <div style={{ display: "flex", gap: 4, paddingBottom: 2 }}>
        {stars.map((fill, i) => (
          <svg key={i} width={size} height={size} viewBox="0 0 16 16" fill="none">
            {fill === "full" && <path d="M8 1.5l1.76 3.57 3.94.57-2.85 2.78.67 3.93L8 10.67l-3.52 1.68.67-3.93L2.3 5.64l3.94-.57L8 1.5z" fill={C.base} />}
            {fill === "empty" && <path d="M8 1.5l1.76 3.57 3.94.57-2.85 2.78.67 3.93L8 10.67l-3.52 1.68.67-3.93L2.3 5.64l3.94-.57L8 1.5z" stroke={C.base} strokeWidth="1" />}
            {fill === "half" && (
              <>
                <path d="M8 1.5l1.76 3.57 3.94.57-2.85 2.78.67 3.93L8 10.67l-3.52 1.68.67-3.93L2.3 5.64l3.94-.57L8 1.5z" stroke={C.base} strokeWidth="1" />
                <clipPath id={`hc${i}`}><rect x="0" y="0" width="8" height="16" /></clipPath>
                <path d="M8 1.5l1.76 3.57 3.94.57-2.85 2.78.67 3.93L8 10.67l-3.52 1.68.67-3.93L2.3 5.64l3.94-.57L8 1.5z" fill={C.base} clipPath={`url(#hc${i})`} />
              </>
            )}
          </svg>
        ))}
      </div>
      {showCount && <span style={{ fontFamily: F, fontSize: 13, lineHeight: "19.5px", color: C.base }}>{count}</span>}
    </div>
  );
};

// Favorite Button (Batch 1 primitive)
const FavoriteButton = ({ selected = false }) => (
  <div style={{ width: 32, height: 32, borderRadius: 50, background: "rgba(255,255,255,0.9)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
    <Icon name={selected ? "heartFilled" : "heartUnfilled"} size={24} color={C.primary} fillColor={selected ? C.primary : undefined} />
  </div>
);

// Text Heading (Batch 1 primitive)
const TextHeading = ({ text, size = "section", align = "left" }) => {
  const sizes = { page: { fontSize: 27.126, lineHeight: "32.55px", fontWeight: 700 }, section: { fontSize: 21.88, lineHeight: "28.44px", fontWeight: 700 }, subsection: { fontSize: 17.5, lineHeight: "24.5px", fontWeight: 700 } };
  return <div style={{ fontFamily: F, color: C.base, textAlign: align, ...sizes[size] }}>{text}</div>;
};

// Button (pre-batch primitive)
const HBButton = ({ label = "Label", variation = "secondary", size = "condensed", fullWidth = false }) => {
  const h = size === "condensed" ? 32 : 48;
  const isSecondary = variation === "secondary";
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: h, paddingLeft: 12, paddingRight: 12, width: fullWidth ? "100%" : "auto", background: isSecondary ? C.inverse : C.primary, border: isSecondary ? `1px solid ${C.primary}` : "none", borderRadius: 50, fontFamily: F, fontSize: 16, lineHeight: "24px", fontWeight: 400, color: isSecondary ? C.primary : C.inverse, cursor: "pointer", boxSizing: "border-box" }}>
      {label}
    </div>
  );
};

// === IMAGE PLACEHOLDER ===
const ImagePlaceholder = ({ width = "100%", height = 164, radius = 8 }) => (
  <div style={{ width, height, borderRadius: radius, background: "#E8E5E9", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", position: "relative" }}>
    <Icon name="image" size={32} color={C.disabled} />
  </div>
);

// === BEST VALUE STAMP (PNGs from Figma exports) ===
const STAMP_SMALL = "/mnt/user-data/uploads/Small.png";
const STAMP_LARGE_EN = "/mnt/user-data/uploads/Large_English.png";
const STAMP_LARGE_FR = "/mnt/user-data/uploads/Large_French.png";
const BestValueStamp = ({ size = "small", language = "en" }) => {
  const dim = size === "large" ? 70 : 32;
  const src = size === "large" ? (language === "fr" ? STAMP_LARGE_FR : STAMP_LARGE_EN) : STAMP_SMALL;
  return (
    <div style={{ padding: 8, overflow: "hidden" }}>
      <img src={src} alt="Wayfair Verified" width={dim} height={dim} style={{ display: "block" }} />
    </div>
  );
};

// === LISTING CARD IMAGE (subcomponent) ===
const ListingCardImage = ({ showFlag = true, showFavorite = true, showBestValue = false, flagLabel = "Sale", flagVariant = "sale", favoriteSelected = false, width = 164, height = 164 }) => (
  <div style={{ width, height, borderRadius: 8, overflow: "hidden", position: "relative", background: "#E8E5E9", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
    <Icon name="image" size={32} color={C.disabled} />
    {showBestValue && (
      <div style={{ position: "absolute", top: 0, left: 0 }}>
        <BestValueStamp size="small" />
      </div>
    )}
    {showFavorite && (
      <div style={{ position: "absolute", top: 8, right: 8 }}>
        <FavoriteButton selected={favoriteSelected} />
      </div>
    )}
    {showFlag && (
      <div style={{ position: "absolute", bottom: 0, left: 0 }}>
        <Flag label={flagLabel} variant={flagVariant} />
      </div>
    )}
  </div>
);

// === AVAILABLE CHOICES (subcomponent) ===
const AvailableChoices = ({ colors = 5, sizes = 3 }) => (
  <div style={{ fontFamily: F, fontSize: 13, lineHeight: "19.5px", color: C.subtle }}>
    {colors} Colors, {sizes} Sizes
  </div>
);

// === PRODUCT NAME (subcomponent) ===
const ProductName = ({ name = "Product Name", maxLines = 2 }) => (
  <div style={{ fontFamily: F, fontSize: 16, lineHeight: "24px", color: C.base, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: maxLines, WebkitBoxOrient: "vertical" }}>
    {name}
  </div>
);

// === MANUFACTURER NAME (subcomponent) ===
const ManufacturerName = ({ name = "Manufacturer Name" }) => (
  <div style={{ fontFamily: F, fontSize: 13, lineHeight: "19.5px", color: C.subtle }}>{name}</div>
);

// === SELECTED CHOICES (subcomponent) ===
const SelectedChoices = ({ values = ["Gray", "Queen", "Firm"] }) => (
  <div style={{ fontFamily: F, fontSize: 13, lineHeight: "19.5px", color: C.subtle, display: "flex", flexWrap: "wrap" }}>
    {values.map((v, i) => (
      <span key={i}>{v}{i < values.length - 1 ? <span style={{ paddingRight: 4 }}>,</span> : null}</span>
    ))}
  </div>
);

// === LISTING PRICING (subcomponent) ===
const ListingPricing = ({ price = "$999.99", previousPrice = "$1,299.99", isSale = false, prefix, suffix, perItem, bulkPricing = false, openBox, flashDeal }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "0 4px" }}>
      {prefix && <span style={{ fontFamily: F, fontSize: 17.5, lineHeight: "20px", fontWeight: 700, color: isSale ? C.sale : C.base }}>{prefix}</span>}
      <span style={{ fontFamily: F, fontSize: 17.5, lineHeight: "20px", fontWeight: 700, color: isSale ? C.sale : C.base }}>{price}</span>
      {suffix && <span style={{ fontFamily: F, fontSize: 17.5, lineHeight: "20px", fontWeight: 700, color: isSale ? C.sale : C.base }}>{suffix}</span>}
      {perItem && <span style={{ fontFamily: F, fontSize: 13, lineHeight: "19.5px", color: C.subtle }}>{perItem} per item</span>}
      {previousPrice && <span style={{ fontFamily: F, fontSize: 13, lineHeight: "19.5px", color: C.subtle, textDecoration: "line-through" }}>{previousPrice}</span>}
      {flashDeal && <Infobadge label={flashDeal} variation="sale" emphasis="prominent" />}
    </div>
    {bulkPricing && <span style={{ fontFamily: F, fontSize: 13, lineHeight: "19.5px", color: C.subtle }}>Up to 5% off with bulk pricing</span>}
    {openBox && <span style={{ fontFamily: F, fontSize: 13, lineHeight: "19.5px", color: C.sale }}>Open Box: {openBox}</span>}
  </div>
);

// === DELIVERY PROMISE (subcomponent) ===
const DeliveryPromise = ({ speed = false, premium = false, freeText, estArrival }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
      {premium && (
        <span style={{ background: C.premiumShippingBg, padding: "0 4px", fontFamily: F, fontSize: 13, lineHeight: "19.5px", fontWeight: 700, color: C.premiumShipping }}>FREE Full Service Delivery</span>
      )}
      {speed && (
        <span style={{ background: C.speedShippingBg, padding: "0 4px", fontFamily: F, fontSize: 13, lineHeight: "19.5px", fontWeight: 700, color: C.speedShipping }}>FREE Fast Delivery</span>
      )}
    </div>
    {freeText && <span style={{ fontFamily: F, fontSize: 13, lineHeight: "19.5px", color: C.base }}>{freeText}</span>}
    {estArrival && <span style={{ fontFamily: F, fontSize: 13, lineHeight: "19.5px", color: C.base }}>{estArrival}</span>}
  </div>
);

// === SPONSORED TEXT (subcomponent) ===
const SponsoredText = () => (
  <span style={{ fontFamily: F, fontSize: 13, lineHeight: "19.5px", color: C.subtle }}>Sponsored</span>
);

// === CURRENT ITEM BADGE (subcomponent) ===
const CurrentItemBadge = () => <Infobadge label="Current Item" variation="primary" emphasis="subtle" />;

// ====================================================================
// MOLECULE 1: LISTING CARD VERTICAL
// ====================================================================
const ListingCardVertical = ({ config = "browse", showFlag = true, showBestValue = false, showFavorite = true, showChoices = true, showSelectedChoices = false, showSponsored = false, showCurrentItem = false, showInventory = false, showATC = true, isSale = false, showDelivery = true, favoriteSelected = false }) => {
  const w = 164;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, width: w }}>
      <ListingCardImage width={w} height={w} showFlag={showFlag} showBestValue={showBestValue} showFavorite={showFavorite} flagLabel={isSale ? "Sale" : "New"} flagVariant={isSale ? "sale" : "primary"} favoriteSelected={favoriteSelected} />
      {config !== "none" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {showChoices && <AvailableChoices />}
          <ProductName />
          <ManufacturerName />
          {showSelectedChoices && <SelectedChoices />}
          <ListingPricing isSale={isSale} previousPrice={isSale ? "$1,299.99" : null} flashDeal={isSale ? "50% off" : null} />
          <ReviewStars />
          {showInventory && <Infobadge label="Out of Stock" variation="neutral" emphasis="subtle" />}
          {showDelivery && <DeliveryPromise speed={true} estArrival="Get it by Tue. Mar 14" />}
          {showSponsored && <SponsoredText />}
          {showCurrentItem && <CurrentItemBadge />}
          {showATC && <HBButton label="Add to Cart" variation="secondary" size="condensed" fullWidth />}
        </div>
      )}
    </div>
  );
};

// ====================================================================
// MOLECULE 2: LISTING CARD HORIZONTAL
// ====================================================================
const ListingCardHorizontal = ({ showSelectedChoices = true, showSponsored = true, showDelivery = true, showATC = true }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 6, width: 312 }}>
    <div style={{ display: "flex", gap: 8 }}>
      <div style={{ flex: "1 0 0", display: "flex", flexDirection: "column", gap: 6 }}>
        <ListingCardImage width="100%" height={164} showFlag showBestValue showFavorite />
        <AvailableChoices />
      </div>
      <div style={{ flex: "1 0 0", display: "flex", flexDirection: "column", gap: 6, minWidth: 0 }}>
        <ProductName />
        <ManufacturerName />
        {showSelectedChoices && <SelectedChoices />}
        <ListingPricing />
        <ReviewStars />
        {showDelivery && <DeliveryPromise speed estArrival="Get it by Tue. Mar 14" />}
        {showSponsored && <SponsoredText />}
        {showATC && <HBButton label="Add to Cart" variation="secondary" size="condensed" fullWidth />}
      </div>
    </div>
  </div>
);

// ====================================================================
// MOLECULE 3: LISTING BEST VALUE STAMP
// ====================================================================
const ListingBestValueStampDisplay = () => (
  <div style={{ display: "flex", gap: 32, alignItems: "flex-start" }}>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
      <BestValueStamp size="small" />
      <span style={{ fontFamily: F, fontSize: 11, color: C.disabled }}>Small / N/A (32px)</span>
    </div>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
      <BestValueStamp size="large" language="en" />
      <span style={{ fontFamily: F, fontSize: 11, color: C.disabled }}>Large / English (70px)</span>
    </div>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
      <BestValueStamp size="large" language="fr" />
      <span style={{ fontFamily: F, fontSize: 11, color: C.disabled }}>Large / French (70px)</span>
    </div>
  </div>
);

// ====================================================================
// MOLECULE 4: LISTING COLLECTION CTA
// ====================================================================
const ListingCollectionCTA = ({ location = "header" }) => {
  if (location === "header") return (
    <span style={{ fontFamily: F, fontSize: 16, lineHeight: "24px", color: C.primary, textDecoration: "underline", cursor: "pointer" }}>See all</span>
  );
  return <HBButton label="See all" variation="secondary" size="default" />;
};

// ====================================================================
// MOLECULE 5: CONDENSED GRID SET
// ====================================================================
const CondensedGridSet = ({ vAlignment = "top", showTitle = true }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: vAlignment === "top" ? 8 : 24, maxWidth: 396, padding: "0 16px" }}>
    {vAlignment === "top" && showTitle && <TextHeading text="Set Title" size="section" />}
    {vAlignment === "top" && (
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 2 }}>
          <TextHeading text="Title" size="section" />
          <Icon name="arrowCTARightAndroidAndWeb" size={24} color={C.base} />
        </div>
        <span style={{ fontFamily: F, fontSize: 16, lineHeight: "24px", color: C.base }}>Subtitle</span>
      </div>
    )}
    <div style={{ display: "flex", flexWrap: "wrap", gap: 2, borderRadius: 8, overflow: "hidden" }}>
      {[0, 1, 2, 3].map(i => (
        <div key={i} style={{ flex: "1 0 calc(50% - 1px)", minWidth: 100, aspectRatio: "1 / 1" }}>
          <ListingCardImage width="100%" height="100%" showFlag showFavorite showBestValue={false} />
        </div>
      ))}
    </div>
    {vAlignment === "bottom" && (
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 2 }}>
          <TextHeading text="Title" size="section" />
          <Icon name="arrowCTARightAndroidAndWeb" size={24} color={C.base} />
        </div>
        <span style={{ fontFamily: F, fontSize: 16, lineHeight: "24px", color: C.base }}>Subtitle</span>
      </div>
    )}
  </div>
);

// ====================================================================
// MOLECULE 6: LISTING COLLECTION GRID
// ====================================================================
const ListingCollectionGrid = ({ columns = 2, showCTA = true, ctaLocation = "header" }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 16, padding: "0 16px" }}>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <TextHeading text="Collection Title" size="section" />
      {showCTA && ctaLocation === "header" && <ListingCollectionCTA location="header" />}
    </div>
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${columns}, 1fr)`, gap: 12 }}>
      {[0, 1, 2, 3].map(i => (
        <ListingCardVertical key={i} config="browse" showFlag={i % 2 === 0} isSale={i % 2 === 0} showBestValue={i === 0} showDelivery={false} showATC={false} />
      ))}
    </div>
    {showCTA && ctaLocation === "footer" && (
      <div style={{ display: "flex", justifyContent: "center" }}>
        <ListingCollectionCTA location="footer" />
      </div>
    )}
  </div>
);

// ====================================================================
// MOLECULE 7: CTA OVERLAY (for Condensed Grid)
// ====================================================================
const CTAOverlay = () => (
  <div style={{ position: "relative", width: 180, height: 180, borderRadius: 8, overflow: "hidden", background: "#E8E5E9", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <Icon name="image" size={32} color={C.disabled} />
    <div style={{ position: "absolute", inset: 0, background: "rgba(33,30,34,0.5)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <span style={{ fontFamily: F, fontSize: 16, lineHeight: "24px", color: C.inverse, fontWeight: 700, textDecoration: "underline" }}>See all</span>
    </div>
  </div>
);

// ====================================================================
// SHARED LAYOUT HELPERS
// ====================================================================
const Section = ({ title, description, nodeId, children }) => (
  <div style={{ marginBottom: 56 }}>
    <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 4 }}>
      <h2 style={{ fontSize: 24, fontWeight: 700, fontFamily: F, color: C.base, margin: 0 }}>{title}</h2>
      {nodeId && <span style={{ fontSize: 11, color: C.disabled, fontFamily: F }}>node: {nodeId}</span>}
    </div>
    {description && <p style={{ fontSize: 13, lineHeight: "19.5px", color: C.subtle, fontFamily: F, marginTop: 4, marginBottom: 20, maxWidth: 700 }}>{description}</p>}
    <div style={{ marginTop: description ? 0 : 20 }}>{children}</div>
  </div>
);

const SubSection = ({ title, children }) => (
  <div style={{ marginBottom: 32 }}>
    <h3 style={{ fontSize: 14, fontWeight: 600, fontFamily: F, color: C.subtle, margin: "0 0 12px 0", textTransform: "uppercase", letterSpacing: "0.05em" }}>{title}</h3>
    {children}
  </div>
);

const Card = ({ children, bg = "#FFF", pad = 24 }) => (
  <div style={{ background: bg, borderRadius: 16, padding: pad, border: `1px solid ${C.border}22` }}>{children}</div>
);

// ====================================================================
// MAIN LIBRARY VIEW
// ====================================================================
export default function Batch2Library() {
  const [activeSection, setActiveSection] = useState("all");
  const sections = [
    { id: "all", label: "All" },
    { id: "listing-card", label: "Listing Card" },
    { id: "best-value", label: "Best Value Stamp" },
    { id: "condensed-grid", label: "Condensed Grid Set" },
    { id: "collection-cta", label: "Collection CTA" },
    { id: "collection-grid", label: "Collection Grid" },
  ];

  const show = (id) => activeSection === "all" || activeSection === id;

  return (
    <div style={{ fontFamily: F, background: "#FAFAFA", minHeight: "100vh", padding: 40, color: C.base }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: 40 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
            <span style={{ fontSize: 14, color: C.subtle }}>SF App Components Library</span>
            <span style={{ fontSize: 11, background: C.surfacePrimarySubtle, color: C.primary, padding: "2px 8px", borderRadius: 9999, fontWeight: 600 }}>Batch 2 — Commerce Molecules</span>
          </div>
          <h1 style={{ fontSize: 32, fontWeight: 700, lineHeight: 1.2, marginBottom: 8 }}>Core Components</h1>
          <p style={{ fontSize: 14, color: C.subtle, lineHeight: 1.5, maxWidth: 700 }}>
            Listing Cards, Collection Grids, and supporting commerce molecules composed from Homebase primitives. These are the building blocks of PLP, Homepage collections, and product browsing surfaces.
          </p>
        </div>

        {/* Nav */}
        <div style={{ display: "flex", gap: 8, marginBottom: 32, flexWrap: "wrap" }}>
          {sections.map(s => (
            <button key={s.id} onClick={() => setActiveSection(s.id)} style={{
              padding: "6px 14px", borderRadius: 9999, border: "none", fontSize: 13, fontWeight: 500, fontFamily: F, cursor: "pointer",
              background: activeSection === s.id ? C.primary : "#F0F0F0",
              color: activeSection === s.id ? "#FFF" : C.base,
              transition: "all 0.15s ease",
            }}>{s.label}</button>
          ))}
        </div>

        {/* === LISTING CARD VERTICAL === */}
        {show("listing-card") && (
          <Section title="Listing Card Vertical" nodeId="20608:63917" description="The primary commerce molecule. Stacks image, metadata, pricing, reviews, shipping, and ATC into a single card. Three config modes: Browse (standard PLP), Full (expanded with all subcomponents), None (slot-based composition).">
            <SubSection title="Config Variants">
              <Card>
                <div style={{ display: "flex", gap: 32, flexWrap: "wrap", alignItems: "flex-start" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "center" }}>
                    <ListingCardVertical config="browse" />
                    <span style={{ fontSize: 11, color: C.disabled, fontWeight: 600, textTransform: "uppercase" }}>Browse</span>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "center" }}>
                    <ListingCardVertical config="browse" isSale showBestValue showSelectedChoices showSponsored showCurrentItem showInventory favoriteSelected />
                    <span style={{ fontSize: 11, color: C.disabled, fontWeight: 600, textTransform: "uppercase" }}>Full</span>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "center" }}>
                    <ListingCardVertical config="none" />
                    <span style={{ fontSize: 11, color: C.disabled, fontWeight: 600, textTransform: "uppercase" }}>None (image only)</span>
                  </div>
                </div>
              </Card>
            </SubSection>

            <SubSection title="Subcomponents">
              <Card>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 24 }}>
                  <div><span style={{ fontSize: 11, fontWeight: 600, color: C.disabled, textTransform: "uppercase", letterSpacing: "0.05em" }}>Image</span><div style={{ marginTop: 8 }}><ListingCardImage width={164} height={164} /></div></div>
                  <div><span style={{ fontSize: 11, fontWeight: 600, color: C.disabled, textTransform: "uppercase", letterSpacing: "0.05em" }}>Available Choices</span><div style={{ marginTop: 8 }}><AvailableChoices /></div></div>
                  <div><span style={{ fontSize: 11, fontWeight: 600, color: C.disabled, textTransform: "uppercase", letterSpacing: "0.05em" }}>Product Name</span><div style={{ marginTop: 8 }}><ProductName name="Alwyn Home Tamara Upholstered Platform Bed" /></div></div>
                  <div><span style={{ fontSize: 11, fontWeight: 600, color: C.disabled, textTransform: "uppercase", letterSpacing: "0.05em" }}>Manufacturer Name</span><div style={{ marginTop: 8 }}><ManufacturerName name="Alwyn Home" /></div></div>
                  <div><span style={{ fontSize: 11, fontWeight: 600, color: C.disabled, textTransform: "uppercase", letterSpacing: "0.05em" }}>Selected Choices</span><div style={{ marginTop: 8 }}><SelectedChoices /></div></div>
                  <div><span style={{ fontSize: 11, fontWeight: 600, color: C.disabled, textTransform: "uppercase", letterSpacing: "0.05em" }}>Pricing (Default)</span><div style={{ marginTop: 8 }}><ListingPricing /></div></div>
                  <div><span style={{ fontSize: 11, fontWeight: 600, color: C.disabled, textTransform: "uppercase", letterSpacing: "0.05em" }}>Pricing (Sale + Flash)</span><div style={{ marginTop: 8 }}><ListingPricing isSale price="$649.99" previousPrice="$1,299.99" flashDeal="50% off" /></div></div>
                  <div><span style={{ fontSize: 11, fontWeight: 600, color: C.disabled, textTransform: "uppercase", letterSpacing: "0.05em" }}>Review Stars</span><div style={{ marginTop: 8 }}><ReviewStars rating={4.5} count={861} /></div></div>
                  <div><span style={{ fontSize: 11, fontWeight: 600, color: C.disabled, textTransform: "uppercase", letterSpacing: "0.05em" }}>Delivery Promise</span><div style={{ marginTop: 8 }}><DeliveryPromise speed premium estArrival="Get it by Tue. Mar 14" /></div></div>
                  <div><span style={{ fontSize: 11, fontWeight: 600, color: C.disabled, textTransform: "uppercase", letterSpacing: "0.05em" }}>Sponsored Text</span><div style={{ marginTop: 8 }}><SponsoredText /></div></div>
                  <div><span style={{ fontSize: 11, fontWeight: 600, color: C.disabled, textTransform: "uppercase", letterSpacing: "0.05em" }}>Current Item Badge</span><div style={{ marginTop: 8 }}><CurrentItemBadge /></div></div>
                  <div><span style={{ fontSize: 11, fontWeight: 600, color: C.disabled, textTransform: "uppercase", letterSpacing: "0.05em" }}>Add to Cart</span><div style={{ marginTop: 8 }}><HBButton label="Add to Cart" variation="secondary" size="condensed" /></div></div>
                </div>
              </Card>
            </SubSection>
          </Section>
        )}

        {/* === LISTING CARD HORIZONTAL === */}
        {show("listing-card") && (
          <Section title="Listing Card Horizontal" nodeId="30742:1760" description="Side-by-side layout with Zone A (image + choices) left and Zone B (metadata + pricing) right. 1:1 ratio splits evenly. Supports a Zone C slot below for supplemental content.">
            <Card>
              <div style={{ display: "flex", gap: 48, flexWrap: "wrap", alignItems: "flex-start" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "center" }}>
                  <ListingCardHorizontal />
                  <span style={{ fontSize: 11, color: C.disabled, fontWeight: 600, textTransform: "uppercase" }}>Browse (1:1)</span>
                </div>
              </div>
            </Card>
          </Section>
        )}

        {/* === BEST VALUE STAMP === */}
        {show("best-value") && (
          <Section title="Listing Best Value Stamp" nodeId="29878:104690" description="Verified badge overlaid on listing card images. Two sizes: Small (32px, icon-only) for PLP cards, Large (70px, with text) for PDP. Positioned top-left in the image container.">
            <Card>
              <ListingBestValueStampDisplay />
            </Card>
          </Section>
        )}

        {/* === CONDENSED GRID SET === */}
        {show("condensed-grid") && (
          <Section title="Condensed Grid Set" nodeId="28251:88386" description="A collection display showing 4 listing card images in a 2x2 grid with title + arrow CTA. Title can appear above (top) or below (bottom) the grid. Used for category discovery on Homepage.">
            <div style={{ display: "flex", gap: 32, flexWrap: "wrap" }}>
              <Card>
                <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "center" }}>
                  <CondensedGridSet vAlignment="top" />
                  <span style={{ fontSize: 11, color: C.disabled, fontWeight: 600, textTransform: "uppercase" }}>Title Top</span>
                </div>
              </Card>
              <Card>
                <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "center" }}>
                  <CondensedGridSet vAlignment="bottom" />
                  <span style={{ fontSize: 11, color: C.disabled, fontWeight: 600, textTransform: "uppercase" }}>Title Bottom</span>
                </div>
              </Card>
            </div>
          </Section>
        )}

        {/* === LISTING COLLECTION CTA === */}
        {show("collection-cta") && (
          <Section title="Listing Collection CTA" nodeId="21465:43926" description="Shared CTA used across collection components. Header variant is a text link ('See all'). Footer variant is a secondary outlined button. Default copy is 'See all', overridable.">
            <Card>
              <div style={{ display: "flex", gap: 48, alignItems: "center" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "center" }}>
                  <ListingCollectionCTA location="header" />
                  <span style={{ fontSize: 11, color: C.disabled, fontWeight: 600, textTransform: "uppercase" }}>Header</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "center" }}>
                  <ListingCollectionCTA location="footer" />
                  <span style={{ fontSize: 11, color: C.disabled, fontWeight: 600, textTransform: "uppercase" }}>Footer</span>
                </div>
              </div>
            </Card>

            <SubSection title="CTA Overlay (for Condensed Grid)">
              <Card>
                <CTAOverlay />
              </Card>
            </SubSection>
          </Section>
        )}

        {/* === LISTING COLLECTION GRID === */}
        {show("collection-grid") && (
          <Section title="Listing Collection Grid" nodeId="20659:164457" description="A 2-column product grid with section heading and CTA. Composes Listing Card Vertical instances with Collection CTA in header or footer position. Standard PLP/Homepage layout.">
            <Card pad={0}>
              <div style={{ padding: 24 }}>
                <ListingCollectionGrid ctaLocation="header" />
              </div>
            </Card>
          </Section>
        )}

        {/* === SPECS === */}
        {show("listing-card") && (
          <Section title="Listing Card Specs">
            <Card>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
                <div>
                  <h3 style={{ fontSize: 13, fontWeight: 600, color: C.disabled, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 12 }}>Vertical Layout</h3>
                  <table style={{ fontSize: 14, lineHeight: "28px", width: "100%" }}>
                    <tbody>
                      <tr><td style={{ color: C.subtle }}>Card Width</td><td style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>164px (flex in grid)</td></tr>
                      <tr><td style={{ color: C.subtle }}>Image Height</td><td style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>164px (1:1)</td></tr>
                      <tr><td style={{ color: C.subtle }}>Image Radius</td><td style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>8px (borderRadius.medium)</td></tr>
                      <tr><td style={{ color: C.subtle }}>Sub-block Gap</td><td style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>6px</td></tr>
                      <tr><td style={{ color: C.subtle }}>Product Name</td><td style={{ fontWeight: 600 }}>16px/24px Regular</td></tr>
                      <tr><td style={{ color: C.subtle }}>Manufacturer</td><td style={{ fontWeight: 600 }}>13px/19.5px Regular, baseSubtle</td></tr>
                      <tr><td style={{ color: C.subtle }}>Price</td><td style={{ fontWeight: 600 }}>17.5px/20px Bold</td></tr>
                      <tr><td style={{ color: C.subtle }}>ATC Button</td><td style={{ fontWeight: 600 }}>32px, secondary, 50px radius</td></tr>
                    </tbody>
                  </table>
                </div>
                <div>
                  <h3 style={{ fontSize: 13, fontWeight: 600, color: C.disabled, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 12 }}>Horizontal Layout</h3>
                  <table style={{ fontSize: 14, lineHeight: "28px", width: "100%" }}>
                    <tbody>
                      <tr><td style={{ color: C.subtle }}>Card Width</td><td style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>312px</td></tr>
                      <tr><td style={{ color: C.subtle }}>Zone A/B Split</td><td style={{ fontWeight: 600 }}>flex: 1 0 0 (50/50)</td></tr>
                      <tr><td style={{ color: C.subtle }}>Zone Gap</td><td style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>8px</td></tr>
                      <tr><td style={{ color: C.subtle }}>Zone A Contents</td><td style={{ fontWeight: 600 }}>Image + Choices</td></tr>
                      <tr><td style={{ color: C.subtle }}>Zone B Contents</td><td style={{ fontWeight: 600 }}>Name, Price, Stars, Ship, ATC</td></tr>
                      <tr><td style={{ color: C.subtle }}>Zone C (optional)</td><td style={{ fontWeight: 600 }}>Slot below zones A+B</td></tr>
                      <tr><td style={{ color: C.subtle }}>Ratio Options</td><td style={{ fontWeight: 600 }}>1:1, 1:2 (manual)</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </Card>
          </Section>
        )}

        {/* === PRIMITIVES COMPOSITION MAP === */}
        <Section title="Primitives Composition Map" description="Which Homebase primitives each molecule uses and how their props are locked down.">
          <Card>
            <div style={{ fontSize: 13, lineHeight: "22px", fontFamily: F }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ borderBottom: `1px solid ${C.border}`, textAlign: "left" }}>
                    <th style={{ padding: "8px 12px", fontSize: 11, fontWeight: 600, color: C.disabled, textTransform: "uppercase" }}>Molecule</th>
                    <th style={{ padding: "8px 12px", fontSize: 11, fontWeight: 600, color: C.disabled, textTransform: "uppercase" }}>Primitives Used</th>
                    <th style={{ padding: "8px 12px", fontSize: 11, fontWeight: 600, color: C.disabled, textTransform: "uppercase" }}>Locked Props</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: `1px solid ${C.border}33` }}>
                    <td style={{ padding: "8px 12px", fontWeight: 600 }}>Listing Card Image</td>
                    <td style={{ padding: "8px 12px", color: C.subtle }}>Image, Flag, Favorite Button</td>
                    <td style={{ padding: "8px 12px", color: C.subtle }}>Image.radius=medium (8px), Flag.corner=bl-tr, FavBtn positioned top-right</td>
                  </tr>
                  <tr style={{ borderBottom: `1px solid ${C.border}33` }}>
                    <td style={{ padding: "8px 12px", fontWeight: 600 }}>Listing Pricing</td>
                    <td style={{ padding: "8px 12px", color: C.subtle }}>Text Body, Infobadge</td>
                    <td style={{ padding: "8px 12px", color: C.subtle }}>Price=17.5px Bold, Previous=13px strikethrough, FlashDeal badge=Sale Prominent</td>
                  </tr>
                  <tr style={{ borderBottom: `1px solid ${C.border}33` }}>
                    <td style={{ padding: "8px 12px", fontWeight: 600 }}>Review Stars (in card)</td>
                    <td style={{ padding: "8px 12px", color: C.subtle }}>Review Stars</td>
                    <td style={{ padding: "8px 12px", color: C.subtle }}>size=Small (16px), interactive=false, color=Black, label=Caption</td>
                  </tr>
                  <tr style={{ borderBottom: `1px solid ${C.border}33` }}>
                    <td style={{ padding: "8px 12px", fontWeight: 600 }}>Add to Cart Button</td>
                    <td style={{ padding: "8px 12px", color: C.subtle }}>Button</td>
                    <td style={{ padding: "8px 12px", color: C.subtle }}>variation=secondary, size=condensed (32px), fullWidth, radius=50px</td>
                  </tr>
                  <tr style={{ borderBottom: `1px solid ${C.border}33` }}>
                    <td style={{ padding: "8px 12px", fontWeight: 600 }}>Delivery Promise</td>
                    <td style={{ padding: "8px 12px", color: C.subtle }}>Text Body (Bold 13px)</td>
                    <td style={{ padding: "8px 12px", color: C.subtle }}>Speed=green bg+text, Premium=purple bg+text, height=20px per badge</td>
                  </tr>
                  <tr style={{ borderBottom: `1px solid ${C.border}33` }}>
                    <td style={{ padding: "8px 12px", fontWeight: 600 }}>Current Item Badge</td>
                    <td style={{ padding: "8px 12px", color: C.subtle }}>Infobadge</td>
                    <td style={{ padding: "8px 12px", color: C.subtle }}>variation=primary, emphasis=subtle</td>
                  </tr>
                  <tr>
                    <td style={{ padding: "8px 12px", fontWeight: 600 }}>Collection CTA</td>
                    <td style={{ padding: "8px 12px", color: C.subtle }}>Text Action, Button</td>
                    <td style={{ padding: "8px 12px", color: C.subtle }}>Header=TextAction(primary, underline), Footer=Button(secondary, 48px)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Card>
        </Section>

      </div>
    </div>
  );
}
