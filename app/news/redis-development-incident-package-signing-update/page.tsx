import { CI_SIGNING_GUIDE, REDIS_DEVELOPMENT_NEWS } from '@/app/lib/security-editorial-20261217';
import SecurityArticle, { securityArticleMetadata } from '@/components/editorial/SecurityArticle';

export const metadata = securityArticleMetadata(REDIS_DEVELOPMENT_NEWS);

export default function RedisDevelopmentNewsPage() {
  return <SecurityArticle article={REDIS_DEVELOPMENT_NEWS} related={CI_SIGNING_GUIDE} />;
}
