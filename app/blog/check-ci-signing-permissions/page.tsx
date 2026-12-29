import SecurityArticle, { securityArticleMetadata } from '@/components/editorial/SecurityArticle';
import { CI_SIGNING_GUIDE, REDIS_DEVELOPMENT_NEWS } from '@/app/lib/security-editorial-20261217';

export const metadata = securityArticleMetadata(CI_SIGNING_GUIDE);
export default function Page() { return <SecurityArticle article={CI_SIGNING_GUIDE} related={REDIS_DEVELOPMENT_NEWS} />; }
