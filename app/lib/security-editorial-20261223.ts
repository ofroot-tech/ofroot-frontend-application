import type { SecurityArticleContent } from './application-security-content';

export const SCYLLA_CLOUD_NEWS: SecurityArticleContent = {
  kind: 'news', publishedAt: '2026-12-23', modifiedAt: '2026-12-23', sourcesCheckedAt: '2026-12-23',
  slug: 'scylla-cloud-report-credential-revocation', href: '/news/scylla-cloud-report-credential-revocation',
  title: 'Scylla Cloud report: deleting stolen CI secrets did not revoke them',
  label: 'Signal / Incident investigation update',
  description: 'A completed investigation separates removing stored credentials, revoking access and checking customer impact.',
  summary: 'ScyllaDB’s December 22 update links NebuSec’s completed incident report. The company says it notified 11 customers about a data breach. The new development is the investigation report, not a newly announced December 22 intrusion.',
  summarySourceIds: [1, 2],
  sections: [
    {
      id: 'what-changed', title: 'The report explains how build-system access reached production',
      paragraphs: ['NebuSec traces the December 16–19 intrusion from an internet-reachable build-monitoring service through stolen build credentials to Scylla Cloud’s production control plane and some customer clusters. Its report was published December 22, with findings as of December 21 at 14:15 UTC and remediation last verified at 11:00 UTC that day.'],
      sourceIds: [2],
    },
    {
      id: 'issuer', title: 'A deleted copy could still grant access',
      paragraphs: ['The report says the later wave used credentials removed from Jenkins that remained valid at their issuers. Restricting affected AWS role trust policies stopped subsequent session-establishment attempts in the reviewed logs. That finding does not establish what happened to every previously issued session.'],
      sourceIds: [2],
    },
    {
      id: 'impact', title: 'An opened network path and a confirmed read are different findings',
      paragraphs: ['ScyllaDB says some clusters had firewall rules changed without being accessed; it separately reviewed read activity. The incident concerns Scylla Cloud, not self-managed Enterprise or open-source deployments, and the company says entry was not through a database-software vulnerability. Neither source gives customer locations or a U.S.-specific affected count.'],
      sourceIds: [1],
    },
    {
      id: 'next-check', title: 'Check revocation at the issuer and recovery in the actual consumer',
      paragraphs: ['Affected customers should follow ScyllaDB’s direct instructions and the current report’s customer guidance. For other teams, our existing guide uses two synthetic inventory keys to check that the replacement works and the retired key is denied. It checks already-issued tokens and open connections separately. This is a test design, not a finding about your environment.'],
    },
  ],
  sourceNote: 'Sources checked December 23. The company’s customer-impact update is dated December 20. Report publication and its evidence cutoff are different dates; this is not a live assurance of recovery.',
  sources: [
    { label: 'ScyllaDB incident letter: December 20 customer impact and December 22 report update', href: 'https://www.scylladb.com/2026/12/19/scylla-cloud-security-incident/' },
    { label: 'NebuSec incident report, December 22; findings as of December 21', href: 'https://nebusec.ai/research/scylladb-security-incident/' },
  ],
};
