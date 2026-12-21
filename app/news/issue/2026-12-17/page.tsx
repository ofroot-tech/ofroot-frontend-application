import type { Metadata } from 'next';
import Link from 'next/link';
import { CANONICAL_SITE_URL } from '@/app/config/site';
import { authoredArticleSchema } from '@/app/lib/reading-schema';
import { SIGNAL_DECEMBER_10 } from '@/app/lib/signal-weekly-20261210';
import { SIGNAL_DECEMBER_17 as issue } from '@/app/lib/signal-weekly-20261217';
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

export default function SignalDecember17IssuePage() {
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
          <p className={styles.date}>OfRoot Technology Editorial Team · {issue.dateLabel} issue · Published <time dateTime={issue.publishedAt}>{issue.publishedDateLabel}</time></p>
          <h1>{issue.title}</h1>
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
          <h2 id="from-ofroot">{issue.guide.title}</h2>
          <p>{issue.guide.summary}</p>
          <Link href={issue.guide.link.href} className={styles.link}>{issue.guide.link.label} →</Link>
        </section>
        <footer className={styles.cta}>
          <Link href={SIGNAL_DECEMBER_10.href} className={styles.link}>← December 10 issue</Link>
        </footer>
      </article>
    </main>
  );
}
