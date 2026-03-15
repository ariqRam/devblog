export const locales = ['en', 'ja', 'id'] as const;

export type Locale = (typeof locales)[number];

export type Messages = Record<
  Locale,
  {
    siteTitle: string;
    posts: string;
    noPosts: string;
    readTime: string;
    home: string;
    language: string;
    themeToggle: string;
  }
>;

export const messages: Messages = {
  en: {
    siteTitle: "Ariq's Blog",
    posts: 'Posts',
    noPosts: 'No posts yet.',
    readTime: 'min read',
    home: 'Home',
    language: 'Language',
    themeToggle: 'Toggle theme'
  },
  ja: {
    siteTitle: 'アリクのブログ',
    posts: '投稿',
    noPosts: 'まだ投稿はありません。',
    readTime: '分で読めます',
    home: 'ホーム',
    language: '言語',
    themeToggle: 'テーマ切替'
  },
  id: {
    siteTitle: 'Tulisan Ariq',
    posts: 'Tulisan',
    noPosts: 'Belum ada tulisan.',
    readTime: 'menit baca',
    home: 'Beranda',
    language: 'Bahasa',
    themeToggle: 'Ganti tema'
  }
};

export function localeBasePath(locale: Locale): string {
  return locale === 'en' ? '/' : `/${locale}/`;
}

export function localizePath(locale: Locale, path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return locale === 'en' ? normalized : `/${locale}${normalized}`;
}
