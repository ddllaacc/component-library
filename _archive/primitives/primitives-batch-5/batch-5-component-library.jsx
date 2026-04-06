import { useState, useEffect } from "react";

// Homebase Batch 5 Component Library — Navigation, Utility & Text Components
// Extracted from Figma HB V2 App Components (file: mN0VlXdyPJ8XLn5BOotiGm)

// Load Poppins from Google Fonts (Sofia Pro fallback for prototyping)
const fontLink = document.createElement("link");
fontLink.href = "https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap";
fontLink.rel = "stylesheet";
if (!document.querySelector('link[href*="Poppins"]')) {
  document.head.appendChild(fontLink);
}

// ─── DESIGN TOKENS ───
const tokens = {
  color: {
    brand: { primary: "#7B189F", hover: "#893CAA", active: "#5C1277" },
    sale: { primary: "#990E35" },
    label: { base: "#211E22", baseSubtle: "#4D4A4F", inverse: "#FFFFFF", primary: "#7B189F", disabled: "#93939A" },
    background: { base: "#FFFFFF", disabled: "#93939A", neutralSubtle: "#D1D1D6", inverseSubtle: "#D1D1D6" },
    border: { base: "#D1D1D6", primary: "#7B189F", secondaryIdle: "#4D4A4F", tertiaryIdleSubtle: "#93939A" },
    surface: { base: "#FFFFFF", neutralSubtle: "#F5F5F5", primarySubtle: "#F8F3FA" },
  },
  spacing: { 500: 4, 1000: 8, 1500: 12, 2000: 16, 2500: 20, 3000: 24, 4000: 32, 5000: 40 },
  radius: { small: 4, medium: 8, large: 12, button: 8, round: 9999 },
  font: "'Poppins', -apple-system, BlinkMacSystemFont, sans-serif",
  elevation: {
    low: "0px 1px 2px 0px #211E2233",
    mid: "0px 3px 6px 0px #211E2233",
    high: "0px 5px 10px 0px #211E2233",
  },
};

// ─── ICON SVG PATHS (from homebase-icons.js) ───
const ICONS = {
  arrowCTALeftIOS: { paths: [{ d: "M 14 17 L 9 12 L 14 7", stroke: true }] },
  arrowCTALeftAndroidAndWeb: { paths: [{ d: "M 11 18 L 5 12 L 11 6", stroke: true }, { d: "M 5 12 L 19 12", stroke: true }] },
  cart: { paths: [
    { d: "M 7.5 13 L 5.45 3 L 3 3", stroke: true },
    { d: "M 19.02 17.96 L 5.09 17.96 L 7.5 13.04 L 19.02 13.04 L 21 5.04 L 6.45 5.04", stroke: true },
    { d: "M 8.5 20 C 8.5 20.28 8.28 20.5 8 20.5 C 7.72 20.5 7.5 20.28 7.5 20 C 7.5 19.72 7.72 19.5 8 19.5 C 8.28 19.5 8.5 19.72 8.5 20 Z", fill: true, stroke: true },
    { d: "M 16.5 20 C 16.5 20.28 16.28 20.5 16 20.5 C 15.72 20.5 15.5 20.28 15.5 20 C 15.5 19.72 15.72 19.5 16 19.5 C 16.28 19.5 16.5 19.72 16.5 20 Z", fill: true, stroke: true },
  ]},
  notification: { paths: [
    { d: "M 20 19 C 19.12 19 18.4 16.34 18.4 15.48 L 18.4 11.2 C 18.4 7.78 15.53 5 12 5 C 8.47 5 5.6 7.78 5.6 11.2 L 5.6 15.48 C 5.6 16.34 4.88 19 4 19 L 20 19 Z", stroke: true },
    { d: "M 12 3 L 12 4.5", stroke: true },
  ]},
  search: { paths: [
    { d: "M 15 10 C 15 12.76 12.76 15 10 15 C 7.24 15 5 12.76 5 10 C 5 7.24 7.24 5 10 5 C 12.76 5 15 7.24 15 10 Z", stroke: true },
    { d: "M 13.54 13.53 L 18.4 18.39", stroke: true },
  ]},
  heartUnfilled: { paths: [
    { d: "M 11.94 20 C 11.81 20 11.69 19.95 11.6 19.86 L 4.21 12.2 C 3.42 11.27 3 10.12 3 8.95 C 3 6.22 5.16 4 7.83 4 C 9.54 4 11.09 4.93 11.94 6.4 C 12.8 4.93 14.35 4 16.05 4 C 18.71 4 20.88 6.22 20.88 8.95 C 20.88 10.12 20.46 11.27 19.69 12.17 L 12.28 19.85 C 12.19 19.95 12 20 11.94 20 Z", stroke: true },
  ]},
  account: { paths: [
    { d: "M 21 12 C 21 16.97 16.97 21 12 21 C 7.03 21 3 16.97 3 12 C 3 7.03 7.03 3 12 3 C 16.97 3 21 7.03 21 12 Z", stroke: true },
    { d: "M 15 10 C 15 11.66 13.66 13 12 13 C 10.34 13 9 11.66 9 10 C 9 8.34 10.34 7 12 7 C 13.66 7 15 8.34 15 10 Z", stroke: true },
    { d: "M 6.77 18.98 L 6.77 16.88 C 6.77 14.75 8.5 13.02 10.63 13.02 L 13.37 13.02 C 15.5 13.02 17.23 14.75 17.23 16.88 L 17.23 18.98", stroke: true },
  ]},
  share: { paths: [
    { d: "M 21 11.88 L 10.89 4 L 12.9 9.44 C 7.51 9.56 3.17 13.95 3 19.42 C 4.63 15.95 8.1 13.55 12.13 13.55 C 12.48 13.55 12.81 13.59 13.15 13.63 L 10.89 19.75 L 21 11.88 Z", stroke: true },
  ]},
  more: { paths: [
    { d: "M 7.25 12 C 7.25 12.69 6.69 13.25 6 13.25 C 5.31 13.25 4.75 12.69 4.75 12 C 4.75 11.31 5.31 10.75 6 10.75 C 6.69 10.75 7.25 11.31 7.25 12 Z", fill: true },
    { d: "M 13.25 12 C 13.25 12.69 12.69 13.25 12 13.25 C 11.31 13.25 10.75 12.69 10.75 12 C 10.75 11.31 11.31 10.75 12 10.75 C 12.69 10.75 13.25 11.31 13.25 12 Z", fill: true },
    { d: "M 19.25 12 C 19.25 12.69 18.69 13.25 18 13.25 C 17.31 13.25 16.75 12.69 16.75 12 C 16.75 11.31 17.31 10.75 18 10.75 C 18.69 10.75 19.25 11.31 19.25 12 Z", fill: true },
  ]},
  dragHandle: { paths: [
    { d: "M 9.25 6 C 9.25 6.69 8.69 7.25 8 7.25 C 7.31 7.25 6.75 6.69 6.75 6 C 6.75 5.31 7.31 4.75 8 4.75 C 8.69 4.75 9.25 5.31 9.25 6 Z", fill: true },
    { d: "M 17.25 6 C 17.25 6.69 16.69 7.25 16 7.25 C 15.31 7.25 14.75 6.69 14.75 6 C 14.75 5.31 15.31 4.75 16 4.75 C 16.69 4.75 17.25 5.31 17.25 6 Z", fill: true },
    { d: "M 9.25 12 C 9.25 12.69 8.69 13.25 8 13.25 C 7.31 13.25 6.75 12.69 6.75 12 C 6.75 11.31 7.31 10.75 8 10.75 C 8.69 10.75 9.25 11.31 9.25 12 Z", fill: true },
    { d: "M 17.25 12 C 17.25 12.69 16.69 13.25 16 13.25 C 15.31 13.25 14.75 12.69 14.75 12 C 14.75 11.31 15.31 10.75 16 10.75 C 16.69 10.75 17.25 11.31 17.25 12 Z", fill: true },
    { d: "M 9.25 18 C 9.25 18.69 8.69 19.25 8 19.25 C 7.31 19.25 6.75 18.69 6.75 18 C 6.75 17.31 7.31 16.75 8 16.75 C 8.69 16.75 9.25 17.31 9.25 18 Z", fill: true },
    { d: "M 17.25 18 C 17.25 18.69 16.69 19.25 16 19.25 C 15.31 19.25 14.75 18.69 14.75 18 C 14.75 17.31 15.31 16.75 16 16.75 C 16.69 16.75 17.25 17.31 17.25 18 Z", fill: true },
  ]},
  chevronDown: { paths: [{ d: "M 17 10.5 L 12 15.5 L 7 10.5", stroke: true }] },
  camera: { paths: [
    { d: "M 21 18 C 21 18.55 20.55 19 20 19 L 4 19 C 3.45 19 3 18.55 3 18 L 3 8 C 3 7.45 3.45 7 4 7 L 7 7 L 9 5 L 15 5 L 17 7 L 20 7 C 20.55 7 21 7.45 21 8 L 21 18 Z", stroke: true },
    { d: "M 15 13 C 15 14.66 13.66 16 12 16 C 10.34 16 9 14.66 9 13 C 9 11.34 10.34 10 12 10 C 13.66 10 15 11.34 15 13 Z", stroke: true },
  ]},
  upload: { paths: [
    { d: "M 12 16 L 12 4", stroke: true },
    { d: "M 7 8 L 12 3 L 17 8", stroke: true },
    { d: "M 20 16 L 20 20 L 4 20 L 4 16", stroke: true },
  ]},
};

// ─── ICON COMPONENT ───
function Icon({ name, size = 24, color = "currentColor", strokeWidth = 1.5 }) {
  const icon = ICONS[name];
  if (!icon) return <div style={{ width: size, height: size }} />;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      {icon.paths.map((p, i) => (
        <path key={i} d={p.d}
          fill={p.fill ? color : "none"}
          stroke={p.stroke ? color : "none"}
          strokeWidth={p.stroke ? strokeWidth : 0}
          strokeLinecap="round" strokeLinejoin="round" />
      ))}
    </svg>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 1. TOP NAVIGATION ICON BUTTON (node 22052:11019)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function TopNavIconButton({ icon = "cart", type = "General", showBadge = false, badgeCount = "#" }) {
  return (
    <div style={{
      position: "relative", width: 48, height: 48,
      display: "flex", alignItems: "center", justifyContent: "center",
      cursor: "pointer",
    }}>
      {/* Background circle */}
      <div style={{
        position: "absolute", inset: "10.42% 10.42% 8.33% 8.33%",
        borderRadius: "50%", background: tokens.color.surface.base,
        boxShadow: tokens.elevation.low,
      }} />
      <div style={{ position: "relative", zIndex: 1 }}>
        <Icon name={icon} size={24} color={tokens.color.label.baseSubtle} />
      </div>
      {type === "Notifications" && showBadge && (
        <div style={{
          position: "absolute", top: 2, right: 2, minWidth: 22, height: 22,
          borderRadius: 100, background: tokens.color.brand.primary,
          display: "flex", alignItems: "center", justifyContent: "center",
          padding: "0 6px", zIndex: 2,
        }}>
          <span style={{ fontFamily: tokens.font, fontSize: 13, color: tokens.color.label.inverse, lineHeight: "19.5px" }}>
            {badgeCount}
          </span>
        </div>
      )}
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 2. TOP NAVIGATION BAR (node 22052:9628)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function TopNavBar({ platform = "iOS", title = "Title", showSearch = false, showBackButton = true, rightIcons = ["cart"] }) {
  const isIOS = platform === "iOS";
  return (
    <div style={{
      display: "flex", alignItems: "center", width: "100%",
      background: tokens.color.surface.base,
      paddingTop: 8, paddingBottom: 12,
      paddingLeft: 8, paddingRight: isIOS ? 72 : 8,
      gap: isIOS ? 16 : 0, boxSizing: "border-box",
    }}>
      {showBackButton && (
        <TopNavIconButton icon={isIOS ? "arrowCTALeftIOS" : "arrowCTALeftAndroidAndWeb"} />
      )}
      {!isIOS && !showSearch && (
        <div style={{ flex: 1, fontFamily: tokens.font, fontSize: 16, fontWeight: 700, color: tokens.color.label.base, lineHeight: "24px", minWidth: 0 }}>
          {title}
        </div>
      )}
      {isIOS && (
        <div style={{ flex: 1, fontFamily: tokens.font, fontSize: 16, fontWeight: 700, color: tokens.color.label.base, lineHeight: "24px", textAlign: "center", minWidth: 0 }}>
          {title}
        </div>
      )}
      {!isIOS && showSearch && (
        <div style={{
          flex: 1, display: "flex", alignItems: "center", height: 40,
          border: `1px solid ${tokens.color.border.secondaryIdle}`,
          borderRadius: tokens.radius.button, paddingLeft: 16, gap: 8,
        }}>
          <Icon name="search" size={24} color={tokens.color.label.baseSubtle} />
          <span style={{ flex: 1, fontFamily: tokens.font, fontSize: 16, color: tokens.color.label.baseSubtle }}>
            Placeholder
          </span>
          <div style={{ padding: "0 8px" }}>
            <Icon name="camera" size={24} color={tokens.color.label.baseSubtle} />
          </div>
        </div>
      )}
      {rightIcons.map((ic, i) => <TopNavIconButton key={i} icon={ic} />)}
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 3. (iOS26) BOTTOM NAVIGATION (nodes 48486:854, 48518:533, 48486:839, 48486:828)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// Simplified iOS26 Nav Icons — using Homebase icon set
const IOS26_NAV_ICONS = {
  Home: { icon: "heartUnfilled", label: "Home" },    // Wayfair logo placeholder
  Discover: { icon: "search", label: "Discover" },    // sparkle placeholder
  Lists: { icon: "heartUnfilled", label: "Lists" },
  Account: { icon: "account", label: "Account" },
  Cart: { icon: "cart", label: "Cart" },
};

function NavIconIOS26({ name = "Home", selected = false, size = 30, itemsInCart = false }) {
  const iconData = IOS26_NAV_ICONS[name] || IOS26_NAV_ICONS.Home;
  const color = selected ? tokens.color.brand.primary : "#404040";
  return (
    <div style={{ position: "relative", width: size, height: size, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Icon name={iconData.icon} size={size * 0.7} color={color} strokeWidth={selected ? 2 : 1.5} />
      {name === "Cart" && itemsInCart && (
        <div style={{
          position: "absolute", top: -3, right: -3, minWidth: 16, height: 16,
          borderRadius: 100, background: tokens.color.brand.primary,
          display: "flex", alignItems: "center", justifyContent: "center",
          padding: "0 3px",
        }}>
          <span style={{ fontFamily: tokens.font, fontSize: 10, color: tokens.color.label.inverse, lineHeight: 1 }}>1</span>
        </div>
      )}
    </div>
  );
}

function TabBarButton({ name = "Home", selected = false, mode = "Light" }) {
  const iconData = IOS26_NAV_ICONS[name] || IOS26_NAV_ICONS.Home;
  const isDark = mode === "Dark";
  const textColor = selected ? tokens.color.brand.primary : (isDark ? "#BFBFBF" : "#404040");
  return (
    <div style={{
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      gap: 1, padding: "6px 8px 7px", width: 72, height: 54, position: "relative", boxSizing: "border-box",
    }}>
      {selected && (
        <div style={{
          position: "absolute", inset: 0, borderRadius: 100,
          background: isDark ? "rgba(18,18,18,0.3)" : "#EDEDED",
        }} />
      )}
      <NavIconIOS26 name={name} selected={selected} />
      <span style={{
        fontFamily: tokens.font, fontSize: 10, fontWeight: selected ? 600 : 400,
        color: textColor, textAlign: "center", position: "relative", zIndex: 1,
        lineHeight: "normal", width: "100%",
      }}>
        {iconData.label}
      </span>
    </div>
  );
}

function TabBarSearchButton({ selected = false }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "center",
      width: 54, height: 54, position: "relative",
    }}>
      {selected && (
        <div style={{ position: "absolute", inset: 0, borderRadius: 100, background: "#EDEDED" }} />
      )}
      <Icon name="search" size={34} color={selected ? tokens.color.brand.primary : "#404040"} strokeWidth={selected ? 2 : 1.5} />
    </div>
  );
}

function BottomNavIOS26({ separateSearch = false, minimized = false, activeTab = "Home", tabs = ["Home", "Discover", "Lists", "Account", "Cart"] }) {
  const displayTabs = separateSearch ? tabs.filter(t => t !== "Lists") : tabs;
  return (
    <div style={{
      display: "flex", alignItems: "flex-start", paddingBottom: 25, paddingLeft: 25, paddingRight: 25,
      paddingTop: minimized ? 30 : 16, width: 402, boxSizing: "border-box",
      gap: separateSearch ? 16 : 0, justifyContent: separateSearch ? "flex-end" : "center",
    }}>
      {/* Tab bar pill */}
      <div style={{
        flex: 1, display: "flex", alignItems: "center", justifyContent: "center",
        position: "relative", borderRadius: 296, overflow: "visible",
      }}>
        {/* Glass background */}
        <div style={{
          position: "absolute", inset: -4, borderRadius: 296,
          background: "linear-gradient(90deg, rgba(247,247,247,0.95), rgba(247,247,247,0.92))",
          boxShadow: "inset 0 0 0 0.5px rgba(255,255,255,0.4)",
        }} />
        {!minimized && displayTabs.map((tab) => (
          <TabBarButton key={tab} name={tab} selected={activeTab === tab} />
        ))}
        {minimized && (
          <div style={{ width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <NavIconIOS26 name={activeTab} selected={true} />
          </div>
        )}
      </div>
      {/* Separated search pill */}
      {separateSearch && (
        <div style={{ position: "relative", display: "flex", alignItems: "center", paddingRight: 10 }}>
          <div style={{
            position: "absolute", inset: -4, borderRadius: 296,
            background: "linear-gradient(90deg, rgba(247,247,247,0.95), rgba(247,247,247,0.92))",
            boxShadow: "inset 0 0 0 0.5px rgba(255,255,255,0.4)",
          }} />
          <TabBarSearchButton selected={false} />
        </div>
      )}
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 4. (iOS26) STATUS BAR (node 48489:558)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function StatusBarIOS26({ time = "9:41", size = "Pro" }) {
  const hasDynamicIsland = size !== "Pro";
  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "center",
      width: 390, padding: hasDynamicIsland ? "11px 16px" : "21px 16px 19px",
      gap: hasDynamicIsland ? 6 : 154, boxSizing: "border-box",
    }}>
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", height: 22, paddingTop: 2 }}>
        <span style={{ fontFamily: "'SF Pro', -apple-system, system-ui, sans-serif", fontSize: 17, fontWeight: 590, textAlign: "center", color: "#000" }}>
          {time}
        </span>
      </div>
      {hasDynamicIsland && (
        <div style={{ width: 125, height: 37, borderRadius: 100, background: "#000", flexShrink: 0 }} />
      )}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 7, height: 22, paddingTop: 1 }}>
        {/* Cellular */}
        <svg width={19} height={12} viewBox="0 0 19 12"><rect x={0} y={8} width={3} height={4} rx={1} fill="#000"/><rect x={5} y={5} width={3} height={7} rx={1} fill="#000"/><rect x={10} y={2} width={3} height={10} rx={1} fill="#000"/><rect x={15} y={0} width={3} height={12} rx={1} fill="#000"/></svg>
        {/* WiFi */}
        <svg width={17} height={12} viewBox="0 0 17 12"><path d="M8.5 12a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" fill="#000"/><path d="M4.5 7.5A5.5 5.5 0 018.5 6a5.5 5.5 0 014 1.5" stroke="#000" strokeWidth={1.5} strokeLinecap="round" fill="none"/><path d="M1 4a10 10 0 017.5-3A10 10 0 0116 4" stroke="#000" strokeWidth={1.5} strokeLinecap="round" fill="none"/></svg>
        {/* Battery */}
        <svg width={27} height={13} viewBox="0 0 27 13"><rect x={0.5} y={0.5} width={22} height={12} rx={3} stroke="#000" strokeOpacity={0.35} fill="none"/><rect x={2} y={2} width={19} height={9} rx={2} fill="#000"/><path d="M24 4.5v4a2 2 0 000-4z" fill="#000" fillOpacity={0.35}/></svg>
      </div>
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 5. (iOS26) TOP NAVIGATION — Top Buttons (node 48620:1722)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function TopButtonIOS26({ type = "1 Symbol", label = "Label", iconName = "share", prominent = false }) {
  const isText = type === "Text" || type === "Text - Primary";
  const isPrimary = type === "Text - Primary" || prominent;
  const isBack = type === "Back";
  const bgStyle = isPrimary
    ? { background: "#007AFF", boxShadow: "0px 0px 2px rgba(0,0,0,0.1), 0px 1px 8px rgba(0,0,0,0.12)" }
    : { background: "linear-gradient(90deg, rgba(247,247,247,0.95), rgba(247,247,247,0.92))" };
  const textCol = isPrimary ? "#FFFFFF" : "#404040";
  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "center", gap: 12,
      height: 44, borderRadius: 296, position: "relative", padding: "0 4px",
      ...(!isText && !isBack ? { width: 44 } : { minWidth: 44 }),
    }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 296, ...bgStyle }} />
      {isBack && (
        <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 2, padding: "0 8px", height: 36, borderRadius: 100, color: textCol }}>
          <Icon name="arrowCTALeftIOS" size={20} color={textCol} />
          <span style={{ fontFamily: "'SF Pro', system-ui, sans-serif", fontSize: 17, fontWeight: 510 }}>{label}</span>
        </div>
      )}
      {isText && (
        <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", height: 36, borderRadius: 100, padding: "0 6px" }}>
          <span style={{ fontFamily: "'SF Pro', system-ui, sans-serif", fontSize: 17, fontWeight: 510, color: textCol }}>{label}</span>
        </div>
      )}
      {!isText && !isBack && (
        <div style={{ position: "relative", width: isPrimary ? 36 : 24, height: isPrimary ? 36 : 24, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon name={iconName} size={24} color={textCol} strokeWidth={1.5} />
        </div>
      )}
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 6. (iOS26) TOP TOOLBAR (node 48620:1551)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function TopToolbarIOS26({ style = "Default", title = "Title", subtitle = "Subtitle", showSubtitle = true }) {
  if (style === "Large Title") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 10, width: "100%", paddingBottom: 10 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 16px" }}>
          <TopButtonIOS26 type="Back" label="Label" />
          <div style={{ display: "flex", gap: 8 }}>
            <TopButtonIOS26 type="1 Symbol" iconName="share" />
            <TopButtonIOS26 type="1 Symbol" iconName="more" />
          </div>
        </div>
        <div style={{ padding: "0 16px" }}>
          <div style={{ fontFamily: "'SF Pro', system-ui, sans-serif", fontSize: 34, fontWeight: 700, lineHeight: "41px", color: "#333" }}>
            {title}
          </div>
          {showSubtitle && (
            <div style={{ fontFamily: "'SF Pro', system-ui, sans-serif", fontSize: 15, fontWeight: 510, lineHeight: "20px", color: "#999" }}>
              {subtitle}
            </div>
          )}
        </div>
      </div>
    );
  }
  if (style === "Compact Large") {
    return (
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 5, padding: "0 16px 10px", width: "100%", boxSizing: "border-box" }}>
        <div style={{ flex: 1, fontFamily: "'SF Pro', system-ui, sans-serif", fontSize: 34, fontWeight: 700, lineHeight: "41px", color: "#333" }}>
          {title}
        </div>
        <TopButtonIOS26 type="1 Symbol" iconName="upload" prominent={true} />
      </div>
    );
  }
  // Default: back + title centered + trailing icon
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 16px 10px", width: "100%", boxSizing: "border-box", position: "relative" }}>
      <TopButtonIOS26 type="1 Symbol" iconName="arrowCTALeftIOS" />
      <div style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", fontFamily: "'SF Pro', system-ui, sans-serif", fontSize: 17, fontWeight: 590, lineHeight: "22px", color: "#333", textAlign: "center", whiteSpace: "nowrap" }}>
        {title}
      </div>
      <TopButtonIOS26 type="1 Symbol" iconName="upload" />
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 7. DIVIDER (node 21291:15204)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function Divider({ inset = "None", width = 320 }) {
  const pl = inset === "Left" ? 16 : inset === "Full" ? 16 : 0;
  const pr = inset === "Full" ? 16 : 0;
  return (
    <div style={{ width, paddingLeft: pl, paddingRight: pr, boxSizing: "border-box" }}>
      <div style={{ height: 1, background: tokens.color.background.neutralSubtle, width: "100%" }} />
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 8. DRAG INDICATOR (node 21461:4032)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function DragIndicator({ orientation = "Horizontal", size = "Small" }) {
  const isVert = orientation === "Vertical";
  const dim = size === "Large" ? 80 : 40;
  return (
    <div style={{
      width: isVert ? 4 : dim, height: isVert ? dim : 4,
      display: "flex", alignItems: "center", justifyContent: "center",
      overflow: "hidden",
    }}>
      <div style={{
        width: isVert ? 4 : dim, height: isVert ? dim : 4,
        borderRadius: 4, background: tokens.color.background.inverseSubtle,
      }} />
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 9. NOTIFICATION BADGE (node 21872:4743)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function NotificationBadge({ quantity = "#", maxValue = false, style: badgeStyle = "Primary" }) {
  const isPrimary = badgeStyle === "Primary";
  return (
    <div style={{
      display: "inline-flex", alignItems: "center", justifyContent: "center",
      background: isPrimary ? tokens.color.brand.primary : tokens.color.surface.base,
      borderRadius: 16, padding: "1px 6px", minHeight: 20,
    }}>
      <span style={{
        fontFamily: tokens.font, fontSize: 13, lineHeight: "19.5px",
        color: isPrimary ? tokens.color.label.inverse : tokens.color.label.base,
        textAlign: "center", whiteSpace: "nowrap",
      }}>
        {maxValue ? "99+" : quantity}
      </span>
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 10. STRIKETHROUGH (node 38048:154)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function Strikethrough({ dimensions = 48 }) {
  const heights = { 24: 32, 36: 50, 48: 67, 64: 90, 100: 140, 150: 210 };
  const h = heights[dimensions] || 67;
  return (
    <div style={{
      width: dimensions, height: dimensions,
      display: "flex", alignItems: "center", justifyContent: "center",
      position: "relative", overflow: "hidden",
    }}>
      <div style={{
        width: 1, height: h, borderRadius: 50,
        background: tokens.color.label.disabled,
        border: `1px solid ${tokens.color.surface.base}`,
        transform: "rotate(-45deg)", transformOrigin: "center",
      }} />
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 11. TEXT ACTION / LINK (node 27261:6934)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function TextAction({ text = "Text Action (Link)", color = "Primary", size = "Paragraph", alignment = "Left", active = false }) {
  const colorMap = { Primary: tokens.color.label.primary, Label: tokens.color.label.base, Disabled: tokens.color.label.disabled };
  const sizeMap = { Paragraph: { fontSize: 16, lineHeight: "24px" }, Caption: { fontSize: 13, lineHeight: "19.5px" } };
  const alignMap = { Left: "left", Right: "right", Center: "center" };
  return (
    <div style={{
      display: "flex", justifyContent: alignment === "Right" ? "flex-end" : alignment === "Center" ? "center" : "flex-start",
      position: "relative", cursor: color === "Disabled" ? "default" : "pointer",
    }}>
      <span style={{
        fontFamily: tokens.font, fontWeight: 400, textDecoration: "underline",
        color: colorMap[color], textAlign: alignMap[alignment],
        ...sizeMap[size],
      }}>
        {text}
      </span>
      {active && color !== "Disabled" && (
        <div style={{ position: "absolute", inset: 0, background: tokens.color.label.base, opacity: 0.2 }} />
      )}
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 12. TEXT REVEAL (node 27481:6755)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function TextReveal({ open: initialOpen = false }) {
  const [open, setOpen] = useState(initialOpen);
  const fullText = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.";
  const truncated = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna ali...";
  return (
    <div style={{ width: 343, position: "relative" }}>
      <p style={{ fontFamily: tokens.font, fontSize: 16, lineHeight: "24px", color: tokens.color.label.base, margin: 0 }}>
        {open ? fullText : truncated}
      </p>
      <button
        onClick={() => setOpen(!open)}
        style={{
          position: "absolute", bottom: 0, right: 0,
          fontFamily: tokens.font, fontSize: 16, lineHeight: "24px",
          color: tokens.color.label.base, textDecoration: "underline",
          background: open ? "transparent" : `linear-gradient(90deg, transparent 0%, ${tokens.color.surface.base} 20%)`,
          border: "none", cursor: "pointer", padding: open ? 0 : "0 0 0 24px",
        }}
      >
        {open ? "Less" : "More"}
      </button>
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// LIBRARY SHELL
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

function SectionHeader({ title, subtitle }) {
  return (
    <div style={{ marginBottom: 20, marginTop: 48 }}>
      <h2 style={{ fontFamily: tokens.font, fontSize: 22, fontWeight: 700, color: tokens.color.label.base, margin: 0, lineHeight: "28px" }}>
        {title}
      </h2>
      {subtitle && (
        <p style={{ fontFamily: tokens.font, fontSize: 13, color: tokens.color.label.baseSubtle, margin: "4px 0 0", lineHeight: "18px" }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

function ComponentCard({ title, children, dark = false, noPadding = false }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <div style={{
        fontFamily: tokens.font, fontSize: 11, fontWeight: 600, color: tokens.color.label.disabled,
        textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8,
      }}>
        {title}
      </div>
      <div style={{
        background: dark ? "#1A1A1A" : "#FFFFFF", borderRadius: 16,
        border: `1px solid ${tokens.color.border.secondaryIdle}15`,
        padding: noPadding ? 0 : 24, overflow: "hidden",
        display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center",
      }}>
        {children}
      </div>
    </div>
  );
}

function Tag({ label, active = false }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", padding: "4px 12px",
      borderRadius: 9999, fontSize: 12, fontWeight: 500, fontFamily: tokens.font,
      background: active ? tokens.color.brand.primary : "#F5F5F5",
      color: active ? "#FFF" : tokens.color.label.base,
      cursor: "pointer", transition: "all 0.15s ease", border: "none",
    }}>
      {label}
    </span>
  );
}

export default function Batch5Library() {
  const [activeSection, setActiveSection] = useState("all");
  const sections = [
    { id: "all", label: "All" },
    { id: "topnav", label: "Top Nav" },
    { id: "bottomnav", label: "Bottom Nav (iOS26)" },
    { id: "ios26top", label: "iOS26 Toolbar" },
    { id: "utility", label: "Utility" },
    { id: "text", label: "Text" },
  ];
  const show = (id) => activeSection === "all" || activeSection === id;

  return (
    <div style={{ fontFamily: tokens.font, background: "#FAFAFA", minHeight: "100vh", padding: 40, color: tokens.color.label.base }}>
      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        * { box-sizing: border-box; }
      `}</style>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: 40 }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 4 }}>
            <h1 style={{ fontFamily: tokens.font, fontSize: 32, fontWeight: 700, margin: 0, color: tokens.color.label.base }}>
              Batch 5: Navigation & Utility
            </h1>
            <span style={{
              background: tokens.color.surface.primarySubtle, color: tokens.color.brand.primary,
              fontSize: 12, fontWeight: 600, padding: "3px 10px", borderRadius: 9999,
            }}>
              12 Components
            </span>
          </div>
          <p style={{ fontFamily: tokens.font, fontSize: 14, color: tokens.color.label.baseSubtle, margin: "8px 0 24px", maxWidth: 680 }}>
            Top Nav, Bottom Nav (iOS26), Status Bar (iOS26), Top Toolbar (iOS26), Divider, Drag Indicator, Notification Badge, Strikethrough, Text Action, Text Reveal
          </p>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {sections.map(s => (
              <button key={s.id} onClick={() => setActiveSection(s.id)} style={{
                padding: "6px 14px", borderRadius: 9999, border: "none", fontSize: 13, fontWeight: 500,
                fontFamily: tokens.font, cursor: "pointer",
                background: activeSection === s.id ? tokens.color.brand.primary : "#F5F5F5",
                color: activeSection === s.id ? "#FFFFFF" : tokens.color.label.base,
                transition: "all 0.15s ease",
              }}>
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* ═══ TOP NAVIGATION ═══ */}
        {show("topnav") && (
          <>
            <SectionHeader title="Top Navigation Icon Button" subtitle="Node 22052:11019 · Tap target: 48×48px · Icon: 24×24px centered · Circular shadow background" />
            <ComponentCard title="Type: General">
              <TopNavIconButton icon="cart" />
              <TopNavIconButton icon="share" />
              <TopNavIconButton icon="more" />
              <TopNavIconButton icon="heartUnfilled" />
              <TopNavIconButton icon="search" />
            </ComponentCard>
            <ComponentCard title="Type: Notifications">
              <TopNavIconButton icon="notification" type="Notifications" showBadge={false} />
              <TopNavIconButton icon="notification" type="Notifications" showBadge={true} badgeCount="3" />
              <TopNavIconButton icon="notification" type="Notifications" showBadge={true} badgeCount="99+" />
            </ComponentCard>

            <SectionHeader title="Top Navigation Bar" subtitle="Node 22052:9628 · Platform: iOS (centered title) / Android (left-aligned title + optional search)" />
            <ComponentCard title="iOS — Page Title" noPadding>
              <div style={{ width: "100%", padding: "8px 0" }}>
                <TopNavBar platform="iOS" title="Product Details" rightIcons={[]} />
              </div>
            </ComponentCard>
            <ComponentCard title="Android — Page Title" noPadding>
              <div style={{ width: "100%", padding: "8px 0" }}>
                <TopNavBar platform="Android" title="Product Details" showSearch={false} rightIcons={["cart"]} />
              </div>
            </ComponentCard>
            <ComponentCard title="Android — With Search" noPadding>
              <div style={{ width: "100%", padding: "8px 0" }}>
                <TopNavBar platform="Android" title="" showSearch={true} rightIcons={["cart"]} />
              </div>
            </ComponentCard>
          </>
        )}

        {/* ═══ BOTTOM NAVIGATION iOS26 ═══ */}
        {show("bottomnav") && (
          <>
            <SectionHeader title="(iOS26) Bottom Navigation" subtitle="Node 48486:854 · Frosted glass pill · 5 tabs · Separate search variant · Minimized state" />
            <div style={{
              fontFamily: tokens.font, fontSize: 11, fontWeight: 600, color: "#E06F00",
              background: "#FFF5EB", borderRadius: 8, padding: "8px 14px", marginBottom: 16,
              border: "1px solid #FFD6A5", display: "inline-flex", alignItems: "center", gap: 6,
            }}>
              ⚠ iOS26 pattern: Uses frosted glass pill, differs from existing flat tab bar. See diagnostic notes.
            </div>
            <ComponentCard title="5 Tabs — Home Active (Standard)">
              <BottomNavIOS26 activeTab="Home" />
            </ComponentCard>
            <ComponentCard title="5 Tabs — Cart Active">
              <BottomNavIOS26 activeTab="Cart" />
            </ComponentCard>
            <ComponentCard title="Separate Search — Home Active">
              <BottomNavIOS26 separateSearch={true} activeTab="Home" />
            </ComponentCard>
            <ComponentCard title="Minimized">
              <BottomNavIOS26 minimized={true} activeTab="Home" />
            </ComponentCard>

            <SectionHeader title="Navigation Icons (iOS26)" subtitle="Node 48518:533 · 30×30px · 6 icons: Home, Discover, Account, Lists, Cart, Employee · Selected/unselected + itemsInCart badge" />
            <ComponentCard title="Unselected">
              {["Home", "Discover", "Lists", "Account", "Cart"].map(n => (
                <div key={n} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                  <NavIconIOS26 name={n} selected={false} />
                  <span style={{ fontSize: 10, color: tokens.color.label.baseSubtle }}>{n}</span>
                </div>
              ))}
            </ComponentCard>
            <ComponentCard title="Selected">
              {["Home", "Discover", "Lists", "Account", "Cart"].map(n => (
                <div key={n} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                  <NavIconIOS26 name={n} selected={true} />
                  <span style={{ fontSize: 10, color: tokens.color.brand.primary, fontWeight: 600 }}>{n}</span>
                </div>
              ))}
            </ComponentCard>
            <ComponentCard title="Cart with Items Badge">
              <NavIconIOS26 name="Cart" selected={false} itemsInCart={true} />
              <NavIconIOS26 name="Cart" selected={true} itemsInCart={true} />
            </ComponentCard>

            <SectionHeader title="Tab Bar Button with Text" subtitle="Node 48486:839 · 72×54px · Light/Dark mode · Selected: purple text + #EDEDED bg pill" />
            <ComponentCard title="Light Mode">
              <TabBarButton name="Home" selected={true} mode="Light" />
              <TabBarButton name="Discover" selected={false} mode="Light" />
              <TabBarButton name="Account" selected={false} mode="Light" />
              <TabBarButton name="Cart" selected={false} mode="Light" />
            </ComponentCard>

            <SectionHeader title="Tab Bar Search Button (Separated)" subtitle="Node 48486:828 · 54×54px · Larger search icon (34px) · No label" />
            <ComponentCard title="Search Button States">
              <TabBarSearchButton selected={false} />
              <TabBarSearchButton selected={true} />
            </ComponentCard>
          </>
        )}

        {/* ═══ iOS26 STATUS BAR & TOP TOOLBAR ═══ */}
        {show("ios26top") && (
          <>
            <SectionHeader title="(iOS26) Status Bar" subtitle="Node 48489:558 · iPhone 16 Pro (no island, wide gap) / iPhone 16 (dynamic island spacer 125×37px)" />
            <ComponentCard title="iPhone 16 Pro and 16 Max">
              <StatusBarIOS26 time="9:41" size="Pro" />
            </ComponentCard>
            <ComponentCard title="iPhone 16 and 16 Plus (Dynamic Island)">
              <StatusBarIOS26 time="9:41" size="Standard" />
            </ComponentCard>

            <SectionHeader title="(iOS26) Top Buttons" subtitle="Node 48620:1722 · Frosted glass pill buttons · Types: 1 Symbol, 1 Symbol Prominent, Text, Text Primary, Back, Multi-symbol (6→10)" />
            <ComponentCard title="Button Types">
              <div style={{ display: "flex", flexDirection: "column", gap: 16, width: "100%" }}>
                <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
                  <Tag label="1 Symbol Prominent" active />
                  <TopButtonIOS26 type="1 Symbol" iconName="upload" prominent={true} />
                </div>
                <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
                  <Tag label="1 Symbol" />
                  <TopButtonIOS26 type="1 Symbol" iconName="arrowCTALeftIOS" />
                </div>
                <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
                  <Tag label="Text" />
                  <TopButtonIOS26 type="Text" label="Label" />
                </div>
                <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
                  <Tag label="Text Primary" />
                  <TopButtonIOS26 type="Text - Primary" label="Label" />
                </div>
                <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
                  <Tag label="Back" />
                  <TopButtonIOS26 type="Back" label="Label" />
                </div>
              </div>
            </ComponentCard>

            <SectionHeader title="(iOS26) Top Toolbar" subtitle="Node 48620:1551 · Styles: Default, Compact Large, Large Title, Title 2 Line, Title 2 Line Left" />
            <ComponentCard title="Default" noPadding>
              <div style={{ width: "100%", padding: "12px 0" }}>
                <TopToolbarIOS26 style="Default" title="Page Title" />
              </div>
            </ComponentCard>
            <ComponentCard title="Compact Large" noPadding>
              <div style={{ width: "100%", padding: "12px 0" }}>
                <TopToolbarIOS26 style="Compact Large" title="Page Title" />
              </div>
            </ComponentCard>
            <ComponentCard title="Large Title + Subtitle" noPadding>
              <div style={{ width: "100%", padding: "12px 0" }}>
                <TopToolbarIOS26 style="Large Title" title="Page Title" subtitle="Subtitle text" showSubtitle={true} />
              </div>
            </ComponentCard>
          </>
        )}

        {/* ═══ UTILITY COMPONENTS ═══ */}
        {show("utility") && (
          <>
            <SectionHeader title="Divider" subtitle="Node 21291:15204 · 1px height · Color: #D1D1D6 (border.base) · Inset: None / Left (16px) / Full (16px both)" />
            <ComponentCard title="Inset Variants">
              <div style={{ display: "flex", flexDirection: "column", gap: 24, width: "100%" }}>
                <div><span style={{ fontSize: 11, color: tokens.color.label.disabled, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>None</span><div style={{ marginTop: 8 }}><Divider inset="None" /></div></div>
                <div><span style={{ fontSize: 11, color: tokens.color.label.disabled, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>Left</span><div style={{ marginTop: 8 }}><Divider inset="Left" /></div></div>
                <div><span style={{ fontSize: 11, color: tokens.color.label.disabled, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>Full</span><div style={{ marginTop: 8 }}><Divider inset="Full" /></div></div>
              </div>
            </ComponentCard>

            <SectionHeader title="Drag Indicator" subtitle="Node 21461:4032 · 4px wide bar · Color: #D1D1D6 (background.inverseSubtle) · borderRadius: 4px" />
            <ComponentCard title="All Variants">
              <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
                <div style={{ textAlign: "center" }}>
                  <DragIndicator orientation="Horizontal" size="Small" />
                  <div style={{ fontSize: 10, color: tokens.color.label.disabled, marginTop: 8 }}>H/Small 40×4</div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <DragIndicator orientation="Horizontal" size="Large" />
                  <div style={{ fontSize: 10, color: tokens.color.label.disabled, marginTop: 8 }}>H/Large 80×4</div>
                </div>
                <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <DragIndicator orientation="Vertical" size="Small" />
                  <div style={{ fontSize: 10, color: tokens.color.label.disabled, marginTop: 8 }}>V/Small 4×40</div>
                </div>
                <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <DragIndicator orientation="Vertical" size="Large" />
                  <div style={{ fontSize: 10, color: tokens.color.label.disabled, marginTop: 8 }}>V/Large 4×80</div>
                </div>
              </div>
            </ComponentCard>

            <SectionHeader title="Notification Badge" subtitle="Node 21872:4743 · borderRadius: 16px · Styles: Primary (#7B189F) / White · maxValue: 99+" />
            <ComponentCard title="Primary Style">
              <NotificationBadge quantity="1" />
              <NotificationBadge quantity="5" />
              <NotificationBadge quantity="42" />
              <NotificationBadge maxValue={true} />
            </ComponentCard>
            <ComponentCard title="White Style">
              <div style={{ background: tokens.color.brand.primary, borderRadius: 12, padding: 16, display: "flex", gap: 12 }}>
                <NotificationBadge quantity="1" style="White" />
                <NotificationBadge quantity="12" style="White" />
                <NotificationBadge maxValue={true} style="White" />
              </div>
            </ComponentCard>

            <SectionHeader title="Strikethrough" subtitle="Node 38048:154 · Fixed -45° angle · 1px bar + 1px white border · Color: #93939A (disabled) · 6 sizes" />
            <ComponentCard title="All Dimensions">
              <div style={{ display: "flex", gap: 24, alignItems: "flex-end" }}>
                {[24, 36, 48, 64, 100, 150].map(d => (
                  <div key={d} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                    <div style={{ border: "1px dashed #E0E0E0", borderRadius: 4 }}>
                      <Strikethrough dimensions={d} />
                    </div>
                    <span style={{ fontSize: 10, color: tokens.color.label.disabled }}>{d}px</span>
                  </div>
                ))}
              </div>
            </ComponentCard>
          </>
        )}

        {/* ═══ TEXT COMPONENTS ═══ */}
        {show("text") && (
          <>
            <SectionHeader title="Text Action (Link)" subtitle="Node 27261:6934 · Underline always on · Colors: Primary (#7B189F) / Label (#211E22) / Disabled (#93939A) · Sizes: Paragraph (16/24) / Caption (13/19.5)" />
            <ComponentCard title="Color × Size Matrix">
              <div style={{ display: "grid", gridTemplateColumns: "100px 1fr 1fr 1fr", gap: "12px 24px", width: "100%", alignItems: "center" }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: tokens.color.label.disabled, textTransform: "uppercase" }}></div>
                <div style={{ fontSize: 11, fontWeight: 600, color: tokens.color.label.disabled, textTransform: "uppercase", textAlign: "center" }}>Primary</div>
                <div style={{ fontSize: 11, fontWeight: 600, color: tokens.color.label.disabled, textTransform: "uppercase", textAlign: "center" }}>Label</div>
                <div style={{ fontSize: 11, fontWeight: 600, color: tokens.color.label.disabled, textTransform: "uppercase", textAlign: "center" }}>Disabled</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: tokens.color.label.base }}>Paragraph</div>
                <TextAction color="Primary" size="Paragraph" alignment="Center" />
                <TextAction color="Label" size="Paragraph" alignment="Center" />
                <TextAction color="Disabled" size="Paragraph" alignment="Center" />
                <div style={{ fontSize: 13, fontWeight: 600, color: tokens.color.label.base }}>Caption</div>
                <TextAction color="Primary" size="Caption" alignment="Center" />
                <TextAction color="Label" size="Caption" alignment="Center" />
                <TextAction color="Disabled" size="Caption" alignment="Center" />
              </div>
            </ComponentCard>
            <ComponentCard title="Active / Pressed State">
              <TextAction color="Primary" size="Paragraph" active={true} text="Pressed link" />
              <TextAction color="Label" size="Paragraph" active={true} text="Pressed link" />
            </ComponentCard>
            <ComponentCard title="Alignment">
              <div style={{ width: 300, display: "flex", flexDirection: "column", gap: 8 }}>
                <TextAction alignment="Left" />
                <TextAction alignment="Center" />
                <TextAction alignment="Right" />
              </div>
            </ComponentCard>

            <SectionHeader title="Text Reveal" subtitle="Node 27481:6755 · Truncated body + 'More'/'Less' toggle · Width: 343px · iOS only" />
            <ComponentCard title="Collapsed">
              <TextReveal open={false} />
            </ComponentCard>
            <ComponentCard title="Expanded">
              <TextReveal open={true} />
            </ComponentCard>
          </>
        )}

        {/* ═══ SPECS TABLE ═══ */}
        <div style={{ marginTop: 48 }}>
          <h2 style={{ fontFamily: tokens.font, fontSize: 22, fontWeight: 700, marginBottom: 16 }}>Component Specs Reference</h2>
          <div style={{
            background: "#FFFFFF", borderRadius: 16, padding: 24,
            border: `1px solid ${tokens.color.border.secondaryIdle}15`,
          }}>
            <table style={{ fontSize: 13, lineHeight: "24px", width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid #F0F0F0" }}>
                  <th style={{ textAlign: "left", padding: "10px 12px", fontSize: 11, fontWeight: 600, color: tokens.color.label.disabled, textTransform: "uppercase" }}>Component</th>
                  <th style={{ textAlign: "left", padding: "10px 12px", fontSize: 11, fontWeight: 600, color: tokens.color.label.disabled, textTransform: "uppercase" }}>Dimensions</th>
                  <th style={{ textAlign: "left", padding: "10px 12px", fontSize: 11, fontWeight: 600, color: tokens.color.label.disabled, textTransform: "uppercase" }}>Key Tokens</th>
                  <th style={{ textAlign: "left", padding: "10px 12px", fontSize: 11, fontWeight: 600, color: tokens.color.label.disabled, textTransform: "uppercase" }}>Notes</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Top Nav Icon Button", "48×48px (icon 24px)", "label.baseSubtle, elevation.low", "Tap target matches button size"],
                  ["Top Nav Bar", "Full width, h≈68px", "label.base (title), border.secondaryIdle (search border)", "iOS: centered title; Android: left-aligned + search"],
                  ["Bottom Nav iOS26", "402×96px (w/ safe area)", "Frosted glass pill, #EDEDED selection", "⚠ iOS26 pattern, not in existing system"],
                  ["Nav Icons iOS26", "30×30px", "brand.primary (selected), #404040 (idle)", "Custom icon set, not Homebase system icons"],
                  ["Tab Bar Button", "72×54px", "Sofia Pro 10px Semi Bold/Regular", "Label visibility toggle possible"],
                  ["Tab Bar Search", "54×54px (icon 34px)", "Larger icon than standard tabs", "Separated pill variant"],
                  ["Status Bar iOS26", "390px wide", "SF Pro 17px/590wt", "Dynamic Island spacer: 125×37px"],
                  ["Top Buttons iOS26", "44px height", "Glass BG, #007AFF prominent", "SF Pro Medium 510, r296 pill"],
                  ["Top Toolbar iOS26", "400px wide", "SF Pro Bold 34px / Semibold 17px", "5 styles: Default/Compact/Large/2Line"],
                  ["Divider", "Full width, 1px", "#D1D1D6 (border.base)", "Insets: None/Left(16)/Full(16+16)"],
                  ["Drag Indicator", "40 or 80px × 4px", "#D1D1D6, r4", "H/V orientations × S/L sizes"],
                  ["Notification Badge", "Min 20px height", "brand.primary, r16", "maxValue caps at 99+"],
                  ["Strikethrough", "24-150px square", "#93939A, -45° angle", "1px bar + 1px white border"],
                  ["Text Action", "Auto width", "label.primary (underline)", "3 colors × 2 sizes × 3 alignments"],
                  ["Text Reveal", "343px wide", "label.base, 16/24px", "More/Less toggle, iOS only"],
                ].map(([comp, dims, tkn, note], i) => (
                  <tr key={i} style={{ borderBottom: "1px solid #F8F8F8" }}>
                    <td style={{ padding: "8px 12px", fontWeight: 600 }}>{comp}</td>
                    <td style={{ padding: "8px 12px", color: tokens.color.label.baseSubtle, fontVariantNumeric: "tabular-nums" }}>{dims}</td>
                    <td style={{ padding: "8px 12px", color: tokens.color.label.baseSubtle, fontSize: 12 }}>{tkn}</td>
                    <td style={{ padding: "8px 12px", color: tokens.color.label.baseSubtle, fontSize: 12 }}>{note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
