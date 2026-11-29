import { AI_PROCESS_EXAMPLE, AI_PROCESS_GUIDE } from './ai-process-guide';
import { insights } from './insights-content';
import { SECURITY_GUIDE } from './application-security-content';
import { ACCOUNT_RECOVERY_GUIDE } from './security-editorial-20261118';
import { THIRD_PARTY_SCRIPT_GUIDE } from './security-editorial-20261119';
import { BUILD_SYSTEM_RETIREMENT_GUIDE } from './security-editorial-20261122';
import { SETUP_ROUTE_GUIDE } from './security-editorial-20261125';
import { DOCUMENT_ACCESS_GUIDE } from './security-editorial-20261127';
import type { PilotArticle } from './signal-pilot';
import { INBOUND_EMAIL_EXAMPLE, INBOUND_EMAIL_GUIDE } from './signal-weekly-20261126';

type ArticleExample = { title: string; paragraphs: string[]; points: string[] };

/** Reuse the guide's worked example, so a Signal cannot invent a separate result. */
export function ofrootArticleExample(article: PilotArticle): ArticleExample | undefined {
  if (article.sourcePath === AI_PROCESS_GUIDE.href) return AI_PROCESS_EXAMPLE;
  if (article.sourcePath === INBOUND_EMAIL_GUIDE.href) return INBOUND_EMAIL_EXAMPLE;
  const guide = [SECURITY_GUIDE, ACCOUNT_RECOVERY_GUIDE, THIRD_PARTY_SCRIPT_GUIDE,
    BUILD_SYSTEM_RETIREMENT_GUIDE, SETUP_ROUTE_GUIDE, DOCUMENT_ACCESS_GUIDE]
    .find(item => item.href === article.sourcePath);
  const section = guide?.sections.find(item => item.id === 'worked-example');
  if (section) return { title: section.title, paragraphs: section.paragraphs, points: section.points ?? [] };
  const insight = insights.find(item => `/insights/${item.slug}` === article.sourcePath);
  const example = insight?.outline.find(item => item.id === 'worked-example');
  if (example) return { title: example.title, paragraphs: example.body ?? [], points: example.points };
}

/** Narrated title/summary text stays stable. Written detail comes from the guide. */
export function ofrootArticleTakeaways(article: PilotArticle): string[] {
  if (article.sourcePath === INBOUND_EMAIL_GUIDE.href) return INBOUND_EMAIL_GUIDE.steps.map(step => step.takeaway);
  return ofrootArticleExample(article)?.points ?? [];
}
