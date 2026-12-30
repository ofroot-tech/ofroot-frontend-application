import GrowthPage from '@/components/growth/GrowthPage';
import JsonLd from '@/components/seo/JsonLd';
import { growthMetadata, growthPages, SITE_URL } from '@/app/lib/growth-content';

const content = growthPages.engineeringPartnership;
export const metadata = growthMetadata('Ongoing Engineering Partnership', content.description, content.path);
export default function Page() {
  return <><JsonLd data={{ '@context': 'https://schema.org', '@type': 'Service', name: content.eyebrow, description: content.description, url: `${SITE_URL}${content.path}`, provider: { '@type': 'Organization', name: 'OfRoot Technology', url: SITE_URL } }} /><GrowthPage content={content} kind="service" /></>;
}
