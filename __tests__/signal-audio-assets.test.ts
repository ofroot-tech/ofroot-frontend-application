import { APPLICATION_CREDENTIAL_INVENTORY_GUIDE } from '@/app/lib/security-editorial-20261224';
import { CREDENTIAL_REPLACEMENT_GUIDE } from '@/app/lib/security-editorial-20261130';
import { SUPPORT_RECOVERY_GUIDE } from '@/app/lib/security-editorial-20261215';
import { CI_SIGNING_GUIDE } from '@/app/lib/security-editorial-20261217';
import { PORTAL_EXPORT_GUIDE } from '@/app/lib/security-editorial-20261221';
import { SKILL_EXECUTION_GUIDE } from '@/app/lib/security-editorial-20261222';
import { WORKSPACE_INVITATION_GUIDE } from '@/app/lib/security-editorial-20261207';
import { SESSION_REVOCATION_GUIDE } from '@/app/lib/security-editorial-20261201';
import { DOCUMENT_ACCESS_GUIDE } from '@/app/lib/security-editorial-20261127';
import { SETUP_ROUTE_GUIDE } from '@/app/lib/security-editorial-20261125';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import manifest from '@/content/signal-pilot.json';
import { checkedPilot, playableAudio } from '@/app/lib/signal-pilot';
import { AI_PROCESS_GUIDE } from '@/app/lib/ai-process-guide';
import { insights } from '@/app/lib/insights-content';
import { SECURITY_GUIDE } from '@/app/lib/application-security-content';
import { ACCOUNT_RECOVERY_GUIDE } from '@/app/lib/security-editorial-20261118';
import { THIRD_PARTY_SCRIPT_GUIDE } from '@/app/lib/security-editorial-20261119';
import { BUILD_SYSTEM_RETIREMENT_GUIDE } from '@/app/lib/security-editorial-20261122';
import { INBOUND_EMAIL_GUIDE } from '@/app/lib/signal-weekly-20261126';
import { AI_REQUEST_BUDGET_GUIDE } from '@/app/lib/signal-weekly-20261210';

test('every published recording matches its current transcript and verified asset', () => {
  for (const article of checkedPilot(manifest.articles)) {
    // Text summaries are useful without narration. Existing published audio
    // still has to match its transcript and bytes exactly.
    if (!article.audio) continue;
    const audio = playableAudio(article);
    expect(audio).not.toBeNull();
    if (!audio) throw new Error(`Prepare and verify the audio for ${article.slug} before publishing.`);
    const bytes = readFileSync(path.join(process.cwd(), 'public', audio.path));
    expect(bytes.length).toBeGreaterThan(1_000);
    expect(createHash('sha256').update(bytes).digest('hex')).toBe(audio.sha256);
  }
});

test('the publishing list covers published guides and keeps their short versions current', () => {
  const articles = checkedPilot(manifest.articles);
  const draftGuides = [APPLICATION_CREDENTIAL_INVENTORY_GUIDE, SUPPORT_RECOVERY_GUIDE, CI_SIGNING_GUIDE, PORTAL_EXPORT_GUIDE, SKILL_EXECUTION_GUIDE];
  for (const draft of draftGuides) {
    expect(draft.status).toBe('draft');
    expect(draft).not.toHaveProperty('publishedAt');
    expect(draft).not.toHaveProperty('modifiedAt');
    expect(articles.some(article => article.sourcePath === draft.href)).toBe(false);
  }
  const guides = [
    { sourcePath:AI_PROCESS_GUIDE.href, title:AI_PROCESS_GUIDE.title, summary:AI_PROCESS_GUIDE.description, publishedAt:AI_PROCESS_GUIDE.publishedAt },
    ...[SECURITY_GUIDE, ACCOUNT_RECOVERY_GUIDE, THIRD_PARTY_SCRIPT_GUIDE, BUILD_SYSTEM_RETIREMENT_GUIDE, SETUP_ROUTE_GUIDE, DOCUMENT_ACCESS_GUIDE, INBOUND_EMAIL_GUIDE, CREDENTIAL_REPLACEMENT_GUIDE, SESSION_REVOCATION_GUIDE, WORKSPACE_INVITATION_GUIDE, AI_REQUEST_BUDGET_GUIDE].map(article => ({ sourcePath:article.href, title:article.title, summary:article.summary, publishedAt:article.publishedAt })),
    ...insights.map(item => ({ sourcePath:`/insights/${item.slug}`, title:item.title, summary:item.directAnswer, publishedAt:item.published ?? '2026-07-22' })),
  ];
  if (articles.length < 30) {
    const staticBlogRoutes = readdirSync(path.join(process.cwd(), 'app/blog'), { withFileTypes:true })
      .filter(entry => entry.isDirectory() && !entry.name.startsWith('[') && existsSync(path.join(process.cwd(), 'app/blog', entry.name, 'page.tsx')))
      .map(entry => `/blog/${entry.name}`);
    expect(staticBlogRoutes.filter(route => !draftGuides.some(draft => draft.href === route) && !articles.some(article => article.sourcePath === route))).toEqual([]);
    expect(guides.filter(guide => !articles.some(article => article.sourcePath === guide.sourcePath))).toEqual([]);
  }
  for (const article of articles) {
    const guide = guides.find(item => item.sourcePath === article.sourcePath);
    if (guide) expect({ title:article.title, summary:article.summary, publishedAt:article.publishedAt }).toEqual({ title:guide.title, summary:guide.summary, publishedAt:guide.publishedAt });
  }
});
