import SecurityArticle, { securityArticleMetadata } from '@/components/editorial/SecurityArticle';
import { ADMINER_PATCH_NEWS, RUNNING_ADMINER_GUIDE } from '@/app/lib/security-editorial-20261226';

export const metadata = securityArticleMetadata(ADMINER_PATCH_NEWS);
export default function Page() { return <SecurityArticle article={ADMINER_PATCH_NEWS} related={RUNNING_ADMINER_GUIDE} />; }
