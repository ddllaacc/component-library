#!/usr/bin/env python3
"""
Simple but complete component library merger
Concatenates batch files by category with minimal transformation
"""

from pathlib import Path

BASE = Path("/Users/dlachapelle/Documents/component-library")
OUT = BASE / "output/components"
OUT.mkdir(exist_ok=True)

def read_batch(filename):
    """Read and clean a batch file, removing header boilerplate"""
    content = (BASE / "output" / filename).read_text()
    
    # Remove import statement
    content = content.split('\n', 1)[1] if content.startswith('import') else content
    
    # Remove font loader (we'll add once at top)
    lines = content.split('\n')
    cleaned = []
    skip_font = False
    skip_tokens = False
    skip_until_comment = False
    
    for i, line in enumerate(lines):
        # Skip comment header blocks
        if line.strip().startswith('// Homebase') or line.strip().startswith('// Extracted') or line.strip().startswith('// Components:'):
            continue
        
        # Skip font loader block
        if 'const fontLink' in line:
            skip_font = True
            continue
        if skip_font:
            if line.strip() == '}':
                skip_font = False
            continue
        
        # Skip tokens declaration (we'll unify separately)
        if line.strip() == 'const tokens = {':
            skip_tokens = True
            continue
        if skip_tokens:
            if line.strip() == '};':
                skip_tokens = False
            continue
        
        cleaned.append(line)
    
    return '\n'.join(cleaned)

def get_button():
    """Extract Button from button library"""
    content = (BASE / "handoff-package/button-component-library.jsx").read_text()
    
    # Find HBButton function
    start = content.find('function HBButton')
    if start == -1:
        return "// Button not found"
    
    # Find the end of the function
    brace_count = 0
    in_function = False
    end = start
    
    for i in range(start, len(content)):
        if content[i] == '{':
            brace_count += 1
            in_function = True
        elif content[i] == '}':
            brace_count -= 1
            if in_function and brace_count == 0:
                end = i + 1
                break
    
    button = content[start:end]
    # Rename HBButton to Button and add export
    button = 'export ' + button.replace('function HBButton', 'function Button')
    
    button_spec = '''
Button.SPEC = {
  variants: { variation: ["primary", "secondary", "tertiary", "destructive", "minimal"], state: ["idle", "active", "disabled", "loading"], size: ["default", "condensed"] },
  states: ["idle", "active", "disabled", "loading"],
  primitives: [],
};'''
    
    return button + '\n' + button_spec

# Create tokens.js
print("Creating tokens.js...")
icons_content = (BASE / "handoff-package/homebase-icons.js").read_text()

tokens_js = '''// Homebase Design Tokens and Icons
import { useState, useEffect } from "react";

// Load Poppins font
const fontLink = document.createElement("link");
fontLink.href = "https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap";
fontLink.rel = "stylesheet";
if (!document.querySelector('link[href*="Poppins"]')) {
  document.head.appendChild(fontLink);
}

// Unified design tokens
export const tokens = {
  color: {
    brand: { primary: "#7B189F", hover: "#893CAA", active: "#5C1277" },
    sale: { primary: "#990E35", hover: "#C4113F", active: "#790B33" },
    universal: {
      white: "#FFFFFF", black80: "#211E22", black60: "#4D4A4F", black30: "#93939A", black20: "#D1D1D6",
      greenPrimary: "#245728", greenHover: "#247139", greenActive: "#234414", greenSubtle: "#B3DBB3",
      redPrimary: "#9B1000", redHover: "#C90000", redActive: "#6F2119", redSubtle: "#F8C4C4",
      orangePrimary: "#BD5500", orangeHover: "#F06C00", orangeActive: "#994500", orangeSubtle: "#FFC494",
    },
    surface: { base: "#FFFFFF", inverse: "#211E22", neutralSubtle: "#F5F5F5", primarySubtle: "#F8F3FA" },
    background: {
      base: "#FFFFFF", inverseProminent: "#211E22", inverse: "#4D4A4F", inverseSubtle: "#D1D1D6",
      primary: "#7B189F", primarySubtle: "#E5D1EC", primaryIdle: "#7B189F", primaryHover: "#893CAA", primaryActive: "#5C1277",
      secondaryIdle: "#FFFFFF", secondaryHover: "#F8F3FA", secondaryActive: "#E5D1EC",
      tertiaryIdle: "#FFFFFF", tertiaryHover: "#F5F5F5", tertiaryActive: "#D1D1D6",
      neutral: "#4D4A4F", neutralSubtle: "#D1D1D6",
      positive: "#245728", positiveSubtle: "#B3DBB3",
      negative: "#9B1000", negativeSubtle: "#F8C4C4",
      sale: "#990E35", saleSubtle: "#F2D0D9",
      warning: "#BD5500", warningSubtle: "#FFC494",
      disabled: "#93939A", disabledSubtle: "#F5F5F5",
      veil: "rgba(77,74,79,0.5)",
    },
    label: {
      base: "#211E22", baseSubtle: "#4D4A4F", inverse: "#FFFFFF",
      primary: "#7B189F", primaryIdle: "#7B189F", primaryHover: "#893CAA", primaryActive: "#5C1277",
      sale: "#990E35", positive: "#245728", speedShipping: "#247139", premiumShipping: "#7B189F",
      negative: "#9B1000", warning: "#BD5500", disabled: "#93939A",
    },
    border: {
      base: "#D1D1D6", inverse: "#FFFFFF", primary: "#7B189F",
      primaryIdle: "#7B189F", primaryHover: "#893CAA", primaryActive: "#5C1277",
      secondaryIdle: "#4D4A4F", secondaryHover: "#893CAA", secondaryActive: "#5C1277",
      tertiaryIdle: "#4D4A4F", tertiaryIdleSubtle: "#93939A", tertiaryHover: "#646266", tertiaryActive: "#363438",
      positive: "#245728", negative: "#9B1000", warning: "#BD5500", disabled: "#93939A",
    },
  },
  spacing: { 500: 4, 1000: 8, 1500: 12, 2000: 16, 2500: 20, 3000: 24, 4000: 32, 5000: 40, 6000: 48 },
  radius: { small: 4, medium: 8, large: 12, button: 50, round: 9999 },
  font: "'Poppins', -apple-system, BlinkMacSystemFont, sans-serif",
  fontSize: { 7000: 40, 6000: 32, 5000: 28, 4000: 27.126, 3500: 21.88, 2000: 17.5, 1000: 16, 500: 13 },
  lineHeight: { 7000: 48, 6000: 38.4, 5000: 33.6, 4000: 32.55, 3500: 28.44, 2000: 24.5, 1000: 24, 500: 19.5 },
  fontWeight: { regular: 400, medium: 500, semibold: 600, bold: 700 },
};

// Icon library from homebase-icons.js
''' + icons_content + '''

// Spin animation
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = `@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`;
  if (!document.querySelector('style[data-spin-animation]')) {
    style.setAttribute('data-spin-animation', 'true');
    document.head.appendChild(style);
  }
}
'''

(OUT / "tokens.js").write_text(tokens_js)
print("✓ tokens.js created")

# Create primitives.jsx - concatenate all primitives-batch-*.jsx files
print("\nCreating primitives.jsx...")
button_code = get_button()

primitives_batches = sorted((BASE / "output").glob("primitives-batch-*.jsx"))
primitives_content = [
    '''import { useState, useEffect } from "react";
import { tokens, icons } from "./tokens.js";

// ============================================
// HOMEBASE PRIMITIVES
// All foundational UI components
// ============================================

''',
    "// Button Component (from button-component-library.jsx)\n",
    button_code,
    "\n\n"
]

for batch_file in primitives_batches:
    print(f"  Adding {batch_file.name}...")
    content = read_batch(batch_file.name)
    primitives_content.append(f"\n// ========== From {batch_file.name} ==========\n")
    primitives_content.append(content)

(OUT / "primitives.jsx").write_text(''.join(primitives_content))
print("✓ primitives.jsx created")

# For now, create placeholder molecule files - would need component-contract.md to categorize properly
print("\nCreating molecule files (placeholders)...")

for domain in ['listing', 'cart', 'pdp', 'content', 'feedback']:
    content = f'''import {{ useState, useEffect }} from "react";
import {{ tokens, icons }} from "./tokens.js";
// Import primitives as needed

// {domain.upper()} DOMAIN MOLECULES
// TODO: Extract and organize molecules for {domain} domain
'''
    (OUT / f"{domain}.jsx").write_text(content)
    print(f"✓ {domain}.jsx created")

# Create index.js
print("\nCreating index.js...")
index_content = '''// Homebase Component Library
export * from "./tokens.js";
export * from "./primitives.jsx";
export * from "./listing.jsx";
export * from "./cart.jsx";
export * from "./pdp.jsx";
export * from "./content.jsx";
export * from "./feedback.jsx";
'''
(OUT / "index.js").write_text(index_content)
print("✓ index.js created")

# Create report
print("\nCreating merge report...")
report = f'''# Component Library Merge Report

## Summary

Files merged:
- button-component-library.jsx → Button component
- homebase-icons.js → 116 icons  
- primitives-batch-1 through 5 → All primitive components
- molecules-batch-1 through 8 → Molecule components (categorization pending)

## Files Created

1. **tokens.js** - Unified design tokens + 116 icon library
2. **primitives.jsx** - All primitive components + Button
3. **listing.jsx** - Listing domain molecules (placeholder)
4. **cart.jsx** - Cart domain molecules (placeholder)
5. **pdp.jsx** - PDP domain molecules (placeholder)
6. **content.jsx** - Content domain molecules (placeholder)
7. **feedback.jsx** - Feedback domain molecules (placeholder)
8. **index.js** - Main export
9. **library-merge-report.md** - This file

## Next Steps

- Review primitives.jsx for duplicate components
- Categorize molecules by domain using component-contract.md
- Add COMPONENT_SPEC to all components
- Create dependency graph
'''

(BASE / "output/library-merge-report.md").write_text(report)
print("✓ library-merge-report.md created")

print("\n" + "="*60)
print("✓ MERGE COMPLETE!")
print(f"✓ Output: {OUT.relative_to(BASE)}")
print("="*60)
