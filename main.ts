import { writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';

// One line, at most 199 characters, written to the output dir.
const ENTRY =
  "Genuine glacier ice: slower melt, cleaner crack, and it whistles when you swirl. Keeps your drink showroom-new, unlike every fish you ever chased.";

const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');
console.log('entry.txt written:', ENTRY.length, 'chars');
