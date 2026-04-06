#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// File paths
const BUTTON_FILE = '/Users/dlachapelle/Documents/component-library/handoff-package/button-component-library.jsx';
const ICONS_FILE = '/Users/dlachapelle/Documents/component-library/handoff-package/homebase-icons.js';
const OUTPUT_DIR = '/Users/dlachapelle/Documents/component-library/output';
const COMPONENTS_DIR = path.join(OUTPUT_DIR, 'components');

// Read all batch files
const batchFiles = fs.readdirSync(OUTPUT_DIR)
  .filter(f => f.match(/^(primitives|molecules)-batch-\d+-components\.jsx$/))
  .map(f => path.join(OUTPUT_DIR, f));

console.log('Found batch files:', batchFiles.length);

// Component storage
const allComponents = {};
const allTokens = {};
const allIcons = {};
const primitiveComponents = [];
const moleculesByDomain = {
  listing: [],
  cart: [],
  pdp: [],
  content: [],
  feedback: []
};

// Extract components from a file
function extractComponentsFromFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const fileName = path.basename(filePath);

  // Extract component functions
  const componentRegex = /export function (\w+)\s*\(\{([^}]*)\}\)/g;
  const components = [];
  let match;

  while ((match = componentRegex.exec(content)) !== null) {
    const componentName = match[1];
    const propsMatch = match[2];

    // Find the component's SPEC
    const specPattern = new RegExp(`${componentName}\\.SPEC\\s*=\\s*\\{([\\s\\S]*?)\\};`, 'g');
    const specMatch = specPattern.exec(content);

    components.push({
      name: componentName,
      props: propsMatch,
      hasSpec: !!specMatch,
      file: fileName
    });
  }

  return components;
}

// Extract tokens from a file
function extractTokens(content) {
  const tokensMatch = content.match(/const tokens = \{([\s\S]*?)\n\};/);
  if (tokensMatch) {
    try {
      // This is a simplified extraction - we'll get the full object later
      return tokensMatch[1];
    } catch (e) {
      console.error('Error parsing tokens:', e);
    }
  }
  return null;
}

// Extract icon constants
function extractIcons(content) {
  const iconRegex = /const (ICON_\w+) = "([^"]+)"/g;
  const icons = {};
  let match;

  while ((match = iconRegex.exec(content)) !== null) {
    icons[match[1]] = match[2];
  }

  return icons;
}

// Process all batch files
console.log('\nProcessing batch files...');
batchFiles.forEach(file => {
  console.log(`Reading: ${path.basename(file)}`);
  const content = fs.readFileSync(file, 'utf8');

  // Extract components
  const components = extractComponentsFromFile(file);
  components.forEach(comp => {
    if (!allComponents[comp.name]) {
      allComponents[comp.name] = comp;
    }
  });

  // Extract icons
  const icons = extractIcons(content);
  Object.assign(allIcons, icons);

  // Categorize components
  if (file.includes('primitives')) {
    components.forEach(c => {
      if (!primitiveComponents.includes(c.name)) {
        primitiveComponents.push(c.name);
      }
    });
  } else if (file.includes('molecules')) {
    // Parse the file to determine domain
    const domainMatch = content.match(/\/\/ Domain: (\w+)/);
    if (domainMatch) {
      const domain = domainMatch[1].toLowerCase();
      if (moleculesByDomain[domain]) {
        components.forEach(c => {
          if (!moleculesByDomain[domain].includes(c.name)) {
            moleculesByDomain[domain].push(c.name);
          }
        });
      }
    }
  }
});

// Extract icons from homebase-icons.js
console.log('\nExtracting icons from homebase-icons.js...');
const iconsContent = fs.readFileSync(ICONS_FILE, 'utf8');
const homebaseIcons = extractIcons(iconsContent);
Object.assign(allIcons, homebaseIcons);

console.log(`\nTotal components found: ${Object.keys(allComponents).length}`);
console.log(`Total primitives: ${primitiveComponents.length}`);
console.log(`Total icons: ${Object.keys(allIcons).length}`);
console.log('\nMolecules by domain:');
Object.entries(moleculesByDomain).forEach(([domain, comps]) => {
  console.log(`  ${domain}: ${comps.length}`);
});

// Generate summary
const summary = {
  totalComponents: Object.keys(allComponents).length,
  primitives: primitiveComponents.length,
  molecules: Object.values(moleculesByDomain).flat().length,
  icons: Object.keys(allIcons).length,
  componentList: Object.keys(allComponents).sort(),
  primitiveList: primitiveComponents.sort(),
  moleculesByDomain
};

// Write summary
fs.writeFileSync(
  '/Users/dlachapelle/Documents/component-library/merge-summary.json',
  JSON.stringify(summary, null, 2)
);

console.log('\nSummary written to merge-summary.json');
