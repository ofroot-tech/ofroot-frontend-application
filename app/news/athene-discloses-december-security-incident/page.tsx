import SecurityArticle, { securityArticleMetadata } from '@/components/editorial/SecurityArticle';
import { ATHENE_INCIDENT_NEWS, SUPPORT_RECOVERY_GUIDE } from '@/app/lib/security-editorial-20261215';

export const metadata = securityArticleMetadata(ATHENE_INCIDENT_NEWS);
export default function Page() { return <SecurityArticle article={ATHENE_INCIDENT_NEWS} related={SUPPORT_RECOVERY_GUIDE} />; }
