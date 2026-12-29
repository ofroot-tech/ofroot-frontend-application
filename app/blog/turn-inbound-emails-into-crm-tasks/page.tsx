import SecurityArticle, { securityArticleMetadata } from '@/components/editorial/SecurityArticle';
import { INBOUND_EMAIL_GUIDE } from '@/app/lib/signal-weekly-20261126';

export const metadata = securityArticleMetadata(INBOUND_EMAIL_GUIDE);
export default function Page() { return <SecurityArticle article={INBOUND_EMAIL_GUIDE} related={{
  "title": "Which manual task is worth automating? Work through one quote inbox.",
  "href": "/blog/find-expensive-manual-work-before-automating"
}} relatedHeading="Choose the work worth automating." service={{ href: "/services/workflow-automation", label: "Explore workflow automation", prompt: "Have a recurring workflow worth improving?" }} />; }
