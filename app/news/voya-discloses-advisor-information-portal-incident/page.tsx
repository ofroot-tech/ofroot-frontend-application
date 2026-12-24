import { PORTAL_EXPORT_GUIDE, VOYA_PORTAL_NEWS } from '@/app/lib/security-editorial-20261221';
import SecurityArticle, { securityArticleMetadata } from '@/components/editorial/SecurityArticle';

export const metadata = securityArticleMetadata(VOYA_PORTAL_NEWS);

export default function VoyaPortalNewsPage() {
  return <SecurityArticle article={VOYA_PORTAL_NEWS} related={PORTAL_EXPORT_GUIDE} />;
}
