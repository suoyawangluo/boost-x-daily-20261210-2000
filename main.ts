// Entry for make.fun boost-x-daily-20261210-2000.
// Copies POSTS.json from the repository root to the output directory.
// The posts themselves are the entry; nothing this program writes is scored.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
const source = join(BOT_DIR, 'POSTS.json');
const target = join(OUTPUT_DIR, 'POSTS.json');
copyFileSync(source, target);

// Validation: the copied file must be byte-identical and parse as {posts:[...]}.
const copied = readFileSync(target, 'utf8');
if (copied !== readFileSync(source, 'utf8')) {
  console.error('POSTS.json copy mismatch');
  process.exit(1);
}
const parsed = JSON.parse(copied) as { posts?: unknown };
if (!Array.isArray(parsed.posts) || parsed.posts.length > 4) {
  console.error('POSTS.json must hold at most 4 post addresses');
  process.exit(1);
}
