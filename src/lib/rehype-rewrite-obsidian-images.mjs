/**
 * Rewrites Obsidian-friendly local image paths to site-root paths.
 * Examples:
 * - images/foo.png -> /images/foo.png
 * - ./images/foo.png -> /images/foo.png
 * - ../../images/foo.png -> /images/foo.png
 */
export default function rehypeRewriteObsidianImages() {
  return (tree) => {
    const walk = (node) => {
      if (!node || typeof node !== 'object') {
        return;
      }

      if (node.type === 'raw' && typeof node.value === 'string') {
        node.value = node.value.replace(
          /(src|href)=["'](?:(?:\.\.\/)|(?:\.\/))*images\/([^"']+)["']/g,
          (_match, attr, filePath) => `${attr}="/images/${filePath}"`
        );
      }

      if (node.type === 'element' && node.properties) {
        const tag = node.tagName;
        if (tag === 'img' || tag === 'source' || tag === 'a') {
          const key = tag === 'a' ? 'href' : 'src';
          const value = node.properties[key];

          if (typeof value === 'string') {
            const match = value.match(/^(?:\.\/?|\.\.\/)*images\/(.+)$/);
            if (match) {
              node.properties[key] = `/images/${match[1]}`;
            }
          }
        }
      }

      if (Array.isArray(node.children)) {
        for (const child of node.children) {
          walk(child);
        }
      }
    };

    walk(tree);
  };
}
