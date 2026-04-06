import { useState } from "react";

// Homebase Primitives Batch 5 — Navigation & Utility Components
// Extracted from Figma HB V2 App Components (mN0VlXdyPJ8XLn5BOotiGm)
// Font: Sofia Pro primary, Poppins fallback

// ─── DESIGN TOKENS ───
const tokens = {
  color: {
    brand: { primary: "#7B189F", hover: "#893CAA", active: "#5C1277" },
    label: { base: "#211E22", baseSubtle: "#4D4A4F", inverse: "#FFFFFF", primary: "#7B189F", disabled: "#93939A" },
    background: { base: "#FFFFFF", disabled: "#93939A", neutralSubtle: "#D1D1D6", inverseSubtle: "#D1D1D6" },
    border: { base: "#D1D1D6", primary: "#7B189F", secondaryIdle: "#4D4A4F" },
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

// ─── ICON LIBRARY ───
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
// 1. TOP NAVIGATION ICON BUTTON
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export function TopNavigationIconButton({ icon = "cart", type = "General", showBadge = false, badgeCount = "#" }) {
  return (
    <div style={{
      position: "relative", width: 48, height: 48,
      display: "flex", alignItems: "center", justifyContent: "center",
      cursor: "pointer",
    }}>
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

TopNavigationIconButton.COMPONENT_SPEC = {
  figmaNode: "22052:11019",
  version: "Homebase App v1.0",
  props: {
    icon: { type: "string", default: "cart", description: "Icon name from ICONS library" },
    type: { type: "enum", default: "General", options: ["General", "Notifications"] },
    showBadge: { type: "boolean", default: false, description: "Badge visibility (Notifications only)" },
    badgeCount: { type: "string", default: "#", description: "Badge count text" },
  },
  dimensions: "48×48px tap target, 24×24px icon centered",
  tokens: ["label.baseSubtle", "brand.primary", "label.inverse", "elevation.low"],
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 2. TOP NAVIGATION BAR
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export function TopNavigationBar({ platform = "iOS", title = "Title", showSearch = false, showBackButton = true, rightIcons = ["cart"] }) {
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
        <TopNavigationIconButton icon={isIOS ? "arrowCTALeftIOS" : "arrowCTALeftAndroidAndWeb"} />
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
      {rightIcons.map((ic, i) => <TopNavigationIconButton key={i} icon={ic} />)}
    </div>
  );
}

TopNavigationBar.COMPONENT_SPEC = {
  figmaNode: "22052:9628",
  version: "Homebase App v1.0",
  props: {
    platform: { type: "enum", default: "iOS", options: ["iOS", "Android"] },
    title: { type: "string", default: "Title" },
    showSearch: { type: "boolean", default: false, description: "Android only" },
    showBackButton: { type: "boolean", default: true },
    rightIcons: { type: "array", default: ["cart"], description: "Array of icon names" },
  },
  dimensions: "Full width, ~68px height",
  platformDifferences: {
    iOS: "Centered title, 72px right padding",
    Android: "Left-aligned title, optional search bar with camera icon",
  },
  tokens: ["label.base", "border.secondaryIdle", "label.baseSubtle"],
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 3. NAVIGATION ICONS (iOS26)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const IOS26_NAV_ICONS = {
  Home: { icon: "heartUnfilled", label: "Home" },
  Discover: { icon: "search", label: "Discover" },
  Lists: { icon: "heartUnfilled", label: "Lists" },
  Account: { icon: "account", label: "Account" },
  Cart: { icon: "cart", label: "Cart" },
};

export function NavigationIconIOS26({ name = "Home", selected = false, size = 30, itemsInCart = false }) {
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

NavigationIconIOS26.COMPONENT_SPEC = {
  figmaNode: "48518:533",
  version: "iOS26",
  platform: "iOS26 only — custom icon set, not standard Homebase system icons",
  props: {
    name: { type: "enum", default: "Home", options: ["Home", "Discover", "Account", "Lists", "Cart"] },
    selected: { type: "boolean", default: false },
    size: { type: "number", default: 30 },
    itemsInCart: { type: "boolean", default: false, description: "Cart badge overlay" },
  },
  dimensions: "30×30px",
  tokens: ["brand.primary (selected)", "#404040 (unselected)", "label.inverse (badge)"],
  conflicts: "Uses custom iOS26 icon set with outline/filled variants. Selected state uses heavier stroke (2 vs 1.5).",
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 4. TAB BAR BUTTON (with text)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export function TabBarButton({ name = "Home", selected = false, mode = "Light" }) {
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
      <NavigationIconIOS26 name={name} selected={selected} />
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

TabBarButton.COMPONENT_SPEC = {
  figmaNode: "48486:839",
  version: "iOS26",
  platform: "iOS26 Bottom Navigation variant",
  props: {
    name: { type: "enum", default: "Home", options: ["Home", "Discover", "Lists", "Account", "Cart"] },
    selected: { type: "boolean", default: false },
    mode: { type: "enum", default: "Light", options: ["Light", "Dark"] },
  },
  dimensions: "72×54px",
  tokens: ["brand.primary (selected text)", "#EDEDED (light bg pill)", "rgba(18,18,18,0.3) (dark bg pill)"],
  typography: "Sofia Pro 10px, Semi Bold (selected) / Regular (idle)",
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 5. TAB BAR SEARCH BUTTON (separated variant)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export function TabBarSearchButton({ selected = false }) {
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

TabBarSearchButton.COMPONENT_SPEC = {
  figmaNode: "48486:828",
  version: "iOS26",
  platform: "iOS26 Bottom Navigation — separated search pill variant",
  props: {
    selected: { type: "boolean", default: false },
  },
  dimensions: "54×54px, icon 34×34px (larger than standard 30px tab icons)",
  tokens: ["brand.primary (selected)", "#404040 (idle)"],
  notes: "Icon-only button, no label. Used when search is separated into its own pill.",
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 6. BOTTOM NAVIGATION (iOS26)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export function BottomNavigationIOS26({ separateSearch = false, minimized = false, activeTab = "Home", tabs = ["Home", "Discover", "Lists", "Account", "Cart"] }) {
  const displayTabs = separateSearch ? tabs.filter(t => t !== "Lists") : tabs;
  return (
    <div style={{
      display: "flex", alignItems: "flex-start", paddingBottom: 25, paddingLeft: 25, paddingRight: 25,
      paddingTop: minimized ? 30 : 16, width: 402, boxSizing: "border-box",
      gap: separateSearch ? 16 : 0, justifyContent: separateSearch ? "flex-end" : "center",
    }}>
      <div style={{
        flex: 1, display: "flex", alignItems: "center", justifyContent: "center",
        position: "relative", borderRadius: 296, overflow: "visible",
      }}>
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
            <NavigationIconIOS26 name={activeTab} selected={true} />
          </div>
        )}
      </div>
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

BottomNavigationIOS26.COMPONENT_SPEC = {
  figmaNode: "48486:854",
  version: "iOS26",
  platform: "iOS26 ONLY — conflicts with existing Homebase bottom nav",
  documentation: "https://developer.apple.com/design/human-interface-guidelines/tab-bars",
  props: {
    separateSearch: { type: "boolean", default: false, description: "Separates search into its own pill" },
    minimized: { type: "boolean", default: false, description: "Collapses to single active icon" },
    activeTab: { type: "string", default: "Home" },
    tabs: { type: "array", default: ["Home", "Discover", "Lists", "Account", "Cart"] },
  },
  dimensions: "402px wide, 25px safe area bottom, 16-30px top padding",
  tokens: ["Frosted glass pill (gradient)", "#EDEDED (selection)", "brand.primary (selected text)"],
  conflicts: [
    "Uses frosted glass pill with backdrop-blur vs. existing flat white/transparent tab bar",
    "Uses Sofia Pro Semi Bold 10px for selected labels vs. existing Regular 400",
    "Uses fill pill (#EDEDED) selection vs. existing bottom-border indicator",
    "Safe area: 25px bottom vs. existing 34px",
    "Custom iOS26 icon set, not standard Homebase system icons",
  ],
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 7. STATUS BAR (iOS26)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export function StatusBarIOS26({ time = "9:41", size = "Pro" }) {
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
        <svg width={19} height={12} viewBox="0 0 19 12"><rect x={0} y={8} width={3} height={4} rx={1} fill="#000"/><rect x={5} y={5} width={3} height={7} rx={1} fill="#000"/><rect x={10} y={2} width={3} height={10} rx={1} fill="#000"/><rect x={15} y={0} width={3} height={12} rx={1} fill="#000"/></svg>
        <svg width={17} height={12} viewBox="0 0 17 12"><path d="M8.5 12a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" fill="#000"/><path d="M4.5 7.5A5.5 5.5 0 018.5 6a5.5 5.5 0 014 1.5" stroke="#000" strokeWidth={1.5} strokeLinecap="round" fill="none"/><path d="M1 4a10 10 0 017.5-3A10 10 0 0116 4" stroke="#000" strokeWidth={1.5} strokeLinecap="round" fill="none"/></svg>
        <svg width={27} height={13} viewBox="0 0 27 13"><rect x={0.5} y={0.5} width={22} height={12} rx={3} stroke="#000" strokeOpacity={0.35} fill="none"/><rect x={2} y={2} width={19} height={9} rx={2} fill="#000"/><path d="M24 4.5v4a2 2 0 000-4z" fill="#000" fillOpacity={0.35}/></svg>
      </div>
    </div>
  );
}

StatusBarIOS26.COMPONENT_SPEC = {
  figmaNode: "48489:558",
  version: "iOS26",
  platform: "iOS 16 — Pro/Max (no island) vs. Standard (dynamic island spacer)",
  props: {
    time: { type: "string", default: "9:41" },
    size: { type: "enum", default: "Pro", options: ["Pro", "Standard"] },
  },
  dimensions: "390px wide, Pro: 21/19px v-padding, Standard: 11px v-padding, Dynamic Island: 125×37px",
  typography: "SF Pro Semibold 17px/22px, font-weight: 590",
  notes: "Uses SF Pro (Apple system font), not Sofia Pro. Includes cellular, WiFi, battery SVG icons.",
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 8. TOP BUTTONS (iOS26)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export function TopButtonIOS26({ type = "1 Symbol", label = "Label", iconName = "share", prominent = false }) {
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

TopButtonIOS26.COMPONENT_SPEC = {
  figmaNode: "48620:1722",
  version: "iOS26",
  platform: "iOS26 navigation — frosted glass pill buttons",
  props: {
    type: { type: "enum", default: "1 Symbol", options: ["1 Symbol", "Text", "Text - Primary", "Back"] },
    label: { type: "string", default: "Label", description: "Text or Back label" },
    iconName: { type: "string", default: "share", description: "Icon name for Symbol types" },
    prominent: { type: "boolean", default: false, description: "Blue prominent style for 1 Symbol" },
  },
  dimensions: "44px height, r296 pill, Symbol: 44×44px, Text: auto width",
  tokens: ["Frosted glass gradient (standard)", "#007AFF (prominent)", "#404040 (text)", "#FFFFFF (primary text)"],
  typography: "SF Pro Medium 17px, font-weight: 510",
  conflicts: "Uses #007AFF (Apple system blue) for prominent, not #7B189F (Wayfair brand.primary)",
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 9. TOP TOOLBAR (iOS26)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export function TopToolbarIOS26({ style = "Default", title = "Title", subtitle = "Subtitle", showSubtitle = true }) {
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

TopToolbarIOS26.COMPONENT_SPEC = {
  figmaNode: "48620:1551",
  version: "iOS26",
  platform: "iOS Navigation Bars — 5 styles",
  documentation: "https://developer.apple.com/design/human-interface-guidelines/navigation-bars",
  props: {
    style: { type: "enum", default: "Default", options: ["Default", "Compact Large", "Large Title", "Title 2 Line", "Title 2 Line Left"] },
    title: { type: "string", default: "Title" },
    subtitle: { type: "string", default: "Subtitle" },
    showSubtitle: { type: "boolean", default: true, description: "Large Title only" },
  },
  dimensions: "~400px wide, height varies by style",
  typography: {
    "Default": "SF Pro Semibold 17px/-0.43 tracking, centered",
    "Compact Large": "SF Pro Bold 34px/0.4 tracking, left-aligned",
    "Large Title": "SF Pro Bold 34px/0.4 tracking, below controls",
  },
  tokens: ["SF Pro font family (not Sofia Pro)", "#333 title", "#999 subtitle"],
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 10. DIVIDER
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export function Divider({ inset = "None", width = 320 }) {
  const pl = inset === "Left" ? 16 : inset === "Full" ? 16 : 0;
  const pr = inset === "Full" ? 16 : 0;
  return (
    <div style={{ width, paddingLeft: pl, paddingRight: pr, boxSizing: "border-box" }}>
      <div style={{ height: 1, background: tokens.color.background.neutralSubtle, width: "100%" }} />
    </div>
  );
}

Divider.COMPONENT_SPEC = {
  figmaNode: "21291:15204",
  version: "Homebase App v1.1.0",
  props: {
    inset: { type: "enum", default: "None", options: ["None", "Left", "Full"], description: "Left: 16px left, Full: 16px both sides" },
    width: { type: "number", default: 320, description: "Container width" },
  },
  dimensions: "1px height, full width of container",
  tokens: ["background.neutralSubtle (#D1D1D6)"],
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 11. DRAG INDICATOR
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export function DragIndicator({ orientation = "Horizontal", size = "Small" }) {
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

DragIndicator.COMPONENT_SPEC = {
  figmaNode: "21461:4032",
  version: "Homebase App v1.0",
  props: {
    orientation: { type: "enum", default: "Horizontal", options: ["Horizontal", "Vertical"] },
    size: { type: "enum", default: "Small", options: ["Small", "Large"] },
  },
  dimensions: "H/Small: 40×4px, H/Large: 80×4px, V/Small: 4×40px, V/Large: 4×80px",
  tokens: ["background.inverseSubtle (#D1D1D6)", "borderRadius: 4px"],
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 12. NOTIFICATION BADGE
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export function NotificationBadge({ quantity = "#", maxValue = false, style: badgeStyle = "Primary" }) {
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

NotificationBadge.COMPONENT_SPEC = {
  figmaNode: "21872:4743",
  version: "Homebase App v1.0",
  props: {
    quantity: { type: "string", default: "#", description: "Badge count text" },
    maxValue: { type: "boolean", default: false, description: "Shows '99+' when true" },
    style: { type: "enum", default: "Primary", options: ["Primary", "White"] },
  },
  dimensions: "Min 20px height, borderRadius: 16px, padding: 1px v / 6px h",
  tokens: ["brand.primary (Primary bg)", "surface.base (White bg)", "label.inverse", "label.base"],
  typography: "Sofia Pro Regular 13px/19.5px",
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 13. STRIKETHROUGH
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export function Strikethrough({ dimensions = 48 }) {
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

Strikethrough.COMPONENT_SPEC = {
  figmaNode: "38048:154",
  version: "Homebase App v1.0.0",
  props: {
    dimensions: { type: "number", default: 48, options: [24, 36, 48, 64, 100, 150], description: "Square container size" },
  },
  dimensions: "Fixed -45° angle, 1px bar + 1px white border, heights scale with container size",
  tokens: ["label.disabled (#93939A)", "surface.base (#FFFFFF border)"],
  sizeMap: "24→32px, 36→50px, 48→67px, 64→90px, 100→140px, 150→210px",
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 14. TEXT ACTION (Link)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export function TextAction({ text = "Text Action (Link)", color = "Primary", size = "Paragraph", alignment = "Left", active = false }) {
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

TextAction.COMPONENT_SPEC = {
  figmaNode: "27261:6934",
  version: "Homebase App v1.3.0",
  props: {
    text: { type: "string", default: "Text Action (Link)" },
    color: { type: "enum", default: "Primary", options: ["Primary", "Label", "Disabled"] },
    size: { type: "enum", default: "Paragraph", options: ["Paragraph", "Caption"] },
    alignment: { type: "enum", default: "Left", options: ["Left", "Right", "Center"] },
    active: { type: "boolean", default: false, description: "Pressed/active state overlay" },
  },
  dimensions: "Auto width, underline always on",
  tokens: ["label.primary (#7B189F)", "label.base (#211E22)", "label.disabled (#93939A)"],
  typography: "Paragraph: 16px/24px Regular, Caption: 13px/19.5px Regular",
  notes: "Active overlay: 20% opacity label.base. Label color variant uses base, not primary.",
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 15. TEXT REVEAL
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export function TextReveal({ open: initialOpen = false }) {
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

TextReveal.COMPONENT_SPEC = {
  figmaNode: "27481:6755",
  version: "Homebase App v1.0.0",
  platform: "iOS only",
  props: {
    open: { type: "boolean", default: false, description: "Initial expanded state" },
  },
  dimensions: "343px wide, auto height",
  tokens: ["label.base (#211E22)", "surface.base (#FFFFFF gradient)"],
  typography: "Sofia Pro Regular 16px/24px",
  notes: "More/Less toggle uses label.base (not label.primary). Collapsed state has gradient fade behind 'More' link.",
};
