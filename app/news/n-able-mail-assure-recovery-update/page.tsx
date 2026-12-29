import SecurityArticle, { securityArticleMetadata } from '@/components/editorial/SecurityArticle';
import { MAIL_ASSURE_NEWS, SAAS_RECOVERY_GUIDE } from '@/app/lib/security-editorial-20261123';

export const metadata = securityArticleMetadata(MAIL_ASSURE_NEWS);
export default function Page() { return <SecurityArticle article={MAIL_ASSURE_NEWS} related={SAAS_RECOVERY_GUIDE} />; }
