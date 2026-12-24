import type { SecurityArticleDraft } from './application-security-content';

const filing = { label: 'Voya December 21 Form 8-K, Item 8.01', href: 'https://www.sec.gov/Archives/edgar/data/1535929/000153592926000202/voya-20261221.htm' };

export const VOYA_PORTAL_NEWS: SecurityArticleDraft = {
  kind: 'news', status: 'draft', preparedAt: '2026-12-21', sourcesCheckedAt: '2026-12-24',
  slug: 'voya-discloses-advisor-information-portal-incident',
  href: '/news/voya-discloses-advisor-information-portal-incident',
  title: 'Voya discloses advisor information obtained through online portals',
  label: 'Signal / U.S. security disclosure',
  description: 'The December 21 filing reports personal-information exposure despite uninterrupted operations. Detection was October 29.',
  summary: 'Voya’s December 21 SEC filing says it identified unauthorized access to two portals on October 29. Personal information of a significant number of financial advisors was obtained. The filing gives no exact affected-person count. State registers provide resident counts with separate scopes, not a nationwide total.',
  summarySourceIds: [1, 3, 4],
  sections: [
    {
      id: 'operations', title: 'Available service did not mean private information stayed private',
      paragraphs: ['Voya says the incident was promptly contained, with no evidence of further unauthorized activity. It reports that customer funds stayed secure and operations and business-hours account access were not disrupted. Those statements accompany, rather than negate, the confirmed information exposure.'],
      sourceIds: [1],
    },
    {
      id: 'notice-scope', title: 'Keep the two source scopes distinct',
      paragraphs: ['A separate consumer-notice template hosted by South Carolina identifies VPro access on October 26–27 and names and Social Security numbers as involved. That notice describes VPro; the SEC filing names neither portal and does not enumerate data fields for both. Neither source explains the entry method.'],
      sourceIds: [1, 2],
    },
    {
      id: 'state-counts', title: 'State-resident counts are not a nationwide total',
      paragraphs: ['Massachusetts register row 2026-2321, reported December 22, lists 2,108 affected Massachusetts residents and Social Security number involvement. Texas record BR-0005627, published December 18, lists 6,356 affected Texans and names and Social Security numbers.', 'These are state-resident counts, not a confirmed nationwide or advisor-only total. Keep each population and reporting date attached to its figure; do not add them into an asserted total. Neither register establishes the technical cause or identifies the second portal.'],
      sourceIds: [3, 4],
    },
    {
      id: 'next-check', title: 'Check the notice that applies to you',
      paragraphs: ['Voya says it is directly notifying affected individuals and relevant state authorities and offering credit monitoring and other support. Read your own notice for its scope and instructions; portal membership alone does not establish that your information was involved.'],
      sourceIds: [1, 2],
    },
    {
      id: 'engineering', title: 'Review the data a portal returns',
      paragraphs: ['Our companion guide checks whether an export returns a field the requesting user is not allowed to read. It uses synthetic records and a written field policy. This is a separate engineering exercise, not a finding about how Voya was accessed.'],
    },
  ],
  sourceNote: 'Sources checked December 24. Filing, access, detection and state-reporting dates describe different events. The state counts do not establish a nationwide total or technical cause.',
  sources: [
    filing,
    { label: 'Voya VPro consumer-notice template hosted by South Carolina', href: 'https://consumer.sc.gov/sites/consumer/files/Documents/License%20Lookup/Consumer%20Letter%20-%20Voya%20Financial%20Advisors%2C%20Inc..pdf' },
    { label: 'Massachusetts 2026 breach register, page 232: Voya row 2026-2321', href: 'https://www.mass.gov/doc/data-breach-report-2026/download#page=232' },
    { label: 'Texas public breach register: Voya record BR-0005627', href: 'https://oag.my.site.com/datasecuritybreachreport/apex/DataSecurityReportsPage' },
  ],
};

export const PORTAL_EXPORT_GUIDE: SecurityArticleDraft = {
  kind: 'guide', status: 'draft', preparedAt: '2026-12-21', sourcesCheckedAt: '2026-12-21',
  slug: 'check-sensitive-fields-in-portal-exports', href: '/blog/check-sensitive-fields-in-portal-exports',
  title: 'Can an export reveal a field your portal hides?',
  label: 'Application security / Practical guide',
  description: 'Compare the portal response, CSV and saved download against the fields each user is allowed to read.',
  summary: 'Hiding a column in the browser does not restrict the data returned by an API or export. Give a support user two allowed fields and a reviewer three. Check the actual response and downloaded CSV, then try an explicitly forbidden field. A blank file or failed export is not proof that field permissions work.',
  sections: [
    {
      id: 'policy', title: 'Write the field policy before running the check',
      paragraphs: ['Voya’s disclosure confirms information exposure without identifying its technical cause. The following fictional example is an authorized, isolated test design, not a test we ran or an explanation of that incident.', 'Create one synthetic record: id DEMO-17, displayName Demo Advisor, workEmail advisor@example.invalid and internalNote DEMO-PRIVATE-17. Both Support-S and Reviewer-R may access that record. The policy lets Support-S read and export displayName and workEmail only. Reviewer-R may also read and export internalNote. An explicit request for any forbidden field must reject the whole request with HTTP 403 under this example’s policy.'],
      sourceIds: [1, 2],
    },
    {
      id: 'controls', title: 'Prove both permitted exports work',
      paragraphs: ['As Reviewer-R, use the normal export path and require a CSV with the three allowed columns and the DEMO-PRIVATE-17 value. This establishes that the fixture contains the restricted field and that the export works.', 'As Support-S, require a successful normal export with exactly displayName and workEmail and the expected synthetic values. Inspect the API response that feeds the screen as well: it must not send internalNote to the browser and merely hide it there. Check column names and returned values, not just the visible table.'],
      sourceIds: [2],
    },
    {
      id: 'forbidden', title: 'Ask for the forbidden field explicitly',
      paragraphs: ['In Support-S’s own authenticated test context, request an export with displayName, workEmail and internalNote. Keep the same record and normal request protections. Require a definite permission denial, no CSV contents and no downloadable export artifact. If the app queues exports, this denied request must not create an export job.', 'A timeout, invalid request or broken exporter is inconclusive. The permitted controls must still work. Do not use Reviewer-R’s credentials for the restricted-user check.'],
      sourceIds: [2, 3],
    },
    {
      id: 'worker', title: 'Carry the user’s permissions through the export worker',
      paragraphs: ['A worker may have broad internal access to render files. That access must not determine which fields the requester receives. Select the allowed rows and fields on the server for that requester rather than serializing the complete database record and deleting columns in the browser.', 'For saved exports, authorize each download and keep files scoped to their permitted reader. In the fixture, Support-S must not download Reviewer-R’s three-column artifact by reusing its job ID or application download URL. Use a fresh Reviewer-R request to confirm its own download still works.'],
      sourceIds: [2, 3],
    },
    {
      id: 'decision', title: 'Record which boundary passed',
      paragraphs: ['The expected result is specific: Reviewer-R gets three fields, Support-S gets two, Support-S’s forbidden-field request is denied, and the reviewer’s saved file is inaccessible to Support-S. Record these separately for each supported export format and path.', 'This checks one record, two identities and the tested paths. It does not prove every tenant, role, cached file or old download link is safe. A failure should identify the response or file that exceeded the written policy so the fix can be checked against the same fixture.'],
      sourceIds: [2, 3],
    },
  ],
  sources: [
    filing,
    { label: 'OWASP API3:2023: permission checks for object properties', href: 'https://api-security.owasp.org/editions/2023/en/0xa3-broken-object-property-level-authorization/' },
    { label: 'OWASP authorization guidance: least privilege and every-request checks', href: 'https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html' },
  ],
};
