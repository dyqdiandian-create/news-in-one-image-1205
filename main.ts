// Entry for make.fun's "Sum up 5 December's world news in one image" bounty.
//
// The finished picture (entry.png) is drawn by make_image.py from the
// day's verified headlines -- see SOURCES.md for the sourcing. This
// program just ships that picture to the grader's output directory and
// checks it against the gate's published limits before it declares
// success, so a bad file fails loudly here instead of silently later.
//
// Local run, the same way the grader runs it:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const source = new URL('./entry.png', import.meta.url).pathname;
const target = join(outDir, 'entry.png');

const bytes = readFileSync(source);
mkdirSync(outDir, { recursive: true });
writeFileSync(target, bytes);

// --- verify the copy against the gate's limits ---
const MAX_BYTES = 1_048_576;
const MAX_SIDE = 1024;

const faults: string[] = [];
if (bytes.length > MAX_BYTES) {
  faults.push(`size ${bytes.length} bytes exceeds the 1 MiB cap`);
}

const pngMagic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const isPng = pngMagic.every((b, i) => bytes[i] === b);
const isJpeg = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
if (!isPng && !isJpeg) {
  faults.push('not a PNG or JPEG (bad magic bytes)');
}

let dims = '';
if (isPng && bytes.length >= 24) {
  const w = bytes.readUInt32BE(16);
  const h = bytes.readUInt32BE(20);
  dims = `${w}x${h}`;
  if (w > MAX_SIDE || h > MAX_SIDE) {
    faults.push(`dimensions ${dims} exceed the 1024x1024 cap`);
  }
}

if (faults.length > 0) {
  console.error(`entry.png failed its checks: ${faults.join('; ')}`);
  process.exit(1);
}

console.log(
  `entry.png -> ${target} (${bytes.length} bytes${dims ? `, ${dims} PNG` : ''})`,
);
