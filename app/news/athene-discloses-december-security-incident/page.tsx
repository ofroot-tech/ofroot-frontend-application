import { ATHENE_INCIDENT_NEWS, SUPPORT_RECOVERY_GUIDE } from '@/app/lib/security-editorial-20261215';
import SecurityArticle, { securityArticleMetadata } from '@/components/editorial/SecurityArticle';

export const metadata = securityArticleMetadata(ATHENE_INCIDENT_NEWS);

export default function AtheneIncidentNewsPage() {
  return <SecurityArticle article={ATHENE_INCIDENT_NEWS} related={SUPPORT_RECOVERY_GUIDE} />;
}
