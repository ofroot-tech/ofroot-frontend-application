import { SCYLLA_CLOUD_NEWS } from '@/app/lib/security-editorial-20261223';
import { PIPEDREAM_NEWS } from '@/app/lib/security-editorial-20261207';
import { ACQUIA_RECOVERY_NEWS, CREDENTIAL_REPLACEMENT_GUIDE } from '@/app/lib/security-editorial-20261130';
import SecurityArticle, { securityArticleMetadata } from '@/components/editorial/SecurityArticle';

export const metadata = securityArticleMetadata(CREDENTIAL_REPLACEMENT_GUIDE);

export default function CredentialReplacementGuidePage() {
  return <SecurityArticle article={CREDENTIAL_REPLACEMENT_GUIDE} related={[SCYLLA_CLOUD_NEWS, ACQUIA_RECOVERY_NEWS, PIPEDREAM_NEWS]} />;
}
