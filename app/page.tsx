import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { TrackedLink } from '@/components/growth/Analytics';
import HomeHero from '@/components/growth/HomeHero';
import HomeReading from '@/components/editorial/HomeReading';
import JsonLd from '@/components/seo/JsonLd';
import MotionText from '@/components/growth/MotionText';
import styles from '@/components/growth/ApprovedHome.module.css';
import { SITE_URL } from '@/app/lib/growth-content';

const description = 'OfRoot turns AI prototypes, manual workflows and aging applications into software your business can operate. Founder-led AI, integrations, modernization and ongoing engineering.';
const title = 'Production AI, Integrations & Software Modernization';
export const metadata: Metadata = {
  title, description, alternates: { canonical: '/' },
  openGraph: { title: `OFROOT — ${title}`, description, url: SITE_URL, type: 'website', images: [{ url: `${SITE_URL}/opengraph-image`, width: 1200, height: 630, alt: 'OFROOT — From AI prototype to production system.' }] },
  twitter: { card: 'summary_large_image', title: `OFROOT — ${title}`, description, images: [`${SITE_URL}/opengraph-image`] },
};

const services = [
  { tag: 'AI workflow automation', title: <>Put practical AI<br />into daily operations.</>, body: 'Reduce repetitive work with human-reviewed automation built around your operations. Connect approved data and defined actions, with checks for accuracy, operating cost and failures.', label: 'Explore AI workflow automation', href: '/services/private-company-ai' },
  { tag: 'Integrations & internal tools', title: <>Connect the systems<br />your team relies on.</>, body: 'Connect legacy software, APIs, data and dashboards so people can follow the work without copying records between systems.', label: 'Explore integrations and internal tools', href: '/services/automation-systems' },
  { tag: 'Software rescue & modernization', title: <>Get beyond<br />the unfinished demo.</>, body: 'Stabilize AI-generated prototypes and inherited applications. Repair unreliable workflows, add meaningful tests and plan improvements around the work your business needs to keep running.', label: 'Explore software rescue and application modernization', href: '/services/application-modernization' },
  { tag: 'Ongoing engineering partnership', title: <>Keep improving<br />after launch.</>, body: 'Work directly with a senior engineering partner on maintenance, integrations and feature delivery. Agree on priorities, capacity and responsibility as your software evolves.', label: 'Explore ongoing engineering partnerships', href: '/services/engineering-partnership' },
  { tag: 'Improve your website', title: <>Give customers a<br />clear next step.</>, body: 'Build or improve your website so people understand your offer, trust your business, and know how to get in touch.', label: 'Discuss your website', href: '/services/ai-discoverability' },
  { tag: 'Protect your application', title: <>Find security gaps.<br />Get them fixed.</>, body: 'Understand the security risks in your web application or API. Get a review, specialist penetration testing and engineering help to address the findings.', label: 'Explore application security and penetration testing', href: '/services/application-security' },
];
const buyerPaths = [
  { tag: 'For nonprofits and local governments', title: 'Make your website accessible and easier to run.', body: 'Review current barriers, repair priority tasks, or plan a redesign with a CMS your staff can maintain.', href: '/services/website-accessibility-redesign', label: 'Website accessibility & redesign' },
  { tag: 'For home-service companies', title: 'Connect calls, scheduling and the work that follows.', body: 'Find where new inquiries and jobs get stuck between the tools you already use.', href: '/solutions/home-services-automation', label: 'Home-services automation' },
];
const publicExamples = [
  { tag: 'Owned product · public example', title: 'OfRoot Health', body: 'The public site shows an example of presenting health information and visit preparation in plain language. The sample is illustrative, not a patient record or a clinical result.', href: 'https://ofroot.health/', label: 'View the public example', external: true },
  { tag: 'Simulation · fictional data', title: 'Company knowledge assistant', body: 'Try a guided company-knowledge interface with example answers, source citations and workspace boundaries. It is a simulation, not a live AI or a customer system.', href: '/demo/private-ai', label: 'Explore the fictional demo', external: false },
];
const examples = [
  { type: 'Lead handoffs', title: <>Give every new inquiry<br />a clear next step.</>, body: 'Connect an inquiry form to your CRM, assign an owner, and flag anything that needs attention.', steps: ['Inquiry received', 'CRM updated', 'Owner notified'] },
  { type: 'Reporting', title: <>Spend less time<br />rebuilding the same report.</>, body: 'Bring records from different tools into one view, with clear sources and visible discrepancies.', steps: ['Sources connected', 'Records checked', 'Report ready'] },
  { type: 'Company knowledge', title: <>Help your team find<br />the answer and its source.</>, body: 'Set up AI to search approved documents and support a defined task, with access rules and human review where needed.', steps: ['Approved sources', 'Useful answers', 'Human review'] },
];
const questions = [
  { question: 'Do we have to replace the tools we use?', answer: 'We start by reviewing what you already have. Where practical, we connect and improve those tools. Any proposed replacement comes with a clear reason before you commit.' },
  { question: 'Can we start with one problem?', answer: 'Yes. We can scope one priority workflow, website change, or internal tool. We agree on the result and how to check it before the build begins.' },
  { question: 'Do we need an AI project to work with you?', answer: 'No. The right first step may be a better report, a website improvement, or connecting two tools. We recommend AI when it fits a useful task.' },
  { question: 'How is the work priced?', answer: <>Scope, software access, complexity, and support needs shape the price. We agree on the deliverables and cost before implementation. <Link href="/pricing">Review current engagement options →</Link></> },
  { question: 'What happens when I get in touch?', answer: 'Tell us about the workflow, prototype or application and the outcome you need. We review your inquiry, clarify the problem and arrange a conversation when there is a useful fit. Scope, cost and any ongoing support are agreed before implementation.' },
];

export default function HomePage() {
  const schema = { '@context': 'https://schema.org', '@type': 'ProfessionalService', name: 'OfRoot', url: SITE_URL, description, logo: `${SITE_URL}/ofroot-monogram.svg`, serviceType: ['AI workflow automation', 'Software integrations and internal tools', 'Production AI systems', 'Ongoing engineering partnerships', 'Website design and development', 'Software rescue and application modernization', 'Website accessibility audits and redesign', 'Application security reviews and specialist-led penetration testing'], areaServed: 'US' };
  return (
    <main id="main-content" className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <JsonLd data={{ '@context':'https://schema.org', '@type':'WebPage', name:title, url:SITE_URL, hasPart:[{ '@type':'Blog', name:'OfRoot Blog', url:`${SITE_URL}/blog` },{ '@type':'CollectionPage', name:'OfRoot Signal', url:`${SITE_URL}/news` }] }}/>
      <HomeHero />
      <section id="services" className={`${styles.shell} ${styles.services}`} aria-labelledby="services-heading">
        <div className={styles.sectionHeader}><div><p className={styles.sectionLabel}>Built for the real work</p><h2 id="services-heading"><MotionText>AI can generate code.<br />We make it work in the real world.</MotionText></h2></div><p>Your business needs working integrations, dependable data, tested releases and someone accountable for what happens after launch. We connect those pieces around the task you need to get done.</p></div>
        <div className={styles.serviceList}>{services.map(service => <article className={styles.serviceRow} key={service.tag}><span className={styles.serviceTag}>{service.tag}</span><h3><MotionText>{service.title}</MotionText></h3><p>{service.body}</p><Link href={service.href} aria-label={service.label}><ArrowRight className={styles.arrow} aria-hidden="true" /></Link></article>)}</div>
        <div className={styles.buyerPaths}>{buyerPaths.map(item => <article key={item.href} className={styles.buyerCard}>
          <p className={styles.sectionLabel}>{item.tag}</p><h3>{item.title}</h3><p>{item.body}</p>
          <Link className={styles.buyerLink} href={item.href}>{item.label}<ArrowRight className={styles.arrow} aria-hidden="true" /></Link>
        </article>)}</div>
      </section>
      <section className={styles.publicExamples} aria-labelledby="public-examples-heading"><div className={styles.shell}>
        <div className={styles.sectionHeader}><div><p className={styles.sectionLabel}>See our work in practice</p><h2 id="public-examples-heading"><MotionText>Explore something<br />you can see for yourself.</MotionText></h2></div><p>These are owned public examples and a fictional demo. They show the kinds of experiences we design, not customer results.</p></div>
        <div className={styles.buyerPaths}>{publicExamples.map(item => <article key={item.href} className={styles.buyerCard}>
          <p className={styles.sectionLabel}>{item.tag}</p><h3>{item.title}</h3><p>{item.body}</p>
          <TrackedLink external={item.external} href={item.href} source={`homepage:public-example:${item.external ? 'health' : 'company-ai'}`} event="secondary_cta_clicked" className={styles.buyerLink}>{item.label}<ArrowRight className={styles.arrow} aria-hidden="true" /></TrackedLink>
        </article>)}</div>
      </div></section>
      <section id="examples" className={styles.examples} aria-labelledby="examples-heading"><div className={styles.shell}>
        <div className={styles.sectionHeader}><div><p className={styles.sectionLabel}>Illustrative project scopes</p><h2 id="examples-heading"><MotionText>Small changes.<br />A clearer way to work.</MotionText></h2></div><p>A few examples of work we can scope around your business. Each starts with a real task and a result we can check.</p></div>
        <div className={styles.exampleList}>{examples.map(example => <article className={styles.exampleRow} key={example.type}><div><span className={styles.exampleType}>{example.type}</span><h3><MotionText>{example.title}</MotionText></h3><p>{example.body}</p></div><div className={styles.workflow} aria-label="Example workflow">{example.steps.map((step, index) => <span key={step}>{index > 0 && <b aria-hidden="true">→ </b>}{step}</span>)}</div></article>)}</div>
      </div></section>
      <section id="approach" className={styles.method} aria-labelledby="method-heading"><div className={`${styles.shell} ${styles.methodInner}`}><div><p className={styles.sectionLabel}>Founder-led engineering</p><h2 id="method-heading"><MotionText>One hands-on partner.<br />From prototype onward.</MotionText></h2></div><div className={styles.methodContent}><p>Work directly with Dimitri, a full-stack developer and solutions architect with 11 years in technology. Define what needs to work, review the build and verify the release. Choose a documented handoff or an ongoing partnership for maintenance, fixes and new features.</p><div className={styles.steps}>{[['01 / Define', 'Agree on the scope'], ['02 / Build', 'Test the real workflow'], ['03 / Own', 'Hand off or keep improving']].map(([stage, label]) => <div className={styles.step} key={stage}><span>{stage}</span><b>{label}</b></div>)}</div><Link href="/services/engineering-partnership" className={styles.audienceLink}>Explore an engineering partnership →</Link></div></div></section>
      <HomeReading />
      <section className={`${styles.shell} ${styles.faq}`} aria-labelledby="faq-heading"><div className={styles.faqIntro}><p className={styles.sectionLabel}>Before we start</p><h2 id="faq-heading"><MotionText>A few useful answers.</MotionText></h2><p>You can bring one specific problem or ask for help finding the right place to start.</p></div><div className={styles.faqList}>{questions.map(item => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div></section>
      <section id="contact" className={`${styles.shell} ${styles.closing}`} aria-labelledby="contact-heading"><div><h2 id="contact-heading"><MotionText>Let’s build something<br />that works.</MotionText></h2><p className={styles.closingNote}>Less time chasing busywork. More time running the business.<br />Tell us what you need to build, connect or improve.</p></div><TrackedLink href="/book?source=homepage-final" source="homepage:final" className={styles.primary}><span>Discuss your project</span><ArrowRight className={styles.arrow} aria-hidden="true" /></TrackedLink></section>
    </main>
  );
}
