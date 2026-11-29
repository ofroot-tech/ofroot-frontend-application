import type { Metadata } from 'next';
import Link from 'next/link';
import { CANONICAL_SITE_URL } from '@/app/config/site';
import { authoredArticleSchema } from '@/app/lib/reading-schema';
import { INBOUND_EMAIL_EXAMPLE, INBOUND_EMAIL_GUIDE as guide, SIGNAL_NOVEMBER_26 } from '@/app/lib/signal-weekly-20261126';
import ArticleSignalLink from '@/components/editorial/ArticleSignalLink';
import styles from '@/components/editorial/Reading.module.css';
import JsonLd from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  title: guide.title,
  description: guide.description,
  alternates: { canonical: guide.href },
  openGraph: {
    type: 'article',
    title: guide.title,
    description: guide.description,
    url: CANONICAL_SITE_URL + guide.href,
    publishedTime: guide.publishedAt,
  },
};

export default function InboundEmailGuidePage() {
  const schema = authoredArticleSchema({
    type: 'BlogPosting',
    path: guide.href,
    title: guide.title,
    description: guide.description,
    publishedAt: guide.publishedAt,
    section: 'Workflow automation',
    parent: { name: 'OfRoot blog', path: '/blog' },
    sources: guide.sources,
  });

  return (
    <main id="main-content" className={styles.page}>
      <JsonLd data={schema} />
      <article className={styles.article}>
        <nav aria-label="Breadcrumb"><Link href="/blog" className={styles.link}>← OfRoot blog</Link></nav>
        <header>
          <p className={styles.date}>OfRoot Technology Editorial Team · <time dateTime={guide.publishedAt}>November 26, 2026</time></p>
          <h1>{guide.title}</h1>
          <p className={styles.intro}>A shared inbox can create extra work when every new message becomes a task in your customer relationship management (CRM) system. A quote request might need an owner and a deadline. A vendor promotion can stay in the inbox. Start with one inbox and give a reviewer a short list of proposed tasks.</p>
        </header>

        <section aria-labelledby="approval-steps">
          <h2 id="approval-steps">Set up the approval step</h2>
          <ol className="space-y-4">
            {guide.steps.map(step => <li key={step.title}><strong>{step.title}</strong> {step.detail}</li>)}
          </ol>
        </section>

        <section id={INBOUND_EMAIL_EXAMPLE.id} aria-labelledby="example-heading">
          <h2 id="example-heading">{INBOUND_EMAIL_EXAMPLE.title}</h2>
          {INBOUND_EMAIL_EXAMPLE.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          <ul>{INBOUND_EMAIL_EXAMPLE.points.map(point => <li key={point}>{point}</li>)}</ul>
        </section>

        <section aria-labelledby="expected-checks">
          <h2 id="expected-checks">What your test account should show</h2>
          <p>These are expected outcomes for the fictional workflow, not results from a live CRM. Use a test mailbox and synthetic messages to check your implementation.</p>
          <table className="!table w-full text-left" aria-labelledby="expected-checks">
            <thead><tr><th scope="col">Action</th><th scope="col">Expected outcome</th></tr></thead>
            <tbody>{guide.checks.map(check => <tr key={check.action}><th scope="row" className="font-medium">{check.action}</th><td>{check.result}</td></tr>)}</tbody>
          </table>
          <p>Before launch, check the CRM’s actual duplicate controls, including their scope and expiry. Simulate a successful remote write followed by a lost response, and run two approvals at the same time. Count duplicate tasks, reviewer minutes and drafts left unresolved. Keep automatic retries off until you can account for uncertain writes.</p>
        </section>

        <section aria-labelledby="sources-heading"><h2 id="sources-heading">Further reading</h2><ul>{guide.sources.map(source => <li key={source.href}><a href={source.href} className={styles.link} target="_blank" rel="noopener noreferrer">{source.label}</a></li>)}</ul><p>AWS explains why request identifiers and atomic writes matter for safe retries. Your CRM’s own API contract determines which guarantees are available.</p></section>

        <ArticleSignalLink sourcePath={guide.href} />
        <Link href={SIGNAL_NOVEMBER_26.href} className={styles.link}>Read the November 26 Signal issue →</Link>
      </article>
    </main>
  );
}
