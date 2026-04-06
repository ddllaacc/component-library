#!/usr/bin/env python3
"""Organize molecule components by domain"""

from pathlib import Path
import re

BASE = Path("/Users/dlachapelle/Documents/component-library")
OUT = BASE / "output/components"

# Component to domain mapping (based on naming patterns)
DOMAINS = {
    'listing': [
        'ListingCollection', 'ListingPricing', 'ListingTitle'
    ],
    'cart': [
        'InYourCart', 'AddToCart', 'CardRow'
    ],
    'pdp': [
        'Pricing', 'BrandNewPrice', 'OpenBoxPrice', 'VatPricing',
        'Inventory', 'MediaTray', 'Review', 'SpecialOffer', 'ValueProp',
        'FAQ', 'TableList', 'FinancingMessage'
    ],
    'content': [
        'Vizcon', 'ProIcon', 'Contact', 'CreditCard', 'CustomBadge', 'Sponsored'
    ],
    'feedback': [
        'FlashDeal', 'FreeShipping', 'FinancingDivider', 'PromoMessage', 'StickyFooter'
    ]
}

def categorize_component(comp_name):
    """Determine which domain a component belongs to"""
    for domain, patterns in DOMAINS.items():
        for pattern in patterns:
            if pattern in comp_name:
                return domain
    return None

def read_batch_clean(filename):
    """Read batch file, removing boilerplate"""
    content = (BASE / "output" / filename).read_text()
    lines = content.split('\n')
    cleaned = []
    skip = False
    skip_tokens = False
    
    for line in lines:
        # Skip imports, comments, font loaders, tokens
        if any(x in line for x in ['import {', '// Homebase', '// Extracted', '// Core Batch', '// Date:', '// Source:', '// Molecules composed']):
            continue
        if 'const fontLink' in line:
            skip = True
        if 'const T = {' in line or 'const tokens = {' in line:
            skip_tokens = True
        if skip and line.strip() == '}':
            skip = False
            continue
        if skip_tokens and line.strip() == '};':
            skip_tokens = False
            continue
        if skip or skip_tokens:
            continue
        
        cleaned.append(line)
    
    return '\n'.join(cleaned)

# Read all molecule batch files
molecule_files = sorted((BASE / "output").glob("molecules-batch-*.jsx"))
all_molecules = []

print("Reading molecule batch files...")
for mfile in molecule_files:
    print(f"  {mfile.name}")
    content = read_batch_clean(mfile.name)
    all_molecules.append((mfile.name, content))

# Extract component names and categorize
components_by_domain = {domain: [] for domain in DOMAINS.keys()}
components_by_domain['uncategorized'] = []

for batch_name, content in all_molecules:
    # Find all function declarations
    func_matches = re.findall(r'function\s+(\w+)\s*\(', content)
    
    for func_name in func_matches:
        # Skip helper functions and internal components
        if func_name.startswith(('Icon', 'Placeholder', 'Helper')):
            continue
        
        domain = categorize_component(func_name)
        if domain:
            components_by_domain[domain].append((batch_name, func_name))
        else:
            components_by_domain['uncategorized'].append((batch_name, func_name))

# Display categorization
print("\nComponent categorization:")
for domain, comps in components_by_domain.items():
    print(f"\n{domain.upper()}: {len(comps)}")
    for batch, comp in comps:
        print(f"  - {comp} (from {batch})")

# Create domain files by concatenating relevant batch content
print("\n\nCreating domain files...")

for domain in DOMAINS.keys():
    print(f"\nCreating {domain}.jsx...")
    
    # Collect all relevant batch files for this domain
    relevant_batches = set()
    for batch, comp in components_by_domain[domain]:
        relevant_batches.add(batch)
    
    if not relevant_batches:
        print(f"  No components for {domain}")
        continue
    
    domain_content = [f'''import {{ useState, useEffect }} from "react";
import {{ tokens, icons }} from "./tokens.js";
// Import primitives as needed
// import {{ Button, Chip, ... }} from "./primitives.jsx";

// ============================================
// {domain.upper()} DOMAIN MOLECULES
// Composed components for {domain} flows
// ============================================

''']
    
    for batch in sorted(relevant_batches):
        print(f"  Adding content from {batch}")
        content = read_batch_clean(batch)
        domain_content.append(f"\n// ========== From {batch} ==========\n")
        domain_content.append(content)
    
    (OUT / f"{domain}.jsx").write_text(''.join(domain_content))
    print(f"✓ {domain}.jsx created ({len(domain_content[0])} + batches)")

print("\n" + "="*60)
print("✓ Molecules organized by domain!")
print("="*60)
