import { readFileSync } from 'node:fs';
import { CANONICAL_SITE_URL } from '@/app/config/site';
import { growthMetadata, growthPages } from '@/app/lib/growth-content';
import { getPublicMarkdown } from '@/app/lib/agent-readiness';
import sitemap from '@/app/sitemap';

describe('software rescue and buyer paths', () => {
  const content = growthPages.applicationModernization;
  const home = readFileSync('app/page.tsx', 'utf8');
  it('uses one canonical route and the scoped review source', () => {
    expect(content.path).toBe('/services/application-modernization');
    const canonical = CANONICAL_SITE_URL + content.path;
    expect(sitemap().filter(entry => entry.url === canonical)).toHaveLength(1);
    expect(growthMetadata(content.title, content.description, content.path).alternates?.canonical).toBe(content.path);
    expect(content.primaryCta.href).toBe('/book?focus=software-rescue&source=application-modernization');
    expect(readFileSync('app/services/application-modernization/page.tsx', 'utf8')).toContain('growthPages.applicationModernization');
    for (const path of ['app/page.tsx', 'app/services/page.tsx', 'app/components/Navbar.tsx', 'app/components/Footer.tsx']) {
      expect(readFileSync(path, 'utf8')).toContain(content.path);
    }
    expect(getPublicMarkdown(content.path)).toContain(content.primaryCta.href);
    expect(getPublicMarkdown(content.path)).toContain('Illustrative sequence, not a client engagement');
  });
  it('exposes existing specialist services and accurately labels public examples', () => {
    for (const path of ['/services/website-accessibility-redesign', '/solutions/home-services-automation', '/demo/private-ai', 'https://ofroot.health/']) {
      expect(home).toContain(path);
      expect(getPublicMarkdown('/')).toContain(path);
    }
    expect(home).toContain('Simulation · fictional data');
    expect(home).toContain('not customer results');
    expect(readFileSync('app/components/Footer.tsx', 'utf8')).toContain('mailto:communications@ofroot.technology');
  });
});
