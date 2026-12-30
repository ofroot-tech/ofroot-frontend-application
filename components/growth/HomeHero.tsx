import { ArrowRight } from 'lucide-react';
import { TrackedLink } from './Analytics';
import HeroShimmer from './HeroShimmer';
import BarReveal from './BarReveal';
import MotionText from './MotionText';
import { SignalSurface } from '@/components/brand/SignalProvider';
import { PartnerTrackedLink } from '@/components/partners/PartnerAnalytics';
import styles from './ApprovedHome.module.css';

export default function HomeHero() {
  return (
    <>
      <HeroShimmer>
        <div className={styles.heroGrid} aria-hidden="true"><span /><span /><span /></div>
        <div className={`${styles.shell} ${styles.heroInner}`}>
          <p className={styles.eyebrow}>Production AI, integrations &amp; engineering</p>
          <h1 id="home-hero-heading" className={styles.title}><MotionText trigger="load">From AI prototype</MotionText><MotionText trigger="load" delay={90}>to production system.</MotionText></h1>
          <div className={styles.heroDetail}>
            <div className={styles.intro}>
              <p>Turn promising ideas, manual workflows and aging software into systems your business can operate. We build practical AI, connect existing tools and provide the engineering needed to test, launch and maintain them.</p>
              <BarReveal className={styles.heroCta}><TrackedLink href="/book?focus=automation&source=homepage-hero" source="homepage:hero" className={`${styles.primary} ${styles.barPlane}`}><MotionText trigger="bar" className={styles.barHeading}>Request a workflow review</MotionText><ArrowRight className={`${styles.arrow} ${styles.barArrow}`} aria-hidden="true" /></TrackedLink></BarReveal>
              <TrackedLink href="/book?source=homepage-project" source="homepage:project" event="secondary_cta_clicked" className={styles.partnerLink}>Discuss your project <ArrowRight aria-hidden="true" /></TrackedLink>
              <div className={styles.trust}>Start with one workflow, prototype or application.<br />We’ll review the fit and agree on a practical next step.</div>
              <PartnerTrackedLink href="/partners/staffing" placement="homepage_hero" className={styles.partnerLink}>Staffing or talent partner? Discuss an engineering partnership <ArrowRight aria-hidden="true" /></PartnerTrackedLink>
            </div>
            <SignalSurface placement="hero" />
          </div>
          <BarReveal className={styles.heroTiles}>
            <TrackedLink href="/services/automation-systems" source="homepage:hero:connect" event="service_cta_clicked" className={`${styles.featureTile} ${styles.barPlane}`}><span className={styles.tileKicker}>Connected workflows</span><div><span className={styles.tileTitle}><MotionText trigger="bar" className={styles.barHeading}>Connect your tools.</MotionText><ArrowRight className={`${styles.arrow} ${styles.barArrow}`} aria-hidden="true" /></span><p className={styles.tileSub}>CRM · Reporting · Internal software</p></div></TrackedLink>
            <TrackedLink href="/services/private-company-ai" source="homepage:hero:ai" event="service_cta_clicked" className={`${styles.featureTile} ${styles.barPlane}`}><span className={styles.tileKicker}>Production AI</span><div><span className={styles.tileTitle}><MotionText trigger="bar" className={styles.barHeading}>Build beyond the demo.</MotionText><ArrowRight className={`${styles.arrow} ${styles.barArrow}`} aria-hidden="true" /></span><p className={styles.tileSub}>Approved data · Tested workflows · Ongoing ownership</p></div></TrackedLink>
          </BarReveal>
          <div className={styles.heroNote}>From the first working version to ongoing improvement. <strong>One accountable partner.</strong></div>
        </div>
      </HeroShimmer>
      <div className={styles.bridge}><div className={`${styles.shell} ${styles.bridgeInner}`}><p>For owners and operations teams at growing businesses.</p><TrackedLink href="#examples" source="homepage:examples" event="secondary_cta_clicked">See example workflows<ArrowRight className={styles.arrow} aria-hidden="true" /></TrackedLink></div></div>
    </>
  );
}
