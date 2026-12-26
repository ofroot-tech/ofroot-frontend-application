import { ADMINER_PATCH_NEWS, RUNNING_ADMINER_GUIDE } from '@/app/lib/security-editorial-20261226';
import SecurityArticle, { securityArticleMetadata } from '@/components/editorial/SecurityArticle';

export const metadata = securityArticleMetadata(RUNNING_ADMINER_GUIDE);

export default function RunningAdminerGuidePage() {
  return <SecurityArticle article={RUNNING_ADMINER_GUIDE} related={ADMINER_PATCH_NEWS} />;
}
