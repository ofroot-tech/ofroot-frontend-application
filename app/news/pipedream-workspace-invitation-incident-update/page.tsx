import { CREDENTIAL_REPLACEMENT_GUIDE } from '@/app/lib/security-editorial-20261130';
import { PIPEDREAM_NEWS, WORKSPACE_INVITATION_GUIDE } from '@/app/lib/security-editorial-20261207';
import SecurityArticle, { securityArticleMetadata } from '@/components/editorial/SecurityArticle';

export const metadata = securityArticleMetadata(PIPEDREAM_NEWS);

export default function PipedreamNewsPage() {
  return <SecurityArticle article={PIPEDREAM_NEWS} related={[CREDENTIAL_REPLACEMENT_GUIDE, WORKSPACE_INVITATION_GUIDE]} />;
}
