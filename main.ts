// Boost X entry for make.fun bounty boost-x-daily-20261218-2000.
// Copies POSTS.json (up to 4 public X post addresses from @nanaqadn,
// each quoting a different @makefunai pool post) to the output dir.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const raw = readFileSync(join(botDir, 'POSTS.json'), 'utf8');
const data = JSON.parse(raw) as { posts?: unknown };
if (!Array.isArray(data.posts) || data.posts.length < 1 || data.posts.length > 4) {
  console.error('POSTS.json must list 1 to 4 posts');
  process.exit(1);
}
for (const post of data.posts) {
  if (typeof post !== 'string' || !/^https:\/\/(x|twitter)\.com\/[^/]+\/status\/\d+$/.test(post)) {
    console.error(`Not an X post address: ${String(post)}`);
    process.exit(1);
  }
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
console.log(`Boost X: wrote ${data.posts.length} post address(es) for @nanaqadn to ${join(outputDir, 'POSTS.json')}`);
