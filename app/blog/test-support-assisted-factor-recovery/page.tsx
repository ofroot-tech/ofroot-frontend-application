import { ATHENE_INCIDENT_NEWS, SUPPORT_RECOVERY_GUIDE } from '@/app/lib/security-editorial-20261215';
import SecurityArticle, { securityArticleMetadata } from '@/components/editorial/SecurityArticle';

export const metadata = securityArticleMetadata(SUPPORT_RECOVERY_GUIDE);

export default function SupportRecoveryGuidePage() {
  return <SecurityArticle article={SUPPORT_RECOVERY_GUIDE} related={ATHENE_INCIDENT_NEWS} />;
}
