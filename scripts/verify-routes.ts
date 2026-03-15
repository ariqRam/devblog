import { promises as fs } from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const postsDir = path.join(root, 'content', 'en', 'posts');

async function exists(filePath: string): Promise<boolean> {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function getEnglishSlugs(): Promise<string[]> {
  const files = await fs.readdir(postsDir);
  return files
    .filter((file) => file.endsWith('.md'))
    .map((file) => file.replace(/\.md$/, ''))
    .sort();
}

async function main(): Promise<void> {
  const baselineRoutes = [
    'index.html',
    'posts/index.html',
    'ja/index.html',
    'ja/posts/index.html',
    'id/index.html',
    'id/posts/index.html',
    'rss.xml',
    'sitemap-index.xml'
  ];

  const slugs = await getEnglishSlugs();
  const postRoutes = slugs.map((slug) => `posts/${slug}/index.html`);
  const expected = [...baselineRoutes, ...postRoutes];

  let failed = false;
  for (const routeFile of expected) {
    const full = path.join(distDir, routeFile);
    if (!(await exists(full))) {
      console.error(`MISSING: ${routeFile}`);
      failed = true;
    } else {
      console.log(`OK: ${routeFile}`);
    }
  }

  if (failed) {
    process.exit(1);
  }

  console.log('Route parity checks passed.');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
