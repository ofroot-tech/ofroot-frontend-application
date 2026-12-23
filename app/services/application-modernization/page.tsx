import GrowthPage from '@/components/growth/GrowthPage';
import { growthMetadata, growthPages } from '@/app/lib/growth-content';

const content = growthPages.applicationModernization;
export const metadata = growthMetadata('Software Rescue & Application Modernization', content.description, content.path);
export default function Page() { return <GrowthPage content={content} kind="service" />; }
