import { WORKSPACE_INVITATION_GUIDE } from '@/app/lib/security-editorial-20261207';
import { ACQUIA_RECOVERY_NEWS, CREDENTIAL_REPLACEMENT_GUIDE } from '@/app/lib/security-editorial-20261130';
import SecurityArticle, { securityArticleMetadata } from '@/components/editorial/SecurityArticle';

export const metadata = securityArticleMetadata(ACQUIA_RECOVERY_NEWS);

export default function AcquiaRecoveryNewsPage() {
  return <SecurityArticle article={ACQUIA_RECOVERY_NEWS} related={[WORKSPACE_INVITATION_GUIDE, CREDENTIAL_REPLACEMENT_GUIDE]} />;
}
