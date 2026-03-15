import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getPosts } from '@/lib/content';

export const GET: APIRoute = async (context) => {
  const locales = ['en', 'ja', 'id'] as const;
  const postsByLocale = await Promise.all(locales.map((locale) => getPosts(locale)));
  const items = postsByLocale
    .flat()
    .sort((a, b) => b.entry.data.date.getTime() - a.entry.data.date.getTime())
    .map((post) => ({
      title: post.entry.data.title,
      pubDate: post.entry.data.date,
      description: post.entry.data.description,
      link: post.permalink
    }));

  return rss({
    title: "Ariq's Blog",
    description: 'Writing about language and language technology.',
    site: context.site!,
    items,
    customData: '<language>en-us</language>'
  });
};
