import SecurityArticle, { securityArticleMetadata } from '@/components/editorial/SecurityArticle';
import { RUNNING_ADMINER_GUIDE, ADMINER_PATCH_NEWS } from '@/app/lib/security-editorial-20261226';

export const metadata = securityArticleMetadata(RUNNING_ADMINER_GUIDE);
export default function Page() { return <SecurityArticle article={RUNNING_ADMINER_GUIDE} related={ADMINER_PATCH_NEWS} />; }
