import { common } from '../../i18n/common';
import { articlePages, pageUrl, siteOrigin, type BlogPage, type Locale } from '../../i18n/routes';
import { labels, posts } from './content';

export function blogMetadata(page: BlogPage, locale: Locale) {
  const copy = common[locale];
  const title = copy.title[page];
  const url = pageUrl(locale, page);
  const post = page === 'blog' ? null : posts[page];
  const description = post?.content[locale].summary ?? labels[locale].description;
  const cover = page === 'blog' ? articlePages[0] : page;
  const image = siteOrigin + '/sites/' + cover + '.webp';
  const publisher = { '@type': 'Organization', '@id': siteOrigin + '/#organization', name: 'Tauva Limited', url: siteOrigin + '/' };
  const author = {
    '@type': 'Organization', '@id': siteOrigin + '/#tauva-lab', name: 'Tauva Lab',
    url: pageUrl(locale, 'about') + '#editorial',
  };
  const shared = { url, description, image, inLanguage: locale, publisher };
  const entity = post ? {
    ...shared, '@type': 'BlogPosting', headline: title, datePublished: post.date, dateModified: post.date, author,
    citation: post.content[locale].sections.flatMap(section => section.sources?.map(([, source]) => source) ?? []),
    mainEntityOfPage: url, articleSection: post.content[locale].topic,
    isPartOf: { '@type': 'Blog', url: pageUrl(locale, 'blog'), name: copy.title.blog },
  } : {
    ...shared, '@type': 'Blog', name: title,
    blogPost: articlePages.map(key => ({
      '@type': 'BlogPosting', url: pageUrl(locale, key), headline: copy.title[key],
      datePublished: posts[key].date, dateModified: posts[key].date, author, image: siteOrigin + '/sites/' + key + '.webp',
    })),
  };
  const crumbs = [
    { name: copy.home, item: pageUrl(locale, '') },
    { name: copy.blog, item: pageUrl(locale, 'blog') },
    ...(post ? [{ name: title, item: url }] : []),
  ];
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [entity, {
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((item, i) => ({ '@type': 'ListItem', position: i + 1, ...item })),
    }],
  };
  return { title, url, description, image, alt: posts[cover].content[locale].alt, schema, article: !!post };
}
