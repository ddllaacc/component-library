# Wayfair iOS Component Library — Claude Code Project Rules

## Before Anything Else

1. **Read this entire file.**
2. **Start the prototype dev server.** All screen building and component work happens inside `prototype/`. Run `cd prototype && npm run dev` if it's not already running. Every output you produce is a `.jsx` file inside `prototype/src/pages/` (create the folder if it doesn't exist). Never produce standalone HTML files for screen prototypes.

---

## How to Build a Screen

1. **Read `screen-templates.md`** and identify the target screen. If the user described a screen instead of naming one, find the closest match and confirm.
2. **Create a new page file** at `prototype/src/pages/ScreenName.jsx`. Import `tokens.jsx`, `primitives.jsx`, and `molecules.jsx`. For checkout screens, also import `checkout.jsx`.
3. **Build the screen using only components from the library.** Every molecule and primitive you use must come from the library. Do not create a component from scratch if one already exists.
4. **If you need a component that doesn't exist**, build it using tokens from `tokens.jsx` and primitives from `primitives.jsx`. Follow the format in `batch-1-component-library.jsx`. Include a `COMPONENT_SPEC` object. Place it in a new file at `prototype/src/components/` (not in the main `components/` library).
5. **Update `prototype/src/App.jsx`** to add a route or link to the new page so it's accessible from the browser.
6. **If a screen template contradicts `component-contract.md`**, stop and flag the deviation. Do not silently improvise.

Do not skip steps. Do not generate a screen without first confirming which components you'll use.

---

## File Map

```
component-library/
  components/
    tokens.jsx          ← Colors, spacing, typography, radius, font loader, icon constants
    primitives.jsx      ← All Homebase primitives (atoms)
    molecules.jsx       ← All shared molecules (listing, pricing, reviews, cart, content, etc.)
    checkout.jsx        ← Checkout-specific components (payment, product, service, order summary, donation)
    index.js            ← Re-exports + FULL_MANIFEST
    aliases.js          ← Name mappings for backward compatibility
  prototype/            ← Vite + React dev environment
    src/
      components/       ← Symlink to ../../components/
      pages/            ← Screen prototypes go here
  component-contract.md
  screen-templates.md
  homebase-icons.js
```

---

## Domain Routing

Always import `tokens.jsx` and `primitives.jsx`. Then:

| Screen type | Also import |
|---|---|
| Any screen | `molecules.jsx` |
| Checkout flows | `molecules.jsx` + `checkout.jsx` |

The old multi-file domain routing is gone. `molecules.jsx` contains everything. Load it for every screen. For checkout-specific screens, also load `checkout.jsx`.

---

## Output Rules

- **All prototype output goes in `prototype/src/pages/`** as `.jsx` files.
- **Never produce standalone `.html` files** for screen prototypes. The library is React. Use it natively.
- **Never copy component code into page files.** Import from the symlinked `components/` directory.
- **New components created during prototyping** go in `prototype/src/components/` (separate from the main library). If they prove stable, they get promoted to the main library later via the maintenance playbook.
- **iPhone frame wrapper**: If the user wants a device frame, use the `IPhoneFrame` wrapper component at `prototype/src/components/IPhoneFrame.jsx`. If it doesn't exist yet, create it as a reusable wrapper that any page can import.

---

## Styling Rules

### Typography
- **Primary font**: Sofia Pro (system-installed)
- **Fallback font**: Poppins (loaded in `prototype/src/global.css`)
- Font sizes, weights, and line heights come from `tokens.jsx` typography tokens

### Icons
- All icons are inline SVG path data defined as constants in `homebase-icons.js`
- Import icons as constants, never as external files
- 5 component-specific hardcoded SVGs are acceptable (documented in validation)

### Colors and Spacing
- Use only token values from `tokens.jsx`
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

- Do not produce HTML files for prototyping — use JSX inside `prototype/`
- Load `molecules.jsx` for any screen. It contains all shared components.
- Only add `checkout.jsx` when building checkout-specific screens.
- Do not generate components from scratch without checking the library first
- Do not use `import` statements for icons — use the constants from `homebase-icons.js`
- Do not hardcode hex colors, pixel values for spacing, or font sizes
- Do not create a component that duplicates one in the contract under a different name
- Do not guess at component behavior — check `component-contract.md` for the documented spec
- Do not modify library files in `components/` during screen prototyping — those are stable. If a component needs updating, follow `component-library-maintenance-playbook.md`

---

## Figma Source Files (for reference only)

| File | Key |
|---|---|
| Homebase Primitives | `mN0VlXdyPJ8XLn5BOotiGm` |
| SF App Components Library | `jjLXa6QT9O4FD45VdekQwi` |
| SF Experience Source of Truth | `cUhCYZ9AC3kT5u5bAmKpSw` |

Use `disableCodeConnect: true` on all `get_design_context` calls if pulling additional specs.
