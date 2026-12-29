import SecurityArticle, { securityArticleMetadata } from '@/components/editorial/SecurityArticle';
import { SUPPORT_RECOVERY_GUIDE, ATHENE_INCIDENT_NEWS } from '@/app/lib/security-editorial-20261215';

export const metadata = securityArticleMetadata(SUPPORT_RECOVERY_GUIDE);
export default function Page() { return <SecurityArticle article={SUPPORT_RECOVERY_GUIDE} related={ATHENE_INCIDENT_NEWS} />; }
