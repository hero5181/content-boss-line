// One line to your boss you'd never send — writes /output/entry.txt.
// Node 22, standard library only. Local check: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = `Your "quick sync" has a recurring invite, two pre-meetings and a 40-slide deck — the only thing moving fast in this company is my resignation letter, currently in draft 9.`;

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), entry + '\n');
console.log('entry.txt written:', [...entry].length, 'chars (cap 200)');
