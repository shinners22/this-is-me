#!/usr/bin/env node

import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

console.log('Building for GitHub Pages...');

// Backup original files
const originalApp = fs.readFileSync('client/src/App.tsx', 'utf8');
const originalMain = fs.readFileSync('client/src/main.tsx', 'utf8');

try {
  // Replace App.tsx with static version
  fs.copyFileSync('client/src/App-static.tsx', 'client/src/App.tsx');
  
  // Build the project
  execSync('npx vite build --config vite.config.gh-pages.ts', { stdio: 'inherit' });
  
  // Copy assets to docs folder
  if (!fs.existsSync('docs/assets')) {
    fs.mkdirSync('docs/assets', { recursive: true });
  }
  
  // Copy PDF and image files
  const attachedAssets = fs.readdirSync('attached_assets');
  attachedAssets.forEach(file => {
    if (file.endsWith('.pdf') || file.endsWith('.jpg') || file.endsWith('.JPG') || file.endsWith('.png')) {
      fs.copyFileSync(
        path.join('attached_assets', file),
        path.join('docs/assets', file)
      );
    }
  });
  
  console.log('✅ GitHub Pages build completed successfully!');
  console.log('Files are ready in the "docs" folder');
  
} catch (error) {
  console.error('❌ Build failed:', error.message);
  process.exit(1);
} finally {
  // Restore original files
  fs.writeFileSync('client/src/App.tsx', originalApp);
}