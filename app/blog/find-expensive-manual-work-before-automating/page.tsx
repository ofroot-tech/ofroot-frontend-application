import ArticleSignalLink from '@/components/editorial/ArticleSignalLink';
import publicStyles from '@/components/growth/PublicPage.module.css';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import JsonLd from '@/components/seo/JsonLd';
import { TrackedLink, TrackedPageView } from '@/components/growth/Analytics';
import { CANONICAL_SITE_URL, SITE } from '@/app/config/site';
import { AI_PROCESS_EXAMPLE, AI_PROCESS_GUIDE } from '@/app/lib/ai-process-guide';

export const metadata: Metadata = {
  title: AI_PROCESS_GUIDE.title,
  description: AI_PROCESS_GUIDE.description,
  alternates: { canonical: AI_PROCESS_GUIDE.href },
  openGraph: { title: AI_PROCESS_GUIDE.title, description: AI_PROCESS_GUIDE.description, url: `${CANONICAL_SITE_URL}${AI_PROCESS_GUIDE.href}`, type: 'article', publishedTime: `${AI_PROCESS_GUIDE.publishedAt}T08:00:00-05:00`, authors: ['OfRoot Technology'], images: [{ url: `${CANONICAL_SITE_URL}/og.jpg`, width: 1200, height: 630, alt: AI_PROCESS_GUIDE.title }] },
  twitter: { card: 'summary_large_image', title: AI_PROCESS_GUIDE.title, description: AI_PROCESS_GUIDE.description, images: [`${CANONICAL_SITE_URL}/og.jpg`] },
};

const faqs = [
  { question: 'Does this need AI?', answer: 'Not if the request already arrives as structured fields. Start with a form, field mapping and routing rules. Consider AI for free-text extraction only if the review time and error rate justify it.' },
  { question: 'What if our handling times are guesses?', answer: 'Time a representative sample before approving the build. Include incomplete requests and corrections. Keep estimates separate from measured results.' },
  { question: 'Do freed hours count as savings?', answer: 'They count as capacity you can use elsewhere. They are cash savings only when a real expense falls. Do not count the same hours as both reduced payroll and extra sales capacity.' },
] as const;

export default function AiProcessGuidePage() {
  const article = { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: AI_PROCESS_GUIDE.title, description: AI_PROCESS_GUIDE.description, datePublished: AI_PROCESS_GUIDE.publishedAt, dateModified: AI_PROCESS_GUIDE.publishedAt, author: { '@type': 'Organization', name: 'OfRoot Technology', url: SITE.url }, publisher: { '@type': 'Organization', name: SITE.name, url: SITE.url, logo: SITE.logo }, mainEntityOfPage: `${CANONICAL_SITE_URL}${AI_PROCESS_GUIDE.href}` };
  const breadcrumb = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: CANONICAL_SITE_URL }, { '@type': 'ListItem', position: 2, name: 'Blog', item: `${CANONICAL_SITE_URL}/blog` }, { '@type': 'ListItem', position: 3, name: AI_PROCESS_GUIDE.title, item: `${CANONICAL_SITE_URL}${AI_PROCESS_GUIDE.href}` }] };
  const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((item) => ({ '@type': 'Question', name: item.question, acceptedAnswer: { '@type': 'Answer', text: item.answer } })) };
  const primary = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-[2px] bg-[#574064] px-6 py-3 font-medium text-[#faf9fc] shadow-[0_12px_30px_rgba(255,183,143,.2)] transition hover:-translate-y-0.5 hover:bg-[#6d4c70] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#37FFE0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071225] motion-reduce:transform-none';

  return (
    <main id="main-content" className={`${publicStyles.page} ${publicStyles.legacy} bg-[var(--reading-paper)] text-[var(--reading-ink)]`}>
      <JsonLd data={[article, breadcrumb, faqSchema]} />
      <TrackedPageView event="ai_process_article_viewed" label={AI_PROCESS_GUIDE.slug} />
      <article>
        <header className="relative isolate overflow-hidden bg-[var(--reading-panel)] px-6 py-16 text-[var(--reading-ink)] sm:px-8 sm:py-24">
          <div className="absolute inset-0 -z-10 opacity-70 [background:radial-gradient(circle_at_82%_16%,rgba(180,160,239,.14),transparent_34%),radial-gradient(circle_at_12%_88%,rgba(255,183,143,.16),transparent_30%)]" />
          <div className="mx-auto max-w-5xl"><nav aria-label="Breadcrumb" className="mb-10 text-sm text-[var(--reading-muted)]"><Link href="/" className="hover:text-[var(--reading-ink)]">Home</Link><span aria-hidden="true"> / </span><Link href="/blog" className="hover:text-[var(--reading-ink)]">Blog</Link><span aria-hidden="true"> / </span><span className="text-[var(--reading-ink)]">AI Process</span></nav><p className="mb-5 text-sm font-bold uppercase tracking-[.2em] text-[var(--reading-link)]">{AI_PROCESS_GUIDE.eyebrow}</p><h1 className="max-w-5xl text-balance text-5xl font-medium leading-[.98] text-[var(--reading-ink)] sm:text-7xl">{AI_PROCESS_GUIDE.title}</h1><p className="mx-0 mt-7 max-w-3xl text-lg text-[var(--reading-ink)] sm:text-xl">{AI_PROCESS_GUIDE.description}</p><div className="mt-8 flex flex-wrap gap-4 text-sm text-[var(--reading-muted)]"><span>By OfRoot Technology</span><span>{AI_PROCESS_GUIDE.displayDate}</span><span>{AI_PROCESS_GUIDE.readingTime}</span></div></div>
        </header>

        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 sm:px-8 lg:grid-cols-[220px_1fr] lg:py-20">
          <aside><nav aria-label="Table of contents" className="sticky top-24 rounded-[2px] border border-[var(--reading-line)] bg-[var(--reading-panel)] p-5"><p className="mb-3 font-bold">On this page</p><ol className="space-y-2 text-sm text-[var(--reading-muted)]"><li><a href="#direct-answer" className="hover:text-[var(--reading-link)]">Direct answer</a></li><li><a href="#map" className="hover:text-[var(--reading-link)]">Map the work</a></li><li><a href="#cost" className="hover:text-[var(--reading-link)]">Work through the numbers</a></li><li><a href="#score" className="hover:text-[var(--reading-link)]">Check the assumptions</a></li><li><a href="#build" className="hover:text-[var(--reading-link)]">Choose a safe build</a></li><li><a href="#measure" className="hover:text-[var(--reading-link)]">Measure the result</a></li><li><a href="#faq" className="hover:text-[var(--reading-link)]">FAQ</a></li></ol></nav></aside>
          <div className="max-w-3xl">
            <section id="direct-answer" className="scroll-mt-24 rounded-[2px] border border-[var(--reading-line)] bg-[var(--reading-raised)] p-7 sm:p-9">
              <h2 className="text-2xl font-medium">Start with work you can count.</h2>
              <p className="mt-5 text-lg">Choose a recurring task whose volume, handling time and mistakes you can measure. Calculate what would remain after automation, including review and maintenance. Build only if that smaller bill justifies the change.</p>
            </section>

            <section id="map" className="scroll-mt-24 border-b border-[var(--reading-line)] py-12">
              <h2 className="text-3xl font-medium">Follow one request from arrival to assignment.</h2>
              <p className="mt-5">In the fictional quote inbox below, the useful unit is one request. Record when it arrives, who copies it, how the owner is chosen and what happens when the service or postcode is missing. Time the copying, corrections and review separately.</p>
              <p className="mt-5">A monthly report that takes one hour at $40 an hour has a $40 labor ceiling. The quote inbox uses 24 hours. Compare those amounts before choosing the project that sounds more impressive. Neither estimate includes unmeasured lost sales.</p>
            </section>

            <section id="cost" className="scroll-mt-24 border-b border-[var(--reading-line)] py-12">
              <div id={AI_PROCESS_EXAMPLE.id} className="scroll-mt-24">
                <h2 className="text-3xl font-medium">{AI_PROCESS_EXAMPLE.title}</h2>
                {AI_PROCESS_EXAMPLE.paragraphs.map(paragraph => <p key={paragraph} className="mt-5">{paragraph}</p>)}
                <ul className="mt-6 list-disc space-y-3 pl-5">{AI_PROCESS_EXAMPLE.points.map(point => <li key={point}>{point}</li>)}</ul>
              </div>
            </section>

            <section id="score" className="scroll-mt-24 border-b border-[var(--reading-line)] py-12">
              <h2 className="text-3xl font-medium">Check what could erase the benefit.</h2>
              <p className="mt-5">If review takes four minutes instead of two, it costs $640 a month. With the same $200 in tools and maintenance, the benefit falls to $120 a month and the modeled payback grows to about 15 months. That is a different buying decision.</p>
              <p className="mt-5">Sample real handling time before approving the build. If the request volume varies, calculate a quiet month as well as a busy one. Ask the person who will review the drafts whether the proposed process removes work or moves it into another queue.</p>
            </section>

            <section id="build" className="scroll-mt-24 border-b border-[var(--reading-line)] py-12">
              <h2 className="text-3xl font-medium">Automate the copying before the judgment.</h2>
              <p className="mt-5">Start with one form and one draft CRM record. Map known fields and route by an agreed rule. Leave missing service details or postcodes with the reviewer. Do not let an incomplete request become a quote or a customer promise.</p>
              <p className="mt-5">Give each request a stable identity so repeated deliveries find the same draft. Check the destination’s duplicate controls before enabling retries. Keep the inbox usable if the connection fails, and give one person responsibility for unresolved drafts.</p>
              <p className="mt-5">Structured fields usually need ordinary integration code. Free-text extraction may benefit from AI, but only if checking its output costs less than entering the fields yourself.</p>
            </section>

            <section id="measure" className="scroll-mt-24 border-b border-[var(--reading-line)] py-12">
              <h2 className="text-3xl font-medium">Compare the next month with the same baseline.</h2>
              <p className="mt-5">For the same kinds of requests, measure volume, review minutes, corrections, duplicate records and unresolved drafts. Include time spent repairing the connection and the actual tool bill. If requests became easier or volume fell, do not attribute that change to automation.</p>
              <p className="mt-5">Use the result to replace the two-minute assumption. If the benefit disappears, repair the workflow or keep it manual before expanding. An <Link href="/ai-process" className="font-bold text-[var(--reading-link)] underline">AI Process Audit</Link> can help establish that baseline and choose the first change.</p>
            </section>

            <ArticleSignalLink sourcePath={AI_PROCESS_GUIDE.href} />

            <section id="faq" className="scroll-mt-24 py-12"><h2 className="text-3xl font-medium sm:text-4xl">Frequently asked questions</h2><div className="mt-7 space-y-4">{faqs.map((item) => <details key={item.question} className="rounded-[2px] border border-[var(--reading-line)] bg-[var(--reading-panel)] p-5"><summary className="cursor-pointer font-medium">{item.question}</summary><p className="mx-0 mt-3 text-[var(--reading-muted)]">{item.answer}</p></details>)}</div></section>

            <section className="rounded-[2px] bg-[var(--reading-panel)] p-7 text-[var(--reading-ink)] sm:p-9"><p className="text-sm font-bold uppercase tracking-[.15em] text-[var(--reading-link)]">Review one workflow</p><h2 className="mt-4 text-balance text-3xl font-medium text-[var(--reading-ink)]">Find the process worth changing first.</h2><p className="mx-0 mt-4 text-[var(--reading-muted)]">Bring one recurring task, its monthly volume and a rough handling time. We can help check the cost assumptions and decide whether a small automation is worth building.</p><div className="mt-7 flex flex-col gap-3 sm:flex-row"><TrackedLink href="/book?focus=ai-process-audit&source=ai-process-article" source="ai-process-article:final" event="ai_process_article_cta_clicked" className={primary}>Book an AI Process Audit<ArrowRight className="h-4 w-4" /></TrackedLink><Link href="/ai-process" className="inline-flex min-h-12 items-center justify-center rounded-[2px] border border-[var(--reading-line)] px-6 py-3 font-bold text-[var(--reading-ink)] hover:bg-[var(--reading-panel)]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#37FFE0]">See the full process</Link></div></section>
          </div>
        </div>
      </article>
    </main>
  );
}
