// Homebase Design Tokens and Icons
import { useState, useEffect } from "react";

// Load Poppins font
const fontLink = document.createElement("link");
fontLink.href = "https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap";
fontLink.rel = "stylesheet";
if (!document.querySelector('link[href*="Poppins"]')) {
  document.head.appendChild(fontLink);
}

// Unified design tokens
export const tokens = {
  color: {
    brand: { primary: "#7B189F", hover: "#893CAA", active: "#5C1277" },
    sale: { primary: "#990E35", hover: "#C4113F", active: "#790B33" },
    universal: {
      white: "#FFFFFF", black80: "#211E22", black60: "#4D4A4F", black30: "#93939A", black20: "#D1D1D6",
      greenPrimary: "#245728", greenHover: "#247139", greenActive: "#234414", greenSubtle: "#B3DBB3",
      redPrimary: "#9B1000", redHover: "#C90000", redActive: "#6F2119", redSubtle: "#F8C4C4",
      orangePrimary: "#BD5500", orangeHover: "#F06C00", orangeActive: "#994500", orangeSubtle: "#FFC494",
    },
    surface: { base: "#FFFFFF", inverse: "#211E22", neutralSubtle: "#F5F5F5", primarySubtle: "#F8F3FA" },
    background: {
      base: "#FFFFFF", inverseProminent: "#211E22", inverse: "#4D4A4F", inverseSubtle: "#D1D1D6",
      primary: "#7B189F", primarySubtle: "#E5D1EC", primaryIdle: "#7B189F", primaryHover: "#893CAA", primaryActive: "#5C1277",
      secondaryIdle: "#FFFFFF", secondaryHover: "#F8F3FA", secondaryActive: "#E5D1EC",
      tertiaryIdle: "#FFFFFF", tertiaryHover: "#F5F5F5", tertiaryActive: "#D1D1D6",
      neutral: "#4D4A4F", neutralSubtle: "#D1D1D6",
      positive: "#245728", positiveSubtle: "#B3DBB3",
      negative: "#9B1000", negativeSubtle: "#F8C4C4",
      sale: "#990E35", saleSubtle: "#F2D0D9",
      warning: "#BD5500", warningSubtle: "#FFC494",
      disabled: "#93939A", disabledSubtle: "#F5F5F5",
      veil: "rgba(77,74,79,0.5)",
    },
    label: {
      base: "#211E22", baseSubtle: "#4D4A4F", inverse: "#FFFFFF",
      primary: "#7B189F", primaryIdle: "#7B189F", primaryHover: "#893CAA", primaryActive: "#5C1277",
      sale: "#990E35", positive: "#245728", speedShipping: "#247139", premiumShipping: "#7B189F",
      negative: "#9B1000", warning: "#BD5500", disabled: "#93939A",
    },
    border: {
      base: "#D1D1D6", inverse: "#FFFFFF", primary: "#7B189F",
      primaryIdle: "#7B189F", primaryHover: "#893CAA", primaryActive: "#5C1277",
      secondaryIdle: "#4D4A4F", secondaryHover: "#893CAA", secondaryActive: "#5C1277",
      tertiaryIdle: "#4D4A4F", tertiaryIdleSubtle: "#93939A", tertiaryHover: "#646266", tertiaryActive: "#363438",
      positive: "#245728", negative: "#9B1000", warning: "#BD5500", disabled: "#93939A",
    },
  },
  spacing: { 500: 4, 1000: 8, 1500: 12, 2000: 16, 2500: 20, 3000: 24, 4000: 32, 5000: 40, 6000: 48 },
  radius: { small: 4, medium: 8, large: 12, button: 50, round: 9999 },
  font: "'Sofia Pro', 'Poppins', -apple-system, BlinkMacSystemFont, sans-serif",
  fontSize: { 7000: 40, 6000: 32, 5000: 28, 4000: 27.126, 3500: 21.88, 2000: 17.5, 1000: 16, 500: 13 },
  lineHeight: { 7000: 48, 6000: 38.4, 5000: 33.6, 4000: 32.55, 3500: 28.44, 2000: 24.5, 1000: 24, 500: 19.5 },
  fontWeight: { regular: 400, medium: 500, semibold: 600, bold: 700 },
};

// Icon library from homebase-icons.js
// Homebase System Icons
// Extracted from Figma: 8CakgJLcfA8z5hRrLcsW9H
// 116 icons, all 24x24 viewBox
// Default stroke: #211E22, strokeWidth: 1.5, strokeLinecap: round, strokeLinejoin: round

export const icons = {
  "account": { // account
    paths: [
      { d: "M 21 12 C 21 16.97 16.97 21 12 21 C 7.03 21 3 16.97 3 12 C 3 7.03 7.03 3 12 3 C 16.97 3 21 7.03 21 12 Z", stroke: true },
      { d: "M 15 10 C 15 11.66 13.66 13 12 13 C 10.34 13 9 11.66 9 10 C 9 8.34 10.34 7 12 7 C 13.66 7 15 8.34 15 10 Z", stroke: true },
      { d: "M 6.77 18.98 L 6.77 16.88 C 6.77 14.75 8.5 13.02 10.63 13.02 L 13.37 13.02 C 15.5 13.02 17.23 14.75 17.23 16.88 L 17.23 18.98", stroke: true },
    ]
  },
  "alert": { // alert
    paths: [
      { d: "M 12 3 L 24.73 3 L 24.73 15.73 L 12 15.73 L 12 3 Z", stroke: true },
      { d: "M 12 12.99 L 12 7.99", stroke: true },
      { d: "M 12 15.99 L 12 15.99", stroke: true },
    ]
  },
  "arrowCTALeftAndroidAndWeb": { // arrow-CTA-left (Android + Web)
    paths: [
      { d: "M 11 18 L 5 12 L 11 6", stroke: true },
      { d: "M 5 12 L 19 12", stroke: true },
    ]
  },
  "arrowCTALeftIOS": { // arrow-CTA-left (iOS)
    paths: [
      { d: "M 14 17 L 9 12 L 14 7", stroke: true },
    ]
  },
  "arrowCTARightAndroidAndWeb": { // arrow-CTA-right (Android + Web)
    paths: [
      { d: "M 19 12 L 5 12", stroke: true },
      { d: "M 13 6 L 19 12 L 13 18", stroke: true },
    ]
  },
  "arrowCTARightIOS": { // arrow-CTA-right (iOS)
    paths: [
      { d: "M 14 7 L 19 12 L 14 17", stroke: true },
    ]
  },
  "attachment": { // attachment
    paths: [
      { d: "M 14.86 7 L 8.32 13.54 C 7.73 14.13 7.73 15.08 8.32 15.66 C 8.91 16.24 9.86 16.25 10.44 15.66 L 16.98 9.12 C 18.15 7.95 18.15 6.05 16.98 4.88 C 15.81 3.71 13.91 3.71 12.74 4.88 L 5.32 12.3 C 5.26 12.36 5.2 12.42 5.15 12.48 C 3.57 14.25 3.62 16.96 5.32 18.66 C 7.02 20.36 9.93 20.42 11.68 18.66 L 19.1 11.24", stroke: true },
    ]
  },
  "augmentedRealityAndroid": { // augmented-reality (Android)
    paths: [
      { d: "M 7.27 4 L 5.03 4 L 5.03 6.27", stroke: true },
      { d: "M 17.82 4 L 19.94 4 L 19.95 6.31", stroke: true },
      { d: "M 5 16.75 L 5 19.04 L 7.19 19.04", stroke: true },
      { d: "M 19.96 16.84 L 19.96 19.06 L 17.72 19.06", stroke: true },
      { d: "M 8.05 8.77 L 12.45 6.27 L 16.95 8.87 L 16.95 14.02 L 12.55 16.77 L 8.05 14.27 L 8.05 8.77 Z", stroke: true },
      { d: "M 8.25 9.07 L 12.45 11.5 L 16.75 9.07", stroke: true },
      { d: "M 12.55 11.5 L 12.55 16.27", stroke: true },
    ]
  },
  "augmentedRealityIOS": { // augmented-reality (iOS)
    paths: [
      { d: "M 11.67 3.45 L 19.47 7.95 L 19.47 16.95 L 11.67 21.45 L 3.92 16.95 L 3.92 7.95 L 11.67 3.45 Z", stroke: true, strokeWidth: 0.45 },
      { d: "M 11.67 3.75 L 11.67 21.25", stroke: true, strokeWidth: 0.45 },
      { d: "M 4.17 8.15 L 19.17 16.75", stroke: true, strokeWidth: 0.45 },
      { d: "M 4.17 16.75 L 19.17 8.15", stroke: true, strokeWidth: 0.45 },
      { d: "M 6.27 6.8 L 4.1 8.05 L 4.1 10.55", stroke: true, strokeWidth: 0.8 },
      { d: "M 4.37 8.25 L 6.22 9.31", stroke: true, strokeWidth: 0.8 },
      { d: "M 5.2 16.21 L 3 17.49 L 3 19.97", stroke: true, strokeWidth: 0.8 },
      { d: "M 4.37 16.65 L 6.26 17.69", stroke: true, strokeWidth: 0.8 },
      { d: "M 14.98 3 L 12.8 4.28 L 12.76 6.85", stroke: true, strokeWidth: 0.8 },
      { d: "M 11.67 4.24 L 13.52 5.3", stroke: true, strokeWidth: 0.8 },
      { d: "M 12.79 21.9 L 10.61 23.18 L 10.57 25.76", stroke: true, strokeWidth: 0.8 },
      { d: "M 11.7 20.86 L 13.55 21.92", stroke: true, strokeWidth: 0.8 },
      { d: "M 22.62 8.65 L 20.42 9.9 L 20.4 12.44", stroke: true, strokeWidth: 0.8 },
      { d: "M 18.93 8.24 L 20.75 9.32", stroke: true, strokeWidth: 0.8 },
      { d: "M 21.65 18.06 L 19.41 19.29 L 19.37 21.86", stroke: true, strokeWidth: 0.8 },
      { d: "M 18.97 16.65 L 20.85 17.79", stroke: true, strokeWidth: 0.8 },
      { d: "M 9.47 11.15 L 11.67 12.45 M 11.67 12.45 L 13.92 11.15 M 11.67 12.45 L 11.67 15", stroke: true, strokeWidth: 0.8 },
    ]
  },
  "blocked": { // blocked
    paths: [
      { d: "M 20.96 12.48 C 20.96 17.16 17.16 20.96 12.48 20.96 C 7.8 20.96 4 17.16 4 12.48 C 4 7.8 7.8 4 12.48 4 C 17.16 4 20.96 7.8 20.96 12.48 Z", stroke: true },
      { d: "M 18.47 18.47 L 6.48 6.48", stroke: true },
    ]
  },
  "camera": { // camera
    paths: [
      { d: "M 16 12 C 16 14.21 14.21 16 12 16 C 9.79 16 8 14.21 8 12 C 8 9.79 9.79 8 12 8 C 14.21 8 16 9.79 16 12 Z", stroke: true },
      { d: "M 20 6 L 18 6 L 17 4 L 7 4 L 6 6 L 4 6 C 3.45 6 3 6.45 3 7 L 3 18 C 3 18.55 3.45 19 4 19 L 20 19 C 20.55 19 21 18.55 21 18 L 21 7 C 21 6.45 20.55 6 20 6 Z", stroke: true },
    ]
  },
  "captions": { // captions
    paths: [
      { d: "M 3 5 L 21 5 L 21 19 L 3 19 L 3 5 Z", stroke: true },
      { d: "M 10.62 10.22 C 10.18 9.81 9.59 9.56 8.94 9.56 C 7.59 9.56 6.49 10.66 6.49 12.01 C 6.49 13.36 7.59 14.46 8.94 14.46 C 9.59 14.46 10.19 14.2 10.63 13.78 L 10.76 13.65", stroke: true },
      { d: "M 17.35 10.22 C 16.91 9.81 16.32 9.56 15.67 9.56 C 14.32 9.56 13.22 10.66 13.22 12.01 C 13.22 13.36 14.32 14.46 15.67 14.46 C 16.32 14.46 16.92 14.2 17.36 13.78 L 17.49 13.65", stroke: true },
    ]
  },
  "cart": { // cart
    paths: [
      { d: "M 7.5 13 L 5.45 3 L 3 3", stroke: true },
      { d: "M 19.02 17.96 L 5.09 17.96 L 7.5 13.04 L 19.02 13.04 L 21 5.04 L 6.45 5.04", stroke: true },
      { d: "M 8.5 20 C 8.5 20.28 8.28 20.5 8 20.5 C 7.72 20.5 7.5 20.28 7.5 20 C 7.5 19.72 7.72 19.5 8 19.5 C 8.28 19.5 8.5 19.72 8.5 20 Z", fill: true, stroke: true },
      { d: "M 16.5 20 C 16.5 20.28 16.28 20.5 16 20.5 C 15.72 20.5 15.5 20.28 15.5 20 C 15.5 19.72 15.72 19.5 16 19.5 C 16.28 19.5 16.5 19.72 16.5 20 Z", fill: true, stroke: true },
    ]
  },
  "cartAdd": { // cart-add
    paths: [
      { d: "M 7.5 13 L 5.45 3 L 3 3", stroke: true },
      { d: "M 19.02 17.96 L 5.09 17.96 L 7.5 13.04 L 19.02 13.04 L 21 5.04", stroke: true },
      { d: "M 8.5 20 C 8.5 20.28 8.28 20.5 8 20.5 C 7.72 20.5 7.5 20.28 7.5 20 C 7.5 19.72 7.72 19.5 8 19.5 C 8.28 19.5 8.5 19.72 8.5 20 Z", fill: true, stroke: true },
      { d: "M 16.5 20 C 16.5 20.28 16.28 20.5 16 20.5 C 15.72 20.5 15.5 20.28 15.5 20 C 15.5 19.72 15.72 19.5 16 19.5 C 16.28 19.5 16.5 19.72 16.5 20 Z", fill: true, stroke: true },
      { d: "M 16.5 7 L 10.5 7", stroke: true },
      { d: "M 13.5 10 L 13.5 4", stroke: true },
    ]
  },
  "chat": { // chat
    paths: [
      { d: "M 4 4 L 4 15 L 8 15 L 8 19 L 12 15 L 20 15 L 20 4 L 4 4 Z", stroke: true },
    ]
  },
  "check": { // check
    paths: [
      { d: "M 17 7 L 10.45 16.74 L 6 12.2", stroke: true },
    ]
  },
  "chevronCarouselLeft": { // chevron-carousel left
    paths: [
      { d: "M 14.5 19 L 7.5 12 L 14.5 5", stroke: true },
    ]
  },
  "chevronCarouselRight": { // chevron-carousel right
    paths: [
      { d: "M 9.5 19 L 16.5 12 L 9.5 5", stroke: true },
    ]
  },
  "chevronDown": { // chevron-down
    paths: [
      { d: "M 17 10.5 L 12 15.5 L 7 10.5", stroke: true },
    ]
  },
  "chevronDownFilled": { // chevron-down-filled
    paths: [
      { d: "M 17 10 L 12 15 L 7 10 L 17 10 Z", fill: true, stroke: true },
    ]
  },
  "chevronLeftFilled": { // chevron-left-filled
    paths: [
      { d: "M 14 17 L 9 12 L 14 7 L 14 17 Z", fill: true, stroke: true },
    ]
  },
  "chevronRightFilled": { // chevron-right-filled
    paths: [
      { d: "M 9 17 L 14 12 L 9 7 L 9 17 Z", fill: true, stroke: true },
    ]
  },
  "chevronUp": { // chevron-up
    paths: [
      { d: "M 7.03 13.5 L 12.03 8.5 L 17.03 13.5", stroke: true },
    ]
  },
  "chevronUpFilled": { // chevron-up-filled
    paths: [
      { d: "M 7 15 L 12 10 L 17 15 L 7 15 Z", fill: true, stroke: true },
    ]
  },
  "creditCard": { // credit-card
    paths: [
      { d: "M 4 6 L 20 6 C 20.55 6 21 6.45 21 7 L 21 17 C 21 17.55 20.55 18 20 18 L 4 18 C 3.45 18 3 17.55 3 17 L 3 7 C 3 6.45 3.45 6 4 6 Z", stroke: true },
      { d: "M 3 10.37 L 21 10.37", stroke: true },
    ]
  },
  "copy": { // copy
    paths: [
      { d: "M 9 8 L 19 8 L 19 20 L 9 20 L 9 8 Z", stroke: true },
      { d: "M 9 16 L 5 16 L 5 4 L 15 4 L 15 8", stroke: true },
    ]
  },
  "date": { // date
    paths: [
      { d: "M 4 5.98 L 20 5.98 L 20 19.98 L 4 19.98 L 4 5.98 Z", stroke: true },
      { d: "M 8 8.95 L 8 4", stroke: true },
      { d: "M 12 8.95 L 12 4", stroke: true },
      { d: "M 16 8.95 L 16 4", stroke: true },
      { d: "M 7.5 11.99 L 8.5 11.99 L 8.5 12.99 L 7.5 12.99 L 7.5 11.99 Z", stroke: true },
      { d: "M 7.5 15.99 L 8.5 15.99 L 8.5 16.99 L 7.5 16.99 L 7.5 15.99 Z", stroke: true },
      { d: "M 11.5 11.99 L 12.5 11.99 L 12.5 12.99 L 11.5 12.99 L 11.5 11.99 Z", stroke: true },
      { d: "M 11.5 15.99 L 12.5 15.99 L 12.5 16.99 L 11.5 16.99 L 11.5 15.99 Z", stroke: true },
      { d: "M 15.5 11.99 L 16.5 11.99 L 16.5 12.99 L 15.5 12.99 L 15.5 11.99 Z", stroke: true },
      { d: "M 15.5 15.99 L 16.5 15.99 L 16.5 16.99 L 15.5 16.99 L 15.5 15.99 Z", stroke: true },
    ]
  },
  "decrease": { // decrease
    paths: [
      { d: "M 19.5 12 L 7.5 12", stroke: true },
    ]
  },
  "delete": { // delete
    paths: [
      { d: "M 18 6.96 L 18 20.96 L 6 20.96 L 6 6.96", stroke: true },
      { d: "M 4 6.96 L 20 6.96", stroke: true },
      { d: "M 14 6.96 L 14 20.96", stroke: true },
      { d: "M 10 6.96 L 10 20.96", stroke: true },
      { d: "M 15.25 6.93 L 15.25 6.2 C 15.25 4.43 13.79 3 12 3 C 10.21 3 8.75 4.43 8.75 6.2 L 8.75 6.93", stroke: true },
    ]
  },
  "dismiss": { // dismiss
    paths: [
      { d: "M 16 16 L 8 8", stroke: true },
      { d: "M 8 16 L 16 8", stroke: true },
    ]
  },
  "download": { // download
    paths: [
      { d: "M 20 17 L 20 21 L 4 21 L 4 17", stroke: true },
      { d: "M 12 17 L 12 3", stroke: true },
      { d: "M 18 11 L 12 17 L 6 11", stroke: true },
    ]
  },
  "downloadCenter": { // download-center
    paths: [
      { d: "M 19 21 L 5 21 L 5 3 L 14 3 L 19 8 L 19 21 Z", stroke: true },
      { d: "M 14 3 L 14 8 L 19 8", stroke: true },
      { d: "M 14.5 14.99 L 12.01 17.5 L 9.49 15", stroke: true },
      { d: "M 12 17.5 L 12 11", stroke: true },
    ]
  },
  "dragHandle": { // drag-handle
    paths: [
      { d: "M 9.25 6 C 9.25 6.69 8.69 7.25 8 7.25 C 7.31 7.25 6.75 6.69 6.75 6 C 6.75 5.31 7.31 4.75 8 4.75 C 8.69 4.75 9.25 5.31 9.25 6 Z", fill: true, stroke: false },
      { d: "M 17.25 6 C 17.25 6.69 16.69 7.25 16 7.25 C 15.31 7.25 14.75 6.69 14.75 6 C 14.75 5.31 15.31 4.75 16 4.75 C 16.69 4.75 17.25 5.31 17.25 6 Z", fill: true, stroke: false },
      { d: "M 9.25 12 C 9.25 12.69 8.69 13.25 8 13.25 C 7.31 13.25 6.75 12.69 6.75 12 C 6.75 11.31 7.31 10.75 8 10.75 C 8.69 10.75 9.25 11.31 9.25 12 Z", fill: true, stroke: false },
      { d: "M 17.25 12 C 17.25 12.69 16.69 13.25 16 13.25 C 15.31 13.25 14.75 12.69 14.75 12 C 14.75 11.31 15.31 10.75 16 10.75 C 16.69 10.75 17.25 11.31 17.25 12 Z", fill: true, stroke: false },
      { d: "M 9.25 18 C 9.25 18.69 8.69 19.25 8 19.25 C 7.31 19.25 6.75 18.69 6.75 18 C 6.75 17.31 7.31 16.75 8 16.75 C 8.69 16.75 9.25 17.31 9.25 18 Z", fill: true, stroke: false },
      { d: "M 17.25 18 C 17.25 18.69 16.69 19.25 16 19.25 C 15.31 19.25 14.75 18.69 14.75 18 C 14.75 17.31 15.31 16.75 16 16.75 C 16.69 16.75 17.25 17.31 17.25 18 Z", fill: true, stroke: false },
    ]
  },
  "edit": { // edit
    paths: [
      { d: "M 8.71 4.88 L 4.83 8.78", stroke: true },
      { d: "M 20.04 16.12 L 20.04 20.04 L 16.12 20.04 L 2.5 6.42 L 6.41 2.5 L 20.04 16.12 Z", stroke: true },
    ]
  },
  "email": { // email
    paths: [
      { d: "M 21 6 L 12 13.34 C 12 13.34 6.51 8.87 3 6", stroke: true },
      { d: "M 3 6 L 21 6 L 21 18 L 3 18 L 3 6 Z", stroke: true },
    ]
  },
  "filter": { // filter
    paths: [
      { d: "M 19 12 L 21 12", stroke: true },
      { d: "M 13 18 L 21 18", stroke: true },
      { d: "M 10 6 L 21 6", stroke: true },
      { d: "M 3 12 L 15 12", stroke: true },
      { d: "M 3 18 L 9 18", stroke: true },
      { d: "M 3 6 L 6 6", stroke: true },
      { d: "M 8 8 C 9.1 8 10 7.1 10 6 C 10 4.9 9.1 4 8 4 C 6.9 4 6 4.9 6 6 C 6 7.1 6.9 8 8 8 Z", stroke: true },
      { d: "M 17 14 C 18.1 14 19 13.1 19 12 C 19 10.9 18.1 10 17 10 C 15.9 10 15 10.9 15 12 C 15 13.1 15.9 14 17 14 Z", stroke: true },
      { d: "M 11 20 C 12.1 20 13 19.1 13 18 C 13 16.9 12.1 16 11 16 C 9.9 16 9 16.9 9 18 C 9 19.1 9.9 20 11 20 Z", stroke: true },
    ]
  },
  "flip": { // flip
    paths: [
      { d: "M 4.2 7.5 C 5.76 4.81 8.66 3 11.99 3 C 16.96 3 20.99 7.03 20.99 12 L 16.43 9.87", stroke: true },
      { d: "M 19.79 16.5 C 18.23 19.19 15.33 21 12 21 C 7.03 21 3 16.97 3 12 L 7.56 14.13", stroke: true },
    ]
  },
  "folder": { // folder
    paths: [
      { d: "M 20 7.02 L 10.5 7.02 L 9 4 L 3 4 L 3 18.02 C 3 18.57 3.45 19.02 4 19.02 L 20 19.02 C 20.55 19.02 21 18.57 21 18.02 L 21 8.02 C 21 7.47 20.55 7.02 20 7.02 Z", stroke: true },
    ]
  },
  "fullScreen": { // full-screen
    paths: [
      { d: "M 4 14 L 4 20 L 10 20", stroke: true },
      { d: "M 14 20 L 20 20 L 20 14", stroke: true },
      { d: "M 20 10 L 20 4 L 14 4", stroke: true },
      { d: "M 10 4 L 4 4 L 4 10", stroke: true },
    ]
  },
  "grid": { // grid
    paths: [
      { d: "M 4.5 4.5 L 9.5 4.5 L 9.5 9.5 L 4.5 9.5 L 4.5 4.5 Z", stroke: true },
      { d: "M 4.5 14.5 L 9.5 14.5 L 9.5 19.5 L 4.5 19.5 L 4.5 14.5 Z", stroke: true },
      { d: "M 14.5 4.5 L 19.5 4.5 L 19.5 9.5 L 14.5 9.5 L 14.5 4.5 Z", stroke: true },
      { d: "M 14.5 14.5 L 19.5 14.5 L 19.5 19.5 L 14.5 19.5 L 14.5 14.5 Z", stroke: true },
    ]
  },
  "groupGifting": { // group-gifting
    paths: [
      { d: "M 14.25 9.59 C 14.25 10.83 13.24 11.84 12 11.84 C 10.76 11.84 9.75 10.83 9.75 9.59 C 9.75 8.35 10.76 7.34 12 7.34 C 13.24 7.34 14.25 8.35 14.25 9.59 Z", stroke: true },
      { d: "M 7.41 18.71 L 7.41 15.58 C 7.41 13.71 8.92 12.2 10.79 12.2 L 13.19 12.2 C 15.06 12.2 16.57 13.71 16.57 15.58 L 16.57 18.71", stroke: true },
      { d: "M 15.77 6.19 C 16.05 6.07 16.36 6 16.68 6 C 17.92 6 18.93 7.01 18.93 8.25 C 18.93 9.14 18.41 9.91 17.66 10.28", stroke: true },
      { d: "M 21 14.71 L 21 13.66 C 21 11.79 19.49 10.28 17.62 10.28 L 17.1 10.28", stroke: true },
      { d: "M 8.23 6.19 C 7.95 6.07 7.64 6 7.32 6 C 6.08 6 5.07 7.01 5.07 8.25 C 5.07 9.14 5.59 9.91 6.34 10.28", stroke: true },
      { d: "M 3 14.71 L 3 13.66 C 3 11.79 4.51 10.28 6.38 10.28 L 6.9 10.28", stroke: true },
    ]
  },
  "heartFilled": { // heart-filled
    paths: [
      { d: "M 11.94 20 C 11.81 20 11.69 19.95 11.6 19.86 L 4.21 12.2 C 3.42 11.27 3 10.12 3 8.95 C 3 6.22 5.16 4 7.83 4 C 9.54 4 11.09 4.93 11.94 6.4 C 12.8 4.93 14.35 4 16.05 4 C 18.71 4 20.88 6.22 20.88 8.95 C 20.88 10.12 20.46 11.27 19.69 12.17 L 12.28 19.85 C 12.19 19.94 12.07 20 11.94 20 Z", fill: true, stroke: true },
    ]
  },
  "heartUnfilled": { // heart-unfilled
    paths: [
      { d: "M 11.94 20 C 11.81 20 11.69 19.95 11.6 19.86 L 4.21 12.2 C 3.42 11.27 3 10.12 3 8.95 C 3 6.22 5.16 4 7.83 4 C 9.54 4 11.09 4.93 11.94 6.4 C 12.8 4.93 14.35 4 16.05 4 C 18.71 4 20.88 6.22 20.88 8.95 C 20.88 10.12 20.46 11.27 19.69 12.17 L 12.28 19.85 C 12.19 19.95 12 20 11.94 20 Z", stroke: true },
    ]
  },
  "helpCenter": { // help-center
    paths: [
      { d: "M 9.4 10.82 C 9.36 10.63 9.34 10.44 9.34 10.24 C 9.34 8.77 10.53 7.58 12 7.58 C 13.47 7.58 14.66 8.77 14.66 10.24 C 14.66 11.02 14.03 11.96 13.03 12.46 C 12.46 12.74 11.89 13.13 11.89 14.42", stroke: true },
      { d: "M 21 12 C 21 16.97 16.97 21 12 21 C 7.03 21 3 16.97 3 12 C 3 7.03 7.03 3 12 3 C 16.97 3 21 7.03 21 12 Z", stroke: true },
      { d: "M 11.92 17 L 11.92 17", stroke: true },
    ]
  },
  "hide": { // hide
    paths: [
      { d: "M 15 12 C 15 13.66 13.66 15 12 15 C 10.34 15 9 13.66 9 12 C 9 10.34 10.34 9 12 9 C 13.66 9 15 10.34 15 12 Z", stroke: true },
      { d: "M 12 6 C 8.08 6 4.69 8.44 3 12 C 4.69 15.56 8.08 18 12 18 C 15.92 18 19.31 15.56 21 12 C 19.31 8.44 15.92 6 12 6 Z", stroke: true },
      { d: "M 4 4 L 20 20", stroke: true },
    ]
  },
  "idFace": { // id-face
    paths: [
      { d: "M 4 16 L 4 20 L 8 20", stroke: true },
      { d: "M 16 20 L 20 20 L 20 16", stroke: true },
      { d: "M 20 8 L 20 4 L 16 4", stroke: true },
      { d: "M 8 4 L 4 4 L 4 8", stroke: true },
      { d: "M 8 12 C 8 14.21 9.79 16 12 16 C 14.21 16 16 14.21 16 12", stroke: true },
      { d: "M 14 9.5 L 14 8.5", stroke: true },
      { d: "M 10 9.5 L 10 8.5", stroke: true },
    ]
  },
  "idTouch": { // id-touch
    paths: [
      { d: "M 12 12 C 14.17 14.17 14.33 17.59 12.48 19.95", stroke: true },
      { d: "M 5.63 18.37 C 6.8 19.54 8.7 19.54 9.87 18.37 C 11.04 17.2 11.04 15.3 9.87 14.13 C 8.7 12.96 8.7 11.06 9.87 9.89 C 11.04 8.72 12.94 8.72 14.11 9.89 C 17.12 12.9 17.55 17.53 15.4 21", stroke: true },
      { d: "M 7.75 16.25 C 5.41 13.91 5.41 10.11 7.75 7.76 C 10.09 5.42 13.89 5.42 16.24 7.76", stroke: true },
      { d: "M 7.99 3.94 C 11.36 2.27 15.55 2.83 18.36 5.64", stroke: true },
      { d: "M 3.59 15.21 C 2.37 12 3.05 8.23 5.64 5.64", stroke: true },
      { d: "M 18.36 5.64 C 19.36 6.64 20.12 7.89 20.56 9.1", stroke: true },
      { d: "M 19.57 18.3 C 19.91 15.34 19.57 12.6 17.85 9.78", stroke: true },
    ]
  },
  "image": { // image
    paths: [
      { d: "M 4 4 L 4 20 L 20 20 L 20 4 L 4 4 Z", stroke: true },
      { d: "M 4 20 L 10.5 12.5 L 14 15.5 L 17 14.5 L 20 18.5", stroke: true },
      { d: "M 16.5 8.8 L 15.8 9.5 L 16.5 10.2 L 17.2 9.5 L 16.5 8.8 Z", fill: true, stroke: true },
    ]
  },
  "increase": { // increase
    paths: [
      { d: "M 18 12 L 6 12", stroke: true },
      { d: "M 12 18 L 12 6", stroke: true },
    ]
  },
  "information": { // information
    paths: [
      { d: "M 21 12 C 21 16.97 16.97 21 12 21 C 7.03 21 3 16.97 3 12 C 3 7.03 7.03 3 12 3 C 16.97 3 21 7.03 21 12 Z", stroke: true },
      { d: "M 12 11.54 L 12 15.54", stroke: true },
      { d: "M 12 8.5 L 12 8.5", stroke: true },
    ]
  },
  "installation": { // installation
    paths: [
      { d: "M 6.25 9.45 L 9.45 6.24 L 5.95 2.74 C 5.95 2.74 8.8 1.83 11 3.99 C 13.08 6.01 12.52 8.51 12.52 8.51 L 19.8 15.79 C 20.83 16.82 20.81 18.54 19.68 19.67 C 18.54 20.8 16.82 20.82 15.8 19.8 L 8.51 12.51 C 8.51 12.51 6.03 13.07 3.99 11 C 1.83 8.8 2.74 5.94 2.74 5.94 L 6.25 9.45 Z", stroke: true },
    ]
  },
  "jumpToFirst": { // jump to first
    paths: [
      { d: "M 18.37 19 L 11.37 12 L 18.37 5", stroke: true },
      { d: "M 7 5 L 7 19", stroke: true },
    ]
  },
  "jumpToLast": { // jump to last
    paths: [
      { d: "M 5.63 19 L 12.63 12 L 5.63 5", stroke: true },
      { d: "M 17 5 L 17 19", stroke: true },
    ]
  },
  "language": { // language
    paths: [
      { d: "M 21 12 C 21 16.97 16.97 21 12 21 C 7.03 21 3 16.97 3 12 C 3 7.03 7.03 3 12 3 C 16.97 3 21 7.03 21 12 Z", stroke: true },
      { d: "M 12.02 20.97 C 9.05 19.34 7 15.93 7 12 C 7 8.07 9.04 4.66 12.02 3.03", stroke: true },
      { d: "M 11.99 3.03 C 14.96 4.66 17.01 8.07 17.01 12 C 17.01 15.93 14.97 19.34 11.99 20.97", stroke: true },
      { d: "M 3.75 8.5 L 20.25 8.5", stroke: true },
      { d: "M 3.75 15.5 L 20.25 15.5", stroke: true },
    ]
  },
  "list": { // list
    paths: [
      { d: "M 4.5 4.5 L 9.5 4.5 L 9.5 9.5 L 4.5 9.5 L 4.5 4.5 Z", stroke: true },
      { d: "M 4.5 14.5 L 9.5 14.5 L 9.5 19.5 L 4.5 19.5 L 4.5 14.5 Z", stroke: true },
      { d: "M 14.5 4.5 L 19.5 4.5", stroke: true },
      { d: "M 19.5 9.5 L 14.5 9.5", stroke: true },
      { d: "M 19.5 19.5 L 14.5 19.5", stroke: true },
      { d: "M 14.5 14.5 L 19.5 14.5", stroke: true },
    ]
  },
  "liveHelp": { // live-help
    paths: [
      { d: "M 4 15.96 L 4 10.04 C 4 5.62 7.6 3 12 3 C 16.4 3 20 5.61 20 10.04 L 20 17.98 C 20 19.69 18.7 21 17 21 L 11.5 21", stroke: true },
      { d: "M 4 11 L 5.4 11 C 6.5 11 7.4 11.9 7.4 13 L 7.4 14.2 C 7.4 15.3 6.5 16.2 5.4 16.2 L 4 16.2", stroke: true },
      { d: "M 20 16.4 L 18.6 16.4 C 17.5 16.4 16.6 15.5 16.6 14.4 L 16.6 13.1 C 16.6 12 17.5 11 18.6 11 L 20 11", stroke: true },
      { d: "M 11.5 19.7 L 12.7 19.7 C 13.3 19.7 13.8 20.2 13.8 20.8 C 13.8 21.4 13.3 21.9 12.7 21.9 L 11.5 21.9 C 10.9 21.9 10.4 21.4 10.4 20.8 C 10.4 20.2 10.9 19.7 11.5 19.7 Z", stroke: true },
    ]
  },
  "location": { // location
    paths: [
      { d: "M 5 9.86 C 5 6.07 8.13 3 12 3 C 15.87 3 19 6.07 19 9.86 C 19 13.65 12 21 12 21 C 12 21 5 13.64 5 9.86 Z", stroke: true },
      { d: "M 12 12 C 13.1 12 14 11.1 14 10 C 14 8.9 13.1 8 12 8 C 10.9 8 10 8.9 10 10 C 10 11.1 10.9 12 12 12 Z", stroke: true },
    ]
  },
  "locked": { // locked
    paths: [
      { d: "M 5 9 L 19 9 L 19 20 L 5 20 L 5 9 Z", stroke: true },
      { d: "M 16 9 L 16 8 C 16 5.79 14.21 4 12 4 C 9.79 4 8 5.79 8 8 L 8 9", stroke: true },
      { d: "M 12 16 L 12 12", stroke: true },
    ]
  },
  "menu": { // menu
    paths: [
      { d: "M 3 12 L 21 12", stroke: true },
      { d: "M 3 18 L 21 18", stroke: true },
      { d: "M 3 6 L 21 6", stroke: true },
    ]
  },
  "more": { // more
    paths: [
      { d: "M 7.25 12 C 7.25 12.69 6.69 13.25 6 13.25 C 5.31 13.25 4.75 12.69 4.75 12 C 4.75 11.31 5.31 10.75 6 10.75 C 6.69 10.75 7.25 11.31 7.25 12 Z", fill: true, stroke: false },
      { d: "M 13.25 12 C 13.25 12.69 12.69 13.25 12 13.25 C 11.31 13.25 10.75 12.69 10.75 12 C 10.75 11.31 11.31 10.75 12 10.75 C 12.69 10.75 13.25 11.31 13.25 12 Z", fill: true, stroke: false },
      { d: "M 19.25 12 C 19.25 12.69 18.69 13.25 18 13.25 C 17.31 13.25 16.75 12.69 16.75 12 C 16.75 11.31 17.31 10.75 18 10.75 C 18.69 10.75 19.25 11.31 19.25 12 Z", fill: true, stroke: false },
    ]
  },
  "mute": { // mute
    paths: [
      { d: "M 7.96 8.5 L 3 8.5 L 3 15.5 L 7.96 15.5 L 11 19 L 11 5 L 7.96 8.5 Z", stroke: true },
      { d: "M 20.96 9 L 14.96 15", stroke: true },
      { d: "M 20.96 15 L 14.96 9", stroke: true },
    ]
  },
  "myOrders": { // my-orders
    paths: [
      { d: "M 4.85 9.5 L 4.85 17.4 L 12 20 L 19.16 17.3 L 19.15 9.3 L 21 4.8 L 13.8 7.2 L 12 6.5 L 10.3 3 L 3 5.7 L 4.85 9.5 Z", stroke: true },
      { d: "M 5 9.2 L 12 6.6", stroke: true },
      { d: "M 5.5 9.5 L 12 12 L 19 9.3", stroke: true },
      { d: "M 13.7 7.5 L 12 12 L 12 20", stroke: true },
    ]
  },
  "myProjects": { // my-projects
    paths: [
      { d: "M 20.2 12.66 C 19.13 11.61 17.39 11.61 16.31 12.66 L 15.54 13.4 L 14.77 12.66 C 13.7 11.61 11.96 11.61 10.88 12.66 C 9.81 13.71 9.81 15.41 10.88 16.46 L 15.53 21 L 20.18 16.46 C 21.25 15.41 21.25 13.71 20.18 12.66 L 20.2 12.66 Z", stroke: true },
      { d: "M 15.54 13.04 L 15.54 8.91", stroke: true },
      { d: "M 4.79 8.91 L 4.79 17.67 L 12.13 17.67", stroke: true },
      { d: "M 3 8.91 L 10.17 3 L 17.33 8.91 L 3 8.91 Z", stroke: true },
    ]
  },
  "notification": { // notification
    paths: [
      { d: "M 20 19 C 19.12 19 18.4 16.34 18.4 15.48 L 18.4 11.2 C 18.4 7.78 15.53 5 12 5 C 8.47 5 5.6 7.78 5.6 11.2 L 5.6 15.48 C 5.6 16.34 4.88 19 4 19 L 20 19 Z", stroke: true },
      { d: "M 12 3 L 12 4.5", stroke: true },
    ]
  },
  "openNewTab": { // open-new-tab
    paths: [
      { d: "M 13.67 5 L 19 5 L 19 10.33", stroke: true },
      { d: "M 17 15.33 L 17 20 L 4 20 L 4 7 L 8.67 7", stroke: true },
      { d: "M 19 5 L 11 13", stroke: true },
    ]
  },
  "pause": { // pause
    paths: [
      { d: "M 15 5 L 17 5 L 17 19 L 15 19 L 15 5 Z", fill: true, stroke: true },
      { d: "M 7 5 L 9 5 L 9 19 L 7 19 L 7 5 Z", fill: true, stroke: true },
    ]
  },
  "phone": { // phone
    paths: [
      { d: "M 16.75 13.22 L 21 16.42 L 17.38 20.04 C 10.95 19.08 4.96 13.09 4 6.66 L 7.57 3 L 10.77 7.25 L 8.85 9.11 C 9.29 12.04 12.01 14.76 14.94 15.2 L 16.76 13.24 L 16.75 13.22 Z", stroke: true },
    ]
  },
  "play": { // play
    paths: [
      { d: "M 7 19 L 7 5 L 17 12 L 7 19 Z", fill: true, stroke: true },
    ]
  },
  "printer": { // printer
    paths: [
      { d: "M 8 19 L 4 19 L 4 6 L 8 6", stroke: true },
      { d: "M 16 6 L 20 6 L 20 19 L 16 19", stroke: true },
      { d: "M 8 4 L 16 4 L 16 9 L 8 9 L 8 4 Z", stroke: true },
      { d: "M 8 14 L 16 14 L 16 21 L 8 21 L 8 14 Z", stroke: true },
    ]
  },
  "protection": { // protection
    paths: [
      { d: "M 14 9.5 L 11.7 13.5 L 10 11.5", stroke: true },
      { d: "M 4 5.5 C 4 10 4 16.5 12.2 20 C 16 18 21 15 20 5 C 16.5 6.5 13.5 4.33 12 3 C 9.5 6 6.5 5.5 4 5.5 Z", stroke: true },
    ]
  },
  "recentlyViewed": { // recently-viewed
    paths: [
      { d: "M 15.99 14.29 C 13.71 14.29 11.73 15.71 10.74 17.79 C 11.73 19.87 13.71 21.29 15.99 21.29 C 18.27 21.29 20.25 19.87 21.24 17.79 C 20.25 15.71 18.27 14.29 15.99 14.29 Z", stroke: true },
      { d: "M 16.49 17.79 C 16.49 18.07 16.27 18.29 15.99 18.29 C 15.71 18.29 15.49 18.07 15.49 17.79 C 15.49 17.51 15.71 17.29 15.99 17.29 C 16.27 17.29 16.49 17.51 16.49 17.79 Z", stroke: true },
      { d: "M 7.15 19.59 C 4.65 17.99 3 15.19 3 12 C 3 7.03 7.03 3 12 3 C 16.97 3 21 7.03 21 12", stroke: true },
      { d: "M 12.4 7.73 L 12.4 11.96 L 9.34 11.96", stroke: true },
    ]
  },
  "registry": { // registry
    paths: [
      { d: "M 6 12.96 L 18 12.96 C 18.55 12.96 19 13.41 19 13.96 L 19 19.96 C 19 20.51 18.55 20.96 18 20.96 L 6 20.96 C 5.45 20.96 5 20.51 5 19.96 L 5 13.96 C 5 13.41 5.45 12.96 6 12.96 Z", stroke: true },
      { d: "M 11.97 6.25 C 11.97 7.49 10.96 8.5 9.72 8.5 C 8.48 8.5 7.47 7.49 7.47 6.25 C 7.47 5.01 8.48 4 9.72 4 C 10.96 4 11.97 5.01 11.97 6.25 Z", stroke: true },
      { d: "M 16.54 6.25 C 16.54 7.49 15.53 8.5 14.29 8.5 C 13.05 8.5 12.04 7.49 12.04 6.25 C 12.04 5.01 13.05 4 14.29 4 C 15.53 4 16.54 5.01 16.54 6.25 Z", stroke: true },
      { d: "M 5 8.96 L 19 8.96 C 19.55 8.96 20 9.41 20 9.96 L 20 11.96 C 20 12.51 19.55 12.96 19 12.96 L 5 12.96 C 4.45 12.96 4 12.51 4 11.96 L 4 9.96 C 4 9.41 4.45 8.96 5 8.96 Z", stroke: true },
      { d: "M 12 9.1 L 12 20.39", stroke: true },
    ]
  },
  "replay": { // replay
    paths: [
      { d: "M 3 21 C 3.57 16.57 7.35 13.14 11.94 13.13 C 16.93 13.12 20.99 17.15 21 22.15 C 21.01 27.14 16.98 31.2 11.98 31.21 C 8.56 31.21 5.57 29.32 4.03 26.52", stroke: true },
      { d: "M 8.37 15.82 L 8.37 20.82 L 3.37 20.82", stroke: true },
      { d: "M 11.37 9.82 L 11.37 13.82 L 14.37 11.82 L 11.37 9.82 Z", fill: true, stroke: true },
    ]
  },
  "reports": { // reports
    paths: [
      { d: "M 17 9 L 21 9 L 21 21 L 17 21 L 17 9 Z", stroke: true },
      { d: "M 3 12 L 7 12 L 7 21 L 3 21 L 3 12 Z", stroke: true },
      { d: "M 10 3 L 14 3 L 14 21 L 10 21 L 10 3 Z", stroke: true },
    ]
  },
  "roomPlanner3d": { // room-planner-3d
    paths: [
      { d: "M 21 17.18 L 12 14.14 L 12 4 L 21 7.04 L 21 17.18 Z", stroke: true },
      { d: "M 12 4 L 3 7.04 L 3 17.18 L 12 14.14", stroke: true },
      { d: "M 21 17.18 L 12 20 L 3 17.18", stroke: true },
    ]
  },
  "rotateLeft": { // rotate-left
    paths: [
      { d: "M 3 13.21 C 3.57 17.64 7.35 21.07 11.94 21.08 C 16.93 21.09 20.99 17.06 21 12.06 C 21.01 7.07 16.98 3.01 11.98 3 C 8.56 3 5.57 4.89 4.03 7.69", stroke: true },
      { d: "M 3.51 3.05 L 3.5 8.04 L 8.5 8.05", stroke: true },
    ]
  },
  "rotateRight": { // rotate-right
    paths: [
      { d: "M 21 13.21 C 20.43 17.64 16.65 21.07 12.06 21.08 C 7.07 21.09 3.01 17.06 3 12.06 C 2.99 7.06 7.02 3.01 12.02 3 C 15.44 3 18.43 4.89 19.97 7.69", stroke: true },
      { d: "M 20.49 3.05 L 20.5 8.04 L 15.5 8.05", stroke: true },
    ]
  },
  "scan": { // scan
    paths: [
      { d: "M 4.5 9 L 4.5 3 L 10.5 3", stroke: true },
      { d: "M 14.5 3 L 20.5 3 L 20.5 9", stroke: true },
      { d: "M 4.5 14 L 4.5 20 L 10.5 20", stroke: true },
      { d: "M 20.5 14 L 20.5 20 L 14.5 20", stroke: true },
      { d: "M 3 11.5 L 22 11.5", stroke: true },
    ]
  },
  "search": { // search
    paths: [
      { d: "M 15 10 C 15 12.76 12.76 15 10 15 C 7.24 15 5 12.76 5 10 C 5 7.24 7.24 5 10 5 C 12.76 5 15 7.24 15 10 Z", stroke: true },
      { d: "M 13.54 13.53 L 18.4 18.39", stroke: true },
    ]
  },
  "settings": { // settings
    paths: [
      { d: "M 16 12.01 C 16 14.22 14.21 16.01 12 16.01 C 9.79 16.01 8 14.22 8 12.01 C 8 9.8 9.79 8.01 12 8.01 C 14.21 8.01 16 9.8 16 12.01 Z", stroke: true },
      { d: "M 20.93 13.1 C 20.97 12.75 21 12.4 21 12.04 C 21 11.68 20.97 11.31 20.93 10.95 C 20.26 10.95 19.59 10.68 19.08 10.17 C 18.06 9.14 18.06 7.48 19.07 6.45 C 18.62 5.88 18.11 5.37 17.54 4.92 C 17.06 5.38 16.42 5.66 15.7 5.66 C 14.26 5.66 13.1 4.5 13.07 3.07 C 12.73 3.03 12.38 3 12.03 3 C 11.66 3 11.3 3.03 10.94 3.07 C 10.9 4.5 9.73 5.64 8.29 5.64 C 7.59 5.64 6.95 5.36 6.48 4.91 C 5.91 5.36 5.39 5.87 4.94 6.44 C 5.39 6.92 5.66 7.55 5.66 8.25 C 5.66 9.69 4.51 10.85 3.08 10.88 C 3.04 11.24 3.01 11.6 3 11.97 C 2.99 12.34 3.03 12.68 3.07 13.03 C 3.73 13.05 4.38 13.3 4.88 13.81 C 5.9 14.83 5.9 16.48 4.9 17.52 C 5.35 18.09 5.86 18.61 6.42 19.06 C 6.9 18.6 7.54 18.32 8.26 18.32 C 9.71 18.32 10.88 19.49 10.9 20.93 C 11.25 20.97 11.61 21 11.98 21 C 12.35 21 12.68 20.98 13.03 20.94 C 13.04 20.28 13.3 19.62 13.81 19.11 C 14.84 18.09 16.5 18.09 17.53 19.11 C 18.1 18.67 18.62 18.16 19.06 17.59 C 18.59 17.11 18.31 16.46 18.31 15.74 C 18.31 14.29 19.49 13.11 20.94 13.1 L 20.93 13.1 Z", stroke: true },
    ]
  },
  "shareAndroid": { // share (Android)
    paths: [
      { d: "M 20 5 C 20 6.1 19.1 7 18 7 C 16.9 7 16 6.1 16 5 C 16 3.9 16.9 3 18 3 C 19.1 3 20 3.9 20 5 Z", fill: true, stroke: false },
      { d: "M 20 19 C 20 20.1 19.1 21 18 21 C 16.9 21 16 20.1 16 19 C 16 17.9 16.9 17 18 17 C 19.1 17 20 17.9 20 19 Z", fill: true, stroke: false },
      { d: "M 8 12 C 8 13.1 7.1 14 6 14 C 4.9 14 4 13.1 4 12 C 4 10.9 4.9 10 6 10 C 7.1 10 8 10.9 8 12 Z", fill: true, stroke: false },
      { d: "M 16.5 6 L 6 12 L 16.5 18", stroke: true },
    ]
  },
  "shareIOS": { // share (iOS)
    paths: [
      { d: "M 14.5 8.5 L 18 8.5 L 18 20 L 6 20 L 6 8.5 L 9.5 8.5 M 12 13 L 12 3 M 12 3 L 9.5 5 M 12 3 L 14.5 5", stroke: true },
    ]
  },
  "share": { // share
    paths: [
      { d: "M 21 11.88 L 10.89 4 L 12.9 9.44 C 7.51 9.56 3.17 13.95 3 19.42 C 4.63 15.95 8.1 13.55 12.13 13.55 C 12.48 13.55 12.81 13.59 13.15 13.63 L 10.89 19.75 L 21 11.88 Z", stroke: true },
    ]
  },
  "shipping": { // shipping
    paths: [
      { d: "M 7.62 16.5 C 7.62 17.33 6.95 18 6.12 18 C 5.29 18 4.62 17.33 4.62 16.5 C 4.62 15.67 5.29 15 6.12 15 C 6.95 15 7.62 15.67 7.62 16.5 Z", fill: true, stroke: true },
      { d: "M 19.23 16.5 C 19.23 17.33 18.56 18 17.73 18 C 16.9 18 16.23 17.33 16.23 16.5 C 16.23 15.67 16.9 15 17.73 15 C 18.56 15 19.23 15.67 19.23 16.5 Z", fill: true, stroke: true },
      { d: "M 3 5 L 13 5 L 13 15 L 3 15 L 3 5 Z", stroke: true },
      { d: "M 16.34 7 L 13 7 L 13 15 L 21 15 L 21 11.65 L 16.34 7 Z", stroke: true },
    ]
  },
  "shops": { // shops
    paths: [
      { d: "M 16.65 9.78 C 15.71 10.73 14.18 10.73 13.24 9.78 C 12.3 10.73 10.77 10.73 9.83 9.78 C 8.89 10.73 7.36 10.73 6.42 9.78 C 5.48 10.73 3.95 10.73 3.01 9.78 L 3.01 6.96 L 5.48 4 L 17.6 4 L 20.07 6.96 L 20.07 9.78 C 19.13 10.73 17.6 10.73 16.66 9.78 L 16.65 9.78 Z", stroke: true },
      { d: "M 19.53 10.4 L 19.53 19 L 3.53 19 L 3.53 10.4 M 3 7.2 L 20.07 7.2", stroke: true },
      { d: "M 10.03 13 L 7.03 13 L 7.03 15 L 10.03 15 L 10.03 13 Z", fill: true, stroke: true },
      { d: "M 15.53 13 L 13.53 13 L 13.53 19 L 15.53 19 L 15.53 13 Z", fill: true, stroke: true },
    ]
  },
  "shuffle": { // shuffle
    paths: [
      { d: "M 18.47 5 L 21 7.58 L 18.48 10.17", stroke: true },
      { d: "M 3 16.99 L 4.43 16.99 C 4.43 16.99 6.97 17.23 9.57 14.58 L 12.17 11.92 C 12.17 11.92 11.47 12.65 14.06 9.99 C 16.66 7.33 19.2 7.59 19.2 7.59 L 20.55 7.59", stroke: true },
      { d: "M 18.47 19 L 21 16.42 L 18.48 13.83", stroke: true },
      { d: "M 3 7.01 L 4.43 7.01 C 4.43 7.01 6.97 6.77 9.57 9.42 L 12.17 12.08 C 12.17 12.08 11.47 11.35 14.06 14.01 C 16.65 16.67 19.2 16.41 19.2 16.41 L 20.55 16.41", stroke: true },
    ]
  },
  "skip": { // skip
    paths: [
      { d: "M 5 19 L 5 5 L 15 12 L 5 19 Z", fill: true, stroke: true },
      { d: "M 18 5 L 20 5 L 20 19 L 18 19 L 18 5 Z", fill: true, stroke: true },
    ]
  },
  "smallScreen": { // small-screen
    paths: [
      { d: "M 14 4 L 14 10 L 20 10", stroke: true },
      { d: "M 4 10 L 10 10 L 10 4", stroke: true },
      { d: "M 10 20 L 10 14 L 4 14", stroke: true },
      { d: "M 20 14 L 14 14 L 14 20", stroke: true },
    ]
  },
  "sms": { // sms
    paths: [
      { d: "M 3 4 L 3 16 L 8 16 L 8 20 L 12 16 L 21 16 L 21 4 L 3 4 Z", stroke: true },
      { d: "M 9 10.25 C 9 10.66 8.66 11 8.25 11 C 7.84 11 7.5 10.66 7.5 10.25 C 7.5 9.84 7.84 9.5 8.25 9.5 C 8.66 9.5 9 9.84 9 10.25 Z", fill: true, stroke: false },
      { d: "M 17 10.25 C 17 10.66 16.66 11 16.25 11 C 15.84 11 15.5 10.66 15.5 10.25 C 15.5 9.84 15.84 9.5 16.25 9.5 C 16.66 9.5 17 9.84 17 10.25 Z", fill: true, stroke: false },
      { d: "M 13 10.25 C 13 10.66 12.66 11 12.25 11 C 11.84 11 11.5 10.66 11.5 10.25 C 11.5 9.84 11.84 9.5 12.25 9.5 C 12.66 9.5 13 9.84 13 10.25 Z", fill: true, stroke: false },
    ]
  },
  "sortAsc": { // sort-asc
    paths: [
      { d: "M 6 12 L 12 6 L 18 12", stroke: true },
      { d: "M 12 6 L 12 18", stroke: true },
    ]
  },
  "sortDesc": { // sort-desc
    paths: [
      { d: "M 18 12 L 12 18 L 6 12", stroke: true },
      { d: "M 12 18 L 12 6", stroke: true },
    ]
  },
  "sortHorizontal": { // sort-horizontal
    paths: [
      { d: "M 16 3.7 L 20.24 7.92 L 16.01 12.18", stroke: true },
      { d: "M 20.24 7.94 L 9.24 7.94", stroke: true },
      { d: "M 8.24 20.18 L 4 15.96 L 8.23 11.7", stroke: true },
      { d: "M 4 15.94 L 15 15.94", stroke: true },
    ]
  },
  "sortVertical": { // sort-vertical
    paths: [
      { d: "M 3.8 8.12 L 8.03 3.88 L 12.28 8.11", stroke: true },
      { d: "M 8.04 3.88 L 8.04 14.88", stroke: true },
      { d: "M 20.28 15.88 L 16.06 20.12 L 11.8 15.89", stroke: true },
      { d: "M 16.04 20.12 L 16.04 9.12", stroke: true },
    ]
  },
  "sound": { // sound
    paths: [
      { d: "M 7.96 8.5 L 3 8.5 L 3 15.5 L 7.96 15.5 L 11 19 L 11 5 L 7.96 8.5 Z", stroke: true },
      { d: "M 15.02 9 C 16.68 9 18.02 10.34 18.02 12 C 18.02 13.66 16.68 15 15.02 15", stroke: true },
      { d: "M 14.96 6 C 18.27 6 20.96 8.69 20.96 12 C 20.96 15.31 18.27 18 14.96 18", stroke: true },
    ]
  },
  "starFilled": { // star-filled
    paths: [
      { d: "M 10 9.5 L 12 3.5 L 14 9.5 L 20.5 9.5 L 15.5 13.5 L 17.5 20 L 12 16 L 6.5 20 L 8.5 13.5 L 3.5 9.5 L 10 9.5 Z", fill: true, stroke: true },
    ]
  },
  "starUnfilled": { // star-unfilled
    paths: [
      { d: "M 10 9.5 L 12 3.5 L 14 9.5 L 20.5 9.5 L 15.5 13.5 L 17.5 20 L 12 16 L 6.5 20 L 8.5 13.5 L 3.5 9.5 L 10 9.5 Z", stroke: true },
    ]
  },
  "success": { // success
    paths: [
      { d: "M 21 12 C 21 16.97 16.97 21 12 21 C 7.03 21 3 16.97 3 12 C 3 7.03 7.03 3 12 3 C 16.97 3 21 7.03 21 12 Z", stroke: true },
      { d: "M 16 8.46 L 11.24 15.54 L 8 12.24", stroke: true },
    ]
  },
  "swatches": { // swatches
    paths: [
      { d: "M 15.26 12.37 L 16.26 13.37 L 9.63 20 L 3 13.37 L 9.63 6.75 L 11.57 8.68", stroke: true },
      { d: "M 11.57 3 L 20.94 3 L 20.94 12.37 L 11.57 12.37 L 11.57 3 Z", stroke: true },
    ]
  },
  "tag": { // tag
    paths: [
      { d: "M 11.77 4.22 L 4.23 4 L 4 11.54 L 12.2 20.24 L 19.96 12.93 L 11.77 4.22 Z", stroke: true },
      { d: "M 9.48 9.23 C 9.48 9.51 9.26 9.73 8.98 9.73 C 8.7 9.73 8.48 9.51 8.48 9.23 C 8.48 8.95 8.7 8.73 8.98 8.73 C 9.26 8.73 9.48 8.95 9.48 9.23 Z", fill: true, stroke: true },
    ]
  },
  "thumbsDown": { // thumbs-down
    paths: [
      { d: "M 20.1 14.38 L 24.67 14.38 L 24.67 23.35 L 20.1 23.35 L 20.1 14.38 Z", stroke: true },
      { d: "M 15.04 5.95 C 15.04 5.95 12.1 4 12 4 L 7.72 4 C 6.91 4.3 5.86 5.5 5.56 6.4 C 5.25 7.2 4.24 12 4.13 12.6 C 4.03 13.1 4.23 13.7 4.64 14.2 C 5.15 14.7 5.66 15 6.17 15 L 9.34 15 C 9.14 15.8 8.65 17.12 9.16 18.32 C 9.77 20.02 10.58 20 11.19 20 C 12 20 11.9 19.4 12.11 18.7 C 12.11 18.5 12.62 15.8 13.23 14.6 C 13.23 14.6 13.59 13.86 15.05 13.86", stroke: true },
    ]
  },
  "thumbsUp": { // thumbs-up
    paths: [
      { d: "M 4.1 9.62 L 8.67 9.62 L 8.67 18.59 L 4.1 18.59 L 4.1 9.62 Z", stroke: true },
      { d: "M 15.04 5.95 C 15.04 5.95 12.1 4 12 4 L 7.72 4 C 6.91 4.3 5.86 5.5 5.56 6.4 C 5.25 7.2 4.24 12 4.13 12.6 C 4.03 13.1 4.23 13.7 4.64 14.2 C 5.15 14.7 5.66 15 6.17 15 L 9.34 15 C 9.14 15.8 8.65 17.12 9.16 18.32 C 9.77 20.02 10.58 20 11.19 20 C 12 20 11.9 19.4 12.11 18.7 C 12.11 18.5 12.62 15.8 13.23 14.6 C 13.23 14.6 13.59 13.86 15.05 13.86", stroke: true },
    ]
  },
  "thumbsUpFilled": { // thumbs-up-filled
    paths: [
      { d: "M 19.32 9.94 C 18.67 9.31 18.06 9 17.44 9 L 14.92 9 C 15.14 8.17 15.36 7.05 14.92 6.01 C 14.25 4.16 13.3 4 12.42 4 C 11.37 4 11.22 4.76 11.11 5.27 C 11.08 5.39 11.06 5.53 11.02 5.66 C 11.02 5.69 11 5.75 11 5.78 C 10.98 6.05 10.48 8.6 9.94 9.66 C 9.93 9.68 9.65 10.13 8.57 10.13 L 8.57 10.11 C 8.57 9.83 8.35 9.61 8.07 9.61 L 3.5 9.61 C 3.22 9.61 3 9.83 3 10.11 L 3 19.08 C 3 19.36 3.22 19.58 3.5 19.58 L 8.07 19.58 C 8.33 19.58 8.53 19.38 8.56 19.14 C 11.34 20.99 11.42 20.99 11.6 20.99 L 15.88 20.99 C 15.94 20.99 16 20.98 16.05 20.96 C 17.06 20.59 18.19 19.22 18.51 18.27 C 18.85 17.39 19.88 12.48 19.96 11.99 C 20.09 11.36 19.86 10.6 19.31 9.93 L 19.32 9.94 Z", fill: true, stroke: false },
    ]
  },
  "tickets": { // tickets
    paths: [
      { d: "M 19.39 6.66 C 18.61 7.44 17.34 7.44 16.56 6.66 C 15.78 5.88 15.78 4.61 16.56 3.83 L 13.73 1 L 1 13.73 L 3.83 16.56 C 4.61 15.78 5.88 15.78 6.66 16.56 C 7.44 17.34 7.44 18.61 6.66 19.39 L 9.49 22.22 L 22.22 9.49 L 19.39 6.66 Z", stroke: true },
    ]
  },
  "timer": { // timer
    paths: [
      { d: "M 11.5 8 L 11.5 12.5 L 16 12.5", stroke: true },
      { d: "M 21 12 C 21 16.97 16.97 21 12 21 C 7.03 21 3 16.97 3 12 C 3 7.03 7.03 3 12 3 C 16.97 3 21 7.03 21 12 Z", stroke: true },
    ]
  },
  "trendDown": { // trend-down
    paths: [
      { d: "M 15 18.29 L 20.99 18.3 L 21 12.3", stroke: true },
      { d: "M 3 5.8 L 10.81 13.61 L 13.56 10.85 L 13.62 10.91 L 21 18.29", stroke: true },
    ]
  },
  "trendUp": { // trend-up
    paths: [
      { d: "M 14.81 6.02 L 20.79 6 L 20.81 12", stroke: true },
      { d: "M 2.8 18.51 L 10.61 10.7 L 13.36 13.45 L 13.42 13.4 L 20.8 6.01", stroke: true },
    ]
  },
  "unlocked": { // unlocked
    paths: [
      { d: "M 4 9 L 18 9 L 18 20 L 4 20 L 4 9 Z", stroke: true },
      { d: "M 21 8 C 21 5.79 19.21 4 17 4 C 14.79 4 13 5.79 13 8 L 13 9", stroke: true },
      { d: "M 9 14 L 13 14", stroke: true },
    ]
  },
  "upload": { // upload
    paths: [
      { d: "M 20 17 L 20 21 L 4 21 L 4 17", stroke: true },
      { d: "M 12 3 L 12 17", stroke: true },
      { d: "M 6 9 L 12 3 L 18 9", stroke: true },
    ]
  },
  "view": { // view
    paths: [
      { d: "M 15 12 C 15 13.66 13.66 15 12 15 C 10.34 15 9 13.66 9 12 C 9 10.34 10.34 9 12 9 C 13.66 9 15 10.34 15 12 Z", stroke: true },
      { d: "M 12 6 C 8.08 6 4.69 8.44 3 12 C 4.69 15.56 8.08 18 12 18 C 15.92 18 19.31 15.56 21 12 C 19.31 8.44 15.92 6 12 6 Z", stroke: true },
    ]
  },
  "virtualAssistant": { // virtual-assistant
    paths: [
      { d: "M 9.01 13.82 L 8.31 14.52 L 9.01 15.22 L 9.71 14.52 L 9.01 13.82 Z", fill: true, stroke: true },
      { d: "M 15.01 13.82 L 14.31 14.52 L 15.01 15.22 L 15.71 14.52 L 15.01 13.82 Z", fill: true, stroke: true },
      { d: "M 5 9.5 L 5 21.5 L 19 21.5 L 19 9.5 L 5 9.5 Z", stroke: true },
      { d: "M 5 13.5 L 4 13.5 L 4 17.5 L 5 17.5", stroke: true },
      { d: "M 19 13.5 L 20 13.5 L 20 17.5 L 19 17.5", stroke: true },
      { d: "M 12 3 L 10.5 4.5 L 12 6 L 13.5 4.5 L 12 3 Z", fill: true, stroke: true },
      { d: "M 12 9.5 L 12 4.5", stroke: true },
    ]
  },
  "warning": { // warning
    paths: [
      { d: "M 12 4 L 3 19.31 L 21 19.31 L 12 4 Z", stroke: true },
      { d: "M 12 13.61 L 12 9.32", stroke: true },
      { d: "M 12 16.01 L 12 16", stroke: true },
    ]
  },
  "writeAReview": { // write-a-review
    paths: [
      { d: "M 20.5 20.5 L 18.96 15.93 C 19.62 14.77 20 13.43 20 12 C 20 7.58 16.42 4 12 4 C 7.58 4 4 7.58 4 12 C 4 16.42 7.58 20 12 20 C 13.41 20 14.74 19.63 15.89 18.99 L 15.93 18.95 L 20.5 20.5 Z", stroke: true },
      { d: "M 12.48 9.16 C 12.4 8.95 12.1 8.95 12.02 9.16 L 11.33 11.12 C 11.31 11.16 11.27 11.2 11.22 11.2 L 9.23 11.29 C 9.01 11.3 8.92 11.59 9.09 11.74 L 10.65 13.04 C 10.69 13.07 10.7 13.12 10.69 13.17 L 10.16 15.18 C 10.1 15.4 10.34 15.59 10.52 15.46 L 12.18 14.31 C 12.22 14.28 12.28 14.28 12.32 14.31 L 13.98 15.46 C 14.16 15.59 14.4 15.4 14.34 15.18 L 13.81 13.17 C 13.8 13.12 13.81 13.07 13.85 13.04 L 15.41 11.74 C 15.58 11.59 15.49 11.3 15.27 11.29 L 13.28 11.2 C 13.23 11.2 13.19 11.16 13.17 11.12 L 12.48 9.16 Z", fill: true, stroke: true },
    ]
  },
  "zoomIn": { // zoom-in
    paths: [
      { d: "M 21 10 C 21 13.87 17.87 17 14 17 C 10.13 17 7 13.87 7 10 C 7 6.13 10.13 3 14 3 C 17.87 3 21 6.13 21 10 Z", stroke: true },
      { d: "M 9 15 L 3 21", stroke: true },
      { d: "M 17.02 10 L 10.99 10", stroke: true },
      { d: "M 14 13.02 L 14 6.98", stroke: true },
    ]
  },
  "zoomOut": { // zoom-out
    paths: [
      { d: "M 21 10 C 21 13.87 17.87 17 14 17 C 10.13 17 7 13.87 7 10 C 7 6.13 10.13 3 14 3 C 17.87 3 21 6.13 21 10 Z", stroke: true },
      { d: "M 9 15 L 3 21", stroke: true },
      { d: "M 17.02 10 L 10.99 10", stroke: true },
    ]
  },
  "tiktok": { // .Tiktok
    paths: [
      { d: "M 13.11 2.25 L 13.11 16.02 C 13.11 17.14 12.16 18.84 10.17 18.84 C 8.05 18.84 7.1 17.33 7.1 16 C 7.1 14.67 7.81 12.67 10 12.56 C 10.27 12.56 10.59 12.57 10.92 12.56 L 10.92 9.52 C 7.5 9.25 4.11 11.84 4.25 16 C 4.25 18.45 6.4 21.75 10.17 21.75 C 13.01 21.75 16.08 19.59 16.08 16.02 C 16.08 10.28 16.06 8.29 16.08 8.3 C 17 9.02 18.53 9.86 20 9.88 C 20.3 9.88 20.43 9.88 20.75 9.88 L 20.75 6.97 C 20.47 6.97 20.27 6.97 20 6.97 C 18.5 6.97 16.21 4.46 16.21 3.01 C 16.21 2.71 16.21 2.5 16.21 2.25 L 13.11 2.25 Z", fill: true, stroke: false },
      { d: "M 13.85 3 L 13.85 16.02 C 13.85 17.3 12.8 19.6 10.17 19.6 C 7.98 19.6 6.35 18.06 6.35 16.02 C 6.35 14.25 7.42 11.81 10.17 11.81 L 10.17 11.04 L 10.17 10.28 C 8.32 10.28 4.9 11.81 5 16.02 C 5 17.94 6.72 21 10.17 21 C 12.12 21 15.33 19.6 15.33 16.02 L 15.33 7.72 L 15.33 6.45 C 16.53 8.13 18.71 9.13 20 9.13 L 20 8.43 L 20 7.72 C 18.16 7.72 15.45 4.93 15.45 3 L 13.85 3 Z", fill: true, stroke: true },
    ]
  },
  "ai": { // .AI
    paths: [
      { d: "M 3.94 12.18 C 3.93 12.18 3.93 12.17 3.94 12.16 C 4.31 12.05 7.42 11.08 9.3 9.21 C 11.17 7.34 11.95 4.16 12.04 3.75 C 12.04 3.74 12.06 3.74 12.06 3.75 C 12.15 4.16 12.93 7.34 14.8 9.21 C 16.68 11.08 19.79 12.05 20.16 12.16 C 20.17 12.17 20.17 12.18 20.16 12.18 C 19.79 12.27 16.68 13.08 14.8 14.96 C 12.93 16.82 12.15 20.22 12.06 20.66 C 12.06 20.67 12.04 20.67 12.04 20.66 C 11.95 20.22 11.17 16.82 9.3 14.96 C 7.42 13.08 4.31 12.27 3.94 12.18 Z", stroke: true },
      { d: "M 16.02 5.72 C 15.92 5.69 15.91 5.51 16.01 5.48 C 16.44 5.33 17.09 5.04 17.51 4.63 C 17.91 4.23 18.16 3.66 18.29 3.26 C 18.32 3.16 18.51 3.16 18.55 3.26 C 18.68 3.66 18.93 4.23 19.33 4.63 C 19.75 5.05 20.35 5.33 20.74 5.48 C 20.83 5.52 20.83 5.68 20.73 5.72 C 20.35 5.85 19.74 6.1 19.33 6.52 C 18.93 6.92 18.68 7.52 18.55 7.94 C 18.52 8.04 18.32 8.04 18.29 7.94 C 18.15 7.52 17.91 6.92 17.51 6.52 C 17.1 6.11 16.44 5.85 16.02 5.72 Z", fill: true, stroke: false },
    ]
  },
};

// React helper component
export const Icon = ({ name, size = 24, color = "#211E22", className = "" }) => {
  const icon = icons[name];
  if (!icon) return null;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      {icon.paths.map((p, i) => (
        <path key={i} d={p.d}
          stroke={p.stroke !== false ? color : "none"}
          strokeWidth={p.strokeWidth || 1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill={p.fill ? color : "none"}
        />
      ))}
    </svg>
  );
};

export default icons;


// Spin animation
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = `@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`;
  if (!document.querySelector('style[data-spin-animation]')) {
    style.setAttribute('data-spin-animation', 'true');
    document.head.appendChild(style);
  }
}
