import { AGENT_SKILLS_NEWS, SKILL_EXECUTION_GUIDE } from '@/app/lib/security-editorial-20261222';
import SecurityArticle, { securityArticleMetadata } from '@/components/editorial/SecurityArticle';

export const metadata = securityArticleMetadata(AGENT_SKILLS_NEWS);

export default function AgentSkillsNewsPage() {
  return <SecurityArticle article={AGENT_SKILLS_NEWS} related={SKILL_EXECUTION_GUIDE} />;
}
