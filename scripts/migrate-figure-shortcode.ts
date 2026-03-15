import { promises as fs } from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const contentDir = path.join(root, 'content');

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function parseAttributes(input: string): Record<string, string> {
  const attrs: Record<string, string> = {};
  const regex = /(\w+)="([^"]*)"/g;
  for (const match of input.matchAll(regex)) {
    attrs[match[1]] = match[2];
  }
  return attrs;
}

function convertFigureShortcode(raw: string): string {
  return raw.replace(/\{\{<\s*figure\s+([^>]+?)\s*>\}\}/g, (match, attrText) => {
    const attrs = parseAttributes(attrText);
    if (!attrs.src) {
      return match;
    }

    const alt = attrs.alt ?? attrs.caption ?? '';
    const caption = attrs.caption;
    const loading = attrs.loading ?? 'lazy';
    const width = attrs.width ? ` width="${escapeHtml(attrs.width)}"` : '';
    const height = attrs.height ? ` height="${escapeHtml(attrs.height)}"` : '';

    const img = `<img src="${escapeHtml(attrs.src)}" alt="${escapeHtml(alt)}" loading="${escapeHtml(loading)}" decoding="async"${width}${height} />`;
    if (!caption) {
      return `<figure>\n  ${img}\n</figure>`;
    }

    return `<figure>\n  ${img}\n  <figcaption>${escapeHtml(caption)}</figcaption>\n</figure>`;
  });
}

async function walk(dir: string): Promise<string[]> {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = await Promise.all(
    entries.map(async (entry) => {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        return walk(fullPath);
      }
      return fullPath;
    })
  );

  return files.flat();
}

async function main(): Promise<void> {
  const files = (await walk(contentDir)).filter((file) => file.endsWith('.md'));
  let changed = 0;

  for (const file of files) {
    const before = await fs.readFile(file, 'utf8');
    const after = convertFigureShortcode(before);
    if (before !== after) {
      await fs.writeFile(file, after, 'utf8');
      changed += 1;
      console.log(`Converted figure shortcode: ${path.relative(root, file)}`);
    }
  }

  console.log(`Done. Updated ${changed} markdown file(s).`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
