import { getCollection, type CollectionEntry } from 'astro:content';
import { locales, type Locale } from './i18n';

export type PostEntry = CollectionEntry<'posts'>;
export type HomeEntry = CollectionEntry<'homePages'>;

export interface ResolvedPost {
	entry: PostEntry;
	lang: Locale;
	slug: string;
	permalink: string;
	readTimeMinutes: number;
}

function inferLang(id: string): Locale {
	const candidate = id.split('/')[0] as Locale | undefined;
	if (candidate && locales.includes(candidate)) {
		return candidate;
	}
	return 'en';
}

function inferSlug(entry: PostEntry): string {
	if (entry.data.slug) {
		return entry.data.slug;
	}
	return entry.id.split('/').pop()?.replace(/\.md$/, '') ?? entry.id;
}

function readingTimeMinutes(body: string): number {
	const words = body
		.replace(/<[^>]+>/g, ' ')
		.replace(/\{\{<[^>]+>\}\}/g, ' ')
		.trim()
		.split(/\s+/)
		.filter(Boolean).length;
	return Math.max(1, Math.ceil(words / 220));
}

function resolvePost(entry: PostEntry): ResolvedPost {
	const lang = (entry.data.lang ?? inferLang(entry.id)) as Locale;
	const slug = inferSlug(entry);
	const permalink = lang === 'en' ? `/posts/${slug}/` : `/${lang}/posts/${slug}/`;

	return {
		entry,
		lang,
		slug,
		permalink,
		readTimeMinutes: readingTimeMinutes(entry.body ?? '')
	};
}

export async function getPosts(lang: Locale): Promise<ResolvedPost[]> {
	const entries = await getCollection('posts', ({ data, id }) => {
		const resolvedLang = (data.lang ?? inferLang(id)) as Locale;
		return resolvedLang === lang && (!import.meta.env.PROD || !data.draft);
	});

	return entries
		.map(resolvePost)
		.sort((a, b) => (b.entry.data.date?.getTime() ?? 0) - (a.entry.data.date?.getTime() ?? 0));
}

export async function getPostBySlug(lang: Locale, slug: string): Promise<ResolvedPost | undefined> {
	const posts = await getPosts(lang);
	return posts.find((post) => post.slug === slug);
}

export async function getHomePage(lang: Locale): Promise<HomeEntry | undefined> {
	const entries = await getCollection('homePages', ({ data, id }) => {
		const resolvedLang = (data.lang ?? inferLang(id)) as Locale;
		return resolvedLang === lang;
	});

	return entries[0];
}

export function formatDate(date: Date, lang: Locale): string {
	const localeMap: Record<Locale, string> = {
		en: 'en-US',
		ja: 'ja-JP',
		id: 'id-ID'
	};

	return new Intl.DateTimeFormat(localeMap[lang], {
		year: 'numeric',
		month: 'short',
		day: '2-digit'
	}).format(date);
}
