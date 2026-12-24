import { PORTAL_EXPORT_GUIDE, VOYA_PORTAL_NEWS } from '@/app/lib/security-editorial-20261221';
import SecurityArticle, { securityArticleMetadata } from '@/components/editorial/SecurityArticle';

export const metadata = securityArticleMetadata(PORTAL_EXPORT_GUIDE);

export default function PortalExportGuidePage() {
  return <SecurityArticle article={PORTAL_EXPORT_GUIDE} related={VOYA_PORTAL_NEWS} />;
}
