import SecurityArticle, { securityArticleMetadata } from '@/components/editorial/SecurityArticle';
import { SKILL_EXECUTION_GUIDE, AGENT_SKILLS_NEWS } from '@/app/lib/security-editorial-20261222';

export const metadata = securityArticleMetadata(SKILL_EXECUTION_GUIDE);
export default function Page() { return <SecurityArticle article={SKILL_EXECUTION_GUIDE} related={AGENT_SKILLS_NEWS} />; }
