#!/usr/bin/env python3

import os
import re
import json
from collections import defaultdict
from pathlib import Path

# Paths
BASE_DIR = Path("/Users/dlachapelle/Documents/component-library")
OUTPUT_DIR = BASE_DIR / "output"
COMPONENTS_DIR = OUTPUT_DIR / "components"
BUTTON_FILE = BASE_DIR / "handoff-package" / "button-component-library.jsx"
ICONS_FILE = BASE_DIR / "handoff-package" / "homebase-icons.js"

# Component domains based on names
DOMAIN_MAPPING = {
    # Listing domain
    'listing': [
        'ListingCollectionCondensedGridCTAOverlay',
        'ListingCollectionCondensedGridDisplay',
        'ListingCollectionInlineFixedScrollHeader',
        'ListingCollectionInlineHeaderImage',
        'ListingCollectionTopHeader',
        'ListingCollectionCarousel',
        'ListingPricing',
        'ListingTitle',
    ],
    # Cart domain
    'cart': [
        'InYourCart',
        'InYourCartContent',
        'AddToCartButton',
        'CardRow',
    ],
    # PDP domain
    'pdp': [
        'PricingGroup',
        'PricingMessage',
        'PricingPrefix',
        'PricingSuffix',
        'PricingVariationListingCard',
        'PricingVariationPDP',
        'PricingVariationPrevious',
        'PricingVariationSecondary',
        'BrandNewPrice',
        'OpenBoxPrice',
        'VatPricingMessage',
        'InventoryWidget',
        'MediaTrayCarousel',
        'ReviewCard',
        'ReviewsHeader',
        'SpecialOffers',
        'SpecialPromotionalOfferType',
        'ValueProp',
        'ValuePropList',
        'FAQ',
        'FAQList',
        'TableList',
        'TableListRow',
    ],
    # Content domain
    'content': [
        'Vizcon',
        'BaseVizcon',
        'ProIcon',
        'ContactInfo',
        'CreditCardIllustration',
        'CustomBadge',
        'Sponsored',
    ],
    # Feedback/Promo domain
    'feedback': [
        'FlashDealEventTimerBadge',
        'FlashDealPercentageOff',
        'FreeShippingEyebrowBanner',
        'FinancingMessage',
        'FinancingDivider',
        'PromoMessage',
        'StickyFooter',
    ],
}

# Primitives (all others not in domains above)
PRIMITIVES = [
    'Button',  # From button-component-library.jsx
    'Chip', 'Flag', 'ReviewStars', 'Infobadge', 'TextHeading', 'TextBody',
    'FavoriteButton', 'NumericStepper', 'SearchInput', 'Selectable',
    'TextInput', 'Pill', 'BottomSheet', 'FullSheet', 'Banner', 'Alert',
    'Snackbar', 'Tooltip', 'ActionSheet', 'ActionSheetRow', 'LoadingComponent',
    'TopNavigationBar', 'TopNavigationIconButton', 'BottomNavigationIOS26',
    'StatusBarIOS26', 'TopButtonIOS26', 'TopToolbarIOS26', 'NavigationIconIOS26',
    'TabBarButton', 'TabBarSearchButton', 'Divider', 'DragIndicator',
    'NotificationBadge', 'Strikethrough', 'TextAction', 'TextReveal',
    'MultiSelect', 'SingleSelect',
]

def extract_component_code(content, component_name):
    """Extract the full component function and its SPEC"""
    # Find component function
    pattern = rf'(export function {component_name}\s*\(\{{[^}}]*}}\)[^{{]*\{{(?:[^{{}}]|\{{(?:[^{{}}]|\{{[^{{}}]*\}})*\}})*\}})'
    match = re.search(pattern, content, re.MULTILINE | re.DOTALL)

    if not match:
        # Try without export
        pattern = rf'(function {component_name}\s*\(\{{[^}}]*}}\)[^{{]*\{{(?:[^{{}}]|\{{(?:[^{{}}]|\{{[^{{}}]*\}})*\}})*\}})'
        match = re.search(pattern, content, re.MULTILINE | re.DOTALL)

    component_code = match.group(1) if match else None

    # Find SPEC
    spec_pattern = rf'{component_name}\.SPEC\s*=\s*\{{[^;]*\}};'
    spec_match = re.search(spec_pattern, content, re.MULTILINE | re.DOTALL)
    spec_code = spec_match.group(0) if spec_match else None

    return component_code, spec_code

def extract_all_icons(content):
    """Extract all icon path constants"""
    pattern = r'const\s+(ICON_[A-Z_]+)\s*=\s*"([^"]+)"'
    matches = re.findall(pattern, content)
    return {name: value for name, value in matches}

def extract_helpers(content):
    """Extract helper functions like Star, Spinner, etc."""
    helpers = []

    # Star component
    star_pattern = r'const Star = \({[^}]*}\) => \{[\s\S]*?\};'
    star_match = re.search(star_pattern, content)
    if star_match:
        helpers.append(star_match.group(0))

    # Spinner component
    spinner_pattern = r'const Spinner = \({[^}]*}\) => \([\s\S]*?\);'
    spinner_match = re.search(spinner_pattern, content)
    if spinner_match:
        helpers.append(spinner_match.group(0))

    return helpers

def read_all_batch_files():
    """Read all batch component files"""
    all_components = {}
    all_icons = {}
    helpers = []

    batch_files = list(OUTPUT_DIR.glob('*-batch-*-components.jsx'))

    for file_path in batch_files:
        print(f"Reading {file_path.name}...")
        content = file_path.read_text()

        # Extract component names
        comp_names = re.findall(r'export function (\w+)\s*\(', content)

        for name in comp_names:
            if name not in all_components:
                comp_code, spec_code = extract_component_code(content, name)
                if comp_code:
                    all_components[name] = {
                        'code': comp_code,
                        'spec': spec_code,
                        'source': file_path.name
                    }

        # Extract icons
        icons = extract_all_icons(content)
        all_icons.update(icons)

        # Extract helpers
        file_helpers = extract_helpers(content)
        helpers.extend(file_helpers)

    return all_components, all_icons, helpers

def extract_button_component():
    """Extract Button component from button-component-library.jsx"""
    content = BUTTON_FILE.read_text()

    # Extract HBButton function (lines 43-149)
    pattern = r'function HBButton\({[^}]*}\)\s*{[\s\S]*?^}'
    match = re.search(pattern, content, re.MULTILINE)

    if match:
        button_code = match.group(0)
        # Rename to Button for export
        button_code = button_code.replace('function HBButton', 'export function Button')

        # Create SPEC for Button
        button_spec = '''Button.SPEC = {
  variants: {
    variation: ["primary", "secondary", "tertiary", "destructive", "minimal"],
    state: ["idle", "active", "disabled", "loading"],
    size: ["default", "condensed"],
  },
  states: ["idle", "active", "disabled", "loading"],
  slots: {
    label: "Button text content",
    leftIcon: "Optional 24x24 icon",
    rightIcon: "Optional 24x24 icon",
  },
  tokens: [
    "color.brand.primary",
    "color.brand.hover",
    "color.brand.active",
    "color.label.inverse",
    "color.label.primary",
    "color.label.disabled",
    "spacing.500",
    "radius.button",
    "font",
  ],
  notes: "Primary button with 5 variations, 4 states, 2 sizes. Loading state shows spinner. IconOnly mode for square icon buttons.",
};'''

        return button_code, button_spec

    return None, None

def extract_all_icons_from_homebase():
    """Extract all icon path data from homebase-icons.js"""
    content = ICONS_FILE.read_text()
    icons = extract_all_icons(content)
    print(f"Extracted {len(icons)} icons from homebase-icons.js")
    return icons

def main():
    print("Starting component library merge...")

    # Read all components
    all_components, batch_icons, helpers = read_all_batch_files()

    # Add Button
    button_code, button_spec = extract_button_component()
    if button_code:
        all_components['Button'] = {
            'code': button_code,
            'spec': button_spec,
            'source': 'button-component-library.jsx'
        }

    # Extract all icons from homebase-icons.js
    homebase_icons = extract_all_icons_from_homebase()
    all_icons = {**batch_icons, **homebase_icons}

    print(f"\nTotal components: {len(all_components)}")
    print(f"Total icons: {len(all_icons)}")
    print(f"Helper functions: {len(helpers)}")

    # Categorize components
    primitive_comps = [name for name in all_components.keys() if name in PRIMITIVES]
    domain_comps = defaultdict(list)

    for domain, comp_list in DOMAIN_MAPPING.items():
        for comp in comp_list:
            if comp in all_components:
                domain_comps[domain].append(comp)

    print(f"\nPrimitives: {len(primitive_comps)}")
    for domain, comps in domain_comps.items():
        print(f"{domain}: {len(comps)}")

    # Save categorization
    manifest = {
        'total': len(all_components),
        'primitives': primitive_comps,
        'domains': dict(domain_comps),
        'icons': list(all_icons.keys()),
        'all_components': list(all_components.keys())
    }

    with open(BASE_DIR / 'merge-manifest.json', 'w') as f:
        json.dump(manifest, f, indent=2)

    print("\nManifest written to merge-manifest.json")

if __name__ == '__main__':
    main()
