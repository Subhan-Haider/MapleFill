// Packaging script for MapleFill Chrome Extension
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const distDir = path.resolve('apps/extension/dist');
const outputZip = path.resolve('maplefill-extension.zip');

if (!fs.existsSync(distDir)) {
  console.error('Error: apps/extension/dist does not exist. Run "pnpm --filter @maplefill/extension build" first.');
  process.exit(1);
}

try {
  console.log('Packaging extension into ZIP archive...');
  if (fs.existsSync(outputZip)) {
    fs.unlinkSync(outputZip);
  }

  // Use powershell Compress-Archive on Windows
  const psCommand = `powershell -Command "Compress-Archive -Path '${distDir}\\*' -DestinationPath '${outputZip}' -Force"`;
  execSync(psCommand, { stdio: 'inherit' });

  const stats = fs.statSync(outputZip);
  console.log(`\n Successfully created MapleFill extension package:`);
  console.log(`Path: ${outputZip}`);
  console.log(`Size: ${(stats.size / 1024).toFixed(1)} KB`);
  console.log('\nReady for Chrome Web Store submission or Developer Mode loading.');
} catch (err) {
  console.error('Packaging failed:', err);
  process.exit(1);
}

