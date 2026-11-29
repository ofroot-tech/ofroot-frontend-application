import { MYCOLORADO_NEWS, DOCUMENT_ACCESS_GUIDE } from '@/app/lib/security-editorial-20261127';
import SecurityArticle, { securityArticleMetadata } from '@/components/editorial/SecurityArticle';

export const metadata = securityArticleMetadata(DOCUMENT_ACCESS_GUIDE);

export default function DocumentAccessGuidePage() {
  return <SecurityArticle article={DOCUMENT_ACCESS_GUIDE} related={MYCOLORADO_NEWS} />;
}
