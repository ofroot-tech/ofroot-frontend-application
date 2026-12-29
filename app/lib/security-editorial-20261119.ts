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
      id: 'confirmed', title: 'What the vendor confirms',
      paragraphs: ['According to the vendor, injected code ran in visitors’ browsers on affected pages. It says the vulnerable path was closed and injected code removed on November 16. The correction revises investigation indicators and clarifies a blocking action.'],
      sourceIds: [1],
    },
    {
      id: 'scope', title: 'What remains uncertain',
      paragraphs: ['The report does not confirm data exfiltration or identify U.S.-specific victims. A customer’s exposure must be checked with Optimizely; using its software alone does not prove compromise.'],
      sourceIds: [1],
    },
    {
      id: 'engineering-reading', title: 'OfRoot’s reading: include browser-delivered code in the review',
      paragraphs: ['A repository is only part of a web application’s working code. Review which outside services can add scripts to sensitive pages, who can change their configuration and how your team would notice an unexpected change. These are OfRoot’s suggested checks, not findings about a reader’s application.', 'A Content Security Policy, or CSP, tells browsers which resources and behaviors a page permits. Its protection depends on the policy and the trust it grants. Allowing a supplier’s script does not establish that every future change from that supplier is safe.'],
      sourceIds: [2, 3],
    },
    {
      id: 'next-check', title: 'Start with the page and the evidence you actually have',
      paragraphs: ['If you use Web Experimentation, check your customer-specific notice and the current corrected report with your security team. Preserve relevant change history and follow your incident-response process when investigating suspected exposure.', 'For a preventive review, choose one sensitive page and use the companion guide to inventory its scripts, review permissions and test a policy without breaking the normal user journey.'],
    },
  ],
  sourceNote: 'Incident facts are the vendor’s account. OfRoot’s review suggestions are separate analysis.',
  sources,
};

export const THIRD_PARTY_SCRIPT_GUIDE: SecurityArticleContent = {
  "publishedAt": "2026-11-19",
  "sourcesCheckedAt": "2026-11-19",
  "kind": "guide",
  "slug": "review-third-party-javascript-on-sensitive-pages",
  "href": "/blog/review-third-party-javascript-on-sensitive-pages",
  "title": "Test which third-party scripts your sensitive pages allow",
  "label": "Application security / Practical guide",
  "description": "On a test checkout, keep the required payment script, remove an unnecessary widget and check whether an unapproved script can still run. The worked example shows what CSP report-only mode tells you, what enforcement changes and where supplier trust remains.",
  "summary": "On a test checkout, keep the required payment script, remove an unnecessary widget and check whether an unapproved script can still run. The worked example shows what CSP report-only mode tells you, what enforcement changes and where supplier trust remains.",
  "sections": [
    {
      "id": "start-with-one-page-that-handles-sensitive-actions",
      "title": "Start with one page that handles sensitive actions",
      "paragraphs": [],
      "markdown": "Open a test checkout or account-recovery flow and inspect the scripts the browser actually loads. Include tag managers, widgets and scripts injected by other scripts. The repository alone may not show the final list.\n\nFor each script, ask whether the page needs it and who can publish changes to it. Removing an unnecessary script eliminates that dependency from the page. An allowed supplier remains a source of code your visitors trust."
    },
    {
      "id": "a-checkout-needs-payment-code-not-every-widget",
      "title": "A checkout needs payment code, not every widget",
      "paragraphs": [],
      "markdown": "This fictional checkout loads a required payment-provider script and a nonessential analytics widget. Use synthetic orders and the payment provider’s test mode. Add a harmless test script from an unapproved origin that only sets a visible test marker.\n\nThe results below illustrate a CSP rollout. Keep any existing enforced policy while trying a candidate report-only policy. Report-only mode observes violations; it does not prevent the test script from running.\n\n- Before: the unapproved test script runs and its marker appears.\n- Report-only candidate: the test script still runs, but the policy reports the violation. This is observation, not a successful block.\n- Change: remove the unnecessary widget and enforce a tested policy that permits required resources and rejects the test script’s origin.\n- After: the unapproved script is blocked and no marker appears; the approved payment test flow still completes."
    },
    {
      "id": "a-policy-has-limits-even-when-the-test-passes",
      "title": "A policy has limits even when the test passes",
      "paragraphs": [],
      "markdown": "A CSP that permits a payment supplier does not prove every script that supplier serves is safe. Review supplier-side publishing permissions and change history as well as browser restrictions. A broad allowlist can leave more code trusted than the page needs.\n\nExercise the real user steps before enforcing a candidate: embedded fields, authentication redirects and error states can load different resources. If a required step fails, narrow the compatibility issue rather than disabling the whole policy."
    },
    {
      "id": "keep-policy-reports-from-becoming-a-data-leak",
      "title": "Keep policy reports from becoming a data leak",
      "paragraphs": [],
      "markdown": "Review report contents before sending them to a third-party collector. Page URLs can contain private identifiers or parameters. Use synthetic data for the rollout and inspect both the blocked script and the working checkout, rather than treating an empty report as proof of safety.\n\nOptimizely’s corrected Web Experimentation report is context for this guide, not evidence that your site is affected. A staged repository scan also cannot inspect a vendor account or determine what ran in a visitor’s browser."
    }
  ],
  "sources": [
    {
      "label": "Optimizely incident report, November 17; corrected November 18, 2026",
      "href": "https://pages.optimizely.com/rs/947-RKE-048/images/Security%20Incident%20Report%20-%20Optimizely%20Web%20Experimentation%20-%20Nov%2017%202026.pdf"
    },
    {
      "label": "OWASP Third Party JavaScript Management Cheat Sheet",
      "href": "https://cheatsheetseries.owasp.org/cheatsheets/Third_Party_Javascript_Management_Cheat_Sheet.html"
    },
    {
      "label": "MDN: Content Security Policy",
      "href": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP"
    }
  ],
  "modifiedAt": "2026-12-28"
};
