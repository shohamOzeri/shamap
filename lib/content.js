import fs from 'fs';
import path from 'path';

// Reads a TinaCMS-managed JSON file from /content at build time.
export function getContent(collection, slug) {
  const file = path.join(process.cwd(), 'content', collection, `${slug}.json`);
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}
