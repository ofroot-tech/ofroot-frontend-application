import type { Metadata } from 'next';
import Link from 'next/link';
import { CANONICAL_SITE_URL } from '@/app/config/site';
import { authoredArticleSchema } from '@/app/lib/reading-schema';
import { AI_REQUEST_BUDGET_GUIDE as guide, SIGNAL_DECEMBER_10 } from '@/app/lib/signal-weekly-20261210';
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

export default function AiRequestBudgetGuidePage() {
  const schema = authoredArticleSchema({
    type: 'BlogPosting',
    path: guide.href,
    title: guide.title,
    description: guide.description,
    publishedAt: guide.publishedAt,
    section: 'Workflow automation',
    parent: { name: 'OfRoot blog', path: '/blog' },
    sources: [],
  });

  return (
    <main id="main-content" className={styles.page}>
      <JsonLd data={schema} />
      <article className={styles.article}>
        <nav aria-label="Breadcrumb"><Link href="/blog" className={styles.link}>← OfRoot blog</Link></nav>
        <header>
          <p className={styles.date}>OfRoot Technology Editorial Team · <time dateTime={guide.publishedAt}>{SIGNAL_DECEMBER_10.dateLabel}</time></p>
          <h1>{guide.title}</h1>
          <p className={styles.intro}>Two AI requests can each see 20 cents left and decide that 15 cents fits. If both start before either charge lands, the budget goes over by 10 cents. Put the money on hold before you send each request.</p>
        </header>
        <section aria-labelledby="reserve-before-dispatch">
          <h2 id="reserve-before-dispatch">Reserve the cost before you send the request</h2>
          <ol className="space-y-4">
            <li><strong>Estimate a ceiling.</strong> Use the input size, an output limit and the provider’s rates. Include extra billed calls if the workflow makes them. Keep the budget and estimates in integer units, such as cents.</li>
            <li><strong>Check and reserve together.</strong> Add completed charges and outstanding reservations, then check whether the new request fits. Write the reservation in the same database transaction so a second worker sees the money is on hold. Reuse the same request ID across retries so repeating the budget check creates at most one reservation.</li>
            <li><strong>Settle when the charge arrives.</strong> Record the actual cost once and release the hold in the same transaction. If a request times out, reconcile it with the provider before releasing the hold or retrying the call.</li>
          </ol>
        </section>
        <section aria-labelledby="local-budget-test">
          <h2 id="local-budget-test">What happened in our local test</h2>
          <p>We used Python and a temporary SQLite database with a $5 budget and $4.80 already spent. Two workers tried at the same time to start requests with a maximum cost of 15 cents each. Counting finished charges let both through and brought simulated spending to $5.10. Checking and reserving in one transaction let one through and blocked the other.</p>
          <p>The accepted request cost 9 cents in the simulation, freeing 6 cents from the hold. Replaying the reservation and settlement added no extra charges. A later 10-cent request fit, bringing the total to $4.99.</p>
          <p>To reproduce it, start with 480 cents spent out of 500 and make both workers read that balance before either writes. Then repeat with the check and reservation in one transaction. Our test used simulated charges. Before relying on this setup with a real provider, compare the settled amounts with its usage records and try a timeout where the provider may have finished the request.</p>
        </section>
        <ArticleSignalLink sourcePath={guide.href} />
        <Link href={SIGNAL_DECEMBER_10.href} className={styles.link}>Read the December 10 Signal issue →</Link>
      </article>
    </main>
  );
}
