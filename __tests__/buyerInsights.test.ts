import { firstBuyerInsights } from '@/app/lib/buyer-insights';
import { insights } from '@/app/lib/insights-content';
import sitemap from '@/app/sitemap';
import { CANONICAL_SITE_URL } from '@/app/config/site';
import { followupBuyerInsights } from '../docs/editorial/buyer-insights-followup';

describe('buyer editorial batches', () => {
  const configured = new Set(insights.map(insight => insight.slug));
  const urls = new Set(sitemap().map(row => row.url));
  const all = [...firstBuyerInsights, ...followupBuyerInsights];

  it('registers only the initial pair and leaves next-week drafts unlisted', () => {
    expect(firstBuyerInsights).toHaveLength(2);
    expect(followupBuyerInsights).toHaveLength(2);
    for (const item of firstBuyerInsights) {
      expect(configured.has(item.slug)).toBe(true);
      expect(urls.has(`${CANONICAL_SITE_URL}/insights/${item.slug}`)).toBe(true);
    }
    for (const item of followupBuyerInsights) {
      expect(configured.has(item.slug)).toBe(false);
      expect(urls.has(`${CANONICAL_SITE_URL}/insights/${item.slug}`)).toBe(false);
      expect(item.published).toBeUndefined();
    }
  });

  it('uses clear buyer answers, sources, registered services and distinct inquiry attribution', () => {
    expect(new Set(all.map(item => item.slug)).size).toBe(4);
    const allowedServices = new Set(['/services/website-accessibility-redesign', '/services/automation-systems', '/solutions/home-services-automation']);
    const sourceTags = new Set<string>();
    for (const item of all) {
      expect(item.directAnswer.length).toBeGreaterThan(80);
      expect(item.outline.length).toBeGreaterThanOrEqual(5);
      expect(item.sources.length).toBeGreaterThanOrEqual(1);
      expect(item.sources.every(source => source.href.startsWith('https://'))).toBe(true);
      expect(allowedServices.has(item.relatedService.href)).toBe(true);
      const contact = new URL(item.contactCta!.href, CANONICAL_SITE_URL);
      expect(contact.pathname).toBe('/book');
      const source = contact.searchParams.get('source');
      expect(source).toMatch(/^insight-/);
      sourceTags.add(source!);
    }
    expect(sourceTags.size).toBe(4);
  });
});
