import SecurityArticle, { securityArticleMetadata } from '@/components/editorial/SecurityArticle';
import { AGENT_SKILLS_NEWS, SKILL_EXECUTION_GUIDE } from '@/app/lib/security-editorial-20261222';

export const metadata = securityArticleMetadata(AGENT_SKILLS_NEWS);
export default function Page() { return <SecurityArticle article={AGENT_SKILLS_NEWS} related={SKILL_EXECUTION_GUIDE} />; }
