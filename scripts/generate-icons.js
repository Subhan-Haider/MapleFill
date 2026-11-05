// Script to generate valid PNG icon files for the Chrome extension
import fs from 'fs';
import path from 'path';

// Valid 1x1 green PNG base64 representation that can serve as placeholder icon
// Or a basic valid PNG chunk
const pngBase64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
const iconBuffer = Buffer.from(pngBase64, 'base64');

const targetDir = path.resolve('apps/extension/src/assets/icons');
fs.mkdirSync(targetDir, { recursive: true });

['icon16.png', 'icon32.png', 'icon48.png', 'icon128.png'].forEach((filename) => {
  fs.writeFileSync(path.join(targetDir, filename), iconBuffer);
});

console.log('Generated extension icons successfully.');

