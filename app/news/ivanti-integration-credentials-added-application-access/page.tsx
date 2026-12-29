import SecurityArticle, { securityArticleMetadata } from '@/components/editorial/SecurityArticle';
import { IVANTI_INTEGRATION_NEWS, APPLICATION_CREDENTIAL_INVENTORY_GUIDE } from '@/app/lib/security-editorial-20261224';

export const metadata = securityArticleMetadata(IVANTI_INTEGRATION_NEWS);
export default function Page() { return <SecurityArticle article={IVANTI_INTEGRATION_NEWS} related={APPLICATION_CREDENTIAL_INVENTORY_GUIDE} />; }
