# Screen Templates — Unified Surface Map

**Source Figma File:** `cUhCYZ9AC3kT5u5bAmKpSw`
**Component Contract Reference:** `component-contract.md` (Homebase Primitives + SF App Core Components)
**Date:** April 2026

This document maps every screen in the Wayfair iOS app to the molecules and primitives documented in `component-contract.md`. Screens are organized by surface. Each block is identified by its molecule name, prop configuration, slot contents, and layout context.

---

## Homepage

**Figma Node:** `17529:272523`
**Frame:** 375 × 8535px (tall scrollable feed)

### Layout Structure

- **Scroll direction:** Vertical, unbounded (content-driven height ~8535px)
- **Background:** `surface.base` (`#FFFFFF`)
- **Safe areas:** Status bar 59px top (Dynamic Island spacer). No bottom nav in comp. No safe-area bottom spacer visible.
- **Sticky elements:** None visible in comp. [Inference] Production has sticky bottom nav and possibly sticky top bar on scroll.
- **Page margins:** 16px horizontal (`spacing.2000`) for content blocks. Full-bleed (0px) for Banner blocks.

### Block Stack

#### Block 1: Status Bar
- **Component:** iOS Status Bar (system, not Homebase)
- **Layout:** 375 × 59px, fixed top
- **Notes:** Instance `18182:289868`. System chrome with Dynamic Island spacer.

#### Block 2: Category Quick-Access Row
- **Component:** Custom (not documented). Horizontal scroll row of category chips.
- **Props:** Each chip: `📦 Image` (21×21px) + `📦 Text Body` (Paragraph, 16px/24px Regular, `#211E22`)
- **Layout:** { padding: "16px horizontal", gap: "5px between chips", height: "32px", overflow: "horizontal scroll clip" }
- **Slots:** Observed: "Pet", "Custom Cabinetry", "Organization" (with thumbnails)
- **Notes:** White bg, 1px `border.base` (`#D1D1D6`), 5px border-radius. Not a standard Pill or Chip. [Flag] Not documented in component-contract.md.

#### Block 3: Hero Banner (Promotional Image)
- **Component:** `🛍️ Banner` (F.3 Banner Promotional Image)
- **Props:** { isFullBleed: true }
- **Slots:** { image: Full-width promotional image (375 × 278px) }
- **Layout:** { margin: "0px (full bleed)", width: "375px", height: "278px" }
- **Notes:** Instance `17529:272541`. Single `📦 Image`, no text overlay.

#### Block 4: In Your Cart Widget
- **Component:** Custom "In Your Cart" card (G.2 In Your Cart variant)
- **Props:** { itemCount: "3+" }
- **Slots:**
  - Title: `📦 Heading` Bold 20px/28.8px "in your cart"
  - Item count: `📦 Text` Caption 13px/19.5px `#4D4A4F` "(5 items)"
  - Total: `📦 Text` Paragraph 16px/24px `#4D4A4F` "Total: $738" (right-aligned)
  - Images: 3-grid layout (56×56px each). Third image has 70% opacity overlay with "+2" counter
  - CTA: `📦 Button` Primary condensed (32px, pill radius, `#7B189F` bg, "Check Out")
- **Layout:** { width: "353px", padding: "8px", borderRadius: "8px", border: "1px solid #D1D1D6" }
- **Notes:** Instance `18002:253066`. Uses `📦 Card` (Homebase Web, not App `📦 Content Card`). Heading uses non-standard 20/28.8 size.

#### Block 5: "my orders" Section (HIDDEN)
- **Component:** Custom carousel with order cards
- **Notes:** Frame `17529:272542` hidden. Contains TextHeading Section Title + "See all" + horizontal carousel of order cards. Skipped from active stack.

#### Blocks 6-9: Condensed Grid Set × 4
- **Component:** `🛍️ Condensed Grid Set` (A.14)
- **Props:** { title: true, vAlignment: [varies] }
- **Layout:** { width: "343px", x: "16px", gap: "16px between sets" }
- **Slots:** Each: title section (TextHeading Section Title + arrow CTA + subtitle) + 2×2 image-only grid of Listing Card Vertical (config=None)
- **Notes:** Instances `17529:272561`-`17529:272564`. Each 343 × 372px.

#### Block 10: Collection (Carousel layout)
- **Component:** `🛍️ Collection` (A.6)
- **Props:** { layout: "Carousel", hasHeading: true }
- **Layout:** { width: "375px (full bleed)", height: "491px" }
- **Slots:** CollectionHeading (Section Title) + CollectionCarousel with ResponsiveImageCard children

#### Block 11: Condensed Grid Set
- **Component:** `🛍️ Condensed Grid Set` (A.14)

#### Block 12: Banner (Promotional Image, Small)
- **Component:** `🛍️ Banner` (F.3)
- **Layout:** { width: "375px", height: "57px" }

#### Block 13: Condensed Grid Set
- **Component:** `🛍️ Condensed Grid Set` (A.14)

#### Block 14: Collection Carousel
- **Component:** `🛍️ Collection Carousel` (A.4, likely wrapped in A.6 or A.12)
- **Layout:** { width: "375px", height: "276px" }

#### Block 15: Condensed Grid Set
- **Component:** `🛍️ Condensed Grid Set` (A.14)

#### Block 16: Banner (Promotional Image, Small)
- **Component:** `🛍️ Banner` (F.3)
- **Layout:** { width: "375px", height: "57px" }

#### Block 17: Condensed Grid Set
- **Component:** `🛍️ Condensed Grid Set` (A.14)

#### Block 18: Collection Carousel
- **Component:** `🛍️ Collection Carousel`
- **Layout:** { width: "375px", height: "276px" }

#### Blocks 19-21: Condensed Grid Set × 3
- **Component:** `🛍️ Condensed Grid Set` (A.14)

#### Block 22: Collection Carousel
- **Component:** `🛍️ Collection Carousel`
- **Layout:** { width: "375px", height: "276px" }

#### Block 23: Condensed Grid Set
- **Component:** `🛍️ Condensed Grid Set` (A.14)

#### Block 24: Collection Carousel (Tall)
- **Component:** `🛍️ Collection Carousel`
- **Layout:** { width: "375px", height: "329px" }
- **Notes:** Taller variant, possibly listing card carousel vs. image card carousel.

#### Block 25: Banner (Promotional Image, Large)
- **Component:** `🛍️ Banner` (F.3)
- **Layout:** { width: "375px", height: "170px" }

#### Block 26: Collection Grid
- **Component:** `🛍️ Collection Grid` (A.5, likely wrapped in A.15)
- **Layout:** { width: "375px", height: "1037px" }
- **Notes:** Large 2-column product card grid. Tallest single block on the page.

#### Block 27: Promotional Image (Raster)
- **Component:** Raw image (pasted screenshot), not a documented molecule
- **Layout:** { width: "343px", height: "262px", x: "16px", borderRadius: "rounded rectangle" }

#### Block 28: "in your cart" Section (HIDDEN)
- **Notes:** Hidden duplicate/variant of Block 4.

### Homepage Summary

The Homepage is a long vertical scroll of repeating block patterns driven by algorithmic composition:
- **Dominant:** Condensed Grid Set (10 instances)
- **Secondary:** Collection Carousel (4 instances)
- **Accent:** Banner/Promotional Image (3 instances, 57-278px heights)
- **Singleton:** Hero Banner, In Your Cart Widget, Collection Grid

---

## Browse & Search

### Browse (PLP)

**Figma Node:** `11431:10048`
**Frame:** 375 × 812px

#### Layout Structure

- **Scroll:** Vertical (2595px grid inside 636px visible area)
- **Background:** `surface.base` (`#FFFFFF`)
- **Safe areas:** Status bar 45px top, Bottom nav 75px
- **Sticky:** Header (101px total, fixed top), Bottom Navigation (75px, fixed bottom)
- **Page margins:** 16px horizontal for content. Full-width for header/nav.

#### Block Stack

**Block 1: Header (Fixed/Sticky)**
- **Component:** Custom header frame
- **Sub-components:**
  - Status Bar: `Top Status Bar` (45px, Homebase App)
  - Search Header (56px): Back arrow (`Arrow CTA Left` icon, 24×24px) + `📦 Search Input` { state: "Idle", hasUserInput: true, placeholder: "Search Wayfair", hasRightIcon: true (camera) }
- **Layout:** { width: "375px", height: "101px", position: "fixed top" }
- **Notes:** Search input uses `border.secondarySubtle` (`#777279`), 40px height, pill radius (50px). Gap: 10px between back arrow and search.

**Block 2: Page Title**
- **Component:** `📦 Text Heading` (2.5)
- **Props:** { size: "Page Title", alignment: "Left" }
- **Layout:** { padding: "16px left, 8px top", width: "343px", height: "33px" }

**Block 3: Results Count Row**
- **Component:** `📦 Text Body` (2.6)
- **Props:** { size: "Paragraph", color: "Label", fontStyle: "Regular" }
- **Layout:** { padding: "16px horizontal", height: "24px" }

**Block 4: Sort + Filter + Pills Row**
- **Component:** Custom toolbar:
  - `Sort + Filter Buttons` (custom, 174 × 48px)
  - `📦 Pill` × 2-3 (2.20): { state: "Idle", selected: false, variation: "Single Select" }
- **Layout:** { width: "375px", height: "48px", overflow: "horizontal scroll" }
- **Notes:** Hidden "Selected Filters" row with `📦 Chip` instances (dismissible) appears when filters applied.

**Block 5: Listing Collection Grid**
- **Component:** `🛍️ Listing Collection Grid` (A.15)
- **Props:** 2-column grid of `Listing Card Vertical` (A.8, config: Browse)
- **Layout:** { width: "343px", x: "16px", height: "2595px", gap: "12px", columns: 2 }
- **Card sub-blocks:** Image (164×164px, 8px radius), Flag (Sale), FavoriteButton, Available Choices, Product Name (2-line), Manufacturer Name, Listing Pricing, Review Stars (Small), Shipping Widget (Condensed), Add to Cart Button (Secondary condensed 32px)

**Block 6: Bottom Navigation (Fixed/Sticky)**
- **Component:** Custom bottom tab bar (legacy, not iOS26 §2.31)
- **Sub-components:** `📦 Divider` (1px, full width) + 5 tab buttons (Home active, Sales, Lists, Account, Cart). "Shop" tab hidden.
- **Layout:** { width: "375px", height: "75px", position: "fixed bottom", padding: "16px bottom (safe area)" }
- **Notes:** Legacy tab bar. Active state: Bold + `#7B189F`. Idle: Regular + `#4D4A4F`.

### Keyword (Search Results)

**Figma Node:** `14534:156413`
**Frame:** 375 × 812px

#### Layout Structure
- Structurally near-identical to Browse PLP. Same safe areas, sticky elements, margins.

#### Block Stack

**Block 1: Header** — Identical to Browse PLP.

**Block 2: Grid Header (Title + Results Count)**
- **Component:** Custom frame with `📦 Heading` (Homebase Web, not App TextHeading, 142×33px) + Results text (101×24px)
- **Notes:** Differs from Browse PLP: title and results sit side-by-side in one row, not separate rows.

**Block 3: Page Header + Rich Text Row**
- **Component:** Custom frame: `Page Header` (134×20px) + `Rich Text` (90×20px)
- **Notes:** Contextual breadcrumb row, unique to Keyword. Not on Browse PLP.

**Block 4: Sort + Filter + Featured Filter Chips**
- **Component:** Custom toolbar:
  - `Sort + Filter Buttons`: 174 × 32px (condensed, vs. 48px on Browse PLP)
  - `.Browse/Featured Filters / Sale Chip`: 106 × 32px
  - `.Browse/Featured Filters / Delivery Chip`: 133 × 32px
- **Notes:** Filter chips are `.Browse/Featured Filters` custom variants, not standard `📦 Pill`. Hidden "Selected Filters" row uses custom pill-shaped badges with `📦 Close Button`.

**Block 5: Listing Collection Grid** — Same as Browse PLP (A.15, 2-column, config: Browse). Height: 2619px.

**Block 6: Bottom Navigation** — Identical to Browse PLP.

### Hot Deals

**Figma Node:** `18024:70717`
**Frame:** 375 × 2353px

#### Layout Structure
- **Background:** `surface.base` (`#FFFFFF`)
- **Safe areas:** Status bar 44px top. No bottom nav.
- **Page margins:** Mixed (8px, 12px, 16px depending on block). Less consistent than other screens.

#### Block Stack

**Block 1: Status Bar**
- `Top Status Bar` (44px height)

**Block 2: Minimal Nav Header**
- Two `📦 Button` (Tertiary, icon-only, 32×32px). Left: back/close. Right: share/options.
- **Layout:** { padding: "16px horizontal" }

**Block 3: Divider**
- `📦 Divider` (2.32), full-width, 1px

**Block 4: Deals Heading + Horizontal Card Carousel**
- Custom section: `📦 Heading` (Homebase Web, 363×20px) + horizontal scroll row of deal item cards (138-139px × 167-169px)
- **Notes:** Deal items use 12px page margin (non-standard). [Flag] "Item" instances don't map to any documented molecule.

**Block 5: Featured Listing Card Horizontal**
- **Component:** `Listing Card Horizontal` (A.9), config: Browse, ratio: 1:2
- **Zone A (left, 147px):** Listing Card Image (147×147px, 8px radius) + Listing Flag (Sale) + Add to Cart Button (secondary condensed 32px)
- **Zone B (right, 172px):** Product name (Caption 13px Bold), Manufacturer Name, Available Choices, Listing Pricing (sale: `$589.99` in `#990E35` Bold 20.31px + strikethrough), Rating (custom abbreviated: "4.7" + single star + "763 Reviews"), Shipping Widget (Condensed)
- **Layout:** { width: "359px", x: "8px", height: "199px", border: "1px solid #D1D1D6", borderRadius: "8px" }
- **Notes:** [Flag] Multiple deviations: pricing uses Aktiv Grotesk Bold 20.31px (not Sofia Pro Bold 17.5px), product name at Caption (13px not 16px), rating is custom abbreviated format (not standard ReviewStars), card at 8px margin (not 16px).

**Block 6: PDP Content Section (Mostly Hidden)**
- Most children hidden. PDP domain components out of scope for browse surface.

**Block 7: Program Callout**
- `Program Call-out` (359 × 64px)

**Block 8-9: Listing Collection Carousel × 2**
- `🛍️ Listing Collection Carousel` (A.12 variant). 12 cards per row (133.67px wide, narrower than standard 164px). 7 visible, 5 overflow.

**Block 10: Filtered Listing Grid Section**
- Custom section: `📦 Text Heading` + Filter row (Filter Button + Sale pill + Delivery Chip) + `📐 Listing Grid` (2-column, 343×944px)
- **Notes:** `📐` prefix indicates SF App internal composition.

**Block 11: End-of-Feed CTA**
- `📦 Heading` (centered, "You've reached the end" or "Load More" messaging)

**Additional Hidden Blocks:** Listing Collection Carousels, CSI grids, "Waymore" blocks, Reviews BTF sections for A/B test or personalization variants.

### Browse & Search Key Observations

1. **Browse PLP and Keyword are structurally near-identical.** Keyword adds a breadcrumb row, uses custom filter chips, and combines title+results into one row.
2. **Hot Deals is a hybrid** combining a featured horizontal card, deal carousels, listing collection carousels, and a filtered grid. Most varied block mix. Many hidden alternative blocks for personalization.
3. **Filter patterns diverge:** Browse PLP uses `📦 Pill`. Keyword uses custom `.Browse/Featured Filters` chips. Hot Deals uses a third variant. All share horizontal scroll + Sort/Filter button pattern but chip implementations are fragmented.

---

## Discovery

### Idea Browse Page

**Figma Node:** `17991:83883`
**Frame:** 375×812px

#### Layout Structure
- **Scroll:** Vertical (content ~1132px)
- **Background:** `surface.base` (`#FFFFFF`)
- **Safe areas:** Status bar 62px top, Tab bar 97px bottom
- **Sticky:** Status bar (top), Tab bar (bottom, iOS26 liquid glass)

#### Block Stack

**Block 1: Status Bar**
- iOS system component, 62px. SF Pro Semibold 17px.

**Block 2: Search Bar Row**
- Custom row: `📦 Search Input` { state: "Idle", width: 287px, height: 48px } with AI sparkle icon + placeholder "Try 'warm cottage bedroom'" + `📦 Button` { variation: "icon-only", icon: "Filter", 48px }
- **Notes:** AI sparkle icon indicates AI-powered search.

**Block 3: Idea Image Grid (Pinterest-style masonry)**
- **Component:** Custom masonry grid (NOT a standard Listing Collection Grid)
- **Props:** { columns: 2, gap: 8px }
- **Slots:** Images with `borderRadius: medium` (8px), no text/pricing/favorites
  - Left column: 6 images (heights: 222, 151, 238, 167, 233, 233px)
  - Right column: 7 images (heights: 167, 236, 167, 289, 188, 188, 167px)
- **Notes:** Pure inspiration browsing. Variable heights create Pinterest stagger. Mix of bare Image primitives and `📦 Image` instances. [Flag] Not documented in component-contract.md.

**Block 4: Tab Bar (iOS26 Liquid Glass)**
- Tab Bar iPhone, "Discover" tab active. 97px. Frosted blur, `backdrop-blur-[20px]`. Sofia Pro for labels.

### Idea Detail Page

**Figma Node:** `18026:1712`
**Frame:** 375×812px (viewport), content scrolls to ~1748px

#### Layout Structure
- **Scroll:** Vertical
- **Background:** `surface.base` (`#FFFFFF`)
- **Safe areas:** Status bar 62px top, Tab bar 97px bottom
- **Sticky:** Tab bar. Toolbar overlays anchor image.

#### Block Stack

**Block 1: Status Bar** — 62px

**Block 2: Toolbar - Top (iOS26 Navigation Bar)**
- iOS26 liquid glass nav bar. Leading: glass pill back button (44px, chevron-left 26×26). Trailing: glass pill share/upload. Title: empty.
- **Layout:** { width: 375px, height: 54px, overlays anchor image (absolute positioned) }

**Block 3: Anchor Image**
- `📦 Image` (375×299px, full-bleed, no corner radius) + `📦 Badge` overlay (88×20px, bottom-right)
- **Notes:** Replaces MediaTrayCarousel for the idea detail context.

**Block 4: Tabs**
- `📦 Tabs` (360×40px). Inline tab selector for content views (e.g., "Shop" / "Similar" / "Room Ideas").

**Block 5: Listing Collection Carousel**
- `🛍️ Listing Collection Carousel`, header hidden, 10 cards total, horizontal scroll
  - Cards 1-5: `🛍️ Listing Card Vertical` (config: Browse, full ATC). ~294px tall. Pricing, ReviewStars, ShippingWidget, ATC visible.
  - Cards 6-10: `🛍️ Listing Card Vertical` (compact, no-ATC). ~248px tall. Product Name, Manufacturer Name, Pricing, ReviewStars visible.
- **Notes:** Two distinct card configs within one carousel. Cards 1-5 drive conversion, 6-10 drive exploration.

**Block 6: Section Heading**
- `📦 Text Heading` (Section Title, 21.88px/28.44px Bold)

**Block 7: Idea Image Grid (repeat masonry)**
- Same pattern as Idea Browse (13 images, 2 columns, 8px gaps, ~1070px height)

**Block 8: Tab Bar (iOS26)** — Fixed bottom, 97px

---

## Events

All four Event pages (Generic, Open Box, Flash Deals, Closeout) share an identical structural skeleton with per-event variations slotted into specific blocks.

### Shared Event Template

```
Event Screen (375×812)
├── Status Bar iPhone (59px)
├── Back & Search Row (57px)
│   ├── Back Button (Liquid Glass, 44×44, chevron-left 26×26)
│   └── 📦 Search Input (290×40, compact variant)
├── Content Area (scrollable, starts at y:108)
│   ├── Results Header (53px standard, 93px Flash Deals)
│   │   ├── 📦 Text Heading (Section Title, event name)
│   │   ├── 📦 Text Body (Caption, result count)
│   │   └── [Flash Deals only: 2× additional 📦 Text Body lines]
│   ├── Quick Filters (Liquid Glass buttons, 34px height)
│   │   ├── Sort button (78×34)
│   │   └── Filter button (85×34)
│   ├── [optional: 🛍️ Banner, 375×100, hidden by default]
│   └── 🛍️ Listing Collection Grid (A.15)
│       ├── 2-column, 16px gap, 16px page margin
│       ├── 🛍️ Listing Card Vertical (A.8) × 6 visible (3 rows)
│       ├── Grid Insert interstitial slots (hidden, for dynamic content)
│       ├── Rows 4-5 + additional cards (hidden)
│       └── Footer / 🛍️ Listing Collection CTA (hidden)
├── [Floating Liquid Glass Buttons: Search + Home (hidden)]
└── Tab Bar iPhone (97px, iOS26 liquid glass)
```

### Per-Event Variations

| Aspect | Generic | Open Box | Flash Deals | Closeout |
|---|---|---|---|---|
| **Card Height** | ~393px | ~337px | ~464px | ~413px |
| **ATC Button** | Visible | **Absent** | Visible | Visible |
| **Selected Choices** | Hidden | Hidden | Hidden | **Visible** |
| **Pricing Height** | 22px | 20px | **93px** | 22px |
| **Pricing Variant** | Standard | Simple (open box) | Flash Deal (badge+timer+%off) | Standard |
| **Header Lines** | 2 (53px) | 2 (53px) | **4 (93px)** | 2 (53px) |
| **Banner Slot** | Present, hidden | Not present | Present, hidden | Present, hidden |

#### Event / Generic (Node: `18031:108092`)
- Base template. All sub-blocks enabled. Standard 22px pricing. ATC present.

#### Event / Open Box (Node: `18031:119179`)
- ATC button absent entirely (not just hidden). Simpler 20px single-line pricing. Forces PDP navigation for purchase. Card ~56px shorter than Generic.

#### Event / Flash Deals (Node: `18178:28260`)
- Extended 4-line header (93px) with timer/description lines. Pricing block expands to 93px (Flash Deal Infobadge + countdown + strikethrough + percentage-off). Tallest card variant (+71px vs Generic). Maps to `flashDeal: true`, `sale: true` on Listing Pricing (D.1).

#### Event / Closeout (Node: `18185:137361`)
- Only event type showing `🛍️ Listing Card Selected Choices` (e.g., "Color: Gray, Size: Queen"). Closeout items are specific SKU variants with limited inventory. Card ~20px taller than Generic due to +20px for Selected Choices row.

---

## Product Detail Page

### Architecture: Root Page + Bottom Sheet Sub-Pages

The PDP uses a **Root Page + Bottom Sheet** pattern:
- **Root Page** (`11520:46252`): Single tall scrollable view (375×9158px)
- **Sub-Pages** (Media Tray, Specifications, Description, Reviews, Shipping, Customer Photo): Each is a bottom sheet / modal with `rounded-tl-[16px] rounded-tr-[16px]`, sticky header with centered title + Dismiss icon

**Navigation Triggers:**
| Root Block | Tap Target | Opens Sheet |
|---|---|---|
| Media Tray (hero) | Image tap or count badge | Media Tray sheet |
| Product Overview | "Specifications" link | Specifications sheet |
| Product Overview | "Description" link | Description sheet |
| Reviews BTF | Reviews Header or "See All" | Reviews sheet |
| Shipping Card | Card tap | Shipping sheet |
| Customer Photos (in Reviews) | Photo thumbnail | Customer Photo sheet |

### PDP / Root Page

**Node:** `11520:46252` · 375 × 9158px

#### Layout Structure
- **Scroll:** Vertical, full page
- **Background:** `surface.base` (#FFFFFF)
- **Safe Areas:** iOS Status Bar 44px top, Tab Bar 97px bottom
- **Sticky:** Status Bar (top), Tab Bar (bottom)

#### Block Stack

**Block 0: Media Tray (Hero)**
- `📦 Image` (Fixed Aspect Ratio, 1:1, 375×375px, full-bleed)
- Overlays: Sale Flag (42×28px, bottom-left), Image Count Badge (42×24px, bottom-right), Floating Back Button (44×44px circular, top-left), Floating Share Button (44×44px, top-right), Status Bar Shadow gradient (375×76px)

**Block 1: Listing Header**
- Custom frame: Product Title (TextHeading Page Title, 27.126px/32.55px Bold, 343×49px) + Manufacturer (TextBody, 343×20px) + `🛍️ Reviews Header` (B.9, small, 343×24px)

**Block 2: Option Category (Primary)**
- Custom variant/option picker: header (category name + selected option) + 3 option cards (112×156px, horizontal scroll: image 102×102 + name + price). Last card: "See All XX Options" text-only. [Flag] Not documented.

**Block 3: Product Options (Secondary)**
- Same Option Category pattern for secondary options (e.g. size). Hidden "Options were updated" feedback message.

**Block 4: Listing Pricing**
- `🛍️ Listing Pricing` (D.1). Props: { variation: "default", showFinancing: true }

**Block 5: Programs Block (Hidden)**
- `📦 Content Card`. Membership/loyalty upsell. Hidden by default.

**Block 6: Shipping Card**
- `🛍️ Shipping Card` (C.1). Props: { config: "condensed" }. Tapping opens Shipping sheet.

**Block 7: Quantity + Inventory**
- `📦 Numeric Stepper` (144×72px) + `🛍 Inventory Widget` (F.2, 101×52px), horizontal layout, 16px gap.

**Block 8: Button Boys (CTA Row)**
- Two `📦 Button`: Secondary (107×48px, "Save"/"Favorite") + Primary (224×48px, "Add to Cart"). 12px gap.

**Block 9: Program Block (Upsell)**
- Label + `🛍️ Collection Callout` × 2 (A.7) + B2B Lead Link (blurred price, enrollment CTA). 8px gap between callouts.

**Block 10: Add-On Services**
- Add-On Service × 2 (E.6, 343×48px each). 12px gap.

**Block 11: Product Overview**
- `📦 Content Card` (109px, highlights) + LOCAL BTB Content Card (341px, expanded specs preview). Tapping opens Specifications/Description sheets.

**Block 12: CSI Grids × 3**
- `🛍️ Listing Collection Grid` (A.15) × 3. 2-column, ~1398px each. ("Complete the Look", "Similar Items", "More from Brand")

**Block 13: Waymore (Editorial)**
- Custom: TextHeading + Waymore editorial cards × 2 visible, 3 hidden. Show More button (hidden).

**Block 14: Reviews BTF**
- TextHeading "Reviews" + `🛍️ Reviews Header` (B.9, large) + "Customer Photos" subsection + `🛍️ Customer Review Images Carousel` (A.20) + `📐 Review Card` × 3 (B.8)

**Block 15: See All Reviews Button**
- `📦 Button` (secondary, "See All Reviews"). Opens Reviews sheet.

**Block 16: Return Policy**
- Custom block. Static policy info. [Flag] Not documented.

**Block 17: Contact Info**
- `🛍️ Contact Info` (B.2). Props: { showPhone: true, showEmail: true, showChat: true }

### PDP / Media Tray (Sheet)

**Node:** `15961:96894` · 375 × 2290px

- **Header:** Sticky 48px: Spacer + `📦 Heading` (Subsection Title, centered, "Product Name") + Dismiss icon
- **Content:** `📦 Image` (Fixed Aspect, 1:1) × 6, 8px gap vertical. Image 2 has dark overlay + floating play/pause button (68×68, circular, backdrop blur) for video.
- **Notes:** Vertical scroll gallery, NOT horizontal carousel.

### PDP / Specifications (Sheet)

**Node:** `15961:96348` · Bottom sheet, 16px top radius

- **Header:** Sticky "Specifications" + Dismiss
- **Block 1:** Dimensions & Weight accordion: TextBody Bold header + `📦 Image` (diagram) + Description List (7 key/value rows, key bg: `#F5F5F5`, value bg: `#FFFFFF`, divider `#93939A`) + bulleted text
- **Block 2:** Documents accordion: 4 `📦 Link` items (pdf downloads)
- **Blocks 3-6:** Details (12 rows), Certifications (3 rows), Assembly (2 rows), Warranty (1 row) tables
- **Block 7:** Prop 65 warning (`📦 Link` + TextBody)

### PDP / Description (Sheet)

**Node:** `15961:96734` · 375 × 845px, bottom sheet

- **Header:** Sticky "Description" + Dismiss
- **Block 1:** Features: `📦 Heading` (Subsection Title) + `📦 Text` (bulleted list)
- **Block 2:** What's Included: Check icon rows
- **Block 3:** Not Included: X icon rows
- **Block 4:** About This Product: `📦 Heading` + `📦 Text` (paragraph)

### PDP / Reviews (Sheet)

**Node:** `15961:96454` · 375 × 2226px, bottom sheet

- **Header:** Sticky "Reviews" + Dismiss
- **Block 1:** Customer Photos Carousel: `📦 Image` × 7 (260px wide, horizontal scroll, tappable to Customer Photo sheet)
- **Block 2:** Rating Summary: Large "4.7" (61.04px), `📦 Review Stars` (Large), count
- **Block 3:** Rating Histogram: `📦 Histogram Bar` × 5 (bar: 273px wide, 24px tall, fill: `#7B189F`, track: `#D1D1D6`)
- **Block 4:** Sort Controls: TextBody count + `📦 Dropdown` { value: "Most Relevant", label: "Sort By" }
- **Block 5:** Review Cards × 3: Stars + date + body + photo thumbnails (64×64, 8px radius) + author/verified buyer
- **Block 6:** Show More Reviews: `📦 Link` + Chevron Down

### PDP / Customer Photo (Sheet)

**Node:** `15961:96867` · 375 × 812px
**Presentation:** Push navigation from within Reviews (back arrow, not dismiss)

- **Header:** Back arrow + "Customer Photos" + Spacer
- **Block 1:** `📦 Image` (375×375, 1:1, 8px radius)
- **Block 2:** Carousel Wayfinder dots (5 dots)
- **Block 3:** Associated Review Card (stars + date + body + author)

### PDP / Shipping (Sheet)

**Node:** `15961:96789` · 375 × 469px, bottom sheet

- **Header:** Sticky "Shipping Details" + Dismiss
- **Block 1:** `🛍️ Shipping Widget` (C.1, expanded): Delivery Promise Badges (Premium + Speed) + Estimated Arrival + Zip Code toggle + Delivery Method
- **Block 2:** Divider × 2
- **Block 3:** Shipping Policy: `📦 Heading` + `📦 Text` + `📦 Link` ("Learn More")

---

## Cart

Cart uses a shared template with a single conditional slot that swaps between Member and Non-Member content.

### Shared Template

**Device width:** 375px · **Scroll:** Vertical, single continuous scroll · **Background:** `surface.base` (#FFFFFF)

#### Shared Block Stack

**Block 1: Status Bar**
- iOS Status Bar (62px)

**Block 2: Cart/Saved Tabs**
- `📦 Tabs` { variant: "segment", activeTab: "Cart" }
- **Layout:** { width: 375, height: 48 }
- **Notes:** Two-segment tab: "Cart" / "Saved for Later". Full-width, no padding.

**Block 3: Cart Header**
- Custom frame: Two `📦 Text Heading` inline (Section Title 21.88px Bold): "Your Cart" + item count/subtotal. Below: `📦 Text Body` (343px) showing free shipping threshold.

**Block 4: Basket Card × 3 (Items Section)**
- `🛍️ Basket Card` (E.3, display: "Cart")
- **Per card (504px tall):**
  - Zone A: Listing Card Image (120×120px, 8px radius) + Flag + FavoriteButton
  - Zone B: Product Name, Subtitle × 3 (Caption), Review Stars + TextAction, Selected Choices
  - Zone D: Basket Pricing (Semi Bold 21.9px, strikethrough, promo badges)
  - Zone E: Numeric Stepper + Save for Later + Remove (TextAction Caption)
  - Zone C: Shipping Widget (delivery badges, dates)
  - Zone F: Services List (Add-On Services with MultiSelect checkboxes)
- Cards separated by `📦 Divider` (1px, full width)

#### Conditional Slot (Block 5 position, y=1701)

**Member: Wayfair Rewards Balance Card**
- Custom rewards card (341×134px). Wayfair Rewards logo lockup (164×27px), balance text ("Reward Dollars Balance: $99.99" with Bold `#7B189F` amount), `📦 Button` (secondary outlined, 309px, "Redeem"). ContentCard Subtle style. Decorative purple polygon shapes.
- [Flag] Not documented in component-contract.md.

**Non-Member: Enroll Banner / Mobile + App**
- Custom enrollment CTA (343×118px). Headline ("Earn $99.99 in Rewards!", Bold 16px), subtitle (Regular 13px), `📦 Checkbox` (13px, `#893CAA` border) + "Join now for $29/year" link, Wayfair Rewards logo + gem illustrations.
- Two-column: Content (247px) | Creatives (90px).
- [Flag] Not documented in component-contract.md.

#### Remaining Shared Blocks

**Block 6: Order Summary**
- `🛍️ Order Summary` (E.5). Title centered, line items: Subtotal, Delivery, Tax, Total. Savings banner (Caption 13px, green `#247139`). Secondary buttons: "Apply Gift Card" / "Add Gift Card/Promo Code" (condensed 32px pill).

**Block 7: Listing Collection Carousel ("You May Also Like")**
- `🛍️ Listing Collection Carousel` (A.12). Top Header (375×29px) + 10 × Listing Card Vertical (134.35px wide, 248px tall). Shipping/ATC hidden in this config.

**Block 8: Bottom CTA Bar**
- `📦 Divider` + `📦 Button` (primary, full width 375px, 48px, "Proceed to Checkout") + Tab Bar iPhone (97px)
- **Notes:** CTA appears full-width without 16px margin (unusual vs. 343px convention).

### Cart Dimensions
- Member: 375 × 2661px
- Non-Member: 375 × 2676px (15px taller due to Enroll Banner being taller than Rewards Balance Card)

---

## Checkout

Checkout uses a shared template with conditional blocks for Member vs Non-Member.

### Shared Template

**Device width:** 376px (1px wider than cart, likely Figma rounding) · **Scroll:** Vertical · **Background:** `surface.base` (#FFFFFF)
**Safe areas:** Status bar 62px, no tab bar (checkout is modal). **Content padding:** 13px left (non-standard, yields 350px content width).

#### Shared Block Stack

**Block 1: Status Bar + Navigation Header**
- Status Bar (62px) + Navigation Header with back arrow (48px). Total: 110px.

**Block 2: Checkout Section Header**
- Two `📦 Text Heading`: "Checkout" (205px) + "Edit Cart" (102px, right-aligned link)

**Block 3: Delivery Address**
- `📦 Content Card` (Interactive, Subtle). Address details + Arrow CTA Right chevron. { width: 350, height: 152, bg: #F5F5F5, radius: 4px }

**Block 4: Payment Method**
- Custom "Payment" molecule (not in component-contract.md). Card display (55×34px) + details + Arrow CTA Right + "or" financing divider + BNPL logos (Affirm, Klarna, Afterpay) + financing link.
- **Layout:** { width: 350, height: 188, bg: #F5F5F5, radius: 8px }
- [Flag] Not documented.

**Block 5: Checkout Items (3 delivery groups)**
- Per delivery group:
  - Delivery label: `📦 Text/Body` Bold 16px ("Delivery 1 of 1")
  - Delivery Option card: `📦 Content Card` (Subtle, Interactive) with title, Delivery Promise Badge, description, Arrow CTA Right
  - Scheduled Delivery card (optional, only on first group): Content Card with date range
  - Product row: `📦 Image` (60×60, 8px radius) + Product Name + Option + Qty + Price (Bold 16px right-aligned) + Remove (TextAction Caption `#7B189F` underline). [Flag] Custom, not documented.
  - Service rows: Icon + name/provider + price + Remove. Left-padded 68px. Similar to Add-On Service (E.6) but simplified.

#### Conditional Slot (Block 6 position, y=1732)

**Member: Wayfair Rewards Balance Card**
- Same component as Cart/Member. Balance + Redeem button. 343×134px.

**Non-Member: Rewards Enrollment Card**
- Checkout-specific variant (343×154px). Larger typography (17.5px headline, 24px link text), larger checkbox (30px, 6px radius), 12px border radius, 1.5px border. Two-column: content (224px) | logo+gem (102px).
- [Flag] Different sizing/border from Cart variant. Not documented.

#### Remaining Shared Blocks

**Block 7: Order Summary**
- `🛍️ Order Summary` (E.5, checkout variant). Same line items as Cart + Services line.
- **Member only:** Estimated Rewards Earned Banner (`#F8F3FA` bg, 8px radius, 55px, gem icon + earnings text). Adds 71px.
- **Layout:** { width: 375, padding: "16px vertical, 40px horizontal" }

**Block 8: Donations Section**
- Checkout-only. Title (`📦 Text Heading` "Donations") + 3 × Donation cards (343×129px each): `📦 Image` (120×120, 8px radius) + charity name + `📦 Text Input` (float label "Amount") + Arrow CTA Right + `📦 Button` (secondary, cartAdd icon + "Add to Cart"). [Flag] Donation card not documented.

**Block 9: Place Order (Sticky Footer)**
- Divider + `📦 Button` (primary, 343px, 48px, pill radius, "Place Order") + Legal text (Caption 13px, center, privacy/terms links in `#7B189F` underline)
- **Layout:** { width: 375, height: 111 }

### Checkout Dimensions
- Member: 376 × 2883px
- Non-Member: 376 × 2832px (51px shorter: Enrollment Card taller by 20px, but Member Order Summary taller by 71px)

### Token Flags (Cart & Checkout)

1. Checkout content area uses 13px left padding (not 16px), yielding 350px content width
2. Checkout frame is 376px wide (not 375px), likely Figma rounding
3. Enrollment Card in Checkout uses 12px border-radius (Cart: 8px)
4. Enrollment Card in Checkout uses 1.5px border (Cart: 1px)
5. Enrollment headline line-height 36px in Checkout is non-standard for 17.5px text
6. Enrollment checkbox link text at 24px in Checkout is larger than any documented caption-level link
7. Order Summary in Checkout uses 40px horizontal padding (Cart: 32px). Neither matches 16px page margin.

---

## Sheets

### Loyalty Enrollment (Standalone)

**Node:** `18013:323`
**Container:** Bottom Sheet, full-height variant, 8px top corner radius
**Figma Composition:** Screenshot-based (not live component instances)

#### Layout Structure
- **Veil:** `rgba(77, 74, 79, 0.5)` (Cart visible behind)
- **Scroll:** Vertical, content-driven height
- **Sticky bottom:** Footer with dual CTA + payment method row

#### Block Stack

**Block 1: Dismiss Button**
- Custom: icon-only "x", absolute top-right. No drag indicator, no heading.

**Block 2: Brand Hero**
- Custom branded block: Wayfair REWARDS lockup + "Earn $13.80 in rewards" flag + floral illustration

**Block 3: Promotional Banner**
- Custom callout: pink gradient bg, "LIMITED TIME ONLY!", "50% OFF YOUR FIRST YEAR", "USE CODE: MEMBER50". [Flag] Not documented. Candidate for PromotionalCallout molecule.

**Block 4: Value Proposition Heading**
- `📦 Text Heading` { size: "Page Title", alignment: "Center" }

**Block 5: Perks List (×6 rows)**
- Custom repeating row: 48×48px circular illustration + `📦 Text Body` (Bold title + Regular description). Separated by `📦 Divider`.
- Row 6 includes brand logos strip (Wayfair, AllModern, Birch Lane, Joss & Main).
- [Flag] Perks Row pattern not documented. Candidate for molecule.

**Block 6: Help Link**
- `📦 Text Body` + `📦 Text Action` ("Learn More")

**Block 7: Payment Method Row**
- Custom: Visa icon + "Visa .... 1504" + chevron-right. Bridges scroll and sticky footer. Tapping leads to Paykit sheet.
- [Flag] Not documented. Candidate for ListRow molecule.

**Block 8: Sticky Footer**
- `📦 Sticky Footer` (Bottom Sheet §2.21): Primary ("Join Now to Unlock Rewards") + Secondary ("Add to Cart for Later"). Both fullWidth 48px.

### Paykit (within Enrollment)

**Node:** `18013:324`
**Container:** Bottom Sheet, standard navigation header variant

#### Block Stack

**Block 1: Navigation Header**
- Bottom Sheet nav header: Dismiss "x" (left) + "Edit" (right, `📦 Text Action`)

**Block 2: Page Title**
- Non-Sticky Heading (Bottom Sheet §2.21): "Payment Method" (27.126px/32.55px Bold)

**Block 3: Instructional Text**
- `📦 Text Body` { size: "Paragraph", text: "Please select a payment method..." }

**Block 4: Section Heading**
- "Payment Info" (Bold)

**Block 5: Saved Payment Methods (×2)**
- Custom radio rows: Payment icon (40×40) + `📦 Text Body` (Bold name + Regular details) + Radio indicator (filled purple with checkmark / hollow gray). Matches Single Select (§2.16) pattern in rich row format.

**Block 6: Section Heading** — "Available Payment Methods"

**Block 7: Add Payment Method Rows (×2)**
- Custom action rows: Payment icon (40×40) + label + chevron-right. "Add Credit or Debit Card" / "PayPal".

### Enrollment Flow Sequence

```
[Cart Screen]
    |  tap "Join Wayfair Rewards"
    v
[Loyalty Enrollment Sheet] (over Cart)
    |
    +-- tap "x" --> [Cart]
    +-- tap "Add to Cart for Later" --> [Cart] (deferred)
    +-- tap "Join Now to Unlock Rewards"
        v
[Paykit Sheet] (replaces/layers on Enrollment)
    +-- tap "x" --> [Enrollment Sheet]
    +-- select payment + confirm
        v
[Cart] + Snackbar "Welcome to Wayfair Rewards!"
```

---

## Onboarding

### Push Primer

**Node:** `18004:277187`
**Container:** Full-screen interstitial (not a sheet). No veil, no corner radius.

#### Layout Structure
- **Size:** 375×812px, white bg, no scroll
- **Padding:** 16px horizontal
- **Flex:** Column, space-between (content centered, CTAs pinned bottom)
- **Safe areas:** Status bar 59px top, Home Indicator 21px bottom

#### Block Stack

**Block 1: Status Bar** — iOS system, 59px

**Block 2: Heading Group**
- `📦 Text Heading` { size: "Page Title", alignment: "Center", text: "home shopping,\nmade easy" } + `📦 Text Body` { size: "Paragraph", alignment: "Center", text: "Turn on notifications for:" }
- **Notes:** Lowercase heading per onboarding content convention.

**Block 3: Value Props (×3)**
- Custom OnboardingValueProp pattern: 64×64px illustration (branded, not Homebase icons) + `📦 Text Body` (Bold, Center) + `📦 Text Body` (Regular, Center). 16px gap between props.
- Props: Real-time tracking / Can't miss sales / Looks you'll love. [Flag] Not documented.

**Block 4: CTA Group**
- `📦 Button` { variation: "primary", label: "Notify Me", fullWidth: true }
- `📦 Button` { variation: "tertiary", label: "I do not want to be notified of deals", fullWidth: true }

**Block 5: Home Indicator** — iOS system, 21px

### Email Capture

**Node:** `18004:280265`
**Container:** Full-screen interstitial (same as Push Primer)

#### Layout Structure
- **Size:** 375×812px, white bg, no scroll
- **Padding:** 16px horizontal (except hero)
- **Flex:** Column, flex-start

#### Block Stack

**Block 1: Status Bar** — 59px

**Block 2: Hero Image Area**
- Placeholder rectangle (#D9D9D9, 375×320px, full-bleed). In production: lifestyle image.

**Block 3: Brand Mark**
- Wayfair Pinwheel (68×68px, centered, 80px container). Brand asset.

**Block 4: Heading**
- `📦 Text Heading` { size: "Page Title", alignment: "Center", text: "All Things Home, All Right Here" }

**Block 5: Email Input**
- `📦 Text Input` (§2.19) { state: "Idle", label: "Email Address", variation: "Regular", lines: "Single" }. Bottom `📦 Divider` (1px, `#4D4A4F`).

**Block 6: Primary CTA**
- `📦 Button` { variation: "primary", label: "Continue", fullWidth: true }

**Block 7: Dismiss CTA**
- `📦 Button` { variation: "tertiary", label: "Dismiss", fullWidth: true }

**Block 8: Legal Copy**
- Raw text (Sofia Pro Regular 13px/19.5px, center). Should map to `📦 Text Body` { size: "Caption", alignment: "Center" }.

**Block 9: Privacy Policy Link**
- `📦 Button` { variation: "tertiary", label: "View Privacy Policy" }

**Block 10: Home Indicator** — 21px

### Onboarding Composition Templates

**Persuasion-Heavy (like Push Primer):** StatusBar + TextHeading (Page Title, Center) + TextBody subtitle + 2-4 ValueProp rows (illustration + Bold + Regular) + Button/Primary + Button/Tertiary + HomeIndicator

**Action-Heavy (like Email Capture):** StatusBar + full-bleed hero + brand mark + TextHeading + TextInput + Button/Primary + Button/Tertiary + Caption legal + Tertiary link + HomeIndicator

**Key Rules:** Primary CTA before tertiary dismiss. Tertiary dismiss uses underline text (never secondary style). No navigation header. No scroll. Heading lowercase. All text centered.

---

## Cross-Surface Patterns

### Components on Every/Most Screens

| Component | Screens Present | Configuration Notes |
|---|---|---|
| **iOS Status Bar** | All screens | Heights vary: 59px (Home, Events, Onboarding), 62px (Discovery, Cart, Checkout), 44px (PDP), 45px (Browse PLP, Keyword). Standardize. |
| **Bottom Navigation** | Browse PLP, Keyword, Cart (Tab Bar), Discovery (Tab Bar iOS26), Events (Tab Bar iOS26) | Two implementations coexist: Legacy tab bar (75px, 5 tabs, divider) on Browse/Keyword/Cart, and iOS26 liquid glass tab bar (97px, 5 tabs, frosted blur) on Discovery/Events. "Shop" tab hidden on legacy. |
| **Search Input** | Home (absent), Browse, Keyword, Discovery, Events | 48px standard on Browse/Discovery. 40px compact on Events. AI sparkle icon on Discovery only. |

### Shared Block Patterns

| Pattern | Surfaces Used | Notes |
|---|---|---|
| **Listing Collection Grid** (A.15) | Browse, Keyword, Hot Deals, Events (×4), PDP (×3) | Always 2-column, 16px gap. Card count and height vary. Grid Insert interstitial slots present on Events (hidden). |
| **Listing Card Vertical** (A.8) | Browse, Keyword, Hot Deals, Discovery Detail, Events (×4), PDP, Cart carousel | Config varies: Browse (standard), Flash Deals (93px pricing), Open Box (no ATC), Closeout (Selected Choices visible). Width varies: 164px in grid, 134px in carousels, 133px in Hot Deals carousels. |
| **Condensed Grid Set** (A.14) | Homepage only | 10 instances. Dominant homepage block. 2×2 image grids with section headings. |
| **Collection Carousel** (A.4/A.6) | Homepage only | 4 instances. ResponsiveImageCard children (not listing cards). |
| **Listing Collection Carousel** (A.12) | Hot Deals, Discovery Detail, Cart | Horizontal scroll of Listing Card Vertical. Header shown/hidden varies. Card width ~134px. |
| **Banner** (F.3) | Homepage (3 instances), Events (hidden slot) | Heights: 57px (strip), 100px (event slot), 170px (large), 278px (hero). Full-bleed. |
| **Basket Card** (E.3) | Cart only | 504px per card. Full composition: image, pricing, stepper, shipping, services. |
| **Order Summary** (E.5) | Cart, Checkout | Cart: fewer line items, no Rewards Banner. Checkout: full lines + Member-only Estimated Rewards Banner. |
| **Shipping Widget** (C.1) | PDP (condensed), PDP Shipping sheet (expanded), Listing Cards (condensed) | Two densities: condensed (inline badges) and expanded (full delivery details + zip toggle). |
| **Review Card** (B.8) | PDP Root, PDP Reviews sheet, PDP Customer Photo sheet | Consistent structure: stars + date + body + optional photos + author/verified buyer. Separated by Dividers. |
| **Content Card** (§2.6) | PDP (overview), Checkout (delivery address, delivery options) | Interactive/Subtle variant with Arrow CTA Right for navigation. |
| **Masonry Image Grid** | Discovery Browse, Discovery Detail | Custom Pinterest-style. 2-column, 8px gaps, variable-height images. Pure inspiration (no commerce data). [Flag] Not documented. |

### Navigation Graph

```
                    ┌──────────────┐
                    │   Homepage   │
                    └──────┬───────┘
                           │
              ┌────────────┼────────────┐
              │            │            │
              v            v            v
        ┌──────────┐ ┌──────────┐ ┌──────────┐
        │Browse PLP│ │ Discovery│ │  Events  │
        └────┬─────┘ │  Browse  │ │(Generic, │
             │       └────┬─────┘ │Open Box, │
             │            │       │Flash,    │
             v            v       │Closeout) │
        ┌──────────┐ ┌──────────┐ └────┬─────┘
        │ Keyword  │ │  Idea    │      │
        │ (Search) │ │  Detail  │      │
        └────┬─────┘ └────┬─────┘      │
             │            │            │
             └────────────┼────────────┘
                          │
                          v
                    ┌──────────┐
                    │   PDP    │──────────────────────┐
                    │  (Root)  │                      │
                    └──┬───┬──┬┘                      │
          ┌────────────┤   │  ├────────────┐          │
          v            v   v  v            v          v
     ┌─────────┐ ┌────┐ ┌──┐ ┌───────┐ ┌───────┐ ┌──────┐
     │Media    │ │Spec│ │De│ │Reviews│ │Shipping│ │ Cart │
     │Tray     │ │s   │ │sc│ │       │ │        │ │      │
     │(sheet)  │ │    │ │  │ │       │ │        │ └──┬───┘
     └─────────┘ └────┘ └──┘ └───┬───┘ └────────┘   │
                                  │                   │
                                  v                   v
                           ┌───────────┐       ┌──────────┐
                           │Customer   │       │ Checkout │
                           │Photo      │       │          │
                           │(push nav) │       └──┬───────┘
                           └───────────┘          │
                                                  v
                                            ┌──────────┐
                                            │Place Order│
                                            └──────────┘

Overlay/Modal Screens (triggered contextually):
  Cart ──> Loyalty Enrollment Sheet ──> Paykit Sheet
  App Launch ──> Push Primer ──> Email Capture ──> Homepage

Bottom Navigation Tabs:
  Home | [Discover] | Sales | Lists | Account | Cart
  ("Shop" tab hidden on legacy nav)
```

**Sheet presentation model:**
- PDP sub-pages: iOS bottom sheet (slide up, rounded top corners, veil over root)
- Loyalty Enrollment: Bottom sheet over Cart (custom full-height)
- Paykit: Bottom sheet replacing/layering on Enrollment
- Customer Photo: Push navigation within Reviews sheet (back arrow, not dismiss)
- Checkout: Modal (no tab bar, back arrow nav)
- Onboarding: Full-screen interstitial (no veil, no corners, no nav)

---

## Unmapped Components

Components and patterns observed in screens that have **no match** in `component-contract.md`. These are gaps that need molecule definitions added to the library.

### High Priority (used across multiple surfaces or critical flows)

| Component | Surfaces | Description |
|---|---|---|
| **Sort + Filter Buttons** | Browse PLP, Keyword, Hot Deals, Events (liquid glass variant) | Paired sort/filter action buttons. Multiple implementations: standard 48px, condensed 32px, liquid glass 34px. Needs unified molecule. |
| **Legacy Bottom Tab Bar** | Browse PLP, Keyword, Cart | 75px, 5 tabs, divider top. Uses custom icons. §2.31 documents iOS26 only. Legacy needs contract coverage or migration plan. |
| **Payment Method (Checkout)** | Checkout | Card display (55×34px) + financing divider + BNPL logos (Affirm, Klarna, Afterpay) + financing link. #F5F5F5 bg, 8px radius. |
| **Product Row (Checkout)** | Checkout | Condensed product row: 60×60 image + name/option/qty stack + price + Remove link. Different from Basket Card. |
| **Donation Card** | Checkout | Charity card: image + name + amount TextInput + dropdown chevron + "Add to Cart" button with cartAdd icon. |
| **Masonry Image Grid** | Discovery Browse, Discovery Detail | Pinterest-style 2-column variable-height image grid. 8px gaps. Candidate: "A.22 Masonry Image Grid" with props for columns, gap, aspect ratio constraints. |
| **Option Category Picker** | PDP (Blocks 2-3) | Variant/swatch selector: header + horizontally scrollable option cards (112×156px: image + name + price) + "See All" card. |

### Medium Priority (single surface but structurally significant)

| Component | Surface | Description |
|---|---|---|
| **Category Quick-Access Row** | Homepage | Horizontal scroll of category chips (image 21×21 + text). Not Pill or Chip. 5px border-radius, 1px border. |
| **Deal Item Card** | Hot Deals | Compact listing cards (138×167px) in horizontal scroll. Don't map to any documented molecule. |
| **Wayfair Rewards Balance Card** | Cart (Member), Checkout (Member) | Logo lockup + balance text + "Redeem" button + decorative polygons. ContentCard Subtle style, 341×134px. |
| **Enroll Banner / Mobile + App** | Cart (Non-Member), Checkout (Non-Member) | Two size variants: Cart compact (343×118px, 8px radius) and Checkout full (343×154px, 12px radius, larger type). Enrollment CTA with checkbox, logo, gem illustrations. |
| **Estimated Rewards Earned Banner** | Checkout (Member Order Summary) | Sub-component of Order Summary. #F8F3FA bg, gem icon, earnings estimate. 55px. |
| **Promotional Callout** | Loyalty Enrollment Sheet | Pink gradient banner with eyebrow + headline + code. Bespoke marketing block. Candidate for templated molecule. |
| **Perks Row** | Loyalty Enrollment Sheet | Repeating icon (48×48 circular) + Bold title + Regular description. Candidate for a ListRow/FeatureRow molecule. |
| **Payment Method Row** | Loyalty Enrollment, Paykit | Icon + label + chevron/radio trailing. Candidate for ListRow molecule. |
| **OnboardingValueProp** | Push Primer | 64px illustration + Bold title + Regular description, center-aligned. Candidate for molecule. |

### Lower Priority (hidden, edge case, or editorial)

| Component | Surface | Description |
|---|---|---|
| **Waymore Editorial Cards** | PDP (Block 13) | Rich editorial/recommendation blocks, 447-495px tall. 3 hidden, 2 visible. |
| **Return Policy Block** | PDP (Block 16) | Static policy info block. |
| **Rating Summary with Histogram** | PDP Reviews sheet | Large rating number (61.04px) + stars + histogram bars. |
| **Sort Dropdown** | PDP Reviews sheet | Filter control for review sorting. |
| **Photo Viewer + Carousel Wayfinder** | PDP Customer Photo sheet | Paging image viewer with dot indicators. |
| **Product Overview / Vizcon** | PDP (Block 11) | Content card with specs preview. |
| `.Browse/Featured Filters` chips | Keyword | Custom chip variants for Sale/Delivery filters. Not standard Pill or Chip. |
| **Floating Liquid Glass Buttons** | Events (hidden) | 54×54px glass pills for Search/Home. Hidden in current designs. |
| **Grid Insert Interstitials** | Events | Hidden 343×97px content injection slots between grid rows. Ready for dynamic personalization. |

### iOS26 Native Components (Non-Homebase, Need Implementation Guidance)

These are Apple HIG components used across surfaces. They should not be added to component-contract.md but need implementation documentation:

| Component | Surfaces | Specs |
|---|---|---|
| Tab Bar iPhone (liquid glass) | Discovery, Events | 97px, frosted blur, `backdrop-blur-[20px]`, 296px radius pill |
| Toolbar - Top iPhone (liquid glass) | Discovery Detail | 54px, glass pill buttons (44px), SF Pro Semibold 17px |
| Back Button (glass pill) | Events | 44×44px glass pill, chevron-left 26×26 |
| Button - Liquid Glass - Text | Events (Sort/Filter) | 34px, icon + text label, frosted bg |
| Button - Liquid Glass - Symbol | Events (hidden FABs) | 54×54px glass pill, icon centered |

### Typography Irregularities to Resolve

| Observed Value | Expected (per contract) | Location |
|---|---|---|
| 20px/28.8px heading | Not a standard token | Homepage In Your Cart, PDP Description sub-headers |
| 20.31px Aktiv Grotesk Bold | 17.5px Sofia Pro Bold | Hot Deals featured card pricing |
| 61.04px/80.58px | Not a standard token | PDP Reviews rating summary |
| 24px link text (Checkout Enrollment) | No caption-level link at this size | Checkout Non-Member enrollment checkbox |
| 36px line-height for 17.5px text | Standard: 24.5px | Checkout Non-Member enrollment headline |
