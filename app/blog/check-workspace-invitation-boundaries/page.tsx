import { ACQUIA_RECOVERY_NEWS } from '@/app/lib/security-editorial-20261130';
import { PIPEDREAM_NEWS, WORKSPACE_INVITATION_GUIDE } from '@/app/lib/security-editorial-20261207';
import SecurityArticle, { securityArticleMetadata } from '@/components/editorial/SecurityArticle';

export const metadata = securityArticleMetadata(WORKSPACE_INVITATION_GUIDE);

export default function WorkspaceInvitationGuidePage() {
  return <SecurityArticle article={WORKSPACE_INVITATION_GUIDE} related={[PIPEDREAM_NEWS, ACQUIA_RECOVERY_NEWS]} />;
}
