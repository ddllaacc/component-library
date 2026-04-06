# Dynamic Block Inventory

Working inventory of every block that can vary across surfaces, what its variants are, what signals govern it, and where it can live. This is the foundation for composition maps.

Sources: Overall Vision doc, Sharon conversation 2026-04-03.

---

## PDP Blocks

### 1. Media Tray (Mandatory)

**What it is:** Product images, lifestyle photography, video, 360-degree views, UGC room photos.

**What varies:**

| Variant | Trigger Signal | Notes |
|---|---|---|
| Studio photography leads | Default / anonymous visitor | Standard product shots first |
| UGC/real-home photos promoted | Customer in evaluation stage; returning visitor; has room context | Real-home photos move alongside or above studio shots. Photos from similar contexts (apt vs. house, kids vs. no kids) surface first |
| "Complete the Look" integration | Category = furniture, decor; customer has viewed styled rooms | Shoppable hotspots in lifestyle imagery. Addresses the "where can I find the other products in this photo" complaint |
| In-room visualization | Returning customer with room photo on file; customer initiates "See it in my room" | Product rendered into their uploaded space |
| Influencer/brand takeover | Product has active influencer partnership or brand campaign | Large hero block featuring influencer content (Kelly Clarkson / Birch Lane example from Sharon) |

**Reusable on:** PDP only (though thumbnail versions appear on PLP cards and carousels)

---

### 2. Product Identity (Mandatory)

**What it is:** Product name, brand, key specs headline.

**What varies:** Minimal. Name and brand are fixed. The specs headline could be dynamic (leading with dimensions vs. material vs. style descriptor) but this is low priority and not discussed in either doc.

**Reusable on:** PDP only

---

### 3. Price Block (Mandatory)

**What it is:** Price display, financing options, promotional messaging.

**What varies:**

| Variant | Trigger Signal | Notes |
|---|---|---|
| Standard pricing | Default | Base price, any sale price |
| Membership pricing push | Customer is close to Wayfair membership threshold; high predicted LTV | Leads with membership price, shows savings vs. standard |
| Layaway / Affirm financing lead | Zip code indicates price sensitivity; past financing usage; basket value in financing sweet spot | Affirm/Klarna monthly payment leads, full price secondary |
| Hot deal pricing | Product is in active promotion; customer has deal-seeking behavior pattern | Promotional framing, urgency language, savings callout |
| Clearance pricing | Product is in clearance; customer browses sale categories | Clearance badge, markdown from original |

Sharon explicitly called out 5 variants here. The signal layer is the part that needs the most definition. "Based on the user's characteristics or current deals" is her framing. Your vision doc adds: credit context, past financing behavior, basket attributes, promotional context.

**Reusable on:** PDP, Cart (as line-item pricing), PLP (as card price display)

---

### 4. Badging (Mandatory, but which badges are dynamic)

**What it is:** Product badges (hot deal, made in Canada, best seller, new arrival, eco-friendly, etc.)

**What varies:**

| Variant | Trigger Signal | Notes |
|---|---|---|
| Hot deal / promotional badge | Product in active promo; customer has deal-seeking behavior | Highest priority when applicable |
| Category-relevant badge | Category context (e.g., "Made in North Carolina" for furniture) | Surfaces when no higher-priority badge applies |
| Social proof badge | High engagement signals (best seller, trending) | Surfaces for customers in discovery/evaluation mode |
| Affinity badge | Customer context matches badge ("Popular with renters", "Top-rated for families with pets") | Requires confidence in customer context |
| Sustainability / origin badge | Customer has shown interest in sustainability filters | Lower priority unless signal is strong |
| No badge | Badge fatigue risk; no badge is contextually relevant enough | System suppresses rather than showing the 5th-loudest thing |

Sharon's "NASCAR of the furniture world" rant. Key principle: badges should be infinite in eligibility but ranked in display. The system shows 1 (maybe 2) badges, not 5. Ranking is contextual. Consistency within a session is a guardrail question you raised that is still unresolved.

**Reusable on:** PDP, PLP cards, carousels, cart line items. Must be consistent across surfaces within a session (your cohesion vs. dynamism guardrail).

---

### 5. AI Product Highlights (Mandatory, content is dynamic)

**What it is:** Key product attributes/highlights, today often a static bullet list.

**What varies:**

| Variant | Trigger Signal | Notes |
|---|---|---|
| Durability / cleanability leads | Customer browsing kid-friendly categories; family signals | "Easy to clean, stain-resistant fabric, mentioned in 47 reviews" |
| Dimensions / fit leads | Customer has been filtering by dimensions; small-space signals | "Fits spaces under 200 sq ft" with measurement detail |
| Style coherence leads | Customer has established style profile; design-conscious browsing | "Pairs well with mid-century wood tones" |
| Value / quality leads | Price-sensitive browsing pattern; comparison behavior | "Highest rated in its price range" with review stats |
| Decision-factor adaptive | Mixed signals; system uses review dimension tagging to lead with most-queried attributes for this product | Falls back to what most customers care about for this SKU |

This is your vision doc territory more than Sharon's. She didn't enumerate these but they're implied by the "algorithm prioritizing blocks based on context" framing.

**Reusable on:** PDP (full), PLP cards (condensed to 1-line), carousel tooltips

---

### 6. Review Synthesis (Mandatory, lens is dynamic)

**What it is:** AI-generated review summary and highlighted quotes.

**What varies:**

| Variant | Trigger Signal | Notes |
|---|---|---|
| General synthesis | Anonymous / no signal | Generic summary of top themes |
| Personal-lens synthesis | Customer has established preferences or decision factors | "Based on what you've been looking at, here's what people like you say about this sofa" |
| Concern-specific synthesis | Customer has viewed similar products and bounced; specific objection pattern detected | Leads with addressing likely concern (e.g., "Worried about assembly? 89% of reviewers said it was easy") |

**Reusable on:** PDP (full), companion panel (conversational), PLP (condensed)

---

### 7. Description Block (Mandatory, position is dynamic)

**What it is:** Full product description.

**What varies:** Content doesn't change. Position on page does. Gets pushed down when higher-value optional blocks are promoted above it. Sharon explicitly called this out: "that description might get pushed down if we think it's more important to put Buy the Family right there."

**Reusable on:** PDP only

---

### 8. Buy the Family / Complete the Collection (Optional)

**What it is:** Cross-sell block showing matching products in the same product family or finish line.

**What varies:**

| Variant | Trigger Signal | Notes |
|---|---|---|
| Appliance family (matching finish line) | Category = appliances; product has family associations | "Buy the LG stainless family: fridge, dishwasher, stove, microwave." Checkboxes to add multiples to cart |
| Plumbing / hardware family | Category = plumbing, bath hardware | Same structure but with quantity controls (2 faucets, 3 towel rings, etc.) |
| Furniture collection | Category = furniture; product is part of a named collection | "More from the Brookdale Collection" |
| Seasonal bundle | Category = seasonal/frequency; product is part of themed assortment | Easter gnome doormat → other Easter garden items |

Sharon's primary example. The structure is similar across categories but the content logic and quantity model differ.

**Position logic:** Promoted higher on page when customer shows project-scope signals (whole-house, full-room). Lower or absent for single-item browsers.

**Reusable on:** PDP, Cart (as "you might also need from this family")

---

### 9. Complete the Look (Optional)

**What it is:** Styled room/scene showing the product in context with complementary items from other categories.

**What varies:**

| Variant | Trigger Signal | Notes |
|---|---|---|
| AI-generated room scene | Product has AI-renderable context; customer in discovery/evaluation | Hero image of styled room with shoppable product callouts. Image changes based on selections |
| Curated editorial look | Product is part of an editorial/trend story | Human-curated look with editorial narrative |
| Personalized look | Returning customer with style profile | Look generated to match customer's established taste |

Sharon mentioned this could live in the media tray directly (your suggestion about integrating into places people already look). Could also be a standalone block below the fold.

**Position logic:** Promoted for furniture, decor, lighting. Promoted higher for customers in discovery mode or with project-scope signals.

**Reusable on:** PDP, PLP (as "shop the look" cards interspersed in grid), Homepage (as featured looks)

---

### 10. Configure This Product (Optional)

**What it is:** Interactive configurator for customizable products (sectional sofas, modular shelving, etc.)

**What varies:** More about presence/absence than variants. Shows when the product is configurable. Could range from simple fabric/finish selector to full sectional layout builder.

**Position logic:** When present, this is high on the page. It's a core purchase task, not a recommendation.

**Reusable on:** PDP only

---

### 11. Comparison (Optional)

**What it is:** Side-by-side comparison of current product against alternatives.

**What varies:**

| Variant | Trigger Signal | Notes |
|---|---|---|
| Auto-populated comparison | Customer has viewed 2+ SKUs in same class | "You've been looking at these three. Here's how they compare on the things you seem to care about" |
| Category-generic comparison | Category = appliances; customer is in evaluation mode | Compare top models in this class on standard specs |
| AI-populated comparison | Customer requests via companion ("compare the 5 highest rated") | AI selects and populates the comparison card |

Sharon emphasized this as one of the most reusable modules. It was tested and removed from cart due to low engagement, but she argues that's a failure of imagination if it's low-cost to keep when the module is reusable.

**Position logic:** Promoted when customer shows comparison behavior (viewed multiple SKUs in same class, used compare feature). Also triggered by return visits to same category.

**Reusable on:** PDP, Cart (compare items already in cart), PLP (compare selected items), Companion panel

---

### 12. Financing Details (Optional)

**What it is:** Expanded financing information beyond what's in the price block.

**What varies:**

| Variant | Trigger Signal | Notes |
|---|---|---|
| Affirm/Klarna breakdown | Price-sensitive signals; basket value in financing range | Monthly payment calculator, approval pre-check |
| Membership ROI | Customer near membership threshold | "This purchase would save you $X with Wayfair membership" |
| Bundle financing incentive | Multiple items in cart or in browse session | "Add $200 more to unlock 0% APR for 12 months" |

**Position logic:** Promoted for price-sensitive customers. Suppressed for customers who consistently pay full price / show no financing interest.

**Reusable on:** PDP, Cart (as financing summary for full basket)

---

### 13. Companion Access Point / Contextual Prompt Chips (Optional)

**What it is:** Entry points to the AI companion, surfaced as contextual questions or prompt chips.

**What varies:**

| Variant | Trigger Signal | Notes |
|---|---|---|
| Product-specific questions | Default for products with common questions | "Is this good for back sleepers?" / "Will this fit through a 30-inch doorway?" |
| Comparison prompt | Customer has browsed alternatives | "Compare with the ones you've been looking at?" |
| Project prompt | Customer shows project-scope signals | "Furnishing a whole room? I can help plan it out" |
| Friction-point prompt | Customer shows hesitation signals (long dwell, scroll up/down) | "Have a question about this product?" |
| Suppressed | Early-stage anonymous visitor; low engagement | No companion access point shown. Too early |

**Position logic:** Appears at contextually appropriate moments. Not a permanent fixture for all visitors.

**Reusable on:** PDP, PLP, Cart, Homepage (different prompt content per surface)

---

### 14. Taste Checkpoint / Preference Confirmation (Optional)

**What it is:** Inline prompt that validates the system's inference and asks for confirmation.

**What varies:**

| Variant | Trigger Signal | Notes |
|---|---|---|
| Style confirmation | System has 70%+ confidence on style direction | "Drawn to warm, textured pieces under $800?" One tap confirm/correct |
| Category focus confirmation | Customer browsing across related categories | "Working on your living room?" |
| Suppressed | Confidence below threshold; anonymous; first visit | Never shows without sufficient signal |

**Position logic:** Inline within the browse/PDP flow. Lightweight. One per session max.

**Reusable on:** PLP (primary home), PDP, Homepage

---

### 15. "You Might Also Need" / Accessories (Optional)

**What it is:** Contextual add-on suggestions based on the primary product.

**What varies:** Content varies by category (box spring for mattress, throw pillows for sofa, installation kit for appliance). Logic is product-graph driven more than customer-signal driven, though customer context can re-rank which accessories lead.

**Reusable on:** PDP, Cart (as "don't forget" prompt)

---

### 16. Trend / Seasonality Block (Optional)

**What it is:** Contextual trend or seasonal merchandising block.

**What varies:**

| Variant | Trigger Signal | Notes |
|---|---|---|
| Seasonal tie-in | Product is in seasonal category; seasonal timing | "Trending for spring: outdoor dining sets" |
| "Buy the Trend" | Product aligns with active trend; customer browses trend-adjacent categories | Sharon's "buy the trend" concept for frequency categories |
| Influencer/editorial feature | Product featured in active campaign | Influencer endorsement or editorial callout |

**Reusable on:** PDP, PLP (interspersed in grid), Homepage

---

## PLP / Super Browse Blocks

### 17. Grid Layout (Mandatory, structure is dynamic)

**What it is:** The product grid itself.

**What varies:**

| Variant | Trigger Signal | Notes |
|---|---|---|
| Standard grid (e.g., 48 items) | Default | Traditional paginated grid |
| Reduced grid with content interleaving | System has strong enough signal to curate tightly | 8 products → content block → 8 products → content block. Sharon: "why rank 48 if I'm only showing 8?" |
| Personalized sort | In-session behavior; returning customer profile | Behavioral re-ranking. Items similar to what they've lingered on rise, dismissed items fall |

This is a structural change to how browse works, not just content within it. The interleaving of content blocks into the product grid is a distinct approach from today's fixed grid.

---

### 18. Content Blocks (interspersed in grid) (Optional)

**What it is:** Inspirational content, looks, editorial, or trend content inserted between product groups in the browse grid.

**What varies:** Content type (styled room, trend story, project inspiration, "shop the look") and frequency of insertion.

**Reusable on:** PLP, Homepage feed

---

### 19. Smart Pre-Filters (Optional)

**What it is:** Pre-applied filters for returning visitors.

**What varies:** Which filters auto-apply based on established behavior patterns (price range, rating threshold, shipping preference). Always shows clear "Show all" escape.

**Trigger:** 5+ sessions of consistent filter behavior.

**Reusable on:** PLP, Search results

---

### 20. Elimination Controls (Optional)

**What it is:** "Not for me" dismissal on product cards with optional structured reasons.

**What varies:** Whether the option is present (based on relationship stage) and the reason categories offered (style, price, size, already have it).

**Reusable on:** PLP, Homepage recommendations, Post-purchase "Next Up" prompts

---

## Cart Blocks

### 21. Cart Layout (Mandatory, structure is dynamic)

**What it is:** How cart items are displayed.

**What varies:**

| Variant | Trigger Signal | Notes |
|---|---|---|
| Full detail view | Small cart (1-5 items) | Everything visible, loads instantly |
| Progressive loading | Medium cart (6-15 items) | Items and prices first, delivery dates shimmer in |
| Summary view | Large cart (16+ items) | Collapsed view with expand-on-demand |

---

### 22. Cart Financing Summary (Optional)

**What it is:** Basket-level financing options and incentives.

**What varies:** Same financing variant logic as PDP price block (#3), but applied to full basket. Includes threshold nudges ("Add $200 more to unlock 0% APR").

**Reusable on:** Cart, Checkout

---

### 23. Cart Comparison (Optional)

**What it is:** Compare similar items already in your cart.

**What varies:** Presence is the main variable. Shows when cart contains 2+ items in the same category (Sharon's "6 refrigerators in your cart" example).

**Reusable on:** Cart (primary), PDP, PLP

---

### 24. Cart "Complete the Look" / Intelligent Add-ons (Optional)

**What it is:** Style-coherent add-on suggestions based on cart contents and customer profile.

**What varies:** Suggestions are driven by cart composition + customer taste profile, not generic cross-sell. Different from PDP "Complete the Look" because it reasons across the full basket.

**Reusable on:** Cart, Checkout

---

## Homepage Blocks

### 25. Hero / Entry Points (Mandatory, content is dynamic)

**What it is:** Top-of-page hero content and category entry points.

**What varies:**

| Variant | Trigger Signal | Notes |
|---|---|---|
| Generic category tiles | Anonymous visitor | Standard room/category entry points |
| Project continuity | Returning customer with active project | "Continue your living room refresh" with saved items and suggestions for what's missing |
| Personalized entry points | Established style/category profile | Rooms, vibes, and categories relevant to this customer |
| Seasonal/life-event | Seasonal timing; life-stage signals detected | "Getting ready for outdoor season? Here's a patio set that matches your living room style" |

**Reusable on:** Homepage only

---

### 26. Recommendation Carousels (Optional, content and ranking are dynamic)

**What it is:** Product carousels (recently viewed, trending, for you, etc.)

**What varies:** Which carousels appear, their order, and the products within them. All governed by customer profile and session context. Badging within carousels follows the same ranked-badge logic as PDP/PLP.

**Reusable on:** Homepage, Category landing pages, Post-purchase pages

---

## Cross-Surface / System-Level Blocks

### 27. Saved Composite Cards (New concept from Sharon)

**What it is:** Persistent cards that capture the output of an AI interaction (comparison result, styled look, project plan) as a reusable, saveable entity. Not just a chat transcript but a structured artifact: visual + products + rationale.

**What varies:** Card type (comparison card, look card, project plan card). These are generated through AI interaction and saved to the customer's profile.

**Reusable on:** Saved items, Homepage, Companion panel, Cart (as reference), Shareable externally

---

### 28. Signal Capture Interactions (Whimsy / Play)

**What it is:** Lightweight engagement activities that capture preference signal. Stitch Fix-style thumbs up/down on looks, style quizzes, room remixing.

**What varies:** Where and when they appear (homepage idle state, Stylist rendering wait time, post-purchase check-in). Content varies by what the system needs to learn (cold-start ASINs, style direction, room preference).

**Reusable on:** Homepage, in-app idle moments, email/push, post-purchase flow

---

## Signals Reference

These are the input variables that govern which variants show across all blocks above:

**Customer-level signals:**
- Relationship stage (anonymous → first browse → engaged → first purchase → returning → loyal)
- Price sensitivity (inferred from browse/filter/purchase behavior)
- Style profile (accumulated from browse, save, purchase, explicit input)
- Life stage (inferred: family, renter, homeowner, new mover, seasonal)
- Project scope (single item vs. room vs. whole house)
- Category affinity (which categories they keep returning to)
- Financing propensity (past usage, credit signals)
- Decision mode (discovery, evaluation, comparison, confidence-building)

**Product/category-level signals:**
- Category (appliances, furniture, decor, seasonal/frequency, plumbing, lighting)
- Product family membership (LG stainless line, Brookdale collection)
- Configurability (sectional, modular, customizable)
- Active promotions
- Influencer/brand campaign associations
- Review volume and dimension distribution

**Session-level signals:**
- Entry point (direct, paid, social, email)
- In-session browse pattern (lingered, dismissed, compared)
- Cart contents and composition
- Time in session / pages viewed
- Return visit vs. new session

**Contextual signals:**
- Seasonality
- Geo / zip code
- Device / platform

---

## Open Questions

1. **Badge consistency within a session.** You raised this with Sharon and it's unresolved. If the system learns something new mid-session, should badges change on pages the customer has already seen? Or does cohesion within a visit trump fresh signal?

2. **Block count limits per page.** How many optional blocks can stack on a PDP before the page becomes unwieldy? Is there a max? Does this vary by device (mobile vs. desktop)?

3. **Who owns the ranking algorithm?** Sharon is hand-wavy here. The design contribution is defining what the algorithm ranks *between*. The ML/algo team owns the ranking model itself. But the rules, constraints, and guardrails (e.g., "never show more than 2 badges," "suppress companion prompts for Stage 0 visitors") are design decisions.

4. **Interaction between optional blocks.** If both "Buy the Family" and "Complete the Look" are relevant, do they both show? In what order? Are there exclusion rules?

5. **Consistency across surfaces within a session.** If the PDP shows membership pricing, does the PLP card show it too? Does the cart? This is related to the badge question but applies to every dynamic block.

6. **Mobile vs. desktop composition.** Block count and priority likely differ significantly by device. Mobile real estate is scarce; the ranking gets more aggressive.
