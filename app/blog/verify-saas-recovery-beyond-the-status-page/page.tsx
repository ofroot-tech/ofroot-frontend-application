import SecurityArticle, { securityArticleMetadata } from '@/components/editorial/SecurityArticle';
import { SAAS_RECOVERY_GUIDE, MAIL_ASSURE_NEWS } from '@/app/lib/security-editorial-20261123';

export const metadata = securityArticleMetadata(SAAS_RECOVERY_GUIDE);
export default function Page() { return <SecurityArticle article={SAAS_RECOVERY_GUIDE} related={MAIL_ASSURE_NEWS} />; }
