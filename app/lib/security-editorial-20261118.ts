import type { SecurityArticleContent } from './application-security-content';

const newsPath = '/news/doj-sms-phishing-sentencing-november-2026';
const guidePath = '/blog/review-account-recovery-and-mfa-changes';
const sources = [
  { label: 'DOJ sentencing release, November 17, 2026', href: 'https://www.justice.gov/usao-cdca/pr/british-national-sentenced-6-years-federal-prison-hacking-companies-and-stealing-least' },
  { label: 'NIST SP 800-63B-4, phishing resistance', href: 'https://pages.nist.gov/800-63-4/sp800-63b.html#phishing' },
  { label: 'OWASP Multifactor Authentication Cheat Sheet, changing factors', href: 'https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html#changing-mfa-factors' },
];

export const SMS_PHISHING_NEWS: SecurityArticleContent = {
  publishedAt: '2026-11-19', sourcesCheckedAt: '2026-11-19', kind: 'news',
  slug: 'doj-sms-phishing-sentencing-november-2026', href: newsPath,
  title: 'DOJ sentencing update highlights SMS phishing and account recovery risk',
  label: 'Signal / Security case update',
  description: 'A November 17 court update on older U.S. intrusions, with practical questions for sign-in and recovery reviews.',
  summary: 'The Justice Department reports a 72-month sentence on November 17, 2026 in a case involving SMS phishing and SIM swapping. The underlying conduct ran from September 2021 to April 2023. This is a sentencing update about historical intrusions, not a newly reported November breach.',
  summarySourceIds: [1],
  sections: [
    {
      id: 'confirmed', title: 'What DOJ reports',
      paragraphs: ['The release describes stolen employee credentials and phone-number takeovers used to access accounts. DOJ reports at least $11.6 million in stolen virtual currency from U.S. individual victims.'],
      sourceIds: [1],
    },
    {
      id: 'scope', title: 'What the update does not establish',
      paragraphs: ['The release does not establish that your company is affected or that a new nationwide campaign began this week. Its publication date and the dates of the underlying conduct describe different events.'],
      sourceIds: [1],
    },
    {
      id: 'engineering-reading', title: 'OfRoot’s reading: review the routes around sign-in',
      paragraphs: ['Treat this as a reason to check your own controls, not evidence of compromise. Identify how someone can recover an account, replace an authentication factor or change a trusted phone number. Review each route with the people who operate it.', 'NIST distinguishes phishing-resistant authentication from manually entered one-time codes. OWASP recommends reauthentication with an enrolled factor before factor changes and warns against relying only on an active session. These are engineering references, not findings about a particular customer.'],
      sourceIds: [2, 3],
    },
    {
      id: 'next-review', title: 'Choose a bounded next check',
      paragraphs: ['Use the companion guide to turn one recovery path into a small, authorized review with synthetic accounts, clear expected results and a record of what remains untested. If you suspect an active incident, involve your security or incident-response team before treating a configuration change as the complete response.'],
      points: ['Map the recovery and factor-change paths you actually operate.', 'Keep case facts separate from assumptions about your systems.', 'Record the tested environment and have a person review the evidence.'],
    },
  ],
  sourceNote: 'DOJ supplies the case facts. OfRoot’s suggested checks are separate analysis.',
  sources,
};

export const ACCOUNT_RECOVERY_GUIDE: SecurityArticleContent = {
  "publishedAt": "2026-11-19",
  "sourcesCheckedAt": "2026-11-19",
  "kind": "guide",
  "slug": "review-account-recovery-and-mfa-changes",
  "href": "/blog/review-account-recovery-and-mfa-changes",
  "title": "Test MFA replacement with and without the existing factor",
  "label": "Application security / Practical guide",
  "description": "Use one test account and two browser sessions to check whether a session alone can replace an authentication factor. The legitimate replacement must work with the required proof; the session-only attempt must leave the factor unchanged.",
  "summary": "Use one test account and two browser sessions to check whether a session alone can replace an authentication factor. The legitimate replacement must work with the required proof; the session-only attempt must leave the factor unchanged. Test lost-factor recovery separately.",
  "sections": [
    {
      "id": "a-session-should-not-be-enough-to-replace-mfa",
      "title": "A session should not be enough to replace MFA",
      "paragraphs": [],
      "markdown": "Multifactor authentication, or MFA, adds proof beyond a password. Replacing that proof is a sensitive account change: someone holding a session should not automatically gain control of the next sign-in.\n\nOWASP recommends reauthentication with an existing enrolled factor and additional risk checks before an ordinary factor replacement. Lost-factor recovery is a different flow; requiring a factor the person no longer has would make that flow unusable."
    },
    {
      "id": "alice-s-session-cannot-replace-alice-s-factor",
      "title": "Alice’s session cannot replace Alice’s factor",
      "paragraphs": [],
      "markdown": "Use a fictional account in an isolated test app. Alice has an enrolled security key. One test browser has her active session but cannot use that key; Alice’s own browser can complete the key challenge. The exercise represents a stolen-session risk without using a real stolen session.\n\nBoth browsers attempt the same MFA-replacement action. These are illustrative expected outcomes, not measured results from a customer system.\n\n- Before: the session-only browser can enroll a replacement factor without proving control of the existing one.\n- Fix: the server requires and validates the existing-factor challenge before completing normal replacement; a client-side prompt alone is insufficient.\n- After: session-only replacement is denied and the enrolled factor stays unchanged. Alice completes the required challenge and can replace it.\n- Separate recovery check: a user who has lost every factor follows the approved recovery process; an unverified request must not silently fall back to the normal replacement endpoint."
    },
    {
      "id": "check-where-the-same-change-can-happen",
      "title": "Check where the same change can happen",
      "paragraphs": [],
      "markdown": "The account-settings screen may enforce the rule while a mobile API or support console skips it. Follow the factor replacement through each place that can perform it. Also check whether a phone-number update changes the destination for future recovery codes.\n\nFor support-assisted recovery, ask what evidence the operator needs and what happens when that evidence is missing. A recovery exception should not become an undocumented shortcut around the normal proof."
    },
    {
      "id": "a-stronger-sign-in-method-needs-a-usable-recovery-path",
      "title": "A stronger sign-in method needs a usable recovery path",
      "paragraphs": [],
      "markdown": "NIST distinguishes phishing-resistant methods from manually entered one-time codes, which can be relayed to an impostor. Evaluate a suitable passkey or security-key implementation, especially for sensitive roles, alongside its fallback and recovery behavior.\n\nA passkey does not by itself fix a support process that grants replacement access too easily. Test legitimate recovery as well as rejection. Citing NIST guidance is not a claim that the application meets a particular assurance level."
    },
    {
      "id": "what-this-check-proves",
      "title": "What this check proves",
      "paragraphs": [],
      "markdown": "The example answers one question: can the tested session replace its factor without the required proof? It does not test phone-number ownership, every identity-provider setting or a real support conversation. OfRoot Repository Check can flag selected staged-code patterns, but these live decisions need application and process testing.\n\nDOJ’s sentencing update prompted this guide. Neither the case nor this fictional exercise establishes a vulnerability in your application."
    }
  ],
  "sources": [
    {
      "label": "DOJ sentencing release, November 17, 2026",
      "href": "https://www.justice.gov/usao-cdca/pr/british-national-sentenced-6-years-federal-prison-hacking-companies-and-stealing-least"
    },
    {
      "label": "NIST SP 800-63B-4, phishing resistance",
      "href": "https://pages.nist.gov/800-63-4/sp800-63b.html#phishing"
    },
    {
      "label": "OWASP Multifactor Authentication Cheat Sheet, changing factors",
      "href": "https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html#changing-mfa-factors"
    }
  ],
  "modifiedAt": "2026-12-28"
};
