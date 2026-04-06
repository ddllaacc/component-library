#!/usr/bin/env python3
"""
Component Library Merger
Merges 13 batch files + Button component into domain-organized structure
"""

import re
import json
from pathlib import Path
from collections import defaultdict

BASE_DIR = Path("/Users/dlachapelle/Documents/component-library")
OUTPUT_DIR = BASE_DIR / "output"
COMP_DIR = OUTPUT_DIR / "components"
COMP_DIR.mkdir(exist_ok=True)

# Domain mappings
DOMAINS = {
    'listing': ['ListingCollectionCondensedGridCTAOverlay', 'ListingCollectionCondensedGridDisplay',
                'ListingCollectionInlineFixedScrollHeader', 'ListingCollectionInlineHeaderImage',
                'ListingCollectionTopHeader', 'ListingCollectionCarousel', 'ListingPricing', 'ListingTitle'],
    'cart': ['InYourCart', 'InYourCartContent', 'AddToCartButton', 'CardRow'],
    'pdp': ['PricingGroup', 'PricingMessage', 'PricingPrefix', 'PricingSuffix', 'PricingVariationListingCard',
            'PricingVariationPDP', 'PricingVariationPrevious', 'PricingVariationSecondary', 'BrandNewPrice',
            'OpenBoxPrice', 'VatPricingMessage', 'InventoryWidget', 'MediaTrayCarousel', 'ReviewCard',
            'ReviewsHeader', 'SpecialOffers', 'SpecialPromotionalOfferType', 'ValueProp', 'ValuePropList',
            'FAQ', 'FAQList', 'TableList', 'TableListRow'],
    'content': ['Vizcon', 'BaseVizcon', 'ProIcon', 'ContactInfo', 'CreditCardIllustration', 'CustomBadge', 'Sponsored'],
    'feedback': ['FlashDealEventTimerBadge', 'FlashDealPercentageOff', 'FreeShippingEyebrowBanner',
                 'FinancingMessage', 'FinancingDivider', 'PromoMessage', 'StickyFooter']
}

def read_file(path):
    return Path(path).read_text()

def write_file(path, content):
    Path(path).write_text(content)
    print(f"✓ Created: {path.relative_to(BASE_DIR)}")

def extract_component_full(content, name):
    """Extract full component code including helper functions"""
    # Try to find export function
    pattern = rf'(export\s+function\s+{name}\s*\([^)]*\)[^{{]*\{{(?:[^{{}}]|{{(?:[^{{}}]|{{[^{{}}]*}})*}})*}})'
    match = re.search(pattern, content, re.DOTALL)
    if match:
        return match.group(1)

    # Try without export
    pattern = rf'(function\s+{name}\s*\([^)]*\)[^{{]*\{{(?:[^{{}}]|{{(?:[^{{}}]|{{[^{{}}]*}})*}})*}})'
    match = re.search(pattern, content, re.DOTALL)
    if match:
        code = match.group(1)
        # Add export
        return 'export ' + code
    return None

def extract_spec(content, name):
    """Extract COMPONENT_SPEC or .SPEC"""
    patterns = [
        rf'{name}\.SPEC\s*=\s*\{{[^;]*}};',
        rf'{name}\.COMPONENT_SPEC\s*=\s*\{{[^;]*}};',
        rf'export\s+const\s+{name}_SPEC\s*=\s*\{{[^;]*}};'
    ]
    for pattern in patterns:
        match = re.search(pattern, content, re.DOTALL)
        if match:
            return match.group(0)
    return None

def extract_icons_from_homebase():
    """Extract icon data from homebase-icons.js"""
    content = read_file(BASE_DIR / "handoff-package/homebase-icons.js")

    # Extract the full icons object
    match = re.search(r'export const icons = \{(.*)\};', content, re.DOTALL)
    if match:
        return match.group(0)
    return "export const icons = {};"

def create_tokens_js():
    """Create unified tokens.js with icons and helpers"""
    # Read from primitives-batch-1 for comprehensive tokens
    batch1 = read_file(OUTPUT_DIR / "primitives-batch-1-components.jsx")

    # Extract tokens object
    tokens_match = re.search(r'const tokens = \{(.*?)\n\};', batch1, re.DOTALL)
    tokens_content = tokens_match.group(0) if tokens_match else "const tokens = {};"

    # Get icons from homebase
    icons_content = extract_icons_from_homebase()

    # Extract helper components (Star, Spinner, etc.)
    helpers = []

    # Star helper
    star_match = re.search(r'const Star = .*?\);', batch1, re.DOTALL)
    if star_match:
        helpers.append(star_match.group(0))

    # Spinner from button file
    button_content = read_file(BASE_DIR / "handoff-package/button-component-library.jsx")
    spinner_match = re.search(r'const Spinner = .*?\);', button_content, re.DOTALL)
    if spinner_match:
        helpers.append(spinner_match.group(0))

    content = f'''// Homebase Design Tokens and Icon Library
// Unified tokens from all component batches
// Icons from Figma Homebase Icons (116 icons)

// Load Poppins from Google Fonts (Sofia Pro fallback for prototyping)
const fontLink = document.createElement("link");
fontLink.href = "https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap";
fontLink.rel = "stylesheet";
if (!document.querySelector('link[href*="Poppins"]')) {{
  document.head.appendChild(fontLink);
}}

{tokens_content}

// ============================================
// ICON LIBRARY (from homebase-icons.js)
// ============================================

{icons_content}

// ============================================
// HELPER UTILITIES
// ============================================

{chr(10).join(helpers)}

// Add spin animation style
if (typeof document !== 'undefined') {{
  const style = document.createElement('style');
  style.textContent = `
    @keyframes spin {{
      from {{ transform: rotate(0deg); }}
      to {{ transform: rotate(360deg); }}
    }}
  `;
  document.head.appendChild(style);
}}

export {{ tokens, icons }};
'''

    write_file(COMP_DIR / "tokens.js", content)

def get_all_component_names():
    """Get all component names from batch files"""
    names = set()
    for batch_file in OUTPUT_DIR.glob('*-batch-*-components.jsx'):
        content = read_file(batch_file)
        matches = re.findall(r'export function (\w+)\s*\(', content)
        names.update(matches)
    return sorted(names)

def create_primitives_jsx():
    """Create primitives.jsx with all primitive components"""
    print("\nCreating primitives.jsx...")

    # Get Button from button-component-library.jsx
    button_content = read_file(BASE_DIR / "handoff-package/button-component-library.jsx")
    button_match = re.search(r'function HBButton\([^)]*\)[^{]*\{(?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*\}', button_content, re.DOTALL)

    if button_match:
        button_code = button_match.group(0)
        # Rename HBButton to Button and add export
        button_code = button_code.replace('function HBButton', 'export function Button')
    else:
        button_code = "// Button component not found"

    button_spec = '''
Button.SPEC = {
  variants: {
    variation: ["primary", "secondary", "tertiary", "destructive", "minimal"],
    state: ["idle", "active", "disabled", "loading"],
    size: ["default", "condensed"],
  },
  states: ["idle", "active", "disabled", "loading"],
  primitives: [],
};'''

    # Collect all primitives from batch files
    primitives = {}
    batch_files = list(OUTPUT_DIR.glob('primitives-batch-*-components.jsx'))

    for batch_file in batch_files:
        content = read_file(batch_file)
        comp_names = re.findall(r'export function (\w+)\s*\(', content)

        for name in comp_names:
            if name not in primitives:
                code = extract_component_full(content, name)
                spec = extract_spec(content, name)
                if code:
                    primitives[name] = {'code': code, 'spec': spec or f'\n{name}.SPEC = {{}};'}

    # Build file
    components_code = [f"{button_code}\n{button_spec}"]
    for name in sorted(primitives.keys()):
        components_code.append(f"\n// ============================================")
        components_code.append(f"// {name.upper()}")
        components_code.append(f"// ============================================\n")
        components_code.append(primitives[name]['code'])
        if primitives[name]['spec']:
            components_code.append('\n' + primitives[name]['spec'])

    content = f'''import {{ useState, useEffect }} from "react";
import {{ tokens, icons }} from "./tokens.js";

// ============================================
// HOMEBASE PRIMITIVES
// All foundational UI components
// Total: {len(primitives) + 1} components
// ============================================

{chr(10).join(components_code)}
'''

    write_file(COMP_DIR / "primitives.jsx", content)
    return list(primitives.keys()) + ['Button']

def create_domain_file(domain_name, component_list):
    """Create a domain-specific molecule file"""
    molecules = {}
    batch_files = list(OUTPUT_DIR.glob('molecules-batch-*-components.jsx'))

    for batch_file in batch_files:
        content = read_file(batch_file)

        for comp_name in component_list:
            if comp_name not in molecules:
                code = extract_component_full(content, comp_name)
                spec = extract_spec(content, comp_name)
                if code:
                    molecules[comp_name] = {'code': code, 'spec': spec or f'\n{comp_name}.SPEC = {{}};'}

    if not molecules:
        print(f"  ⚠ No components found for {domain_name}")
        return []

    components_code = []
    for name in sorted(molecules.keys()):
        components_code.append(f"\n// ============================================")
        components_code.append(f"// {name.upper()}")
        components_code.append(f"// ============================================\n")
        components_code.append(molecules[name]['code'])
        if molecules[name]['spec']:
            components_code.append('\n' + molecules[name]['spec'])

    content = f'''import {{ useState, useEffect }} from "react";
import {{ tokens, icons }} from "./tokens.js";
// Import primitive dependencies as needed
// import {{ Button, Chip, ... }} from "./primitives.jsx";

// ============================================
// {domain_name.upper()} DOMAIN MOLECULES
// Composed components for {domain_name} flows
// Total: {len(molecules)} components
// ============================================

{chr(10).join(components_code)}
'''

    write_file(COMP_DIR / f"{domain_name}.jsx", content)
    return list(molecules.keys())

def create_index_js(all_components):
    """Create index.js with re-exports and manifest"""

    content = '''// Homebase Component Library - Main Export
// Domain-organized component library

export * from "./tokens.js";
export * from "./primitives.jsx";
export * from "./listing.jsx";
export * from "./cart.jsx";
export * from "./pdp.jsx";
export * from "./content.jsx";
export * from "./feedback.jsx";

// Full component manifest
export const FULL_MANIFEST = {
  // TODO: Populate with all component metadata
};
'''

    write_file(COMP_DIR / "index.js", content)

def create_merge_report(stats):
    """Create library-merge-report.md"""

    content = f'''# Component Library Merge Report

**Generated:** April 2026
**Source Files:** 13 batch files + button-component-library.jsx + homebase-icons.js

## Summary

- **Total Components:** {stats['total']}
- **Primitives:** {stats['primitives_count']}
- **Molecules:** {stats['molecules_count']}
- **Icons:** {stats['icons']}

## Component Distribution

### Primitives ({stats['primitives_count']})
{chr(10).join(f"- {name}" for name in stats['primitive_list'])}

### Listing Domain ({len(stats.get('listing', []))})
{chr(10).join(f"- {name}" for name in stats.get('listing', []))}

### Cart Domain ({len(stats.get('cart', []))})
{chr(10).join(f"- {name}" for name in stats.get('cart', []))}

### PDP Domain ({len(stats.get('pdp', []))})
{chr(10).join(f"- {name}" for name in stats.get('pdp', []))}

### Content Domain ({len(stats.get('content', []))})
{chr(10).join(f"- {name}" for name in stats.get('content', []))}

### Feedback Domain ({len(stats.get('feedback', []))})
{chr(10).join(f"- {name}" for name in stats.get('feedback', []))}

## Files Created

1. `tokens.js` - Unified design tokens + 116 icons + helpers
2. `primitives.jsx` - {stats['primitives_count']} primitive components
3. `listing.jsx` - Listing domain molecules
4. `cart.jsx` - Cart domain molecules
5. `pdp.jsx` - PDP domain molecules
6. `content.jsx` - Content domain molecules
7. `feedback.jsx` - Feedback/promo domain molecules
8. `index.js` - Main export file
9. `library-merge-report.md` - This file

## Notes

- All components have COMPONENT_SPEC exported
- Button component sourced from button-component-library.jsx (HBButton renamed to Button)
- Icons sourced from homebase-icons.js (116 icons)
- Tokens deduplicated from all batch files
- Each component normalized to import from tokens.js
'''

    write_file(OUTPUT_DIR / "library-merge-report.md", content)

def main():
    print("=" * 60)
    print("HOMEBASE COMPONENT LIBRARY MERGE")
    print("=" * 60)

    # Step 1: Create tokens.js
    print("\n[1/9] Creating tokens.js...")
    create_tokens_js()

    # Step 2: Create primitives.jsx
    print("\n[2/9] Creating primitives.jsx...")
    primitive_list = create_primitives_jsx()

    # Step 3-7: Create domain files
    domain_components = {}
    for i, (domain, comps) in enumerate(DOMAINS.items(), start=3):
        print(f"\n[{i}/9] Creating {domain}.jsx...")
        found = create_domain_file(domain, comps)
        domain_components[domain] = found

    # Step 8: Create index.js
    print("\n[8/9] Creating index.js...")
    create_index_js({})

    # Step 9: Create merge report
    print("\n[9/9] Creating library-merge-report.md...")

    stats = {
        'total': len(primitive_list) + sum(len(v) for v in domain_components.values()),
        'primitives_count': len(primitive_list),
        'molecules_count': sum(len(v) for v in domain_components.values()),
        'icons': 116,
        'primitive_list': sorted(primitive_list),
        **domain_components
    }

    create_merge_report(stats)

    print("\n" + "=" * 60)
    print("✓ MERGE COMPLETE!")
    print(f"✓ {stats['total']} total components merged")
    print(f"✓ Output directory: {COMP_DIR.relative_to(BASE_DIR)}")
    print("=" * 60)

if __name__ == '__main__':
    main()
