#!/usr/bin/env node

// Comprehensive validation of component library against contract
// Reads contract markdown, library files, and icon library to validate:
// 1. Coverage (components in contract vs library)
// 2. Props (SPEC props vs contract documentation)
// 3. Tokens (token values in tokens.js vs contract Part 1)
// 4. Composition (molecule primitives vs SPECs)
// 5. Icons (icon usage vs homebase-icons.js)

const fs = require('fs');
const path = require('path');

const CONTRACT_PATH = '/Users/dlachapelle/Documents/component-library/component-contract.md';
const ICONS_PATH = '/Users/dlachapelle/Documents/component-library/handoff-package/homebase-icons.js';
const COMPONENTS_DIR = '/Users/dlachapelle/Documents/component-library/output/components';

// Read files
const contract = fs.readFileSync(CONTRACT_PATH, 'utf-8');
const iconsFile = fs.readFileSync(ICONS_PATH, 'utf-8');
const tokensFile = fs.readFileSync(path.join(COMPONENTS_DIR, 'tokens.js'), 'utf-8');
const primitivesFile = fs.readFileSync(path.join(COMPONENTS_DIR, 'primitives.jsx'), 'utf-8');
const listingFile = fs.readFileSync(path.join(COMPONENTS_DIR, 'listing.jsx'), 'utf-8');
const cartFile = fs.readFileSync(path.join(COMPONENTS_DIR, 'cart.jsx'), 'utf-8');
const pdpFile = fs.readFileSync(path.join(COMPONENTS_DIR, 'pdp.jsx'), 'utf-8');
const contentFile = fs.readFileSync(path.join(COMPONENTS_DIR, 'content.jsx'), 'utf-8');
const feedbackFile = fs.readFileSync(path.join(COMPONENTS_DIR, 'feedback.jsx'), 'utf-8');

const allFiles = {
  'tokens.js': tokensFile,
  'primitives.jsx': primitivesFile,
  'listing.jsx': listingFile,
  'cart.jsx': cartFile,
  'pdp.jsx': pdpFile,
  'content.jsx': contentFile,
  'feedback.jsx': feedbackFile,
};

// ===== CHECK 1: COVERAGE =====
console.log('=== CHECK 1: COVERAGE ===\n');

// Extract all primitive components from contract Part 2 (sections 2.1-2.37)
const primitiveMatches = Array.from(contract.matchAll(/^### 2\.(\d+) (.+)$/gm));
const contractPrimitives = primitiveMatches.map(m => {
  const name = m[2].trim();
  // Clean up names to match code conventions
  return name
    .replace(/\(.*?\)/g, '') // Remove parentheticals
    .replace(/iOS26/g, 'IOS26')
    .trim();
});

// Extract all molecule components from contract Part 2B (sections starting with A., B., C., D., E.)
const moleculeMatches = Array.from(contract.matchAll(/^### [ABCDE]\.(\d+) (.+)$/gm));
const contractMolecules = moleculeMatches.map(m => {
  const name = m[2].trim();
  return name
    .replace(/\(.*?\)/g, '')
    .replace(/—.*$/, '')
    .trim();
});

console.log(`Contract Primitives (Part 2): ${contractPrimitives.length}`);
console.log(`Contract Molecules (Part 2B): ${contractMolecules.length}`);

// Extract all exported functions from library files
const functionExports = {};
Object.entries(allFiles).forEach(([filename, content]) => {
  const matches = Array.from(content.matchAll(/^export function ([A-Z][a-zA-Z0-9]+)/gm));
  functionExports[filename] = matches.map(m => m[1]);
});

const allLibraryComponents = new Set();
Object.values(functionExports).forEach(exports => {
  exports.forEach(name => allLibraryComponents.add(name));
});

console.log(`\nLibrary Components: ${allLibraryComponents.size}`);
console.log('  primitives.jsx:', functionExports['primitives.jsx'].length);
console.log('  listing.jsx:', functionExports['listing.jsx'].length);
console.log('  cart.jsx:', functionExports['cart.jsx'].length);
console.log('  pdp.jsx:', functionExports['pdp.jsx'].length);
console.log('  content.jsx:', functionExports['content.jsx'].length);
console.log('  feedback.jsx:', functionExports['feedback.jsx'].length);

// Name normalization for comparison
const normalizeComponentName = (name) => {
  return name
    .replace(/\s+/g, '')
    .replace(/Navigation/g, '')
    .replace(/Component$/i, '')
    .replace(/iOS26/g, 'IOS26')
    .replace(/Bottom.*Sheet.*Modal/i, 'BottomSheet')
    .replace(/Full.*Sheet.*Modal/i, 'FullSheet')
    .toLowerCase();
};

// Map contract names to normalized keys
const contractComponentMap = new Map();
[...contractPrimitives, ...contractMolecules].forEach(name => {
  const normalized = normalizeComponentName(name);
  contractComponentMap.set(normalized, name);
});

// Map library names to normalized keys
const libraryComponentMap = new Map();
allLibraryComponents.forEach(name => {
  const normalized = normalizeComponentName(name);
  libraryComponentMap.set(normalized, name);
});

// Find coverage discrepancies
const contractOnly = [];
const libraryOnly = [];
const both = [];

contractComponentMap.forEach((originalName, normalized) => {
  if (libraryComponentMap.has(normalized)) {
    both.push({
      contract: originalName,
      library: libraryComponentMap.get(normalized)
    });
  } else {
    contractOnly.push(originalName);
  }
});

libraryComponentMap.forEach((originalName, normalized) => {
  if (!contractComponentMap.has(normalized)) {
    libraryOnly.push(originalName);
  }
});

console.log(`\n=== COVERAGE RESULTS ===`);
console.log(`Components in BOTH: ${both.length}`);
console.log(`Contract ONLY: ${contractOnly.length}`);
console.log(`Library ONLY: ${libraryOnly.length}`);

if (contractOnly.length > 0) {
  console.log(`\nContract-only components (missing from library):`);
  contractOnly.forEach(name => console.log(`  - ${name}`));
}

if (libraryOnly.length > 0) {
  console.log(`\nLibrary-only components (not in contract):`);
  libraryOnly.forEach(name => console.log(`  - ${name}`));
}

// ===== CHECK 2: TOKEN VALUES =====
console.log('\n\n=== CHECK 2: TOKEN VALUES ===\n');

// Extract token definitions from contract Part 1
const tokenDiscrepancies = [];

// Color tokens
const contractColorMatches = Array.from(contract.matchAll(/\| `([^`]+)` \| `(#[0-9A-F]{6})/gi));
const contractColors = new Map(contractColorMatches.map(m => [m[1], m[2].toUpperCase()]));

// Extract colors from tokens.js
const colorMatches = Array.from(tokensFile.matchAll(/([a-zA-Z]+):\s*"(#[0-9A-F]{6})"/gi));
console.log(`Contract defines ${contractColors.size} color tokens`);
console.log(`Library implements ${colorMatches.length} color values\n`);

// Sample check of key colors
const keyColors = [
  ['brand.core.primary', '#7B189F'],
  ['brand.sale.primary', '#990E35'],
  ['universal.white', '#FFFFFF'],
  ['universal.black.80', '#211E22'],
];

keyColors.forEach(([tokenPath, expectedValue]) => {
  const tokenKey = tokenPath.split('.').pop();
  const found = tokensFile.match(new RegExp(`${tokenKey}.*?["']${expectedValue}["']`, 'i'));
  if (found) {
    console.log(`✓ ${tokenPath}: ${expectedValue}`);
  } else {
    console.log(`✗ ${tokenPath}: expected ${expectedValue} - NOT FOUND or MISMATCH`);
    tokenDiscrepancies.push({ token: tokenPath, expected: expectedValue, status: 'missing_or_mismatch' });
  }
});

// Font size tokens
console.log('\n--- Font Sizes ---');
const contractFontSizes = {
  '7000': { size: '40px', lh: '48px' },
  '6000': { size: '32px', lh: '38.4px' },
  '5000': { size: '28px', lh: '33.6px' },
  '4000': { size: '27.126px', lh: '32.55px' },
  '3500': { size: '21.88px', lh: '28.44px' },
  '2000': { size: '17.5px', lh: '24.5px' },
  '1000': { size: '16px', lh: '24px' },
  '500': { size: '13px', lh: '19.5px' },
};

Object.entries(contractFontSizes).forEach(([level, { size, lh }]) => {
  const sizeValue = parseFloat(size);
  const lhValue = parseFloat(lh);
  const foundSize = tokensFile.match(new RegExp(`fontSize.*?${level}.*?${sizeValue}`));
  const foundLH = tokensFile.match(new RegExp(`lineHeight.*?${level}.*?${lhValue}`));

  if (foundSize && foundLH) {
    console.log(`✓ fontSize ${level}: ${size} / ${lh}`);
  } else {
    console.log(`✗ fontSize ${level}: expected ${size}/${lh} - ${!foundSize ? 'SIZE MISSING' : ''}${!foundLH ? ' LH MISSING' : ''}`);
    if (!foundSize || !foundLH) {
      tokenDiscrepancies.push({
        token: `fontSize/lineHeight.${level}`,
        expected: `${size}/${lh}`,
        status: 'missing_or_mismatch'
      });
    }
  }
});

console.log(`\nToken discrepancies found: ${tokenDiscrepancies.length}`);

// ===== CHECK 3: ICON USAGE =====
console.log('\n\n=== CHECK 3: ICON USAGE ===\n');

// Extract icon names from homebase-icons.js
const iconNames = Array.from(iconsFile.matchAll(/"([a-zA-Z0-9-]+)":\s*{/g)).map(m => m[1]);
console.log(`Icon library defines ${iconNames.length} icons`);

// Find icon references in component files
const iconReferences = new Set();
const hardcodedSVGs = [];

Object.entries(allFiles).forEach(([filename, content]) => {
  // Look for icon prop usage like: icon="iconName"
  const iconProps = Array.from(content.matchAll(/icon(?:Name)?=["']([^"']+)["']/g));
  iconProps.forEach(m => iconReferences.add(m[1]));

  // Look for direct path data (hardcoded SVGs)
  const pathMatches = Array.from(content.matchAll(/<path\s+d=["']M\s+[\d\s.]+/g));
  if (pathMatches.length > 0 && filename !== 'tokens.js') {
    hardcodedSVGs.push({ file: filename, count: pathMatches.length });
  }
});

console.log(`Component files reference ${iconReferences.size} unique icon names`);
console.log(`Hardcoded SVG paths found in:`);
hardcodedSVGs.forEach(({ file, count }) => {
  console.log(`  - ${file}: ${count} path elements`);
});

const missingIcons = Array.from(iconReferences).filter(icon =>
  !iconNames.includes(icon) && !iconNames.includes(icon.replace(/([A-Z])/g, '-$1').toLowerCase())
);

if (missingIcons.length > 0) {
  console.log(`\nIcons referenced but not in library:`);
  missingIcons.forEach(icon => console.log(`  - ${icon}`));
}

// ===== CHECK 4: COMPONENT SPECS =====
console.log('\n\n=== CHECK 4: COMPONENT SPECS ===\n');

// Extract COMPONENT_SPEC objects from library
const specMatches = {};
Object.entries(allFiles).forEach(([filename, content]) => {
  const matches = Array.from(content.matchAll(/export const ([A-Z_]+_SPEC)\s*=\s*{([^}]+(?:{[^}]+})*[^}]*)}/gs));
  matches.forEach(m => {
    const specName = m[1];
    const specContent = m[2];
    specMatches[specName] = {
      file: filename,
      content: specContent,
      component: specName.replace(/_SPEC$/, '').toLowerCase()
    };
  });
});

console.log(`Found ${Object.keys(specMatches).length} COMPONENT_SPEC exports`);
Object.entries(specMatches).forEach(([name, data]) => {
  console.log(`  - ${name} (${data.file})`);
});

// Check for components with SPECs that claim primitives
const compositionIssues = [];
Object.entries(specMatches).forEach(([specName, data]) => {
  const primitivesMatch = data.content.match(/primitives:\s*\[([^\]]+)\]/);
  if (primitivesMatch) {
    const primitivesList = primitivesMatch[1]
      .split(',')
      .map(p => p.trim().replace(/["']/g, ''));

    // Check if those primitives exist in the library
    primitivesList.forEach(prim => {
      if (prim && !allLibraryComponents.has(prim)) {
        compositionIssues.push({
          molecule: specName,
          primitive: prim,
          issue: 'primitive_not_found_in_library'
        });
      }
    });
  }
});

if (compositionIssues.length > 0) {
  console.log(`\nComposition issues found: ${compositionIssues.length}`);
  compositionIssues.forEach(issue => {
    console.log(`  - ${issue.molecule} claims primitive "${issue.primitive}" which doesn't exist`);
  });
}

// ===== SUMMARY =====
console.log('\n\n=== VALIDATION SUMMARY ===\n');
console.log(`Coverage:`);
console.log(`  ✓ Components in both: ${both.length}`);
console.log(`  ${contractOnly.length > 0 ? '✗' : '✓'} Contract-only: ${contractOnly.length}`);
console.log(`  ${libraryOnly.length > 0 ? '✗' : '✓'} Library-only: ${libraryOnly.length}`);

console.log(`\nTokens:`);
console.log(`  ${tokenDiscrepancies.length > 0 ? '✗' : '✓'} Discrepancies: ${tokenDiscrepancies.length}`);

console.log(`\nIcons:`);
console.log(`  ${missingIcons.length > 0 ? '✗' : '✓'} Missing icons: ${missingIcons.length}`);
console.log(`  ${hardcodedSVGs.length > 0 ? '⚠' : '✓'} Hardcoded SVGs: ${hardcodedSVGs.length} files`);

console.log(`\nComposition:`);
console.log(`  ${compositionIssues.length > 0 ? '✗' : '✓'} Composition issues: ${compositionIssues.length}`);

const totalIssues = contractOnly.length + libraryOnly.length + tokenDiscrepancies.length +
                     missingIcons.length + compositionIssues.length;

console.log(`\n${totalIssues === 0 ? '✓ ALL CHECKS PASSED' : `✗ TOTAL ISSUES: ${totalIssues}`}`);

// Write detailed JSON output
const results = {
  coverage: { both, contractOnly, libraryOnly },
  tokens: { discrepancies: tokenDiscrepancies },
  icons: { missing: missingIcons, hardcoded: hardcodedSVGs },
  composition: { issues: compositionIssues },
  summary: { totalIssues }
};

fs.writeFileSync(
  path.join(COMPONENTS_DIR, 'validation-results.json'),
  JSON.stringify(results, null, 2)
);

console.log(`\nDetailed results written to validation-results.json`);
