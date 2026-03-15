# ariqdev-blog-astro

Astro migration of `ariqdev-blog` with multilingual routing, KaTeX math support, and light/dark mode.

## Commands

- `pnpm dev` - run locally
- `pnpm check` - Astro type/content checks
- `pnpm build` - production build
- `pnpm migrate:shortcodes` - convert Hugo `{{< figure >}}` shortcodes in `/content`
- `pnpm verify:routes` - verify expected static routes after build
- `pnpm setup:obsidian` - create Obsidian-friendly image symlinks

## Tailwind Styling

- Tailwind is wired through Vite in `astro.config.mjs`.
- Global Tailwind entrypoint is `src/styles/tailwind.css`.
- Write styles directly with utility classes in `.astro` files.
- Theme tokens live in CSS variables under `:root` / `:root[data-theme='dark']` in `src/styles/tailwind.css`.

## Obsidian Writing Setup

- Run `pnpm setup:obsidian` once after clone.
- This creates symlinks so image files are visible from Obsidian and Astro:
  - `images -> public/images`
  - `content/*/posts/images -> ../../../public/images`
- In post files, use `images/<file-name>` image paths for authoring compatibility.

Example:

```html
<figure>
  <img src="images/example.png" alt="Description" loading="lazy" decoding="async" />
  <figcaption>Caption text.</figcaption>
</figure>
```

Astro rewrites these local Obsidian-friendly paths to `/images/...` at build time.

## Cloudflare Pages

- Build command: `pnpm build`
- Output directory: `dist`
