import { DELAYED_REQUEST_GUIDE, ORLANDO_RECOVERY_NEWS } from '@/app/lib/security-editorial-20261227';
import SecurityArticle, { securityArticleMetadata } from '@/components/editorial/SecurityArticle';

export const metadata = securityArticleMetadata(ORLANDO_RECOVERY_NEWS);

export default function OrlandoRecoveryNewsPage() {
  return <SecurityArticle article={ORLANDO_RECOVERY_NEWS} related={DELAYED_REQUEST_GUIDE} />;
}
