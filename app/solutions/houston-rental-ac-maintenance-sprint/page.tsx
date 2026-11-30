import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { HOUSTON_AC_OFFER as offer } from '@/app/lib/houston-rental-ac';
import { growthMetadata, SITE_URL } from '@/app/lib/growth-content';
import { TrackedLink, TrackedPageView } from '@/components/growth/Analytics';
import publicStyles from '@/components/growth/PublicPage.module.css';
import JsonLd from '@/components/seo/JsonLd';
import MaintenanceWorkflowDemo from './MaintenanceWorkflowDemo';
import WorkflowReviewForm from './WorkflowReviewForm';
import styles from './Sprint.module.css';

const title = `${offer.name} | OfRoot`;
const description = 'Help Houston property managers track rental repairs from tenant intake through owner approval, dispatch, and documented completion. Try a sample repair workflow.';
export const metadata = { ...growthMetadata(title, description, offer.path), title: { absolute: title } };

const faqs = [
  ['Can we keep our current software?', 'Yes. We start with the tools you use and check which work orders, approvals, and status updates can be shared. If a direct connection isn’t feasible, we agree on how your team will hand off the work.'],
  ['How do tenants hear back?', 'Use an agreed channel for acknowledgments, scheduling, and repair updates. Your team approves the messages and handles exceptions.'],
  ['What happens during an emergency or after hours?', 'Your escalation rules route urgent or unclear requests to a designated person and backup. Your team decides the response and keeps its existing emergency procedures.'],
  ['How long does setup take?', 'We confirm the schedule after discovery, once we know the pilot scope, software access, and who needs to approve the workflow.'],
  ['Who owns the records?', 'We agree on ownership, who can view and export records, and how long records are kept before the pilot starts.'],
  ['Do repair records establish legal compliance?', 'The records show what happened and when. Legal compliance depends on the property, the actual work, and the rules that apply.'],
] as const;

export default function HoustonRentalMaintenancePage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: offer.name,
    description,
    url: `${SITE_URL}${offer.path}`,
    provider: { '@type': 'Organization', name: 'OfRoot Technology', url: SITE_URL },
    areaServed: 'Greater Houston, Texas',
  };

  return (
    <main id="main-content" className={publicStyles.page}>
      <JsonLd data={schema} />
      <TrackedPageView event={offer.events.view} label={offer.id} />

      <header className={publicStyles.hero}>
        <div className={`${publicStyles.shell} ${publicStyles.heroInner}`}>
          <nav aria-label="Breadcrumb" className={publicStyles.breadcrumb}>
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/solutions/home-services-automation">Home services</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Houston rental maintenance</span>
          </nav>
          <h1 className={publicStyles.title}>{offer.name}</h1>
          <p className={publicStyles.description}>When repairs pile up, see who owns the next step. OfRoot helps Houston-area property managers carry each tenant request through owner approval, contractor dispatch, and a documented closeout.</p>
          <div className={publicStyles.actions}>
            <TrackedLink href={`#${offer.bookingId}`} event={offer.events.cta} source="houston_ac_hero" className={publicStyles.primary}>
              {offer.cta}<ArrowRight aria-hidden="true" />
            </TrackedLink>
          </div>
          <p className={publicStyles.note}>Start with one recurring repair workflow. We’ll email you to arrange a 20-minute call.</p>
        </div>
      </header>

      <section className={publicStyles.section} aria-labelledby="workflow-heading">
        <div className={`${publicStyles.shell} ${publicStyles.split}`}>
          <div>
            <h2 id="workflow-heading" className={publicStyles.sectionTitle}>Run a sample repair</h2>
            <p className={styles.context}>Follow a leaking sink from the tenant’s first report to the technician’s closeout notes. Each step adds to the same work order. The demo uses sample data and runs in your browser.</p>
          </div>
          <MaintenanceWorkflowDemo />
        </div>
      </section>

      <section className={publicStyles.section} aria-labelledby="teams-heading">
        <div className={publicStyles.shell}>
          <h2 id="teams-heading" className={publicStyles.sectionTitle}>What each team gets</h2>
          <div className={`${publicStyles.columns} ${styles.audiences}`}>
            <div className={publicStyles.card}>
              <h3>For property managers</h3>
              <p>See which repairs need attention, which are waiting for owner approval, and which have been assigned. Keep tenants informed and give owners a record of what happened and when.</p>
            </div>
            <div className={publicStyles.card}>
              <h3>For service contractors</h3>
              <p>Get approved scope, unit, and access instructions in one work order. Return the technician’s notes and completion time to the same record.</p>
            </div>
          </div>
        </div>
      </section>

      <section className={publicStyles.section} aria-labelledby="pilot-heading">
        <div className={`${publicStyles.shell} ${publicStyles.split}`}>
          <div>
            <p className={publicStyles.eyebrow}>Fixed-scope pilot</p>
            <h2 id="pilot-heading" className={publicStyles.sectionTitle}>Start with one workflow</h2>
            <p className={publicStyles.note}>OfRoot provides ongoing monitoring and support. We set the final price after discovery and agree on what support covers.</p>
          </div>
          <div className={styles.pilot}>
            <div>
              <h3>Put recurring repairs in one queue</h3>
              <p>Choose a repair category that regularly stalls. Give your team one place to see open requests, the next person responsible, and the record of work already completed.</p>
            </div>
            <div>
              <h3>Connect the tools you already use</h3>
              <p>We check whether your property-management or field-service software can share work orders and status. Where a connection is feasible, we agree on what moves between systems and where your team keeps the official record.</p>
            </div>
            <div>
              <h3>Keep decisions with your team</h3>
              <p>Your team owns urgency overrides, spending approvals, dispatch exceptions, and repair sign-off. We agree on who takes over when a case needs human attention.</p>
            </div>
            <div>
              <h3>Measure what changes</h3>
              <p>We agree on a baseline for time to first response, time waiting for approval, and the share of closed jobs with complete records. We review the same measures during the pilot before discussing a wider rollout.</p>
            </div>
          </div>
        </div>
      </section>

      <section id={offer.bookingId} className={publicStyles.section} aria-labelledby="review-heading">
        <div className={`${publicStyles.shell} ${publicStyles.split}`}>
          <div>
            <h2 id="review-heading" className={publicStyles.sectionTitle} tabIndex={-1}>Tell us where repairs get stuck</h2>
            <p className={styles.reviewCopy}>Share a few details about your Houston-area operation. We’ll use them to find a repair workflow that fits the pilot.</p>
          </div>
          <WorkflowReviewForm />
        </div>
      </section>

      <section className={publicStyles.section} aria-labelledby="faq-heading">
        <div className={publicStyles.shell}>
          <h2 id="faq-heading" className={publicStyles.sectionTitle}>Frequently asked questions</h2>
          <div className={publicStyles.faq}>
            {faqs.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className={publicStyles.section} aria-labelledby="guides-heading">
        <div className={`${publicStyles.shell} ${publicStyles.split}`}>
          <div>
            <h2 id="guides-heading" className={publicStyles.sectionTitle}>Houston’s rental A/C rule</h2>
            <p className={styles.context}>Houston removed the window-screen exemption from its A/C requirement for covered rentals within city limits. The Houston Apartment Association reported that relatively few properties relied on the exemption and that most of those were single-family rentals. If you manage a property that relied on it, check the city’s rule for that address.</p>
            <div className={publicStyles.footerLinks}>
              <a href="https://www.houstontx.gov/sites/default/files/migrated/citysec/agenda/2026/20260818.pdf#page=11">Houston City Council minutes, item 44</a>
              <a href="https://issuu.com/haa_abode/docs/abode_october_2026">Houston Apartment Association, October 2026</a>
            </div>
          </div>
          <ul className={`${publicStyles.list} ${styles.guides}`}>
            <li><Link className={publicStyles.textLink} href="/solutions/home-services-automation">Explore OfRoot’s home-services workflows<ArrowRight aria-hidden="true" /></Link></li>
            <li><Link href="/services/automation-systems" className={publicStyles.textLink}>Explore OfRoot’s workflow automation services<ArrowRight aria-hidden="true" /></Link></li>
          </ul>
        </div>
      </section>
    </main>
  );
}
