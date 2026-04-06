# Wayfair iOS Component Library — Claude Code Project Rules

## What This Project Is

A complete, validated component code library and screen template system for the Wayfair iOS app. Use this library to assemble faithful app screens from documented components, or to create new components that follow Homebase styling and primitives.

---

## File Map

```
component-library/
  components/          # The working library — load from here
    tokens.js          # Colors, spacing, typography, radius, font loader, icon constants
    primitives.jsx     # All Homebase primitives (Button, Accordion, Badge, etc.)
    listing.jsx        # Listing cards, collections, pricing components
    cart.jsx           # Basket, checkout, order summary, payment, donations
    pdp.jsx            # Shipping, visual configuration, reviews, table list
    content.jsx        # Collection, editorial, testimonial, FAQ
    feedback.jsx       # Promotional overlays, financing, special offers
    index.js           # Re-exports from all domain files + FULL_MANIFEST
    aliases.js         # Name aliases bridging contract names to implementation names
  component-contract.md          # Master spec: tokens, primitives, molecules, composition rules
  screen-templates.md            # 30 app screen templates extracted from Figma
  homebase-icons.js              # 116 system icons as SVG path data constants
  batch-1-component-library.jsx  # Format reference for clean component structure
  component-library-maintenance-playbook.md  # How to add/update/remove components
```

---

## How to Build a Screen

### 1. Identify the screen type

Check `screen-templates.md` for a matching template. Templates document the component stack, layout structure, and data expectations for each screen.

### 2. Load the right domain files

Every screen needs `tokens.js` and `primitives.jsx`. Then load domain files based on surface:

| Screen type | Additional domain files |
|---|---|
| Home, Browse, Discovery | `listing.jsx`, `content.jsx`, `feedback.jsx` |
| PDP | `pdp.jsx`, `listing.jsx`, `feedback.jsx` |
| Cart, Checkout | `cart.jsx`, `feedback.jsx` |
| Search, PLP | `listing.jsx` |
| Editorial, Collections | `content.jsx` |

When in doubt, check `index.js` for the full export manifest.

### 3. Compose the screen

Assemble using documented components first. Reference `component-contract.md` for detailed specs, prop definitions, and composition rules.

---

## Mandatory Rules

### Use documented components first
Always check the library before creating something new. If a component exists, use it. If a close variant exists, extend it through props rather than duplicating.

### Derive new components from tokens
When you need a component that doesn't exist in the library, build it using values from `tokens.js`. Never use magic numbers for colors, spacing, typography, or radius. Every value traces back to a token.

### Flag deviations
If a screen template calls for something that contradicts the component contract, or if you need to deviate from documented specs, flag it with a comment: `// DEVIATION: [reason]`

### Font rules
- **Primary**: Poppins (loaded via dynamically injected Google Fonts link tag)
- **Fallback**: Sofia Pro
- Use the `loadFonts()` utility from `tokens.js`
- Reference font weights from `TYPOGRAPHY` tokens, never hardcode

### Icon rules
- All icons are inline SVG path data defined as constants in `homebase-icons.js`
- Import icons as named constants, never as file imports
- 5 component-specific hardcoded SVGs are acceptable (documented in validation)

### Styling rules
- All styling uses token values from `tokens.js`
- No hex colors, pixel values, or font sizes outside of what tokens define
- `COLORS`, `SPACING`, `TYPOGRAPHY`, `RADIUS` are the four token groups

### Accessibility
- WCAG AA contrast ratios: 4.5:1 for normal text, 3:1 for large text
- Dark-on-dark and low-contrast muted text are recurring issues — actively verify contrast when setting text colors against backgrounds
- Every interactive element needs a clear tap target and accessible label

### Component structure
- Molecules document their primitive composition in `COMPONENT_SPEC.primitives`
- Follow the clean component format shown in `batch-1-component-library.jsx` (lines 1-149)
- Every component exports a `COMPONENT_SPEC` object alongside the component itself

---

## Component Contract Quick Reference

The `component-contract.md` file is the source of truth for:
- **Token definitions**: exact values for all colors, spacing, typography, and radius tokens
- **Primitive specs**: props, variants, states, and usage rules for every Homebase primitive
- **Molecule specs**: composition from primitives, prop interfaces, and domain context
- **Composition rules**: how primitives combine into molecules, which primitives are allowed in which contexts

When building or modifying a component, always cross-reference the contract.

---

## Screen Templates Quick Reference

The `screen-templates.md` file documents 30 app screens organized by surface:
- **Home**: homepage modules, personalization blocks
- **Browse/PLP**: keyword search, category pages, hot deals
- **Discover**: events, editorial, collections
- **PDP**: product detail + sub-screens (reviews, shipping, vizcon)
- **Cart/Checkout**: basket, member/non-member checkout flows, payment sections
- **Sheets/Onboarding**: bottom sheets, first-run flows

Each template specifies the component stack from top to bottom, expected data inputs, and layout behavior.

---

## Adding New Components

Follow the process in `component-library-maintenance-playbook.md`. In short:

1. Define the spec following the contract format
2. Build the component using tokens and primitives
3. Add `COMPONENT_SPEC` with primitives list
4. Place in the appropriate domain file
5. Export from `index.js`
6. Validate contrast and token usage

---

## Figma Source Files (for reference only)

| File | Key |
|---|---|
| Homebase Primitives | `mN0VlXdyPJ8XLn5BOotiGm` |
| SF App Components Library | `jjLXa6QT9O4FD45VdekQwi` |
| SF Experience Source of Truth | `cUhCYZ9AC3kT5u5bAmKpSw` |

Use `disableCodeConnect: true` on all `get_design_context` calls if pulling additional specs.
