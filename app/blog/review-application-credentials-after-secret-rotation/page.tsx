import { IVANTI_INTEGRATION_NEWS, APPLICATION_CREDENTIAL_INVENTORY_GUIDE } from '@/app/lib/security-editorial-20261224';
import { CREDENTIAL_REPLACEMENT_GUIDE } from '@/app/lib/security-editorial-20261130';
import SecurityArticle, { securityArticleMetadata } from '@/components/editorial/SecurityArticle';

export const metadata = securityArticleMetadata(APPLICATION_CREDENTIAL_INVENTORY_GUIDE);

export default function ApplicationCredentialInventoryGuidePage() {
  return <SecurityArticle article={APPLICATION_CREDENTIAL_INVENTORY_GUIDE} related={[IVANTI_INTEGRATION_NEWS, CREDENTIAL_REPLACEMENT_GUIDE]} />;
}
