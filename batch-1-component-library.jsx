import { useState } from "react";

// Load Poppins (Sofia Pro fallback)
const fl = document.createElement("link");
fl.href = "https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap";
fl.rel = "stylesheet";
if (!document.querySelector('link[href*="Poppins"]')) document.head.appendChild(fl);

const F = "'Poppins', sans-serif";
const C = {
  base: "#211E22", subtle: "#4D4A4F", disabled: "#93939A", inverse: "#FFFFFF",
  primary: "#7B189F", sale: "#990E35", negative: "#9B1000", positive: "#245728",
  warning: "#BD5500", border: "#D1D1D6", neutralSubtle: "#F5F5F5",
  primarySubtle: "#E5D1EC", saleSubtle: "#F2D0D9", negativeSubtle: "#F8C4C4",
  positiveSubtle: "#B3DBB3", warningSubtle: "#FFC494", neutralSubtleBg: "#D1D1D6",
  tertiaryActive: "#D1D1D6", tertiaryActiveBorder: "#363438",
  tertiaryBorder: "#4D4A4F", surfacePrimarySubtle: "#F8F3FA",
};

const Section = ({ title, version, children }) => (
  <div style={{ marginBottom: 48 }}>
    <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 20 }}>
      <h2 style={{ fontSize: 24, fontWeight: 700, fontFamily: F, color: C.base, margin: 0 }}>{title}</h2>
      <span style={{ fontSize: 12, color: C.disabled, fontFamily: F }}>{version}</span>
    </div>
    {children}
  </div>
);

const Grid = ({ cols = "auto", children, gap = 16 }) => (
  <div style={{ display: "flex", flexWrap: "wrap", gap, alignItems: "center" }}>{children}</div>
);

const Label = ({ children }) => (
  <div style={{ fontSize: 11, fontWeight: 600, color: C.disabled, textTransform: "uppercase", letterSpacing: "0.05em", fontFamily: F, marginBottom: 8 }}>{children}</div>
);

const Card = ({ children, dark = false }) => (
  <div style={{ background: dark ? C.base : "#FFF", borderRadius: 12, padding: 24, border: `1px solid ${C.border}22` }}>{children}</div>
);

// --- CHIP ---
const Chip = ({ label = "Label", state = "idle" }) => {
  const isDisabled = state === "disabled";
  const isActive = state === "active";
  const bg = isDisabled ? C.neutralSubtle : isActive ? C.tertiaryActive : "#FFF";
  const border = isDisabled ? C.disabled : isActive ? C.tertiaryActiveBorder : C.tertiaryBorder;
  const color = isDisabled ? C.disabled : C.base;
  return (
    <div style={{ display: "inline-flex", alignItems: "center", paddingLeft: 12, paddingRight: 2, paddingTop: 2, paddingBottom: 2, borderRadius: 100, border: `1px solid ${border}`, background: bg, fontFamily: F, fontSize: 16, lineHeight: "24px", color, gap: 0 }}>
      <span>{label}</span>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M8 8l8 8M16 8l-8 8" stroke={color} strokeWidth="1.5" strokeLinecap="round"/></svg>
    </div>
  );
};

// --- FLAG ---
const Flag = ({ label = "Label", variant = "default", corner = "tr" }) => {
  const bgs = { default: C.subtle, primary: C.primary, sale: C.sale, blur: "rgba(77,74,79,0.5)", custom: C.base };
  const radii = { tr: "0 4px 0 0", tl: "4px 0 0 0", br: "0 0 4px 0", bl: "0 0 0 4px" };
  return (
    <div style={{
      display: "inline-flex", padding: 4, background: bgs[variant], borderRadius: radii[corner],
      fontFamily: F, fontSize: 13, lineHeight: "19.5px", color: C.inverse,
      ...(variant === "blur" ? { backdropFilter: "blur(5px)", WebkitBackdropFilter: "blur(5px)" } : {}),
    }}>{label}</div>
  );
};

// --- REVIEW STARS ---
const Star = ({ filled = "full", size = 16, color = C.base }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    {filled === "full" && <path d="M8 1.5l1.76 3.57 3.94.57-2.85 2.78.67 3.93L8 10.67l-3.52 1.68.67-3.93L2.3 5.64l3.94-.57L8 1.5z" fill={color}/>}
    {filled === "empty" && <path d="M8 1.5l1.76 3.57 3.94.57-2.85 2.78.67 3.93L8 10.67l-3.52 1.68.67-3.93L2.3 5.64l3.94-.57L8 1.5z" stroke={color} strokeWidth="1" fill="none"/>}
    {filled === "half" && (
      <>
        <path d="M8 1.5l1.76 3.57 3.94.57-2.85 2.78.67 3.93L8 10.67l-3.52 1.68.67-3.93L2.3 5.64l3.94-.57L8 1.5z" stroke={color} strokeWidth="1" fill="none"/>
        <clipPath id={`half-${size}`}><rect x="0" y="0" width="8" height="16"/></clipPath>
        <path d="M8 1.5l1.76 3.57 3.94.57-2.85 2.78.67 3.93L8 10.67l-3.52 1.68.67-3.93L2.3 5.64l3.94-.57L8 1.5z" fill={color} clipPath={`url(#half-${size})`}/>
      </>
    )}
  </svg>
);

const ReviewStars = ({ rating = 3.5, size = 16, color = C.base, showCount = true, count = "121" }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
    <div style={{ display: "flex", gap: 4, paddingBottom: 2 }}>
      {[1,2,3,4,5].map(i => (
        <Star key={i} size={size} color={color} filled={i <= Math.floor(rating) ? "full" : i === Math.ceil(rating) && rating % 1 !== 0 ? "half" : "empty"} />
      ))}
    </div>
    {showCount && <span style={{ fontFamily: F, fontSize: size > 20 ? 27.126 : 16, fontWeight: size > 20 ? 700 : 400, lineHeight: size > 20 ? "32.55px" : "24px", color: C.base }}>{count}</span>}
  </div>
);

// --- INFOBADGE ---
const Infobadge = ({ label = "Label", variation = "primary", emphasis = "subtle" }) => {
  const subtleBgs = { primary: C.primarySubtle, neutral: C.neutralSubtleBg, negative: C.negativeSubtle, positive: C.positiveSubtle, warning: C.warningSubtle, sale: C.saleSubtle };
  const promBgs = { primary: C.primary, neutral: C.subtle, negative: C.negative, positive: C.positive, warning: C.warning, sale: C.sale };
  const isSubtle = emphasis === "subtle";
  return (
    <div style={{
      display: "inline-flex", padding: "2px 8px", borderRadius: 2,
      background: isSubtle ? subtleBgs[variation] : promBgs[variation],
      fontFamily: F, fontSize: 13, lineHeight: "19.5px",
      color: isSubtle ? C.base : C.inverse,
    }}>{label}</div>
  );
};

// --- TEXT HEADING ---
const TextHeading = ({ text = "Heading", size = "page", align = "left" }) => {
  const sizes = { page: { fs: 27.126, lh: "32.55px" }, section: { fs: 21.88, lh: "28.44px" }, subsection: { fs: 17.5, lh: "24.5px" } };
  const s = sizes[size];
  return <div style={{ fontFamily: F, fontSize: s.fs, lineHeight: s.lh, fontWeight: 700, color: C.base, textAlign: align }}>{text}</div>;
};

// --- TEXT BODY ---
const TextBody = ({ text = "Text", size = "paragraph", color = "label", style = "regular", align = "left" }) => {
  const colors = { label: C.base, muted: C.subtle, sale: C.sale, error: C.negative, success: C.positive, white: C.inverse, primary: C.primary, disabled: C.disabled };
  const fs = size === "caption" ? 13 : 16;
  const lh = size === "caption" ? "19.5px" : "24px";
  const fw = style === "bold" ? 700 : 400;
  const fi = style === "italic" ? "italic" : "normal";
  return <div style={{ fontFamily: F, fontSize: fs, lineHeight: lh, fontWeight: fw, fontStyle: fi, color: colors[color], textAlign: align }}>{text}</div>;
};

// --- FAVORITE BUTTON ---
const HEART_PATH = "M 11.94 20 C 11.81 20 11.69 19.95 11.6 19.86 L 4.21 12.2 C 3.42 11.27 3 10.12 3 8.95 C 3 6.22 5.16 4 7.83 4 C 9.54 4 11.09 4.93 11.94 6.4 C 12.8 4.93 14.35 4 16.05 4 C 18.71 4 20.88 6.22 20.88 8.95 C 20.88 10.12 20.46 11.27 19.69 12.17 L 12.28 19.85 C 12.19 19.94 12.07 20 11.94 20 Z";

const FavoriteButton = ({ selected = false }) => (
  <div style={{ width: 32, height: 32, borderRadius: 50, background: "rgba(255,255,255,0.9)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d={HEART_PATH} stroke={C.primary} strokeWidth="1.5" fill={selected ? C.primary : "none"} />
    </svg>
  </div>
);

// --- MAIN LIBRARY VIEW ---
export default function Batch1Library() {
  return (
    <div style={{ fontFamily: F, background: "#FAFAFA", minHeight: "100vh", padding: 40, color: C.base }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <div style={{ marginBottom: 40 }}>
          <span style={{ fontSize: 12, color: C.disabled, fontFamily: F }}>Homebase App Components — Batch 1</span>
          <h1 style={{ fontSize: 32, fontWeight: 700, fontFamily: F, margin: "8px 0 4px" }}>Core Display Components</h1>
          <p style={{ fontSize: 14, color: C.subtle, fontFamily: F }}>Chip, Flag, Review Stars, Infobadge, Text Heading, Text Body, Favorite Button</p>
        </div>

        {/* CHIP */}
        <Section title="Chip" version="v2.0.0">
          <Card>
            <Label>States</Label>
            <Grid>
              {["idle", "active", "disabled"].map(s => (
                <div key={s} style={{ textAlign: "center" }}>
                  <Chip label="Sectionals" state={s} />
                  <div style={{ fontSize: 11, color: C.disabled, fontFamily: F, marginTop: 8, textTransform: "capitalize" }}>{s}</div>
                </div>
              ))}
            </Grid>
          </Card>
        </Section>

        {/* FLAG */}
        <Section title="Flag" version="v2.1.0">
          <Card>
            <Label>Styles</Label>
            <Grid>
              {[["default","Default"],["primary","Primary"],["sale","Sale"],["blur","Blur (iOS)"],["custom","Custom"]].map(([v,l]) => (
                <div key={v} style={{ textAlign: "center" }}>
                  <Flag label="5 Days of Deals" variant={v} />
                  <div style={{ fontSize: 11, color: C.disabled, fontFamily: F, marginTop: 8 }}>{l}</div>
                </div>
              ))}
            </Grid>
            <div style={{ marginTop: 24 }}>
              <Label>Corner Rounding</Label>
              <Grid>
                {[["tr","Top Right"],["tl","Top Left"],["br","Bottom Right"],["bl","Bottom Left"]].map(([c,l]) => (
                  <div key={c} style={{ textAlign: "center" }}>
                    <Flag label="Sale" variant="sale" corner={c} />
                    <div style={{ fontSize: 11, color: C.disabled, fontFamily: F, marginTop: 8 }}>{l}</div>
                  </div>
                ))}
              </Grid>
            </div>
          </Card>
        </Section>

        {/* REVIEW STARS */}
        <Section title="Review Stars" version="v2.1.0">
          <Card>
            <Label>Small — Non-Interactive (Black)</Label>
            <Grid>
              <ReviewStars rating={4.5} size={16} color={C.base} count="861" />
              <ReviewStars rating={3.5} size={16} color={C.base} count="121" />
              <ReviewStars rating={5} size={16} color={C.base} count="2,076" />
            </Grid>
            <div style={{ marginTop: 24 }}>
              <Label>Small — Interactive (Primary)</Label>
              <Grid>
                <ReviewStars rating={4.5} size={16} color={C.primary} count="861" />
                <ReviewStars rating={3} size={16} color={C.primary} count="42" />
              </Grid>
            </div>
            <div style={{ marginTop: 24 }}>
              <Label>Large — Non-Interactive</Label>
              <ReviewStars rating={3.5} size={32} color={C.base} count="4.1" />
            </div>
            <div style={{ marginTop: 24 }}>
              <Label>Large — Interactive (Primary)</Label>
              <ReviewStars rating={3.5} size={32} color={C.primary} count="4.1" />
            </div>
          </Card>
        </Section>

        {/* INFOBADGE */}
        <Section title="Infobadge" version="v2.0.0">
          <Card>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
              <div>
                <Label>Subtle</Label>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {[["primary","Primary"],["neutral","Neutral"],["negative","Negative"],["positive","Positive"],["warning","Warning"],["sale","Sale"]].map(([v,l]) => (
                    <div key={v} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <Infobadge label={l} variation={v} emphasis="subtle" />
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <Label>Prominent</Label>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {[["primary","Primary"],["neutral","Neutral"],["negative","Negative"],["positive","Positive"],["warning","Warning"],["sale","Sale"]].map(([v,l]) => (
                    <div key={v} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <Infobadge label={l} variation={v} emphasis="prominent" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </Section>

        {/* TEXT HEADING */}
        <Section title="Text Heading" version="v1.3.0">
          <Card>
            <Label>Sizes</Label>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div>
                <TextHeading text="Page Title" size="page" />
                <span style={{ fontSize: 11, color: C.disabled, fontFamily: F }}>27.126px / 32.55px — Bold</span>
              </div>
              <div>
                <TextHeading text="Section Title" size="section" />
                <span style={{ fontSize: 11, color: C.disabled, fontFamily: F }}>21.88px / 28.44px — Bold</span>
              </div>
              <div>
                <TextHeading text="Subsection Title" size="subsection" />
                <span style={{ fontSize: 11, color: C.disabled, fontFamily: F }}>17.5px / 24.5px — Bold</span>
              </div>
            </div>
          </Card>
        </Section>

        {/* TEXT BODY */}
        <Section title="Text Body" version="v1.3.0">
          <Card>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
              <div>
                <Label>Paragraph (16px) — Colors</Label>
                <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  {[["label","Label"],["muted","Muted"],["sale","Sale"],["error","Error"],["success","Success"],["primary","Primary"],["disabled","Disabled"]].map(([c,l]) => (
                    <TextBody key={c} text={l} color={c} />
                  ))}
                </div>
              </div>
              <div>
                <Label>Caption (13px) — Colors</Label>
                <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  {[["label","Label"],["muted","Muted"],["sale","Sale"],["error","Error"],["success","Success"],["primary","Primary"],["disabled","Disabled"]].map(([c,l]) => (
                    <TextBody key={c} text={l} size="caption" color={c} />
                  ))}
                </div>
              </div>
            </div>
            <div style={{ marginTop: 24 }}>
              <Label>Font Styles (Paragraph)</Label>
              <Grid>
                <TextBody text="Regular" style="regular" />
                <TextBody text="Bold" style="bold" />
                <TextBody text="Italic" style="italic" />
              </Grid>
            </div>
            <div style={{ marginTop: 16, padding: 16, background: C.base, borderRadius: 8 }}>
              <Label><span style={{ color: C.disabled }}>White on Dark</span></Label>
              <Grid>
                <TextBody text="White Regular" color="white" />
                <TextBody text="White Bold" color="white" style="bold" />
              </Grid>
            </div>
          </Card>
        </Section>

        {/* FAVORITE BUTTON */}
        <Section title="Favorite Button" version="v1.0.0">
          <Card>
            <Label>States</Label>
            <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ background: C.neutralSubtle, borderRadius: 8, padding: 16, display: "flex", justifyContent: "center" }}>
                  <FavoriteButton selected={false} />
                </div>
                <div style={{ fontSize: 11, color: C.disabled, fontFamily: F, marginTop: 8 }}>Unselected</div>
              </div>
              <div style={{ textAlign: "center" }}>
                <div style={{ background: C.neutralSubtle, borderRadius: 8, padding: 16, display: "flex", justifyContent: "center" }}>
                  <FavoriteButton selected={true} />
                </div>
                <div style={{ fontSize: 11, color: C.disabled, fontFamily: F, marginTop: 8 }}>Selected</div>
              </div>
            </div>
            <div style={{ marginTop: 16, fontSize: 13, color: C.subtle, fontFamily: F }}>
              32×32px visible, 48×48px tap target. Semi-transparent white background (90% opacity) for image overlay use.
            </div>
          </Card>
        </Section>

      </div>
    </div>
  );
}
