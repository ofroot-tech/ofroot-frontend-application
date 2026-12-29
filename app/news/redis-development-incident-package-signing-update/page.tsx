import SecurityArticle, { securityArticleMetadata } from '@/components/editorial/SecurityArticle';
import { REDIS_DEVELOPMENT_NEWS, CI_SIGNING_GUIDE } from '@/app/lib/security-editorial-20261217';

export const metadata = securityArticleMetadata(REDIS_DEVELOPMENT_NEWS);
export default function Page() { return <SecurityArticle article={REDIS_DEVELOPMENT_NEWS} related={CI_SIGNING_GUIDE} />; }
