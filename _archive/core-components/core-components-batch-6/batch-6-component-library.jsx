import { useState, useEffect } from "react";

// Homebase Batch 6 — Cart & Checkout Components
// Basket Pricing, Basket Card, Saved Basket Card, Order Summary
// Source: Figma jjLXa6QT9O4FD45VdekQwi

const fontLink = document.createElement("link");
fontLink.href = "https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap";
fontLink.rel = "stylesheet";
if (!document.querySelector('link[href*="Poppins"]')) document.head.appendChild(fontLink);

const T = {
  color: {
    brand: { primary: "#7B189F", hover: "#893CAA", active: "#5C1277" },
    sale: { primary: "#990E35", subtle: "#F2D0D9" },
    label: { base: "#211E22", baseSubtle: "#4D4A4F", inverse: "#FFFFFF", primary: "#7B189F", disabled: "#93939A", sale: "#990E35", positive: "#245728", speedShipping: "#247139", premiumShipping: "#7B189F" },
    bg: { base: "#FFFFFF", neutralSubtle: "#F5F5F5", primarySubtle: "#E5D1EC", saleSubtle: "#F2D0D9", speedShipping: "#EDF7EC", premiumShipping: "#F8F3FA", sale: "#990E35", disabled: "#93939A", neutral: "#D1D1D6" },
    border: { base: "#D1D1D6", primary: "#7B189F", secondarySubtle: "#777279" },
  },
  font: "'Poppins', -apple-system, BlinkMacSystemFont, sans-serif",
  type: { subsectionTitle: { size: 17.5, lh: "24.5px", weight: 700 }, priceSmall: { size: 21.9, lh: "21.9px", weight: 600 }, paragraph: { size: 16, lh: "24px" }, caption: { size: 13, lh: "19.5px" } },
};

const ICONS = {
  decrease: [{ d: "M 19.5 12 L 7.5 12", stroke: true }],
  increase: [{ d: "M 18 12 L 6 12", stroke: true }, { d: "M 12 18 L 12 6", stroke: true }],
  information: [{ d: "M 21 12 C 21 16.97 16.97 21 12 21 C 7.03 21 3 16.97 3 12 C 3 7.03 7.03 3 12 3 C 16.97 3 21 7.03 21 12 Z", stroke: true }, { d: "M 12 11.54 L 12 15.54", stroke: true }, { d: "M 12 8.5 L 12 8.5", stroke: true }],
  tag: [{ d: "M 11.77 4.22 L 4.23 4 L 4 11.54 L 12.2 20.24 L 19.96 12.93 L 11.77 4.22 Z", stroke: true }, { d: "M 9.48 9.23 C 9.48 9.51 9.26 9.73 8.98 9.73 C 8.7 9.73 8.48 9.51 8.48 9.23 C 8.48 8.95 8.7 8.73 8.98 8.73 C 9.26 8.73 9.48 8.95 9.48 9.23 Z", fill: true, stroke: true }],
  protection: [{ d: "M 12 3 L 4 6.5 L 4 11.5 C 4 16.3 7.4 20.7 12 22 C 16.6 20.7 20 16.3 20 11.5 L 20 6.5 L 12 3 Z", stroke: true }],
};

const Icon = ({ name, size = 24, color = "#211E22" }) => {
  const paths = ICONS[name]; if (!paths) return null;
  return (<svg width={size} height={size} viewBox="0 0 24 24" fill="none">{paths.map((p, i) => (<path key={i} d={p.d} stroke={p.stroke !== false ? color : "none"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill={p.fill ? color : "none"} />))}</svg>);
};

const Infobadge = ({ label, variation = "Primary", emphasis = "Subtle" }) => {
  const bgMap = { "Primary-Subtle": T.color.bg.primarySubtle, "Primary-Prominent": T.color.brand.primary, "Sale-Subtle": T.color.bg.saleSubtle, "Sale-Prominent": T.color.bg.sale, "Neutral-Subtle": T.color.bg.neutral, "Positive-Subtle": "#B3DBB3" };
  return (<span style={{ display: "inline-flex", padding: "2px 8px", borderRadius: 2, background: bgMap[`${variation}-${emphasis}`] || T.color.bg.primarySubtle, fontFamily: T.font, fontSize: 13, lineHeight: "19.5px", color: emphasis === "Prominent" ? "#FFF" : T.color.label.base }}>{label}</span>);
};

const ReviewStars = ({ rating = 3.5, count = 99, size = 16 }) => {
  const stars = []; for (let i = 1; i <= 5; i++) {
    const f = i <= Math.floor(rating) ? "full" : (i === Math.ceil(rating) && rating % 1 >= 0.25) ? "half" : "empty";
    stars.push(<svg key={i} width={size} height={size} viewBox="0 0 24 24" fill="none">
      {f === "full" && <path d="M 10 9.5 L 12 3.5 L 14 9.5 L 20.5 9.5 L 15.5 13.5 L 17.5 20 L 12 16 L 6.5 20 L 8.5 13.5 L 3.5 9.5 Z" fill={T.color.brand.primary} stroke={T.color.brand.primary} strokeWidth="1.5" strokeLinejoin="round" />}
      {f === "half" && <><path d="M 10 9.5 L 12 3.5 L 14 9.5 L 20.5 9.5 L 15.5 13.5 L 17.5 20 L 12 16 L 6.5 20 L 8.5 13.5 L 3.5 9.5 Z" fill="none" stroke={T.color.brand.primary} strokeWidth="1.5" strokeLinejoin="round" /><defs><clipPath id={`h${i}`}><rect x="0" y="0" width="12" height="24" /></clipPath></defs><path d="M 10 9.5 L 12 3.5 L 14 9.5 L 20.5 9.5 L 15.5 13.5 L 17.5 20 L 12 16 L 6.5 20 L 8.5 13.5 L 3.5 9.5 Z" fill={T.color.brand.primary} clipPath={`url(#h${i})`} /></>}
      {f === "empty" && <path d="M 10 9.5 L 12 3.5 L 14 9.5 L 20.5 9.5 L 15.5 13.5 L 17.5 20 L 12 16 L 6.5 20 L 8.5 13.5 L 3.5 9.5 Z" fill="none" stroke={T.color.brand.primary} strokeWidth="1.5" strokeLinejoin="round" />}
    </svg>);
  }
  return (<div style={{ display: "flex", alignItems: "center", gap: 8 }}><div style={{ display: "flex", gap: 4 }}>{stars}</div><span style={{ fontFamily: T.font, fontSize: 16, color: T.color.label.base }}>{rating}</span>{count > 0 && <><span style={{ color: "#C1C3CD" }}>|</span><span style={{ fontFamily: T.font, fontSize: 16, color: T.color.label.base, textDecoration: "underline" }}>{count} Reviews</span></>}</div>);
};

const TextAction = ({ text, size = "caption", color = "primary" }) => (<span style={{ fontFamily: T.font, fontSize: size === "caption" ? 13 : 16, lineHeight: size === "caption" ? "19.5px" : "24px", color: color === "primary" ? T.color.label.primary : T.color.label.base, textDecoration: "underline", cursor: "pointer" }}>{text}</span>);

const NumericStepper = ({ value = 1, state = "idle" }) => {
  const [val, setVal] = useState(value);
  const bc = T.color.border.secondarySubtle;
  const btn = (side) => ({ width: 48, height: 32, display: "flex", alignItems: "center", justifyContent: "center", background: "#FFF", border: `1.5px solid ${bc}`, borderRadius: side === "left" ? "50px 0 0 50px" : "0 50px 50px 0", cursor: "pointer" });
  return (<div style={{ display: "flex" }}><div style={btn("left")} onClick={() => setVal(Math.max(0, val - 1))}><Icon name="decrease" size={24} /></div><div style={{ width: 48, height: 32, display: "flex", alignItems: "center", justifyContent: "center", background: "#FFF", borderTop: `1.5px solid ${bc}`, borderBottom: `1.5px solid ${bc}`, fontFamily: T.font, fontSize: 16 }}>{val}</div><div style={btn("right")} onClick={() => setVal(val + 1)}><Icon name="increase" size={24} /></div></div>);
};

const CustomerPrice = ({ amount = "9,999.99", showProBadge = false }) => (<div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>{showProBadge && <div style={{ width: 17, height: 21, background: T.color.brand.primary, borderRadius: "2px 2px 2px 8px", display: "flex", alignItems: "center", justifyContent: "center" }}><span style={{ color: "#FFF", fontSize: 9, fontWeight: 700, fontFamily: T.font }}>PRO</span></div>}<span style={{ fontFamily: T.font, fontSize: 21.9, lineHeight: "21.9px", fontWeight: 600, color: T.color.label.base }}>$</span><span style={{ fontFamily: T.font, fontSize: 21.9, lineHeight: "21.9px", fontWeight: 600, color: T.color.label.base }}>{amount}</span></div>);
const StrikethroughPrice = ({ amount = "9,999.99" }) => (<span style={{ fontFamily: T.font, fontSize: 16, lineHeight: "16px", color: T.color.label.baseSubtle, textDecoration: "line-through" }}>${amount}</span>);
const PricePerItem = ({ amount = "999.99" }) => (<span style={{ fontFamily: T.font, fontSize: 16, lineHeight: "24px", color: T.color.label.baseSubtle }}>${amount} per item</span>);
const PromoCode = ({ amount = "9,999.99" }) => (<span style={{ fontFamily: T.font, fontSize: 13, lineHeight: "19.5px", color: T.color.label.baseSubtle }}>Promo code: -${amount}</span>);
const QuoteDiscount = ({ quoteId = "12345678", amount = "99.99" }) => (<span style={{ fontFamily: T.font, fontSize: 13, lineHeight: "19.5px", color: T.color.label.baseSubtle }}>Quote #{quoteId}: -${amount}</span>);
const EmployeeDiscount = ({ amount = "99.99" }) => (<span style={{ fontFamily: T.font, fontSize: 13, lineHeight: "19.5px", color: T.color.label.baseSubtle }}>Employee Discount: -${amount}</span>);
const FlashDealsBadge = ({ time = "00:00:00" }) => (<Infobadge label={`Flash Deal - Ends in ${time}`} variation="Sale" emphasis="Prominent" />);

const BasketPricing = ({ customerPrice = "9,999.99", showProBadge = false, showStrikethrough = true, strikethroughPrice = "9,999.99", showPricePerItem = true, perItemPrice = "999.99", showFlashDeal = false, showPromoBadge = true, showBulkSavings = true, showPromoCode = true, promoCodeAmount = "9,999.99", showQuoteDiscount = false, showEmployeeDiscount = false }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 4, alignItems: "baseline" }}><CustomerPrice amount={customerPrice} showProBadge={showProBadge} />{showStrikethrough && <StrikethroughPrice amount={strikethroughPrice} />}</div>
    {showPricePerItem && <PricePerItem amount={perItemPrice} />}
    {showFlashDeal && <FlashDealsBadge />}
    {showPromoBadge && <Infobadge label="Extra 00% Off with Code" variation="Sale" emphasis="Subtle" />}
    {showBulkSavings && <Infobadge label="Bulk Savings Applied" variation="Primary" emphasis="Subtle" />}
    {showPromoCode && <PromoCode amount={promoCodeAmount} />}
    {showQuoteDiscount && <QuoteDiscount />}
    {showEmployeeDiscount && <EmployeeDiscount />}
  </div>
);

const BasketCardSubtitle = ({ manufacturer = "Manufacturer Name", storeName = "Store Name", showStore = true }) => (<div style={{ display: "flex", flexWrap: "wrap", alignItems: "center" }}><span style={{ fontFamily: T.font, fontSize: 13, lineHeight: "19.5px", color: T.color.label.baseSubtle, paddingRight: 5 }}>{manufacturer}</span>{showStore && <><span style={{ fontFamily: T.font, fontSize: 13, color: T.color.label.baseSubtle, padding: "0 5px" }}>|</span><span style={{ fontFamily: T.font, fontSize: 13, color: T.color.label.baseSubtle }}>Added from {storeName}</span></>}</div>);

const SelectedChoices = ({ choices = [{ key: "Color", value: "Black" }, { key: "Size", value: "Full" }, { key: "Material", value: "Wood" }] }) => (<div style={{ display: "flex", flexDirection: "column" }}>{choices.map((c, i) => (<div key={i} style={{ display: "flex", gap: 4 }}><span style={{ fontFamily: T.font, fontSize: 13, lineHeight: "19.5px", color: T.color.label.baseSubtle }}>{c.key}:</span><span style={{ fontFamily: T.font, fontSize: 13, lineHeight: "19.5px", color: T.color.label.baseSubtle }}>{c.value}</span></div>))}</div>);

const ShippingWidget = () => (<div style={{ display: "flex", flexDirection: "column", gap: 2 }}><div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}><span style={{ background: T.color.bg.premiumShipping, padding: "0 4px", fontFamily: T.font, fontSize: 13, fontWeight: 700, color: T.color.label.premiumShipping }}>FREE Full Service Delivery</span><span style={{ background: T.color.bg.speedShipping, padding: "0 4px", fontFamily: T.font, fontSize: 13, fontWeight: 700, color: T.color.label.speedShipping }}>FREE 1-Day Delivery</span></div><span style={{ fontFamily: T.font, fontSize: 16, color: T.color.label.base }}>Orders over $35 ship free</span><span style={{ fontFamily: T.font, fontSize: 16, color: T.color.label.base }}>Get it by Tue. Mar 14</span></div>);

const StatusMessage = ({ message = "This item cannot be returned or cancelled." }) => (<div style={{ display: "flex", gap: 4, alignItems: "flex-start" }}><Icon name="information" size={24} color={T.color.label.baseSubtle} /><span style={{ fontFamily: T.font, fontSize: 16, color: T.color.label.baseSubtle, flex: 1 }}>{message}</span></div>);

const AddOnService = ({ name = "5 Year Protection Plan", price = "$56.99", icon = "protection" }) => (<div style={{ display: "flex", alignItems: "center", padding: 12, background: T.color.bg.neutralSubtle, borderRadius: 8, height: 48 }}><div style={{ display: "flex", alignItems: "center", gap: 4, flex: 1 }}><div style={{ width: 20, height: 20, border: `1.5px solid ${T.color.label.baseSubtle}`, borderRadius: 2 }} /><Icon name={icon} size={24} /><span style={{ fontFamily: T.font, fontSize: 13, color: T.color.label.base }}>{name} - {price}</span></div><TextAction text="Details" size="caption" /></div>);

const PlaceholderImage = ({ size = 120 }) => (<div style={{ width: size, height: size, borderRadius: 8, background: "linear-gradient(135deg, #E8E0EC, #D4C8DA)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><svg width={size*0.4} height={size*0.4} viewBox="0 0 24 24" fill="none"><path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14M4 4h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2z" stroke="#B8A4C0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></div>);

const BasketCard = () => (<div style={{ display: "flex", flexDirection: "column", gap: 8, width: 375, fontFamily: T.font }}><StatusMessage /><div style={{ display: "flex", gap: 16 }}><div style={{ display: "flex", flexDirection: "column", gap: 2, width: 120 }}><PlaceholderImage size={120} /><span style={{ fontSize: 16, color: T.color.label.base }}>2 Left in Stock</span><Infobadge label="Part of Set" variation="Neutral" emphasis="Subtle" /></div><div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}><div style={{ display: "flex", flexDirection: "column", gap: 2 }}><span style={{ fontSize: 16, color: T.color.label.base }}>Product Name</span><BasketCardSubtitle /><ReviewStars /><SelectedChoices /><span style={{ fontSize: 13, color: T.color.label.baseSubtle }}>Personalize: Letter: S, Last Name: Smith</span></div><BasketPricing /><NumericStepper /><TextAction text="Save for Later" size="caption" /><TextAction text="Remove" size="caption" /></div></div><ShippingWidget /><div style={{ display: "flex", flexDirection: "column", gap: 8 }}><AddOnService name="Professional Assembly" price="$95.99" icon="tag" /><AddOnService /></div></div>);

const SavedBasketCard = () => (<div style={{ display: "flex", flexDirection: "column", gap: 8, width: 375, fontFamily: T.font }}><div style={{ display: "flex", gap: 16 }}><PlaceholderImage size={120} /><div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}><div style={{ display: "flex", flexDirection: "column", gap: 2 }}><span style={{ fontSize: 16, color: T.color.label.base }}>Product Name</span><BasketCardSubtitle /><SelectedChoices /></div><BasketPricing showProBadge={true} showBulkSavings={false} showPromoCode={false} showPromoBadge={false} /></div></div><button style={{ width: "100%", height: 32, borderRadius: 50, border: `1px solid ${T.color.brand.primary}`, background: "#FFF", fontFamily: T.font, fontSize: 16, color: T.color.brand.primary, cursor: "pointer" }}>Add to Cart</button><div style={{ textAlign: "center" }}><TextAction text="Remove" size="caption" /></div></div>);

const OrderSummary = ({ showProSavings=false, showBulkSavings=false, showPromoCode=false, showBonusCredits=false, showGiftCard=false, showEmployeeDiscount=false, showWayfairRewards=false, showLoyaltyBanner=false }) => {
  const LI = ({ label, value, sub, rm }) => (<div style={{ display: "flex", flexDirection: "column", gap: 2 }}><div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ fontFamily: T.font, fontSize: 16, color: T.color.label.base }}>{label}</span><span style={{ fontFamily: T.font, fontSize: 16, color: T.color.label.base }}>{value}</span></div>{sub && <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ fontFamily: T.font, fontSize: 13, color: T.color.label.baseSubtle }}>{sub}</span>{rm && <TextAction text="Remove" size="caption" />}</div>}</div>);
  return (<div style={{ width: 343, background: "#FFF", padding: "16px 32px", fontFamily: T.font, display: "flex", flexDirection: "column", gap: 12 }}>
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ textAlign: "center", fontSize: 17.5, lineHeight: "24.5px", fontWeight: 700, color: T.color.label.base }}>Order Summary (2)</div>
      {showLoyaltyBanner && <div style={{ background: T.color.bg.premiumShipping, borderRadius: 8, padding: "8px 8px", display: "flex", alignItems: "center", gap: 4 }}><span style={{ fontSize: 20 }}>💎</span><span style={{ fontSize: 13, flex: 1 }}>You'll earn an <span style={{ textDecoration: "underline" }}>estimated</span> <span style={{ fontWeight: 600, color: T.color.brand.primary }}>$XX.XX</span> in Wayfair Rewards!</span></div>}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <LI label="Item Subtotal (x)" value="$582.97" /><LI label="Services (x)" value="$14.99" />
          {showProSavings && <LI label="Pro Savings" value="-$10.99" />}{showBulkSavings && <LI label="Bulk Savings" value="-$10.99" />}
          <LI label="Delivery" value="FREE" />
          {showPromoCode && <LI label="Promo Code" value="-$99.99" sub="WeWinTogether" rm />}
          {showBonusCredits && <LI label="Bonus Credits" value="-$99.99" sub="Remaining $20.00" rm />}
          {showGiftCard && <LI label="Gift Card **** ADD" value="-$99.99" sub="Remaining $1.00" rm />}
          {showEmployeeDiscount && <LI label="Employee Discount" value="-$99.99" sub="Quote (#191319414)" rm />}
          {showWayfairRewards && <LI label="Wayfair Rewards" value="-$99.99" sub="Remaining $0.00" rm />}
          <LI label="Tax" value="$37.38" />
        </div>
        <div style={{ height: 1, background: T.color.border.base }} />
        <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ fontSize: 17.5, fontWeight: 700 }}>Total</span><span style={{ fontSize: 17.5, fontWeight: 700 }}>$635.34</span></div>
        <div style={{ textAlign: "center", fontSize: 13, padding: 4 }}><span>You are saving </span><span style={{ fontWeight: 600, color: T.color.label.positive }}>$100</span><span> on this order!</span></div>
      </div>
    </div>
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <button style={{ width: "100%", height: 32, borderRadius: 50, border: `0.5px solid ${T.color.brand.primary}`, background: "#FFF", fontFamily: T.font, fontSize: 16, color: T.color.brand.primary, cursor: "pointer" }}>Apply Gift Card ($1)</button>
      <button style={{ width: "100%", height: 32, borderRadius: 50, border: `0.5px solid ${T.color.brand.primary}`, background: "#FFF", fontFamily: T.font, fontSize: 16, color: T.color.brand.primary, cursor: "pointer" }}>Add Gift Card/Promo Code</button>
    </div>
  </div>);
};

export default function Batch6Library() {
  const [sec, setSec] = useState("pricing");
  const [pt, setPt] = useState({ proBadge:false, strikethrough:true, perItem:true, flashDeal:false, promoBadge:true, bulkSavings:true, promoCode:true, quoteDiscount:false, employeeDiscount:false });
  const [ot, setOt] = useState({ proSavings:false, bulkSavings:false, promoCode:true, bonusCredits:false, giftCard:false, employeeDiscount:false, wayfairRewards:false, loyaltyBanner:true });
  const secs = [{ id:"pricing",l:"Basket Pricing" },{ id:"subtitle",l:"Card Subtitle" },{ id:"basket-card",l:"Basket Card" },{ id:"saved-card",l:"Saved Card" },{ id:"order-summary",l:"Order Summary" }];
  const Tog = ({ label, checked, onChange }) => (<label style={{ display:"flex", alignItems:"center", gap:8, cursor:"pointer", fontSize:13, fontFamily:T.font }}><div onClick={onChange} style={{ width:36, height:20, borderRadius:10, background:checked?T.color.brand.primary:T.color.border.base, position:"relative", transition:"background 0.2s", cursor:"pointer" }}><div style={{ width:16, height:16, borderRadius:8, background:"#FFF", position:"absolute", top:2, left:checked?18:2, transition:"left 0.2s", boxShadow:"0 1px 2px rgba(33,30,34,0.2)" }} /></div>{label}</label>);

  return (<div style={{ fontFamily:T.font, background:"#FAFAFA", minHeight:"100vh", padding:40, color:T.color.label.base }}><style>{`* { box-sizing: border-box; }`}</style><div style={{ maxWidth:1200, margin:"0 auto" }}>
    <div style={{ marginBottom:40 }}><div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:8 }}><span style={{ fontSize:14, color:T.color.label.baseSubtle }}>Homebase App v2.1.0</span><span style={{ fontSize:11, background:"#FFF3E0", color:"#E65100", padding:"2px 8px", borderRadius:9999, fontWeight:600 }}>Batch 6</span></div><h1 style={{ fontSize:32, fontWeight:700, lineHeight:1.2, marginBottom:8 }}>Cart & Checkout Components</h1><p style={{ fontSize:14, color:T.color.label.baseSubtle, lineHeight:1.5, maxWidth:700 }}>Basket Pricing (parallel to Listing Pricing), Basket Card, Saved Basket Card, and Order Summary. All molecules composed from Homebase primitives.</p></div>

    <div style={{ display:"flex", gap:8, marginBottom:32, flexWrap:"wrap" }}>{secs.map(s => (<button key={s.id} onClick={() => setSec(s.id)} style={{ padding:"8px 20px", borderRadius:50, border:"none", fontSize:14, fontWeight:500, fontFamily:T.font, cursor:"pointer", background:sec===s.id?T.color.brand.primary:"#FFF", color:sec===s.id?"#FFF":T.color.label.base, boxShadow:sec===s.id?"none":`inset 0 0 0 1px ${T.color.border.base}`, transition:"all 0.15s" }}>{s.l}</button>))}</div>

    {sec === "pricing" && <div>
      <h2 style={{ fontSize:20, fontWeight:700, marginBottom:4 }}>Basket Pricing</h2>
      <p style={{ fontSize:13, color:T.color.label.baseSubtle, marginBottom:24, lineHeight:1.5 }}>Composed pricing molecule for cart line items. Uses Semi Bold 21.9px customer price (vs PDP Bold). Includes basket-specific: promo codes, quote discounts, employee discounts, bulk savings badges.</p>
      <div style={{ background:"#FFF", borderRadius:12, padding:20, marginBottom:24, display:"flex", flexWrap:"wrap", gap:16 }}>{Object.entries(pt).map(([k,v]) => (<Tog key={k} label={k.replace(/([A-Z])/g,' $1').replace(/^./,s=>s.toUpperCase())} checked={v} onChange={() => setPt(p=>({...p,[k]:!p[k]}))} />))}</div>
      <div style={{ background:"#FFF", borderRadius:16, padding:40 }}><BasketPricing showProBadge={pt.proBadge} showStrikethrough={pt.strikethrough} showPricePerItem={pt.perItem} showFlashDeal={pt.flashDeal} showPromoBadge={pt.promoBadge} showBulkSavings={pt.bulkSavings} showPromoCode={pt.promoCode} showQuoteDiscount={pt.quoteDiscount} showEmployeeDiscount={pt.employeeDiscount} /></div>
      <h3 style={{ fontSize:16, fontWeight:700, marginTop:32, marginBottom:16 }}>Sub-Components</h3>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:16 }}>{[{l:"Currency",n:<span style={{fontFamily:T.font,fontSize:21.9,fontWeight:600}}>$</span>},{l:"Customer Price",n:<CustomerPrice />},{l:"Customer Price (Pro)",n:<CustomerPrice showProBadge />},{l:"Strikethrough",n:<StrikethroughPrice />},{l:"Price Per Item",n:<PricePerItem />},{l:"Promo Code",n:<PromoCode />},{l:"Quote Discount",n:<QuoteDiscount />},{l:"Employee Discount",n:<EmployeeDiscount />},{l:"Promo Badge",n:<Infobadge label="Extra 00% Off with Code" variation="Sale" emphasis="Subtle" />},{l:"Bulk Savings",n:<Infobadge label="Bulk Savings Applied" variation="Primary" emphasis="Subtle" />},{l:"Flash Deal",n:<FlashDealsBadge />}].map((x,i)=>(<div key={i} style={{background:"#FFF",borderRadius:12,padding:20}}><div style={{fontSize:11,fontWeight:600,color:T.color.label.disabled,textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:12}}>{x.l}</div>{x.n}</div>))}</div>
    </div>}

    {sec === "subtitle" && <div>
      <h2 style={{ fontSize:20, fontWeight:700, marginBottom:4 }}>Basket Card Subtitle</h2>
      <p style={{ fontSize:13, color:T.color.label.baseSubtle, marginBottom:24, lineHeight:1.5 }}>Composed from Text Body primitives. Manufacturer name + optional store attribution. Caption 13px/19.5px, baseSubtle.</p>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>{[true,false].map((s,i) => (<div key={i} style={{ background:"#FFF", borderRadius:16, padding:32 }}><div style={{ fontSize:11, fontWeight:600, color:T.color.label.disabled, textTransform:"uppercase", marginBottom:16 }}>{s?"With Store":"Without Store"}</div><BasketCardSubtitle showStore={s} /></div>))}</div>
    </div>}

    {sec === "basket-card" && <div>
      <h2 style={{ fontSize:20, fontWeight:700, marginBottom:4 }}>Basket Card (Active)</h2>
      <p style={{ fontSize:13, color:T.color.label.baseSubtle, marginBottom:24, lineHeight:1.5 }}>Composes: Image, Product Name, Subtitle, Reviews, Choices, Basket Pricing, Numeric Stepper, Shipping, Services, Status. Mobile 375px, 3-row layout.</p>
      <div style={{ background:"#FFF", borderRadius:16, padding:40, display:"flex", justifyContent:"center" }}><BasketCard /></div>
      <h3 style={{ fontSize:16, fontWeight:700, marginTop:32, marginBottom:16 }}>Composed Primitives</h3>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:16 }}>{[{l:"Review Stars",n:<ReviewStars />},{l:"Numeric Stepper",n:<NumericStepper />},{l:"Selected Choices",n:<SelectedChoices />},{l:"Shipping Widget",n:<ShippingWidget />},{l:"Status Message",n:<StatusMessage />},{l:"Add-On Service",n:<AddOnService />}].map((x,i)=>(<div key={i} style={{background:"#FFF",borderRadius:12,padding:20}}><div style={{fontSize:11,fontWeight:600,color:T.color.label.disabled,textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:12}}>{x.l}</div>{x.n}</div>))}</div>
    </div>}

    {sec === "saved-card" && <div>
      <h2 style={{ fontSize:20, fontWeight:700, marginBottom:4 }}>Saved Basket Card</h2>
      <p style={{ fontSize:13, color:T.color.label.baseSubtle, marginBottom:24, lineHeight:1.5 }}>Simplified "Save for Later" variant. No stepper, reviews, shipping, services, status. Actions: Add to Cart + Remove.</p>
      <div style={{ background:"#FFF", borderRadius:16, padding:40, display:"flex", justifyContent:"center" }}><SavedBasketCard /></div>
      <h3 style={{ fontSize:16, fontWeight:700, marginTop:32, marginBottom:16 }}>Active vs Saved</h3>
      <div style={{ background:"#FFF", borderRadius:12, padding:24 }}><table style={{ width:"100%", fontSize:14, fontFamily:T.font, borderCollapse:"collapse" }}><thead><tr style={{ borderBottom:`1px solid ${T.color.border.base}` }}><th style={{ textAlign:"left", padding:"8px 12px", fontSize:11, fontWeight:600, color:T.color.label.disabled, textTransform:"uppercase" }}>Feature</th><th style={{ textAlign:"center", padding:"8px 12px", fontSize:11, fontWeight:600, color:T.color.label.disabled, textTransform:"uppercase" }}>Active</th><th style={{ textAlign:"center", padding:"8px 12px", fontSize:11, fontWeight:600, color:T.color.label.disabled, textTransform:"uppercase" }}>Saved</th></tr></thead><tbody>{[["Image","✓","✓"],["Name + Subtitle","✓","✓"],["Choices","✓","✓"],["Pricing","Full","Reduced"],["Reviews","✓","—"],["Stepper","✓","—"],["Shipping","✓","—"],["Services","✓","—"],["Status Msgs","✓","—"],["Actions","Save/Remove","Add to Cart/Remove"]].map(([f,a,s],i)=>(<tr key={i} style={{borderBottom:`1px solid ${T.color.border.base}30`}}><td style={{padding:"8px 12px"}}>{f}</td><td style={{padding:"8px 12px",textAlign:"center",color:a==="—"?T.color.label.disabled:T.color.label.base}}>{a}</td><td style={{padding:"8px 12px",textAlign:"center",color:s==="—"?T.color.label.disabled:T.color.label.base}}>{s}</td></tr>))}</tbody></table></div>
    </div>}

    {sec === "order-summary" && <div>
      <h2 style={{ fontSize:20, fontWeight:700, marginBottom:4 }}>Order Summary</h2>
      <p style={{ fontSize:13, color:T.color.label.baseSubtle, marginBottom:24, lineHeight:1.5 }}>Basket-level pricing aggregation. 343px width, 32px H padding. Composed from Text Heading, Text Body, Divider, Button primitives.</p>
      <div style={{ background:"#FFF", borderRadius:12, padding:20, marginBottom:24, display:"flex", flexWrap:"wrap", gap:16 }}>{Object.entries(ot).map(([k,v]) => (<Tog key={k} label={k.replace(/([A-Z])/g,' $1').replace(/^./,s=>s.toUpperCase())} checked={v} onChange={() => setOt(p=>({...p,[k]:!p[k]}))} />))}</div>
      <div style={{ background:"#FFF", borderRadius:16, padding:40, display:"flex", justifyContent:"center" }}><OrderSummary showProSavings={ot.proSavings} showBulkSavings={ot.bulkSavings} showPromoCode={ot.promoCode} showBonusCredits={ot.bonusCredits} showGiftCard={ot.giftCard} showEmployeeDiscount={ot.employeeDiscount} showWayfairRewards={ot.wayfairRewards} showLoyaltyBanner={ot.loyaltyBanner} /></div>
    </div>}

    <div style={{ marginTop:48 }}><h2 style={{ fontSize:20, fontWeight:700, marginBottom:16 }}>Token Reference</h2><div style={{ background:"#FFF", borderRadius:16, padding:24, display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:24 }}>
      <div><h3 style={{ fontSize:13, fontWeight:600, color:T.color.label.disabled, textTransform:"uppercase", letterSpacing:"0.05em", marginBottom:12 }}>Basket Pricing Typography</h3><table style={{ fontSize:14, lineHeight:"28px", width:"100%" }}><tbody><tr><td style={{color:T.color.label.baseSubtle}}>Customer Price</td><td style={{fontWeight:600}}>Semi Bold 21.9px/21.9px</td></tr><tr><td style={{color:T.color.label.baseSubtle}}>Strikethrough</td><td style={{fontWeight:600}}>Regular 16px/16px</td></tr><tr><td style={{color:T.color.label.baseSubtle}}>Per Item</td><td style={{fontWeight:600}}>Regular 16px/24px</td></tr><tr><td style={{color:T.color.label.baseSubtle}}>Discount Lines</td><td style={{fontWeight:600}}>Regular 13px/19.5px</td></tr></tbody></table></div>
      <div><h3 style={{ fontSize:13, fontWeight:600, color:T.color.label.disabled, textTransform:"uppercase", letterSpacing:"0.05em", marginBottom:12 }}>Order Summary Layout</h3><table style={{ fontSize:14, lineHeight:"28px", width:"100%" }}><tbody><tr><td style={{color:T.color.label.baseSubtle}}>Width</td><td style={{fontWeight:600}}>343px</td></tr><tr><td style={{color:T.color.label.baseSubtle}}>H Padding</td><td style={{fontWeight:600}}>32px</td></tr><tr><td style={{color:T.color.label.baseSubtle}}>V Padding</td><td style={{fontWeight:600}}>16px</td></tr><tr><td style={{color:T.color.label.baseSubtle}}>Row Gap</td><td style={{fontWeight:600}}>12px</td></tr><tr><td style={{color:T.color.label.baseSubtle}}>Title</td><td style={{fontWeight:600}}>Bold 17.5px/24.5px</td></tr></tbody></table></div>
      <div><h3 style={{ fontSize:13, fontWeight:600, color:T.color.label.disabled, textTransform:"uppercase", letterSpacing:"0.05em", marginBottom:12 }}>Basket Card Layout</h3><table style={{ fontSize:14, lineHeight:"28px", width:"100%" }}><tbody><tr><td style={{color:T.color.label.baseSubtle}}>Card Width</td><td style={{fontWeight:600}}>375px (mobile)</td></tr><tr><td style={{color:T.color.label.baseSubtle}}>Image</td><td style={{fontWeight:600}}>120 × 120px</td></tr><tr><td style={{color:T.color.label.baseSubtle}}>Image Gap</td><td style={{fontWeight:600}}>16px</td></tr><tr><td style={{color:T.color.label.baseSubtle}}>Row Gap</td><td style={{fontWeight:600}}>8px</td></tr><tr><td style={{color:T.color.label.baseSubtle}}>Radius</td><td style={{fontWeight:600}}>8px</td></tr></tbody></table></div>
    </div></div>
  </div></div>);
}
