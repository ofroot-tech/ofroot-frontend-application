import { SCYLLA_CLOUD_NEWS } from '@/app/lib/security-editorial-20261223';
import { CREDENTIAL_REPLACEMENT_GUIDE } from '@/app/lib/security-editorial-20261130';
import SecurityArticle, { securityArticleMetadata } from '@/components/editorial/SecurityArticle';

export const metadata = securityArticleMetadata(SCYLLA_CLOUD_NEWS);

export default function ScyllaCloudNewsPage() {
  return <SecurityArticle article={SCYLLA_CLOUD_NEWS} related={CREDENTIAL_REPLACEMENT_GUIDE} />;
}
