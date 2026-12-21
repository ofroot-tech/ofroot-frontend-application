import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CANONICAL_SITE_URL } from '@/app/config/site';
import { authoredArticleSchema } from '@/app/lib/reading-schema';
import { getSignalIssue, signalIssueDateLabel, signalIssues } from '@/app/lib/signal-issues';
import styles from '@/components/editorial/Reading.module.css';
import JsonLd from '@/components/seo/JsonLd';
import SubscribeCTA from '../../subscriptions/SubscribeCTA';

type Props = { params: Promise<{ date: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return signalIssues.map(({ date }) => ({ date }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const issue = getSignalIssue((await params).date);
  if (!issue) notFound();
  const title = `${issue.title} | Signal, ${signalIssueDateLabel(issue.date)}`;
  return {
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
}

export default async function SignalIssuePage({ params }: Props) {
  const issue = getSignalIssue((await params).date);
  if (!issue) notFound();
  const previous = signalIssues[signalIssues.indexOf(issue) + 1];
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
          <p className={styles.date}>
            OfRoot Technology Editorial Team · {issue.date !== issue.publishedAt && `${signalIssueDateLabel(issue.date)} issue · Published `}
            <time dateTime={issue.publishedAt}>{signalIssueDateLabel(issue.publishedAt)}</time>
          </p>
          <h1>{issue.title}</h1>
          {issue.intro && <p className={styles.intro}>{issue.intro}</p>}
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
        <SubscribeCTA compact issueDate={issue.date} heading="Get the next Signal in your inbox" />
        {previous && (
          <footer className={styles.cta}>
            <Link href={previous.href} className={styles.link}>← Previous issue · {signalIssueDateLabel(previous.date)}</Link>
          </footer>
        )}
      </article>
    </main>
  );
}
