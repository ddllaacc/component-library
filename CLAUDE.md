# Wayfair iOS Component Library — Claude Code Project Rules

## How to Build a Screen (Follow This Exactly)

1. **Read this entire file before doing anything.**
2. **Read `screen-templates.md`** and identify the target screen. If the user described a screen instead of naming one, find the closest match and confirm.
3. **Check the domain routing table below.** Load only `components/tokens.js`, `components/primitives.jsx`, and the domain files listed for that screen type.
4. **Build the screen using only components from those files.** Every molecule and primitive you use must come from the library. Do not create a component from scratch if one already exists.
5. **If you need a component that doesn't exist**, build it using tokens from `tokens.js` and primitives from `primitives.jsx`. Follow the format in `batch-1-component-library.jsx`. Include a `COMPONENT_SPEC` object.
6. **If a screen template contradicts `component-contract.md`**, stop and flag the deviation. Do not silently improvise.

Do not skip steps. Do not load all files at once. Do not generate a screen without first confirming which components you'll use.

---

## File Map

```
component-library/
  components/           ← The working library (load from here)
    tokens.js           ← Colors, spacing, typography, radius, font loader, icon constants
    primitives.jsx      ← All Homebase primitives (atoms)
    listing.jsx         ← Listing cards, collections, pricing
    cart.jsx            ← Basket, checkout, order summary, payment, donations
    pdp.jsx             ← Shipping, vizcon, reviews, table list
    content.jsx         ← Collection, editorial, testimonial, FAQ
    feedback.jsx        ← Promotional overlays, financing, offers
    index.js            ← Re-exports + FULL_MANIFEST
    aliases.js          ← Name mappings for backward compatibility
  component-contract.md ← Master spec: tokens, primitives, molecules, composition rules
  screen-templates.md   ← 30 app screen templates with layout and component references
  homebase-icons.js     ← 116 system icons as SVG path data constants
  batch-1-component-library.jsx ← Format reference for clean component structure
  component-library-maintenance-playbook.md ← How to add/update/remove components
```

---

## Domain Routing

Always load `components/tokens.js` and `components/primitives.jsx`. Then add domain files based on screen type:

| Screen type | Also load |
|---|---|
| Home, Browse, PLP, Search, Discovery | `listing.jsx`, `content.jsx`, `feedback.jsx` |
| PDP | `pdp.jsx`, `feedback.jsx` |
| Cart, Checkout | `cart.jsx` |
| Editorial, Collections, Events | `content.jsx` |
| Promotional overlays, Financing | `feedback.jsx` |

When a screen spans domains, load all relevant files. When in doubt, check `index.js` for the full manifest.

---

## Styling Rules

### Typography
- **Primary font**: Poppins (load via Google Fonts using the `loadFonts()` helper in `tokens.js`)
- **Fallback font**: Sofia Pro
- Font sizes, weights, and line heights are defined in `tokens.js` typography tokens

### Icons
- All icons are inline SVG path data defined as constants in `homebase-icons.js`
- Import icons as constants, never as external files
- 5 component-specific hardcoded SVGs are acceptable (documented in validation)

### Colors and Spacing
- Use only token values from `tokens.js`
- No magic numbers for colors, spacing, padding, margin, or border-radius
- Wayfair purple: `tokens.colors.primary.purple` (not a hex literal)

### Accessibility
- WCAG AA contrast ratios: 4.5:1 for normal text, 3:1 for large text
- Dark-on-dark and low-contrast muted text are recurring issues — verify contrast on every text element
- All interactive elements need visible focus states

---

## Composition Model

```
Tokens → Primitives (atoms) → Molecules → Screens
```

- **Tokens** define raw values (colors, spacing, type scale, radius)
- **Primitives** are the smallest reusable units (Button, Badge, Image, Accordion, etc.)
- **Molecules** compose primitives into functional groups (ListingCard, ProductReview, CartItem, etc.)
- **Screens** arrange molecules into full app views using layout rules from screen templates

Molecules document their primitive composition in `COMPONENT_SPEC.primitives`. Screens reference molecules by name.

---

## What Not To Do

- Do not load all domain files at once — use the routing table
- Do not generate components from scratch without checking the library first
- Do not use `import` statements for icons — use the constants from `homebase-icons.js`
- Do not hardcode hex colors, pixel values for spacing, or font sizes
- Do not create a component that duplicates one in the contract under a different name
- Do not guess at component behavior — check `component-contract.md` for the documented spec
- Do not modify library files in `components/` during screen assembly — those are stable. If a component needs updating, follow `component-library-maintenance-playbook.md`

---

## Figma Source Files (for reference only)

| File | Key |
|---|---|
| Homebase Primitives | `mN0VlXdyPJ8XLn5BOotiGm` |
| SF App Components Library | `jjLXa6QT9O4FD45VdekQwi` |
| SF Experience Source of Truth | `cUhCYZ9AC3kT5u5bAmKpSw` |

Use `disableCodeConnect: true` on all `get_design_context` calls if pulling additional specs.
