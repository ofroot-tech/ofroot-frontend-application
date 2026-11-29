import { MYCOLORADO_NEWS, DOCUMENT_ACCESS_GUIDE } from '@/app/lib/security-editorial-20261127';
import SecurityArticle, { securityArticleMetadata } from '@/components/editorial/SecurityArticle';

export const metadata = securityArticleMetadata(MYCOLORADO_NEWS);

export default function MyColoradoNewsPage() {
  return <SecurityArticle article={MYCOLORADO_NEWS} related={DOCUMENT_ACCESS_GUIDE} />;
}
