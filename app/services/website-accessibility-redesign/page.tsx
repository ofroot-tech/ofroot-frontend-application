import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import PublicHero from '@/components/growth/PublicHero';
import { PageView, TrackedLink } from '@/components/growth/Analytics';
import { growthMetadata } from '@/app/lib/growth-content';
import styles from '@/components/growth/PublicPage.module.css';

const path = '/services/website-accessibility-redesign';
const description = 'Website accessibility audits, fixes, and accessible redesigns for nonprofits, local governments, and public-facing organizations. Keep control of your website after launch.';
const inquiry = '/book?focus=website-accessibility&source=website-accessibility';
export const metadata = growthMetadata('Website Accessibility Audits & Redesign', description, path);

const services = [
  ['Find what gets in the way', 'Start with the pages and tasks that matter most, such as finding a service, submitting a form, or making a donation. We combine automated checks with keyboard and screen-reader testing on agreed pages. You get a prioritized list of issues, why they matter, and what to fix first.'],
  ['Fix what you have', 'If your platform still serves your team, we can improve the existing site. Common fixes include forms, menu and dialog behavior, contrast, headings, and screen-reader labels. We retest the agreed fixes and document anything still open.'],
  ['Rebuild when patching isn’t enough', 'We plan what to move, what to retire, and which links must keep working. We can rebuild WordPress sites with editable templates, clear navigation, site search, redirects, and connections to the tools you already use.'],
] as const;

const handoff = [
  ['Agree on what passing looks like', 'Choose the public tasks, representative pages, files, and integrations to test. We can scope work against WCAG 2.1 or 2.2 Level AA, depending on your requirements.'],
  ['Keep your tools and accounts yours', 'Set up the CMS, domain, hosting, and analytics so your organization controls them. Document licenses and renewal costs, and confirm what another vendor would need to take over.'],
  ['Teach staff how to run it', 'Practice common edits with staff, document the maintenance routine, and test restoration where included. Separate one-time project work from hosting, recurring support, and optional upgrades.'],
] as const;

export default function WebsiteAccessibilityPage() {
  return <main id="main-content" tabIndex={-1} className={styles.page}>
    <PageView kind="service" name="website_accessibility_redesign" />
    <PublicHero eyebrow="Website accessibility & redesign"
      title="Make your website easier to use and easier to run."
      description={description}
      breadcrumbs={[{label:'Home',href:'/'},{label:'Services',href:'/services'},{label:'Website accessibility & redesign'}]}
      primary={{href:inquiry,label:'Discuss your website',source:'website-accessibility:hero'}}>
      <p className={styles.note}><a href="#sample-audit" data-focus-anchor className={styles.textLink}>See a sample audit report <ArrowRight aria-hidden="true" size={16} /></a></p>
    </PublicHero>
    <div className={styles.shell}>
      <section aria-labelledby="engagements" className={styles.section}>
        <h2 id="engagements" className={styles.sectionTitle}>Audit, repair, or rebuild.</h2>
        <div className={styles.grid}>{services.map(([title, body]) => <article key={title} className={styles.card}><h3>{title}</h3><p>{body}</p></article>)}</div>
      </section>
      <section id="sample-audit" tabIndex={-1} aria-labelledby="sample-audit-title" className={styles.section}>
        <p className={styles.eyebrow}>Sample report · OfRoot-owned website</p>
        <h2 id="sample-audit-title" className={styles.sectionTitle}>What an accessibility finding looks like.</h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-[var(--reading-muted)]">On December 26, 2026, we checked two specific behaviors on our own <Link href={inquiry} className="underline">project inquiry page</Link> using desktop Chrome (1348 × 926). This AI-assisted, limited review shows how we record evidence, user impact, changes, and retests.</p>
        <div className={`${styles.columns} mt-8`}>
          <article className={styles.card}>
            <p className={styles.eyebrow}>A-01 · High priority · WCAG 1.4.11 (AA)</p>
            <h3>Required input boundaries were too faint.</h3>
            <p>People with low vision may have difficulty identifying where to enter a business name or contact email. The original border contrast was 2.61:1 against the form panel and 2.90:1 against the input fill, below the 3:1 minimum for this visual cue.</p>
            <p><strong>Change:</strong> Increased the border contrast. <strong>Local retest:</strong> 3.62:1 against the panel and 4.02:1 against the input fill at 1348px and 390px viewport widths, meeting the 3:1 threshold for these two controls.</p>
            <a href="https://www.w3.org/WAI/WCAG21/Understanding/non-text-contrast.html" className={styles.textLink}>Understanding non-text contrast <ArrowRight aria-hidden="true" size={16} /></a>
          </article>
          <article className={styles.card}>
            <p className={styles.eyebrow}>A-02 · Medium priority · WCAG 2.4.1 (A), technique G1</p>
            <h3>Skip navigation did not move keyboard focus.</h3>
            <p>On a fresh page, pressing Tab then Enter on the skip link left focus on the link. The following Tab returned to the site navigation. This makes it harder to bypass repeated navigation with a keyboard.</p>
            <p><strong>Change:</strong> Moved keyboard focus to the main content on activation. <strong>Local retest:</strong> Tab → Enter focused main content, and the next Tab stayed within main content at both viewport widths.</p>
            <a href="https://www.w3.org/WAI/WCAG21/Techniques/general/G1" className={styles.textLink}>Understanding the skip-link technique <ArrowRight aria-hidden="true" size={16} /></a>
          </article>
        </div>
        <p className={styles.note}>Scope and limitations: two checks on one signed-out page; no data entered or submitted. This is first-party work, not a client audit, independent review, site-wide accessibility assessment, or Accessibility Conformance Report (ACR). Retest on December 26 used an isolated Chromium 141 development build with the same application code and external telemetry disabled. Production verification after release is pending. Screen-reader and additional browser testing are outside this sample. The skip-link finding concerns the technique tested; other bypass mechanisms were not exhaustively assessed.</p>
      </section>
      <section aria-labelledby="handoff" className={styles.section}>
        <h2 id="handoff" className={styles.sectionTitle}>Know what you’re getting before we build.</h2>
        <div className={styles.grid}>{handoff.map(([title, body]) => <article key={title} className={styles.card}><h3>{title}</h3><p>{body}</p></article>)}</div>
      </section>
      <section aria-labelledby="questions" className={styles.section}>
        <h2 id="questions" className={styles.sectionTitle}>Questions to settle early</h2>
        <div className={styles.grid}>
          <article className={styles.card}><h3>Will you replace our existing payment or booking tools?</h3><p>Not unless it solves a real problem. We can keep useful systems in place, make the handoff clear, and test where responsibility passes from your website to the other provider.</p></article>
          <article className={styles.card}><h3>Does an audit certify the whole site?</h3><p>No. It documents an agreed sample at a point in time. We outline any exclusions, such as archived PDFs and third-party tools. If you need a separately scoped independent review, tell us up front.</p></article>
          <article className={styles.card}><h3>Can you help with the workflow behind our website?</h3><p>Yes. If the public form works but requests get lost afterward, a routing or reporting fix may help more than a redesign.</p><Link className={styles.textLink} href="/services/automation-systems">Explore integrations and internal tools <ArrowRight aria-hidden="true" size={16} /></Link></article>
        </div>
      </section>
      <section className={styles.section} aria-labelledby="start"><h2 id="start" className={styles.sectionTitle}>Show us where people get stuck.</h2><p className="mt-3 max-w-2xl text-[#c0b5cc]">Send your homepage and the task you want to make easier. If you have a deadline or a standard to meet, include it. Please don’t send private records.</p>
        <TrackedLink href={inquiry} className={styles.textLink} source="website-accessibility:footer">Discuss your website <ArrowRight aria-hidden="true" size={16} /></TrackedLink>
      </section>
    </div>
  </main>;
}
