import pausedRecordings from '@/content/signal-paused-audio.json';
import { SECURITY_EDITORIAL_GUIDES } from '@/app/lib/security-editorial';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import manifest from '@/content/signal-pilot.json';
import { checkedPilot, playableAudio } from '@/app/lib/signal-pilot';
import { AI_PROCESS_GUIDE } from '@/app/lib/ai-process-guide';
import { insights } from '@/app/lib/insights-content';
import { INBOUND_EMAIL_GUIDE } from '@/app/lib/signal-weekly-20261126';
import { AI_REQUEST_BUDGET_GUIDE } from '@/app/lib/signal-weekly-20261210';

test('every published recording matches its current transcript and verified asset', () => {
  for (const article of [...checkedPilot(manifest.articles), ...checkedPilot(pausedRecordings.articles)]) {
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
  const guides = [
    { sourcePath:AI_PROCESS_GUIDE.href, title:AI_PROCESS_GUIDE.title, summary:AI_PROCESS_GUIDE.summary, publishedAt:AI_PROCESS_GUIDE.publishedAt },
    ...[...SECURITY_EDITORIAL_GUIDES, INBOUND_EMAIL_GUIDE, AI_REQUEST_BUDGET_GUIDE].map(article => ({ sourcePath:article.href, title:article.title, summary:article.summary, publishedAt:article.publishedAt })),
    ...insights.map(item => ({ sourcePath:`/insights/${item.slug}`, title:item.title, summary:item.directAnswer, publishedAt:item.published ?? '2026-07-22' })),
  ];
  if (articles.length < 30) {
    const staticBlogRoutes = readdirSync(path.join(process.cwd(), 'app/blog'), { withFileTypes:true })
      .filter(entry => entry.isDirectory() && !entry.name.startsWith('[') && existsSync(path.join(process.cwd(), 'app/blog', entry.name, 'page.tsx')))
      .map(entry => `/blog/${entry.name}`);
    expect(staticBlogRoutes.filter(route => !guides.some(guide => guide.sourcePath === route))).toEqual([]);
    expect(guides.filter(guide => guide.sourcePath.startsWith('/blog/') && !staticBlogRoutes.includes(guide.sourcePath)).map(guide => guide.sourcePath)).toEqual([]);
  }
  for (const article of articles) {
    const guide = guides.find(item => item.sourcePath === article.sourcePath);
    expect(guide).toBeDefined();
    if (guide) expect({ title:article.title, summary:article.summary, publishedAt:article.publishedAt }).toEqual({ title:guide.title, summary:guide.summary, publishedAt:guide.publishedAt });
  }
});

test('paused narration cannot be played as the revised copy', () => {
  expect(pausedRecordings.articles).toHaveLength(11);
  for (const recorded of checkedPilot(pausedRecordings.articles)) {
    const current = checkedPilot(manifest.articles).find(article => article.slug === recorded.slug);
    expect(current).toBeDefined();
    expect(current).not.toHaveProperty('audio');
    expect(playableAudio(current!)).toBeFalsy();
    expect(recorded.title + recorded.summary).not.toBe(current!.title + current!.summary);
    expect(playableAudio(recorded)).toBeTruthy();
  }
});
