import type { Metadata } from 'next';
import { Suspense } from 'react';
import { formatNewsTitle } from '@/app/lib/news/display-title';
import { getNewsSnapshot } from '@/app/lib/news';
import { getBriefAvailability, getBriefSummaries } from '@/app/lib/signal-briefs';
import { selectHighlights } from '@/app/lib/news/editorial';
import Newsroom from './Newsroom';
import styles from './news.module.css';
import JsonLd from '@/components/seo/JsonLd';
import { readingCollection } from '@/app/lib/reading-schema';
import { SECURITY_EDITORIAL_NEWS } from '@/app/lib/security-editorial';
import { signalIssueDateLabel, signalIssues } from '@/app/lib/signal-issues';

export const metadata: Metadata = {
  title: 'Signal — Technology News',
  description: 'A source-linked view of AI, integrations, healthcare startups, technology policy, and cybersecurity. Discover the latest, then read it at the source.',
  alternates: { canonical: '/news' },
};
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

async function NewsContent() {
  const snapshot = await getNewsSnapshot();
  // Prepare only a bounded selection; the rest uses one cached-status read.
  // A source reference must never advertise a brief that has not been retrieved.
  const candidates = [...selectHighlights(snapshot.articles, snapshot.sources, Date.parse(snapshot.checkedAt)), ...snapshot.articles];
  const briefSummaries = await getBriefSummaries(candidates.filter((article, index) => candidates.findIndex(item => item.id === article.id) === index), 3);
  const briefAvailability = await getBriefAvailability(snapshot.articles);
  const latestIssue = signalIssues[0];
  const collection = [
    ...signalIssues.map(issue => ({ title: issue.title, path: issue.href })),
    ...SECURITY_EDITORIAL_NEWS.map(article => ({ title: article.title, path: article.href })),
    ...snapshot.articles.map(article => ({ title: formatNewsTitle(article), path: article.url })),
  ];
  return <>
    <JsonLd data={readingCollection('/news', 'Signal — Technology News', collection)} />
    <Newsroom
      initialSnapshot={{ ...snapshot, briefAvailability, briefSummaries }}
      latestIssue={{ href: latestIssue.href, dateLabel: signalIssueDateLabel(latestIssue.date) }}
    />
  </>;
}

export default function NewsPage() {
  return <Suspense fallback={<main id="main-content" className={styles.loading}><span className={styles.eyebrow}>OFROOT / SIGNAL</span><h1>Finding the latest signals.</h1><p>Checking the original sources…</p></main>}><NewsContent /></Suspense>;
}
