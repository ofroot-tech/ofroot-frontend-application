import type { SecurityArticleContent } from './application-security-content';

const newsPath = '/news/optimizely-web-experimentation-incident-update';
const guidePath = '/blog/review-third-party-javascript-on-sensitive-pages';
const sources = [
  { label: 'Optimizely incident report, November 17; corrected November 18, 2026', href: 'https://pages.optimizely.com/rs/947-RKE-048/images/Security%20Incident%20Report%20-%20Optimizely%20Web%20Experimentation%20-%20Nov%2017%202026.pdf' },
  { label: 'OWASP Third Party JavaScript Management Cheat Sheet', href: 'https://cheatsheetseries.owasp.org/cheatsheets/Third_Party_Javascript_Management_Cheat_Sheet.html' },
  { label: 'MDN: Content Security Policy', href: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP' },
];

export const OPTIMIZELY_NEWS: SecurityArticleContent = {
  publishedAt: '2026-11-19', sourcesCheckedAt: '2026-11-19', kind: 'news',
  slug: 'optimizely-web-experimentation-incident-update', href: newsPath,
  title: 'Optimizely updates its Web Experimentation incident report',
  label: 'Signal / Vendor incident update',
  description: 'What the corrected November 18 report confirms, and which customer-specific questions remain open.',
  summary: 'Optimizely’s report says a November 16, 2026 signup-flow flaw enabled user impersonation and malicious JavaScript changes in some Web Experimentation projects. The original report is dated November 17 and was corrected November 18.',
  summarySourceIds: [1],
  sections: [
    {
      id: 'confirmed', title: 'What Optimizely says happened',
      paragraphs: [
        'Optimizely’s report says a signup-flow flaw enabled user impersonation and malicious JavaScript changes in some Web Experimentation projects on November 16, 2026. Injected code then ran in visitors’ browsers on affected pages. The vendor says it closed the vulnerable path and removed the code that day.',
        'The original report is dated November 17; the November 18 correction revises investigation indicators and clarifies a blocking action. It does not confirm data exfiltration or identify U.S.-specific victims. Using Web Experimentation alone does not establish exposure; customers need their vendor-specific notices.',
      ],
      sourceIds: [1],
    },
    {
      id: 'browser-code', title: 'Why the repository does not show every script',
      paragraphs: [
        'A tag manager or experimentation service can change what visitors run without a commit to your application. A useful preventive check starts in the browser: on one sensitive page, identify the loaded scripts and the supplier accounts that can change them.',
        'A Content Security Policy, or CSP, can restrict permitted resources and behaviors. It cannot establish that a future script from an already permitted supplier is safe. Supplier publishing access and script changes still need scrutiny.',
      ],
      sourceIds: [2, 3],
    },
    {
      id: 'next-check', title: 'A small check you can use',
      paragraphs: [
        'On a test checkout, remove a nonessential widget and confirm the payment journey still works in the provider’s test mode. Evaluate a candidate CSP in report-only mode before enforcement; reports show violations but do not block them. The companion guide illustrates the difference.',
        'For suspected exposure, follow the vendor’s customer-specific guidance and your incident-response process before routine cleanup removes useful change history.',
      ],
      sourceIds: [3],
    },
  ],
  sourceNote: 'Incident facts are the vendor’s account. OfRoot’s review suggestions are separate analysis.',
  sources,
};

export const THIRD_PARTY_SCRIPT_GUIDE: SecurityArticleContent = {
  publishedAt: '2026-11-19', sourcesCheckedAt: '2026-11-19', kind: 'guide',
  slug: 'review-third-party-javascript-on-sensitive-pages', href: guidePath,
  title: 'Test which third-party scripts your sensitive pages allow',
  label: 'Application security / Practical guide',
  description: 'A fictional checkout shows the difference between observing and blocking an unwanted script without breaking payment.',
  summary: 'On a test checkout, keep the required payment script, remove an unnecessary widget and check whether an unapproved script can still run. The worked example shows what CSP report-only mode tells you, what enforcement changes and where supplier trust remains.',
  sections: [
    {
      id: 'page-first', title: 'Start with one page that handles sensitive actions',
      paragraphs: [
        'Open a test checkout or account-recovery flow and inspect the scripts the browser actually loads. Include tag managers, widgets and scripts injected by other scripts. The repository alone may not show the final list.',
        'For each script, ask whether the page needs it and who can publish changes to it. Removing an unnecessary script eliminates that dependency from the page. An allowed supplier remains a source of code your visitors trust.',
      ],
      sourceIds: [2],
    },
    {
      id: 'worked-example', title: 'Worked example: a checkout needs payment code, not every widget',
      paragraphs: [
        'This fictional checkout loads a required payment-provider script and a nonessential analytics widget. Use synthetic orders and the payment provider’s test mode. Add a harmless test script from an unapproved origin that only sets a visible test marker.',
        'The results below illustrate a CSP rollout. Keep any existing enforced policy while trying a candidate report-only policy. Report-only mode observes violations; it does not prevent the test script from running.',
      ],
      points: [
        'Before: the unapproved test script runs and its marker appears.',
        'Report-only candidate: the test script still runs, but the policy reports the violation. This is observation, not a successful block.',
        'Change: remove the unnecessary widget and enforce a tested policy that permits required resources and rejects the test script’s origin.',
        'After: the unapproved script is blocked and no marker appears; the approved payment test flow still completes.',
      ],
      sourceIds: [3],
    },
    {
      id: 'policy-limits', title: 'A policy has limits even when the test passes',
      paragraphs: [
        'A CSP that permits a payment supplier does not prove every script that supplier serves is safe. Review supplier-side publishing permissions and change history as well as browser restrictions. A broad allowlist can leave more code trusted than the page needs.',
        'Exercise the real user steps before enforcing a candidate: embedded fields, authentication redirects and error states can load different resources. If a required step fails, narrow the compatibility issue rather than disabling the whole policy.',
      ],
      sourceIds: [2, 3],
    },
    {
      id: 'reports-and-context', title: 'Keep policy reports from becoming a data leak',
      paragraphs: [
        'Review report contents before sending them to a third-party collector. Page URLs can contain private identifiers or parameters. Use synthetic data for the rollout and inspect both the blocked script and the working checkout, rather than treating an empty report as proof of safety.',
        'Optimizely’s corrected Web Experimentation report is context for this guide, not evidence that your site is affected. A staged repository scan also cannot inspect a vendor account or determine what ran in a visitor’s browser.',
      ],
      sourceIds: [1, 3],
    },
  ],
  sources,
};
