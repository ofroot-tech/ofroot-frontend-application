import SecurityArticle, { securityArticleMetadata } from '@/components/editorial/SecurityArticle';
import { APPLICATION_CREDENTIAL_INVENTORY_GUIDE, IVANTI_INTEGRATION_NEWS } from '@/app/lib/security-editorial-20261224';

export const metadata = securityArticleMetadata(APPLICATION_CREDENTIAL_INVENTORY_GUIDE);
export default function Page() { return <SecurityArticle article={APPLICATION_CREDENTIAL_INVENTORY_GUIDE} related={IVANTI_INTEGRATION_NEWS} />; }
