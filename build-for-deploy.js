#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Building Aasaan Nikah for deployment...\n');

try {
  // Check if node_modules exists
  if (!fs.existsSync('node_modules')) {
    console.log('📦 Installing dependencies...');
    execSync('npm install', { stdio: 'inherit' });
  }

  // Build the project
  console.log('🔨 Building project...');
  execSync('npm run build', { stdio: 'inherit' });

  // Export static files
  console.log('📤 Exporting static files...');
  execSync('npm run export', { stdio: 'inherit' });

  // Check if out directory exists
  if (fs.existsSync('out')) {
    console.log('\n✅ Build successful!');
    console.log('📁 Static files are in the "out" directory');
    console.log('\n🌐 Ready for deployment:');
    console.log('   • Drag "out" folder to netlify.com');
    console.log('   • Or run: npx vercel --prod');
    console.log('   • Or run: netlify deploy --prod --dir=out');
  } else {
    console.log('❌ Build failed - "out" directory not found');
  }

} catch (error) {
  console.error('❌ Build failed:', error.message);
  process.exit(1);
}