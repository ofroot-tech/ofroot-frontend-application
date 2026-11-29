import manifest from '@/content/signal-pilot.json';
import { checkedPilot, playableAudio } from '@/app/lib/signal-pilot';
import { ofrootArticleExample, ofrootArticleTakeaways } from '@/app/lib/signal-article-summary';
import { SECURITY_GUIDE } from '@/app/lib/application-security-content';
import { insights } from '@/app/lib/insights-content';

it('gives every published OfRoot Signal a source-derived summary and useful takeaways', () => {
  for (const article of checkedPilot(manifest.articles)) {
    expect(article.summary.split(/\s+/).length).toBeGreaterThan(20);
    const example = ofrootArticleExample(article);
    expect(example).toBeDefined();
    expect(example!.paragraphs.length).toBeGreaterThan(0);
    expect(ofrootArticleTakeaways(article).length).toBeGreaterThanOrEqual(3);
    const insight = insights.find(item => `/insights/${item.slug}` === article.sourcePath);
    if (insight) {
      expect(article.summary).toBe(insight.directAnswer);
      const sourceExample = insight.outline.find(section => section.id === 'worked-example')!;
      expect(example).toEqual({ title: sourceExample.title, paragraphs: sourceExample.body, points: sourceExample.points });
      for (const point of ofrootArticleTakeaways(article)) {
        expect(insight.outline.flatMap(section => section.points)).toContain(point);
      }
    }
  }
});

it('publishes the security summary without advertising an unprepared recording', () => {
  const article = checkedPilot(manifest.articles).find(item => item.sourcePath === SECURITY_GUIDE.href)!;
  expect(article.summary).toBe(SECURITY_GUIDE.summary);
  expect(playableAudio(article)).toBeNull();
  expect(ofrootArticleTakeaways(article).join(' ')).toContain('written authorization');
});

it('does not fabricate takeaways for an unknown source', () => {
  const unknown = { ...manifest.articles[0], sourcePath: '/blog/unknown' };
  expect(ofrootArticleTakeaways(unknown)).toEqual([]);
  expect(ofrootArticleExample(unknown)).toBeUndefined();
});

jest.mock('@/components/editorial/Reading.module.css', () => ({}));
jest.mock('@/app/news/subscriptions/SubscribeCTA', () => () => null);

it('renders the file-access example in Signal and keeps the full guide canonical', async () => {
  const { default: OfRootSignal, generateMetadata } = await import('@/app/news/from-ofroot/[slug]/page');
  const { renderToStaticMarkup } = await import('react-dom/server');
  const article = checkedPilot(manifest.articles).find(item => item.sourcePath === '/blog/check-document-access-on-every-download')!;
  const example = ofrootArticleExample(article)!;
  const props = { params: Promise.resolve({ slug: article.slug }) };
  const html = renderToStaticMarkup(await OfRootSignal(props));
  expect(html).toContain(example.title);
  expect(html).toContain('doc-123');
  expect(html).toContain(`href="${article.sourcePath}"`);
  expect(html).not.toContain('<audio');
  const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)![1]);
  expect(graph.isBasedOn).toBe(`https://www.ofroot.technology${article.sourcePath}`);
  expect(graph).not.toHaveProperty('audio');
  const metadata = await generateMetadata(props);
  expect(metadata.alternates?.canonical).toBe(`https://www.ofroot.technology${article.sourcePath}`);
  expect(metadata.robots).toEqual({ index: false, follow: true });
});
