import SecurityArticle, { securityArticleMetadata } from '@/components/editorial/SecurityArticle';
import { AI_PROCESS_GUIDE } from '@/app/lib/ai-process-guide';

export const metadata = securityArticleMetadata(AI_PROCESS_GUIDE);
export default function Page() { return <SecurityArticle article={AI_PROCESS_GUIDE} related={{
  "title": "How to turn inbound emails into CRM tasks with an approval step",
  "href": "/blog/turn-inbound-emails-into-crm-tasks"
}} relatedHeading="Continue with one inbox workflow." service={{ href: "/services/workflow-automation", label: "Explore workflow automation", prompt: "Have a recurring workflow worth improving?" }} />; }
