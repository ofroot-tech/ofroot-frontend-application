import { CI_SIGNING_GUIDE, REDIS_DEVELOPMENT_NEWS } from '@/app/lib/security-editorial-20261217';
import SecurityArticle, { securityArticleMetadata } from '@/components/editorial/SecurityArticle';

export const metadata = securityArticleMetadata(CI_SIGNING_GUIDE);

export default function CiSigningGuidePage() {
  return <SecurityArticle article={CI_SIGNING_GUIDE} related={REDIS_DEVELOPMENT_NEWS} />;
}
