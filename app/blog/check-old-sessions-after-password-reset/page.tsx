import { COLLEGE_BOARD_NEWS, SESSION_REVOCATION_GUIDE } from '@/app/lib/security-editorial-20261201';
import SecurityArticle, { securityArticleMetadata } from '@/components/editorial/SecurityArticle';

export const metadata = securityArticleMetadata(SESSION_REVOCATION_GUIDE);

export default function SessionRevocationGuidePage() {
  return <SecurityArticle article={SESSION_REVOCATION_GUIDE} related={COLLEGE_BOARD_NEWS} />;
}
