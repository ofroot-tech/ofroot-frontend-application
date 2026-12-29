import SecurityArticle, { securityArticleMetadata } from '@/components/editorial/SecurityArticle';
import { VOYA_PORTAL_NEWS, PORTAL_EXPORT_GUIDE } from '@/app/lib/security-editorial-20261221';

export const metadata = securityArticleMetadata(VOYA_PORTAL_NEWS);
export default function Page() { return <SecurityArticle article={VOYA_PORTAL_NEWS} related={PORTAL_EXPORT_GUIDE} />; }
