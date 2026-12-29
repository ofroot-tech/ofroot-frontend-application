import { DELAYED_REQUEST_GUIDE, ORLANDO_RECOVERY_NEWS } from '@/app/lib/security-editorial-20261227';
import SecurityArticle, { securityArticleMetadata } from '@/components/editorial/SecurityArticle';

export const metadata = securityArticleMetadata(DELAYED_REQUEST_GUIDE);

export default function DelayedRequestGuidePage() {
  return <SecurityArticle article={DELAYED_REQUEST_GUIDE} related={ORLANDO_RECOVERY_NEWS} />;
}
