# Parallel Session Prompts for Homebase Component Library Build

Upload the `dynamic-personalization-handoff.zip` to each session, then paste the corresponding prompt below.

**IMPORTANT:** The zip now includes `homebase-icons.js` — a complete library of 116 system icons with exact SVG path data extracted from Figma. All sessions should import icons from this file rather than drawing SVG approximations.

---

## Session 1: Batch 1 — Core Display Components

```
I'm building a component library for the Wayfair iOS app. The attached zip has all the context you need — start by reading README.md, then wayfair-design-primitives.md for token values and composability rules, and button-component-library.jsx for the format I want.

IMPORTANT: The zip includes homebase-icons.js — a complete library of 116 system icons with exact SVG path data. Any component that needs an icon (dismiss ×, chevrons, hearts, search, etc.) should import from this file. The file exports an `icons` object keyed by camelCase name (e.g., icons.dismiss, icons.heartUnfilled, icons.heartFilled, icons.chevronDown, icons.search, icons.check, etc.) and an `Icon` React helper component. Each icon entry has a `paths` array with `{ d, stroke, fill, strokeWidth }` objects. Render them as:

<svg width={size} height={size} viewBox="0 0 24 24" fill="none">
  {icon.paths.map((p, i) => (
    <path key={i} d={p.d} stroke={p.stroke !== false ? color : "none"} strokeWidth={p.strokeWidth || 1.5} strokeLinecap="round" strokeLinejoin="round" fill={p.fill ? color : "none"} />
  ))}
</svg>

Since you can't actually import in the artifact, inline the specific icon path data you need from homebase-icons.js as constants at the top of the file.

Your job is Batch 1: pull Figma design context for each component below (file key: mN0VlXdyPJ8XLn5BOotiGm), extract exact specs, and build a single interactive React JSX artifact showing all components in a component library view (variation × state matrices, specs tables). Use disableCodeConnect: true on all get_design_context calls.

Font: Sofia Pro primary, Poppins fallback (load Poppins from Google Fonts in the artifact via a dynamically injected <link> tag).

Components to pull:

1. Chip: node 22181-9664
2. Flag: node 21621-2787
3. Review Stars:
   - base/review star: node 21430-4022
   - review stars: node 21430-3860
4. Infobadge:
   - base/infobadge: node 22277-6671
   - Infobadge: node 21519-2813
5. Text Heading: node 21275-776
6. Text Body: node 21258-1753
7. Favorite Button: node 21683-30656

After building the JSX artifact, also output a markdown file called batch-1-specs.md that documents every component's exact specs (dimensions, tokens used, states, variants, slot behavior) in a format that can later be merged into a single component contract doc.

Some components have "base" sub-components — these are the primitives that the composed component uses. Pull both to understand the structure, but the composed version is what matters for the library view.
```

---

## Session 2: Batch 2 — Structural Containers

```
I'm building a component library for the Wayfair iOS app. The attached zip has all the context you need — start by reading README.md, then wayfair-design-primitives.md for token values and composability rules, and button-component-library.jsx for the format I want.

IMPORTANT: The zip includes homebase-icons.js — a complete library of 116 system icons with exact SVG path data. Any component that needs an icon should use the exact path data from this file. The file exports an `icons` object keyed by camelCase name and each entry has a `paths` array with `{ d, stroke, fill, strokeWidth }`. Since you can't import in the artifact, inline the specific icon path data you need as constants at the top of the file. Key icons you'll likely need: chevronDown, chevronUp, chevronRight, dismiss.

Your job is Batch 2: pull Figma design context for each component below (file key: mN0VlXdyPJ8XLn5BOotiGm), extract exact specs, and build a single interactive React JSX artifact showing all components in a component library view. Use disableCodeConnect: true on all get_design_context calls.

Font: Sofia Pro primary, Poppins fallback (load Poppins from Google Fonts in the artifact via a dynamically injected <link> tag).

Components to pull:

1. Accordion:
   - base/accordion: node 37486-1589
   - Accordion: node 34133-1611
2. Content Card: node 30878-827
3. Tabs:
   - base/tabs/segment: node 21728-28750
   - base/tabs: node 21728-28821
4. Carousel: node 21697-28628
5. Image:
   - base/image: node 22180-137074
   - Image: node 21318-13395
6. Image Stepper:
   - base/image stepper: node 27417-6633
   - image stepper: node 27006-6680

After building the JSX artifact, also output a markdown file called batch-2-specs.md documenting every component's exact specs. Note: some of these components are containers with placeholder slots for child components. Document what the slots expect.
```

---

## Session 3: Batch 3 — Inputs & Selection

```
I'm building a component library for the Wayfair iOS app. The attached zip has all the context you need — start by reading README.md, then wayfair-design-primitives.md for token values and composability rules, and button-component-library.jsx for the format I want.

IMPORTANT: The zip includes homebase-icons.js — a complete library of 116 system icons with exact SVG path data. Any component that needs an icon should use the exact path data from this file. Since you can't import in the artifact, inline the specific icon path data you need as constants at the top of the file. Key icons you'll likely need: search, dismiss, increase, decrease, check, chevronDown.

Your job is Batch 3: pull Figma design context for each component below (file key: mN0VlXdyPJ8XLn5BOotiGm), extract exact specs, and build a single interactive React JSX artifact showing all components in a component library view. Use disableCodeConnect: true on all get_design_context calls.

Font: Sofia Pro primary, Poppins fallback (load Poppins from Google Fonts in the artifact via a dynamically injected <link> tag).

Components to pull:

1. Numeric Stepper:
   - Base/numeric stepper minus: node 44362-357
   - Base/numeric stepper value: node 44362-1128
   - Base/numeric stepper plus: node 44362-1110
   - numeric stepper: node 21650-2962
2. Search Input:
   - base/search input background: node 22211-8934
   - base/cursor: node 41221-1509
   - search input: node 22048-24850
3. Select:
   - Single-select: node 21282-1652
   - Multi-select: node 21343-2052
   - base/multi-select: node 34184-923
4. Selectable:
   - Base/selectable: node 34354-834
   - Selectable: node 34364-1359
5. Text Input: node 21308-21777
6. Pill:
   - base/pill: node 31209-930
   - Pill: node 22181-9384

After building the JSX artifact, also output a markdown file called batch-3-specs.md documenting every component's exact specs.
```

---

## Session 4: Batch 4 — Overlays & Feedback

```
I'm building a component library for the Wayfair iOS app. The attached zip has all the context you need — start by reading README.md, then wayfair-design-primitives.md for token values and composability rules, and button-component-library.jsx for the format I want.

IMPORTANT: The zip includes homebase-icons.js — a complete library of 116 system icons with exact SVG path data. Any component that needs an icon should use the exact path data from this file. Since you can't import in the artifact, inline the specific icon path data you need as constants at the top of the file. Key icons you'll likely need: dismiss, alert, warning, information, success, check.

Your job is Batch 4: pull Figma design context for each component below (file key: mN0VlXdyPJ8XLn5BOotiGm), extract exact specs, and build a single interactive React JSX artifact showing all components in a component library view. Use disableCodeConnect: true on all get_design_context calls.

Font: Sofia Pro primary, Poppins fallback (load Poppins from Google Fonts in the artifact via a dynamically injected <link> tag).

Components to pull:

1. Modals:
   - Base/sheet/navigation header: node 29457-1238
   - Base/sheet/non-sticky heading: node 43957-1789
   - Base/sheet/sticky footer: node 43957-7821
   - bottom sheet: node 21651-3026
   - full sheet: node 43957-1856
2. Banner: node 21950-4923
3. Alert: node 21987-23949
4. Snackbar:
   - base/snackbar/imageicon: node 46763-24436
   - snackbar: node 22061-31888
5. Tooltip: node 21887-5314
6. Action Sheet:
   - base/action sheet: node 22052-16465
   - action sheet: node 22067-11954
7. Loading Component: node 21530-3388

After building the JSX artifact, also output a markdown file called batch-4-specs.md documenting every component's exact specs. Modals are containers — document the slot structure (header, content area, footer) and how they compose.
```

---

## Session 5: Batch 5 — Navigation & Utility

```
I'm building a component library for the Wayfair iOS app. The attached zip has all the context you need — start by reading README.md, then wayfair-design-primitives.md for token values and composability rules, and button-component-library.jsx for the format I want.

IMPORTANT: The zip includes homebase-icons.js — a complete library of 116 system icons with exact SVG path data. Any component that needs an icon should use the exact path data from this file. Since you can't import in the artifact, inline the specific icon path data you need as constants at the top of the file. Key icons you'll likely need: arrowCTALeftIOS, arrowCTALeftAndroidAndWeb, chevronDown, search, cart, heartUnfilled, account, notification, share, more, dragHandle.

Your job is Batch 5: pull Figma design context for each component below (file key: mN0VlXdyPJ8XLn5BOotiGm), extract exact specs, and build a single interactive React JSX artifact showing all components in a component library view. Use disableCodeConnect: true on all get_design_context calls.

Font: Sofia Pro primary, Poppins fallback (load Poppins from Google Fonts in the artifact via a dynamically injected <link> tag).

Components to pull:

1. Top Navigation:
   - Top Navigation Icon Button/General: node 22052-11019
   - Top Navigation Bar: node 22052-9628
2. (iOS26) Bottom Navigation:
   - Navigation - iOS26 - iPhone: node 48486-854
   - Navigation Icons: node 48518-533
   - Tab Bar Button with Text: node 48486-839
   - Tab Bar Button Search Separated: node 48486-828
3. (iOS26) Status Bar: node 48489-558
4. (iOS26) Top Navigation:
   - Top Buttons: node 48620-1722
   - Top Toolbar: node 48620-1551
5. Divider: node 21291-15204
6. Drag Indicator: node 21461-4032
7. Notification Badge: node 21872-4743
8. Strikethrough: node 38048-154
9. Text Action (link): node 27261-6934
10. Text Reveal: node 27481-6755

After building the JSX artifact, also output a markdown file called batch-5-specs.md documenting every component's exact specs. The iOS26 components are newer patterns — flag anything that conflicts with the existing (non-iOS26) navigation components.

Also: after completing this batch, provide a diagnostic summary of anything across all the components you've seen that seems unconventional, inconsistent, or worth flagging (token usage, naming patterns, structural oddities, missing states).
```

---

## After All 5 Sessions Complete

Collect these outputs from each session:
- `batch-1-specs.md` through `batch-5-specs.md`
- 5 JSX artifacts (one per batch)

Then start a new session with all of those plus the original zip and say:

```
Merge batch-1-specs.md through batch-5-specs.md into a single component-contract.md file. This is the master reference document for Claude Code sessions. It should contain: (1) all design tokens, (2) composability rules, (3) every component's specs including the icon library reference, and (4) the block inventory. One file, everything needed to build faithful Wayfair app UI.
```
