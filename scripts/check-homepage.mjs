#!/usr/bin/env node
/**
 * A size limit for the homepage.
 *
 * Several scheduled runs edit this site, and each can justify one more question
 * or section on the homepage. Together they clutter it: two questions were added
 * on 30 and 31 December 2026 alone. Drummond asked on 2 January 2027 that search
 * work must not make the homepage look cluttered, so this fails the build when it
 * grows past the size it was that day.
 *
 * To add something, take something away. Only Drummond raises a limit.
 *
 * Words have a little headroom because the event cards come from the events
 * collection, so the count moves when a day is added or has passed.
 */
import { readFileSync } from 'node:fs';

const LIMITS = { questions: 13, headings: 7, words: 1100 };

const html = readFileSync('dist/index.html', 'utf8');
const main = html.match(/<main[\s\S]*?<\/main>/)?.[0];
if (!main) {
  console.error('✗ Homepage check: no <main> found in dist/index.html');
  process.exit(1);
}

const visible = main.replace(/<(script|style|svg)\b[\s\S]*?<\/\1>/g, ' ');
const count = {
  questions: (visible.match(/<details\b/g) ?? []).length,
  headings: (visible.match(/<h2\b/g) ?? []).length,
  words: visible.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length,
};

const over = Object.keys(LIMITS).filter((key) => count[key] > LIMITS[key]);
const summary = Object.keys(LIMITS)
  .map((key) => `${count[key]}/${LIMITS[key]} ${key}`)
  .join(', ');

if (over.length) {
  console.error(`✗ Homepage is over its size limit (${over.join(', ')}): ${summary}`);
  console.error('  Replace or remove something instead of adding. Only Drummond raises a limit.');
  process.exit(1);
}
console.log(`✓ Homepage within its size limit: ${summary}`);
