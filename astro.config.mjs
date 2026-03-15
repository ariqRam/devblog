import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeSlug from 'rehype-slug';
import rehypeRaw from 'rehype-raw';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import tailwindcss from '@tailwindcss/vite';
import rehypeRewriteObsidianImages from './src/lib/rehype-rewrite-obsidian-images.mjs';

export default defineConfig({
	site: 'https://blog.ariq.dev',
	output: 'static',
	trailingSlash: 'always',
	integrations: [sitemap()],
	vite: {
		plugins: [tailwindcss()]
	},
	devToolbar: {
		enabled: false,
	},
	markdown: {
		remarkPlugins: [remarkGfm, remarkMath],
		rehypePlugins: [
			rehypeRaw,
			rehypeRewriteObsidianImages,
			rehypeKatex,
			rehypeSlug,
			[
				rehypeAutolinkHeadings,
				{
					behavior: 'append',
					properties: { ariaLabel: 'Section link', className: ['heading-anchor'] },
					content: {
						type: 'text',
						value: '#'
					}
				}
			]
		]
	}
});
