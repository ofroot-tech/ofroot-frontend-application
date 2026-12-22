import { AGENT_SKILLS_NEWS, SKILL_EXECUTION_GUIDE } from '@/app/lib/security-editorial-20261222';
import SecurityArticle, { securityArticleMetadata } from '@/components/editorial/SecurityArticle';

export const metadata = securityArticleMetadata(SKILL_EXECUTION_GUIDE);

export default function SkillExecutionGuidePage() {
  return <SecurityArticle article={SKILL_EXECUTION_GUIDE} related={AGENT_SKILLS_NEWS} />;
}
