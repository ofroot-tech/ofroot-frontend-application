import type { Metadata } from 'next';
import Link from 'next/link';
import { CANONICAL_SITE_URL } from '@/app/config/site';
import { authoredArticleSchema } from '@/app/lib/reading-schema';
import { SIGNAL_NOVEMBER_26 } from '@/app/lib/signal-weekly-20261126';
import { AI_REQUEST_BUDGET_GUIDE, SIGNAL_DECEMBER_10 as issue } from '@/app/lib/signal-weekly-20261210';
import styles from '@/components/editorial/Reading.module.css';
import JsonLd from '@/components/seo/JsonLd';

const title = `${issue.title} | Signal, ${issue.dateLabel}`;
export const metadata: Metadata = {
  title,
  description: issue.description,
  alternates: { canonical: issue.href },
  openGraph: {
    type: 'article',
    title,
    description: issue.description,
    url: CANONICAL_SITE_URL + issue.href,
    publishedTime: issue.publishedAt,
  },
};

export default function SignalDecember10IssuePage() {
  const schema = authoredArticleSchema({
    type: 'NewsArticle',
    path: issue.href,
    title: issue.title,
    description: issue.description,
    publishedAt: issue.publishedAt,
    section: 'Technology news',
    parent: { name: 'Signal', path: '/news' },
    sources: issue.notes.flatMap(note => note.sources),
  });

  return (
    <main id="main-content" className={styles.page}>
      <JsonLd data={schema} />
      <article className={styles.article}>
        <nav aria-label="Breadcrumb"><Link href="/news" className={styles.link}>← Signal</Link></nav>
        <header>
          <p className={styles.date}>OfRoot Technology Editorial Team · <time dateTime={issue.publishedAt}>{issue.dateLabel}</time></p>
          <h1>{issue.title}</h1>
          <p className={styles.intro}>{issue.intro}</p>
        </header>
        {issue.notes.map(note => (
          <section key={note.id} aria-labelledby={note.id}>
            <h2 id={note.id}>{note.title}</h2>
            <p>{note.summary}</p>
            <div className="flex flex-wrap gap-x-5">
              {note.sources.map(source => (
                <a key={source.href} className={styles.link} href={source.href}>{source.label}</a>
              ))}
            </div>
          </section>
        ))}
        <section aria-labelledby="from-ofroot">
          <h2 id="from-ofroot">{AI_REQUEST_BUDGET_GUIDE.title}</h2>
          <p>{AI_REQUEST_BUDGET_GUIDE.summary}</p>
          <Link href={AI_REQUEST_BUDGET_GUIDE.href} className={styles.link}>Read the OfRoot guide →</Link>
        </section>
        <footer className={styles.cta}>
          <Link href={SIGNAL_NOVEMBER_26.href} className={styles.link}>← November 26 issue</Link>
        </footer>
      </article>
    </main>
  );
}
