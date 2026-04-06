# Dynamic Personalization: Handoff Package

## What This Is

Working files for building a component library and dynamic block composition system for the Wayfair iOS app. This package carries context between Claude sessions.

## Status

- **Block Inventory** (`block-inventory.md`): Complete. 28 blocks across PDP, PLP, Cart, Homepage with variants, signals, and reusability mapping.
- **Design Primitives** (`wayfair-design-primitives.md`): Complete. Tokens, composability rules, component patterns, all questions resolved. Font is Sofia Pro (primary), Poppins (fallback for prototyping).
- **Design Tokens** (`homebase-design-tokens.json`): Raw token source from Figma Homebase theme.
- **System Icons** (`homebase-icons.js`): Complete. 116 icons extracted from Figma with exact SVG path data. Includes `Icon` React helper component. Verified with `homebase-icons-verification.jsx`.
- **Button Component** (`button-component-library.jsx`): Complete. All variations × states × sizes built as interactive React artifact.
- **Component List** (`App_Homebase_Components.md`): Full list of ~40 Homebase components with Figma node links. Not yet pulled.

## What's Next

### Batch 1 (start here):
Pull Figma design context and build component library artifacts for:
1. Chip (node: 22181-9664)
2. Flag (node: 21621-2787)
3. Review Stars (base: 21430-4022, composed: 21430-3860)
4. Infobadge (base: 22277-6671, composed: 21519-2813)
5. Text Heading (node: 21275-776)
6. Text Body (node: 21258-1753)
7. Favorite Button (node: 21683-30656)

### Remaining Batches:
- **Batch 2** (structural): Accordion, Content Card, Tabs, Carousel, Image, Image Stepper
- **Batch 3** (inputs): Numeric Stepper, Search Input, Select/Selectable, Text Input, Pill
- **Batch 4** (overlays): Modals, Banner, Alert, Snackbar, Tooltip, Action Sheet, Loading
- **Batch 5** (navigation): Top Nav, Bottom Nav (iOS26), Status Bar, Divider, Drag Indicator

### After All Batches:
Consolidate everything into a single component contract document for Claude Code sessions.

### Then:
- Build 3-4 customer profiles
- Compose PDP block stacks per profile using the component library
- Build the presentation artifact for Sharon

## Figma File
- **File key:** `mN0VlXdyPJ8XLn5BOotiGm`
- **File name:** -HB-V2-- 📦 App Components

## Key Design Decisions
- Primary purple: `#7B189F`
- Sale red: `#990E35`
- Near-black: `#211E22`
- Font: Sofia Pro (Poppins fallback)
- All buttons use border-radius 50px (pill)
- Button font weight is 400 (Regular), not semibold
- Homepage section headers use lowercase (content rule)
- No dark mode in scope
