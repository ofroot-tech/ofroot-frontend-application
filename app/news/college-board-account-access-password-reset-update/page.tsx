import { COLLEGE_BOARD_NEWS, SESSION_REVOCATION_GUIDE } from '@/app/lib/security-editorial-20261201';
import SecurityArticle, { securityArticleMetadata } from '@/components/editorial/SecurityArticle';

export const metadata = securityArticleMetadata(COLLEGE_BOARD_NEWS);

export default function CollegeBoardNewsPage() {
  return <SecurityArticle article={COLLEGE_BOARD_NEWS} related={SESSION_REVOCATION_GUIDE} />;
}
