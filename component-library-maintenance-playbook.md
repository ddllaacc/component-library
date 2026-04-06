# Wayfair iOS Component Library — Maintenance Playbook

This document explains how to add, update, or remove components and screen mappings from the Wayfair iOS design system pipeline. Hand this to any Claude session alongside your request and it will know what to do.

---

## System Overview

The component library has four layers, each feeding the next:

1. **Figma source files** — the design truth
   - Homebase Primitives: file `mN0VlXdyPJ8XLn5BOotiGm`
   - SF App Components (molecules): file `jjLXa6QT9O4FD45VdekQwi`
   - SF Experience Source of Truth (screens): file `cUhCYZ9AC3kT5u5bAmKpSw`

2. **component-contract.md** — the master spec document covering tokens, primitives, molecules, composition rules, and icon library. This is the single source of truth for what exists and how it works.

3. **Component code library** — domain-organized JSX files in `output/components/`:
   - `tokens.js` (shared tokens, font loader, icon constants)
   - `primitives.jsx` (all Homebase primitives)
   - `listing.jsx` (listing cards, collections, pricing)
   - `cart.jsx` (basket card, basket pricing, order summary, checkout)
   - `pdp.jsx` (shipping, vizcon, reviews, table list, services)
   - `content.jsx` (collection, editorial, testimonial, value prop, FAQ)
   - `feedback.jsx` (promotional overlays, financing, special offers)
   - `index.js` (re-exports + FULL_MANIFEST)

4. **screen-templates.md** — block-to-component mappings for every app screen, documenting which molecules appear in what order with what props.

---

## How To: Add a New Component

### If it already exists in Figma

**Step 1: Extract specs from Figma (Claude Chat)**

Upload `dynamic-personalization-handoff.zip` and `component-contract.md`, then:

```
I need to add a new component to the Wayfair iOS component library.

Component: [NAME]
Figma file key: [FILE KEY — use mN0VlXdyPJ8XLn5BOotiGm for primitives, jjLXa6QT9O4FD45VdekQwi for molecules]
Node(s): [NODE IDS]

Pull get_design_context (with disableCodeConnect: true) for each node. Extract exact specs and build a JSX artifact showing the component in a library view. Also output a specs markdown documenting dimensions, tokens, states, variants, slot behavior, and (for molecules) which primitives are composed with what prop lockdowns.
```

**Step 2: Merge specs into component-contract.md (Claude Code)**

```
claude --dangerously-skip-permissions -p 'Read component-contract.md and [NEW-SPECS].md. Merge the new component specs into the appropriate section of component-contract.md (primitives section for primitives, molecules section for molecules, under the correct domain subsection). Do not modify existing content. Write the updated file back to component-contract.md.'
```

**Step 3: Clean the JSX artifact (Claude Code)**

```
claude --dangerously-skip-permissions -p 'Read component-contract.md, handoff-package/button-component-library.jsx lines 1-149 (format reference), handoff-package/homebase-icons.js, and [NEW-ARTIFACT].jsx. Extract the component into clean importable format: standalone React functional component, destructured props with defaults, shared tokens from output/components/tokens.js, inlined icon paths, COMPONENT_SPEC with primitives field (for molecules). No demo scaffolding. Write to output/[new-component]-clean.jsx.'
```

**Step 4: Merge into domain library (Claude Code)**

```
claude --dangerously-skip-permissions -p 'Read output/[new-component]-clean.jsx. Then read output/components/[DOMAIN].jsx (choose: listing.jsx, cart.jsx, pdp.jsx, content.jsx, or feedback.jsx based on the component domain). Merge the new component into the domain file. Normalize tokens and icons to reference tokens.js. Update index.js re-exports and FULL_MANIFEST. Write updated files back to output/components/.'
```

**Step 5: Validate (Claude Code)**

```
claude --dangerously-skip-permissions -p 'Read component-contract.md and output/components/[DOMAIN].jsx. Validate that [COMPONENT NAME] exists as a named export, props match the contract, tokens reference tokens.js, and COMPONENT_SPEC.primitives matches the code. Write a brief validation note to output/components/[component]-validation.md.'
```

### If it does NOT exist in Figma (inventing a new component)

Skip Step 1. Instead, describe the component to Claude Code and tell it to derive from existing Homebase tokens and primitives:

```
claude --dangerously-skip-permissions -p 'Read component-contract.md (for tokens and existing primitives) and output/components/tokens.js. Create a new component called [NAME] that [DESCRIPTION]. It should use Homebase tokens for all styling (colors, spacing, typography, radius). Compose from existing primitives where possible: [list any primitives it should use]. Write the clean component to output/[new-component]-clean.jsx with a COMPONENT_SPEC. Then add specs to component-contract.md under the appropriate section.'
```

Then continue with Steps 4-5 above.

---

## How To: Update an Existing Component

### Design changed in Figma

**Step 1:** Re-extract from Figma (same as Add Step 1, same node IDs).

**Step 2:** Diff the new specs against the existing entry in component-contract.md. Update the contract.

**Step 3:** Update the component code in the appropriate domain file (`output/components/[DOMAIN].jsx`). Either manually edit or run:

```
claude --dangerously-skip-permissions -p 'Read the updated component-contract.md entry for [COMPONENT NAME]. Then read output/components/[DOMAIN].jsx. Update the [COMPONENT NAME] component to match the new specs. Update its COMPONENT_SPEC. Write the updated file back.'
```

### Props or behavior change (no Figma change)

Just update the code and contract directly:

```
claude --dangerously-skip-permissions -p 'Read component-contract.md and output/components/[DOMAIN].jsx. Update [COMPONENT NAME] to [DESCRIPTION OF CHANGE]. Update both the code implementation and the COMPONENT_SPEC. Also update the component-contract.md entry. Write both files back.'
```

---

## How To: Update a Screen Mapping

### Screen design changed in Figma

**Step 1: Re-extract the screen (Claude Chat)**

Upload `dynamic-personalization-handoff.zip` and `component-contract.md`, then:

```
I need to update a screen mapping for the Wayfair iOS app.

Screen: [NAME]
Figma file key: cUhCYZ9AC3kT5u5bAmKpSw
Node: [NODE ID]

Pull get_design_context (with disableCodeConnect: true). Produce an updated block-to-component mapping: for each block on the screen, document which molecule is used, its props, slots, and layout. Use the format from screen-templates.md.
```

**Step 2: Merge into screen-templates.md (Claude Code)**

```
claude --dangerously-skip-permissions -p 'Read screen-templates.md and [NEW-SCREEN-MAPPING].md. Replace the section for [SCREEN NAME] with the updated mapping. Preserve all other sections. If the update reveals new cross-surface patterns, update that section too. Write back to screen-templates.md.'
```

### Adding a new screen

Same as above, but Step 2 adds a new section rather than replacing one.

---

## How To: Add a New Token

If the design system introduces a new color, spacing value, or typography level:

```
claude --dangerously-skip-permissions -p 'Read component-contract.md Part 1 (tokens section) and output/components/tokens.js. Add the following token: [NAME]: [VALUE] in the [CATEGORY] section (color/spacing/typography/radius). Update both the contract and tokens.js. Write both files back.'
```

---

## How To: Add a New Icon

If homebase-icons.js gets updated with new icons:

```
claude --dangerously-skip-permissions -p 'Read handoff-package/homebase-icons.js and output/components/tokens.js. The following new icons need to be added to tokens.js as constants: [ICON NAMES]. Extract their path data from homebase-icons.js and add them as ICON_[NAME] constants in the icon section of tokens.js. Write back to tokens.js.'
```

---

## Reference: File Locations

| File | Purpose | Location |
|------|---------|----------|
| Master spec | component-contract.md | `component-library/component-contract.md` |
| Tokens & icons | Shared by all components | `component-library/output/components/tokens.js` |
| Primitives | All Homebase primitives | `component-library/output/components/primitives.jsx` |
| Listing domain | Cards, collections, pricing | `component-library/output/components/listing.jsx` |
| Cart domain | Basket, checkout, order | `component-library/output/components/cart.jsx` |
| PDP domain | Shipping, specs, reviews | `component-library/output/components/pdp.jsx` |
| Content domain | Editorial, collections, FAQ | `component-library/output/components/content.jsx` |
| Feedback domain | Promos, financing, offers | `component-library/output/components/feedback.jsx` |
| Index | Re-exports + manifest | `component-library/output/components/index.js` |
| Screen templates | Block-to-component mappings | `component-library/screen-templates.md` |
| Icon library | 116 system icons | `component-library/handoff-package/homebase-icons.js` |
| Format reference | Button as clean component example | `component-library/handoff-package/button-component-library.jsx` |

## Reference: Figma File Keys

| File | Key | Contains |
|------|-----|----------|
| Homebase Primitives | `mN0VlXdyPJ8XLn5BOotiGm` | Primitive components (buttons, inputs, chips, etc.) |
| SF App Components Library | `jjLXa6QT9O4FD45VdekQwi` | Molecule components (listing cards, pricing, shipping, etc.) |
| SF Experience Source of Truth | `cUhCYZ9AC3kT5u5bAmKpSw` | Full app screens (homepage, PDP, cart, etc.) |

## Reference: Key Rules

- Always use `disableCodeConnect: true` on all `get_design_context` calls
- Font: Poppins primary (Google Fonts), Sofia Pro fallback
- Icons: inline SVG path data from homebase-icons.js as constants, never imported
- All styling must use token values from tokens.js, no magic numbers
- Molecules must document primitive composition in COMPONENT_SPEC.primitives
- Screen mappings must reference components by their exact library export name
