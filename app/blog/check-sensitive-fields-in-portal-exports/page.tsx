import SecurityArticle, { securityArticleMetadata } from '@/components/editorial/SecurityArticle';
import { PORTAL_EXPORT_GUIDE, VOYA_PORTAL_NEWS } from '@/app/lib/security-editorial-20261221';

export const metadata = securityArticleMetadata(PORTAL_EXPORT_GUIDE);
export default function Page() { return <SecurityArticle article={PORTAL_EXPORT_GUIDE} related={VOYA_PORTAL_NEWS} />; }
