#!/usr/bin/env node

/**
 * Script to automatically generate TypeScript path mappings for game-dev dependencies
 * This script reads the @kira4i/game-dev package.json and generates path mappings
 * for all dependencies, allowing direct imports instead of long relative paths.
 */

const fs = require('fs');
const path = require('path');

// Path to the game-dev package.json
const gameDevPackagePath = path.join(__dirname, '../packages/game-dev/package.json');
const tsconfigPathsPath = path.join(__dirname, '../tsconfig.paths.json');

console.log('Generating TypeScript path mappings from game-dev dependencies...');

// Read the package.json file
const packageJson = JSON.parse(fs.readFileSync(gameDevPackagePath, 'utf8'));

// Extract dependencies
const dependencies = packageJson.dependencies || {};
const devDependencies = packageJson.devDependencies || {};
const peerDependencies = packageJson.peerDependencies || {};

// Combine all dependencies
const allDependencies = { ...dependencies, ...devDependencies, ...peerDependencies };

console.log(`Found ${Object.keys(allDependencies).length} dependencies to map`);

// Generate path mappings
const paths = {
  "@/*": ["./src/*"]
};

// Add mappings for each dependency
Object.keys(allDependencies).forEach(dep => {
  // For scoped packages like @react-three/fiber, we keep the full name as the import path
  // For regular packages like phaser, we use just the package name
  paths[dep] = [`./packages/game-dev/node_modules/${dep}`];
  
  console.log(`Mapped: ${dep} -> ./packages/game-dev/node_modules/${dep}`);
});

// Write to tsconfig.paths.json
const tsconfigPaths = {
  "compilerOptions": {
    "paths": paths
  }
};

fs.writeFileSync(tsconfigPathsPath, JSON.stringify(tsconfigPaths, null, 2));

console.log(`\n✅ Successfully generated ${tsconfigPathsPath}`);
console.log('\nTo use these paths in your tsconfig.json, make sure to:');
console.log('1. Extend this file in your main tsconfig.json');
console.log('2. Or merge the paths into your main tsconfig.json');