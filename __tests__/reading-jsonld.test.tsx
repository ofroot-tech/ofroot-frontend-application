import { MAIL_ASSURE_NEWS, SAAS_RECOVERY_GUIDE } from '@/app/lib/security-editorial-20261123';
import { IVANTI_INTEGRATION_NEWS, APPLICATION_CREDENTIAL_INVENTORY_GUIDE } from '@/app/lib/security-editorial-20261224';
import { ADMINER_PATCH_NEWS, RUNNING_ADMINER_GUIDE } from '@/app/lib/security-editorial-20261226';
import { DELAYED_REQUEST_GUIDE, ORLANDO_RECOVERY_NEWS } from '@/app/lib/security-editorial-20261227';
import { SCYLLA_CLOUD_NEWS } from '@/app/lib/security-editorial-20261223';
import { PIPEDREAM_NEWS, WORKSPACE_INVITATION_GUIDE } from '@/app/lib/security-editorial-20261207';
import { ATHENE_INCIDENT_NEWS, SUPPORT_RECOVERY_GUIDE } from '@/app/lib/security-editorial-20261215';
import { CI_SIGNING_GUIDE, REDIS_DEVELOPMENT_NEWS } from '@/app/lib/security-editorial-20261217';
import { PORTAL_EXPORT_GUIDE, VOYA_PORTAL_NEWS } from '@/app/lib/security-editorial-20261221';
import { AGENT_SKILLS_NEWS, SKILL_EXECUTION_GUIDE } from '@/app/lib/security-editorial-20261222';
import { ACQUIA_RECOVERY_NEWS, CREDENTIAL_REPLACEMENT_GUIDE } from '@/app/lib/security-editorial-20261130';
import { COLLEGE_BOARD_NEWS, SESSION_REVOCATION_GUIDE } from '@/app/lib/security-editorial-20261201';
import { MYCOLORADO_NEWS, DOCUMENT_ACCESS_GUIDE } from '@/app/lib/security-editorial-20261127';
import { DRUPAL_INSTALLER_NEWS, SETUP_ROUTE_GUIDE } from '@/app/lib/security-editorial-20261125';
import { SECURITY_EDITORIAL_NEWS, SECURITY_EDITORIAL_GUIDES } from '@/app/lib/security-editorial';
import manifest from '@/content/signal-pilot.json';
import { renderToStaticMarkup } from 'react-dom/server';
import JsonLd from '@/components/seo/JsonLd';
import SecurityArticle, { securityArticleMetadata } from '@/components/editorial/SecurityArticle';
import { SECURITY_GUIDE, SECURITY_NEWS } from '@/app/lib/application-security-content';
import { readingCollection, signalArticleSchema } from '@/app/lib/reading-schema';
import { SMS_PHISHING_NEWS, ACCOUNT_RECOVERY_GUIDE } from '@/app/lib/security-editorial-20261118';
import { OPTIMIZELY_NEWS, THIRD_PARTY_SCRIPT_GUIDE } from '@/app/lib/security-editorial-20261119';
import { CONFIGURED_COMMERCE_NEWS, BUILD_SYSTEM_RETIREMENT_GUIDE } from '@/app/lib/security-editorial-20261122';

jest.mock('@/components/editorial/Reading.module.css', () => ({}));

it.each([
  { article: MAIL_ASSURE_NEWS, type: 'NewsArticle', related: SAAS_RECOVERY_GUIDE, parent: '/news', prepared: '2026-11-23' },
  { article: SAAS_RECOVERY_GUIDE, type: 'BlogPosting', related: MAIL_ASSURE_NEWS, parent: '/blog', prepared: '2026-11-23' },
  { article: IVANTI_INTEGRATION_NEWS, type: 'NewsArticle', related: APPLICATION_CREDENTIAL_INVENTORY_GUIDE, parent: '/news', prepared: '2026-12-24' },
  { article: APPLICATION_CREDENTIAL_INVENTORY_GUIDE, type: 'BlogPosting', related: IVANTI_INTEGRATION_NEWS, parent: '/blog', prepared: '2026-12-24' },
  { article: ADMINER_PATCH_NEWS, type: 'NewsArticle', related: RUNNING_ADMINER_GUIDE, parent: '/news', prepared: '2026-12-26' },
  { article: RUNNING_ADMINER_GUIDE, type: 'BlogPosting', related: ADMINER_PATCH_NEWS, parent: '/blog', prepared: '2026-12-26' },
  { article: ATHENE_INCIDENT_NEWS, type: 'NewsArticle', related: SUPPORT_RECOVERY_GUIDE, parent: '/news', prepared: '2026-12-15' },
  { article: SUPPORT_RECOVERY_GUIDE, type: 'BlogPosting', related: ATHENE_INCIDENT_NEWS, parent: '/blog', prepared: '2026-12-15' },
  { article: REDIS_DEVELOPMENT_NEWS, type: 'NewsArticle', related: CI_SIGNING_GUIDE, parent: '/news', prepared: '2026-12-17' },
  { article: CI_SIGNING_GUIDE, type: 'BlogPosting', related: REDIS_DEVELOPMENT_NEWS, parent: '/blog', prepared: '2026-12-17' },
  { article: VOYA_PORTAL_NEWS, type: 'NewsArticle', related: PORTAL_EXPORT_GUIDE, parent: '/news', prepared: '2026-12-21' },
  { article: PORTAL_EXPORT_GUIDE, type: 'BlogPosting', related: VOYA_PORTAL_NEWS, parent: '/blog', prepared: '2026-12-21' },
  { article: AGENT_SKILLS_NEWS, type: 'NewsArticle', related: SKILL_EXECUTION_GUIDE, parent: '/news', prepared: '2026-12-22' },
  { article: SKILL_EXECUTION_GUIDE, type: 'BlogPosting', related: AGENT_SKILLS_NEWS, parent: '/blog', prepared: '2026-12-22' },
])('publishes $article.slug as $type with matching sources and links', ({ article, type, related, parent }) => {
  const html = renderToStaticMarkup(<SecurityArticle article={article} related={related} />);
  const graphs = Array.from(html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g), match => JSON.parse(match[1])).flat();
  const schema = graphs.find(item => item['@type'] === type);
  expect(schema).toMatchObject({ headline: article.title, url: `https://www.ofroot.technology${article.href}`, datePublished: '2026-12-28', dateModified: '2026-12-28', inLanguage: 'en-US', author: { name: 'OfRoot Technology' }, publisher: { name: 'OfRoot Technology' } });
  for (const field of ['dateCreated', 'creativeWorkStatus', 'image', 'audio']) expect(schema).not.toHaveProperty(field);
  expect(schema.citation.map((source: { url: string }) => source.url)).toEqual(article.sources.map(source => source.href));
  expect(graphs.find(item => item['@type'] === 'BreadcrumbList').itemListElement.map((item: { item: string }) => item.item)).toEqual([`https://www.ofroot.technology${parent}`, `https://www.ofroot.technology${article.href}`]);
  expect(html).not.toContain('Draft for review');
  expect(html).toContain(`href="${related.href}"`);
  expect(html).toContain('href="/services/application-security"');
  const metadata = securityArticleMetadata(article);
  expect(metadata.robots).toBeUndefined();
  expect(metadata.openGraph).toMatchObject({ publishedTime: '2026-12-28' });
  expect(metadata.alternates).toEqual({ canonical: article.href });
  expect([...SECURITY_EDITORIAL_NEWS, ...SECURITY_EDITORIAL_GUIDES].some(item => item.href === article.href)).toBe(true);
  expect(manifest.articles.some(item => item.sourcePath === article.href)).toBe(false);
});


it.each([
  { article: ORLANDO_RECOVERY_NEWS, type: 'NewsArticle', related: DELAYED_REQUEST_GUIDE, parent: '/news' },
  { article: DELAYED_REQUEST_GUIDE, type: 'BlogPosting', related: ORLANDO_RECOVERY_NEWS, parent: '/blog' },
])('publishes $article.slug with the actual release date and discovery entry', ({ article, type, related, parent }) => {
  const html = renderToStaticMarkup(<SecurityArticle article={article} related={related} />);
  const graphs = Array.from(html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g), match => JSON.parse(match[1])).flat();
  const schema = graphs.find(item => item['@type'] === type);
  expect(schema).toMatchObject({ datePublished: '2026-12-28', dateModified: '2026-12-28', headline: article.title, url: 'https://www.ofroot.technology' + article.href, inLanguage: 'en-US', author: { name: 'OfRoot Technology' }, publisher: { name: 'OfRoot Technology' } });
  for (const field of ['dateCreated', 'creativeWorkStatus', 'image', 'audio']) expect(schema).not.toHaveProperty(field);
  expect(schema.citation.map((source: { url: string }) => source.url)).toEqual(article.sources.map(source => source.href));
  expect(graphs.find(item => item['@type'] === 'BreadcrumbList').itemListElement.map((item: { item: string }) => item.item)).toEqual(['https://www.ofroot.technology' + parent, 'https://www.ofroot.technology' + article.href]);
  expect(html).not.toContain('Draft for review');
  expect(html).toContain('href="' + related.href + '"');
  expect(html).toContain('href="/services/application-security"');
  expect(securityArticleMetadata(article).robots).toBeUndefined();
  expect([...SECURITY_EDITORIAL_NEWS, ...SECURITY_EDITORIAL_GUIDES].some(item => item.href === article.href)).toBe(true);
  expect(manifest.articles.some(item => item.sourcePath === article.href)).toBe(article.kind === 'guide');
});

test('publishes the reviewed Scylla report with its actual publication date and index entry', () => {
  const html = renderToStaticMarkup(<SecurityArticle article={SCYLLA_CLOUD_NEWS} related={CREDENTIAL_REPLACEMENT_GUIDE} />);
  const graphs = Array.from(html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g), match => JSON.parse(match[1])).flat();
  const article = graphs.find(item => item['@type'] === 'NewsArticle');
  expect(article).toMatchObject({ datePublished: '2026-12-23', dateModified: '2026-12-23', headline: SCYLLA_CLOUD_NEWS.title, url: 'https://www.ofroot.technology/news/scylla-cloud-report-credential-revocation', inLanguage: 'en-US', author: { name: 'OfRoot Technology' }, publisher: { name: 'OfRoot Technology' } });
  for (const field of ['dateCreated', 'creativeWorkStatus', 'image', 'audio']) expect(article).not.toHaveProperty(field);
  expect(article.citation.map((source: { url: string }) => source.url)).toEqual(SCYLLA_CLOUD_NEWS.sources.map(source => source.href));
  expect(html).not.toContain('Draft for review');
  expect(html).toContain('href="/blog/verify-replacement-api-key-and-revoke-old-key"');
  expect(html).toContain('href="/services/application-security"');
  expect(securityArticleMetadata(SCYLLA_CLOUD_NEWS).robots).toBeUndefined();
  expect(securityArticleMetadata(SCYLLA_CLOUD_NEWS).openGraph).toMatchObject({ publishedTime: '2026-12-23', modifiedTime: '2026-12-23' });
  expect(SECURITY_EDITORIAL_NEWS.some(item => item.href === SCYLLA_CLOUD_NEWS.href)).toBe(true);
  expect(manifest.articles.some(item => item.sourcePath === SCYLLA_CLOUD_NEWS.href)).toBe(false);
});

function renderedSchema(data: Parameters<typeof SecurityArticle>[0]['article']) {
  const html = renderToStaticMarkup(<SecurityArticle article={data} />);
  const graphs = Array.from(html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g), match => JSON.parse(match[1])).flat();
  return { html, graphs };
}

test('article schema cannot close its script tag and keeps the original text', () => {
  const data = { '@context': 'https://schema.org', headline: '</script><script>alert(1)</script>' };
  const html = renderToStaticMarkup(<JsonLd data={data} />);
  expect((html.match(/<script/g) || [])).toHaveLength(1);
  const json = html.slice(html.indexOf('>') + 1, html.lastIndexOf('</script>'));
  expect(json).not.toContain('<');
  expect(JSON.parse(json)).toEqual(data);
});

it.each([
  { article: CONFIGURED_COMMERCE_NEWS, type: 'NewsArticle', related: BUILD_SYSTEM_RETIREMENT_GUIDE },
  { article: BUILD_SYSTEM_RETIREMENT_GUIDE, type: 'BlogPosting', related: CONFIGURED_COMMERCE_NEWS },
])('publishes the $type with its actual date and companion link', ({ article, type, related }) => {
  const html = renderToStaticMarkup(<SecurityArticle article={article} related={related} />);
  const graphs = Array.from(html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g), match => JSON.parse(match[1])).flat();
  const schema = graphs.find(item => item['@type'] === type);
  expect(schema).toMatchObject({ datePublished: '2026-11-23', dateModified: article.modifiedAt ?? article.publishedAt, headline: article.title, url: `https://www.ofroot.technology${article.href}` });
  expect(schema).not.toHaveProperty('dateCreated');
  expect(schema).not.toHaveProperty('creativeWorkStatus');
  expect(schema).not.toHaveProperty('image');
  expect(html).not.toContain('Draft for review');
  expect(html).toContain('<time dateTime="2026-11-23">November 23, 2026</time>');
  expect(html).toContain(`href="${related.href}"`);
  expect(html).toContain('href="/services/application-security"');
  expect(securityArticleMetadata(article).robots).toBeUndefined();
  expect(securityArticleMetadata(article).openGraph).toMatchObject({ publishedTime: article.publishedAt, modifiedTime: article.modifiedAt ?? article.publishedAt });
});

it.each([
  { article: SMS_PHISHING_NEWS, type: 'NewsArticle', related: ACCOUNT_RECOVERY_GUIDE },
  { article: ACCOUNT_RECOVERY_GUIDE, type: 'BlogPosting', related: SMS_PHISHING_NEWS },
  { article: OPTIMIZELY_NEWS, type: 'NewsArticle', related: THIRD_PARTY_SCRIPT_GUIDE },
  { article: THIRD_PARTY_SCRIPT_GUIDE, type: 'BlogPosting', related: OPTIMIZELY_NEWS },
])('publishes $type with the actual date and matching related article', ({ article, type, related }) => {
  const html = renderToStaticMarkup(<SecurityArticle article={article} related={related} />);
  const graphs = Array.from(html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g), match => JSON.parse(match[1])).flat();
  const schema = graphs.find(item => item['@type'] === type);
  expect(schema).toMatchObject({ datePublished: '2026-11-19', dateModified: article.modifiedAt ?? article.publishedAt, url: `https://www.ofroot.technology${article.href}` });
  expect(schema).not.toHaveProperty('creativeWorkStatus');
  expect(schema).not.toHaveProperty('dateCreated');
  expect(schema).not.toHaveProperty('image');
  expect(html).not.toContain('Draft for review');
  expect(html).toContain('<time dateTime="2026-11-19">November 19, 2026</time>');
  expect(html).toContain(`href="${related.href}"`);
  expect(html).toContain('href="/services/application-security"');
  expect(securityArticleMetadata(article).robots).toBeUndefined();
  expect(securityArticleMetadata(article).openGraph).toMatchObject({ publishedTime: article.publishedAt, modifiedTime: article.modifiedAt ?? article.publishedAt });
});

it.each([
  { article: SECURITY_GUIDE, type: 'BlogPosting', parent: '/blog', section: 'Application security' },
  { article: SECURITY_NEWS, type: 'NewsArticle', parent: '/news', section: 'Cybersecurity' },
])('renders $type with the actual article identity, sources and visible breadcrumb trail', ({ article, type, parent, section }) => {
  const { html, graphs } = renderedSchema(article);
  const schema = graphs.find(item => item['@type'] === type);
  const canonical = `https://www.ofroot.technology${article.href}`;
  expect(schema).toMatchObject({
    '@id': `${canonical}#article`, headline: article.title, description: article.description,
    url: canonical, mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
    datePublished: article.publishedAt, dateModified: article.modifiedAt ?? article.publishedAt,
    author: { '@type': 'Organization', name: 'OfRoot Technology' },
    publisher: { '@type': 'Organization', name: 'OfRoot Technology' },
    articleSection: section, inLanguage: 'en-US', isAccessibleForFree: true,
  });
  expect(schema.citation.map((source: { name: string; url: string }) => ({ label: source.name, href: source.url }))).toEqual(article.sources);
  expect(schema.image).toBeUndefined();
  expect(graphs.find(item => item['@type'] === 'BreadcrumbList').itemListElement).toEqual([
    { '@type': 'ListItem', position: 1, name: parent === '/blog' ? 'OfRoot blog' : 'Signal', item: `https://www.ofroot.technology${parent}` },
    { '@type': 'ListItem', position: 2, name: article.title, item: canonical },
  ]);
  expect(html).toContain(`href="${parent}"`);
  expect(html).toContain(`<h1>${article.title}</h1>`);
  expect(html).toContain('By OfRoot Technology');
  expect(securityArticleMetadata(article).alternates).toEqual({ canonical: article.href });
});

it('keeps publication, modification and source-check dates separate and visible', () => {
  const article = { ...SECURITY_NEWS, modifiedAt: '2026-11-18', sourcesCheckedAt: '2026-11-18' };
  const { html, graphs } = renderedSchema(article);
  expect(graphs.find(item => item['@type'] === 'NewsArticle')).toMatchObject({ datePublished: '2026-11-17', dateModified: '2026-11-18' });
  expect(html).toContain('Updated <time dateTime="2026-11-18">November 18, 2026</time>');
  expect(html).toContain('Sources checked <time dateTime="2026-11-18">November 18, 2026</time>');
});

it('classifies a future guide by its editorial kind rather than one hardcoded slug', () => {
  const { graphs } = renderedSchema({ ...SECURITY_GUIDE, href: '/blog/another-security-guide' });
  expect(graphs.find(item => item['@type'] === 'BlogPosting')?.url).toBe('https://www.ofroot.technology/blog/another-security-guide');
  expect(graphs.some(item => item['@type'] === 'NewsArticle')).toBe(false);
});

it('keeps article citations safely inside one JSON-LD script', () => {
  const { html, graphs } = renderedSchema({ ...SECURITY_NEWS, title: '</script><script>alert(1)</script>' });
  expect((html.match(/<script/g) || [])).toHaveLength(1);
  expect(graphs.find(item => item['@type'] === 'NewsArticle').headline).toBe('</script><script>alert(1)</script>');
});

it('links the news collection to the visible authored briefing and original publisher pages', () => {
  const schema = readingCollection('/news', 'Signal', [
    { title: SECURITY_NEWS.title, path: SECURITY_NEWS.href },
    { title: 'Source reference', path: 'https://www.cisa.gov/example' },
  ]);
  expect(schema.mainEntity.itemListElement.map(item => item.url)).toEqual([
    `https://www.ofroot.technology${SECURITY_NEWS.href}`, 'https://www.cisa.gov/example',
  ]);
});

it('does not turn an automated digest refresh into an invented publication date', () => {
  const schema = signalArticleSchema({ id: 'a'.repeat(20), title: 'Source digest', description: 'Source-supported text', generatedAt: '2026-11-18T15:00:00Z', sourceUrl: 'https://www.cisa.gov/example', evidenceUrl: 'https://www.cisa.gov/record', evidencePublisher: 'CISA' });
  expect(schema['@type']).toBe('Article');
  expect(schema).not.toHaveProperty('datePublished');
  expect(schema).not.toHaveProperty('dateModified');
});

it.each([
  { article: DRUPAL_INSTALLER_NEWS, type: 'NewsArticle', related: SETUP_ROUTE_GUIDE },
  { article: SETUP_ROUTE_GUIDE, type: 'BlogPosting', related: DRUPAL_INSTALLER_NEWS },
])('publishes the installer $type with its actual date and companion link', ({ article, type, related }) => {
  const html = renderToStaticMarkup(<SecurityArticle article={article} related={related} />);
  const graphs = Array.from(html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g), match => JSON.parse(match[1])).flat();
  const schema = graphs.find(item => item['@type'] === type);
  expect(schema).toMatchObject({ datePublished: '2026-11-27', dateModified: article.modifiedAt ?? article.publishedAt, headline: article.title, url: 'https://www.ofroot.technology' + article.href });
  expect(schema).not.toHaveProperty('dateCreated');
  expect(schema).not.toHaveProperty('creativeWorkStatus');
  expect(schema).not.toHaveProperty('image');
  expect(schema.citation).toHaveLength(4);
  expect(html).not.toContain('Draft for review');
  expect(html).toContain('<time dateTime="2026-11-27">November 27, 2026</time>');
  expect(html).toContain('href="' + related.href + '"');
  expect(html).toContain('href="/services/application-security"');
  expect(securityArticleMetadata(article).robots).toBeUndefined();
  expect(securityArticleMetadata(article).openGraph).toMatchObject({ publishedTime: article.publishedAt, modifiedTime: article.modifiedAt ?? article.publishedAt });
  expect([...SECURITY_EDITORIAL_NEWS, ...SECURITY_EDITORIAL_GUIDES].some(item => item.href === article.href)).toBe(true);
  expect(manifest.articles.some(item => item.sourcePath === article.href)).toBe(article.kind === 'guide');
});

it.each([
  { article: MYCOLORADO_NEWS, type: 'NewsArticle', related: DOCUMENT_ACCESS_GUIDE },
  { article: DOCUMENT_ACCESS_GUIDE, type: 'BlogPosting', related: MYCOLORADO_NEWS },
])('publishes the document $type with its actual date and companion link', ({ article, type, related }) => {
  const html = renderToStaticMarkup(<SecurityArticle article={article} related={related} />);
  const graphs = Array.from(html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g), match => JSON.parse(match[1])).flat();
  const schema = graphs.find(item => item['@type'] === type);
  expect(schema).toMatchObject({ datePublished: '2026-11-28', dateModified: article.modifiedAt ?? article.publishedAt, headline: article.title, url: 'https://www.ofroot.technology' + article.href });
  expect(schema).not.toHaveProperty('dateCreated');
  expect(schema).not.toHaveProperty('creativeWorkStatus');
  expect(schema).not.toHaveProperty('image');
  expect(schema.citation).toHaveLength(4);
  expect(html).not.toContain('Draft for review');
  expect(html).toContain('<time dateTime="2026-11-28">November 28, 2026</time>');
  expect(article.sourcesCheckedAt).toBe('2026-12-08');
  expect(html).toContain(article.kind === 'guide' ? 'Updated <time dateTime="2026-12-28">December 28, 2026</time>' : 'Updated <time dateTime="2026-12-08">December 8, 2026</time>');
  expect(html).toContain('Sources checked <time dateTime="2026-12-08">December 8, 2026</time>');
  expect(html).toContain('href="' + related.href + '"');
  expect(html).toContain('href="/services/application-security"');
  expect(securityArticleMetadata(article).robots).toBeUndefined();
  expect(securityArticleMetadata(article).openGraph).toMatchObject({ publishedTime: article.publishedAt, modifiedTime: article.modifiedAt ?? article.publishedAt });
  expect([...SECURITY_EDITORIAL_NEWS, ...SECURITY_EDITORIAL_GUIDES].some(item => item.href === article.href)).toBe(true);
  expect(manifest.articles.some(item => item.sourcePath === article.href)).toBe(article.kind === 'guide');
});

it.each([
  { article: COLLEGE_BOARD_NEWS, type: 'NewsArticle', related: SESSION_REVOCATION_GUIDE },
  { article: SESSION_REVOCATION_GUIDE, type: 'BlogPosting', related: COLLEGE_BOARD_NEWS },
])('publishes the College Board $type with its actual date and companion link', ({ article, type, related }) => {
  const html = renderToStaticMarkup(<SecurityArticle article={article} related={related} />);
  const graphs = Array.from(html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g), match => JSON.parse(match[1])).flat();
  const schema = graphs.find(item => item['@type'] === type);
  expect(schema).toMatchObject({ datePublished: '2026-12-03', dateModified: '2026-12-16', headline: article.title, url: 'https://www.ofroot.technology' + article.href });
  expect(article.sourcesCheckedAt).toBe('2026-12-16');
  for (const field of ['dateCreated', 'creativeWorkStatus', 'image', 'audio']) expect(schema).not.toHaveProperty(field);
  expect(schema.citation.map((source: { url: string }) => source.url)).toEqual(article.sources.map(source => source.href));
  expect(graphs.some(item => item['@type'] === 'BreadcrumbList')).toBe(true);
  expect(html).not.toContain('Draft for review');
  expect(html).toContain('December 3, 2026');
  expect(html).toContain('href="' + related.href + '"');
  expect(html).toContain('href="/services/application-security"');
  expect(securityArticleMetadata(article).robots).toBeUndefined();
  expect(securityArticleMetadata(article).openGraph).toMatchObject({ publishedTime: '2026-12-03', modifiedTime: '2026-12-16' });
  expect([...SECURITY_EDITORIAL_NEWS, ...SECURITY_EDITORIAL_GUIDES].some(item => item.href === article.href)).toBe(true);
  expect(manifest.articles.some(item => item.sourcePath === article.href)).toBe(article.kind === 'guide');
});


it.each([
  { article: ACQUIA_RECOVERY_NEWS, type: 'NewsArticle', related: CREDENTIAL_REPLACEMENT_GUIDE },
  { article: CREDENTIAL_REPLACEMENT_GUIDE, type: 'BlogPosting', related: ACQUIA_RECOVERY_NEWS },
])('publishes the Acquia $type with its actual date, sources and companion link', ({ article, type, related }) => {
  const html = renderToStaticMarkup(<SecurityArticle article={article} related={article.kind === 'news' ? [WORKSPACE_INVITATION_GUIDE, related] : related} />);
  const graphs = Array.from(html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g), match => JSON.parse(match[1])).flat();
  const schema = graphs.find(item => item['@type'] === type);
  expect(schema).toMatchObject({ datePublished: '2026-11-30', dateModified: '2026-12-23', headline: article.title, url: 'https://www.ofroot.technology' + article.href });
  expect(schema).not.toHaveProperty('dateCreated');
  expect(schema).not.toHaveProperty('creativeWorkStatus');
  expect(schema).not.toHaveProperty('image');
  expect(schema).not.toHaveProperty('audio');
  expect(schema.citation.map((source: { url: string }) => source.url)).toEqual(article.sources.map(source => source.href));
  expect(html).not.toContain('Draft for review');
  expect(html).toContain('November 30, 2026');
  expect(html).toContain('href="' + related.href + '"');
  if (article.kind === 'news') expect(html).toContain('href="' + WORKSPACE_INVITATION_GUIDE.href + '"');
  expect(html).toContain('href="/services/application-security"');
  expect(securityArticleMetadata(article).robots).toBeUndefined();
  expect(securityArticleMetadata(article).openGraph).toMatchObject({ publishedTime: '2026-11-30', modifiedTime: '2026-12-23' });
  expect([...SECURITY_EDITORIAL_NEWS, ...SECURITY_EDITORIAL_GUIDES].some(item => item.href === article.href)).toBe(true);
  expect(manifest.articles.some(item => item.sourcePath === article.href)).toBe(article.kind === 'guide');
});


it.each([
  { article: PIPEDREAM_NEWS, type: 'NewsArticle', related: WORKSPACE_INVITATION_GUIDE },
  { article: WORKSPACE_INVITATION_GUIDE, type: 'BlogPosting', related: PIPEDREAM_NEWS },
])('publishes the invitation $type with its actual date and companion link', ({ article, type, related }) => {
  const modified = '2026-12-11';
  const html = renderToStaticMarkup(<SecurityArticle article={article} related={article.kind === 'guide' ? [related, ACQUIA_RECOVERY_NEWS] : related} />);
  const graphs = Array.from(html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g), match => JSON.parse(match[1])).flat();
  const schema = graphs.find(item => item['@type'] === type);
  expect(schema).toMatchObject({ datePublished: '2026-12-08', dateModified: modified, headline: article.title, url: 'https://www.ofroot.technology' + article.href });
  expect(article.sourcesCheckedAt).toBe(modified);
  for (const field of ['dateCreated', 'creativeWorkStatus', 'image', 'audio']) expect(schema).not.toHaveProperty(field);
  expect(schema.citation.map((source: { url: string }) => source.url)).toEqual(article.sources.map(source => source.href));
  expect(graphs.some(item => item['@type'] === 'BreadcrumbList')).toBe(true);
  expect(html).not.toContain('Draft for review');
  expect(html).toContain('href="' + related.href + '"');
  if (article.kind === 'guide') expect(html).toContain('href="' + ACQUIA_RECOVERY_NEWS.href + '"');
  expect(html).toContain('href="/services/application-security"');
  expect(securityArticleMetadata(article).robots).toBeUndefined();
  expect(securityArticleMetadata(article).openGraph).toMatchObject({ publishedTime: '2026-12-08', modifiedTime: modified });
  expect([...SECURITY_EDITORIAL_NEWS, ...SECURITY_EDITORIAL_GUIDES].some(item => item.href === article.href)).toBe(true);
  expect(manifest.articles.some(item => item.sourcePath === article.href)).toBe(article.kind === 'guide');
});
