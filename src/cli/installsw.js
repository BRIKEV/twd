#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const [, , command, targetDir] = process.argv;

if (command !== 'init') {
  console.error('Usage: npx twd-js init <public-dir>');
  process.exit(1);
}

if (!targetDir) {
  console.error('❌ You must provide a target public dir');
  process.exit(1);
}

const src = path.join(__dirname, '../dist/mock-sw.js');
const dest = path.resolve(process.cwd(), targetDir, 'mock-sw.js');

fs.mkdirSync(path.dirname(dest), { recursive: true });
fs.copyFileSync(src, dest);

console.log(`✅ mock-sw.js copied to ${dest}`);
