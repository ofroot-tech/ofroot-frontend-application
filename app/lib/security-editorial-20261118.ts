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
      id: 'case', title: 'A sentencing update about 2021–2023 intrusions',
      paragraphs: [
        'DOJ’s November 17, 2026 release reports a 72-month sentence in a case involving SMS phishing and SIM swapping from September 2021 to April 2023. It describes stolen employee credentials and phone-number takeovers used to access accounts, and at least $11.6 million in virtual currency stolen from U.S. individual victims.',
        'This is a court update about historical conduct. It does not establish a new November breach, a new nationwide campaign or exposure at your company.',
      ],
      sourceIds: [1],
    },
    {
      id: 'account-access', title: 'Why it matters to an application team',
      paragraphs: [
        'A strong sign-in screen is only one way into an account. Phone-number changes, lost-factor recovery and support-assisted resets may let someone replace the proof used at sign-in. That is a reason to examine your own recovery paths, not a diagnosis of this case’s application controls.',
        'NIST says manually entered one-time codes are not phishing-resistant. OWASP recommends reauthentication with an existing enrolled factor before an ordinary MFA-factor change, rather than trusting an active session alone. Losing every enrolled factor needs a separate recovery process with its own identity checks.',
      ],
      sourceIds: [2, 3],
    },
    {
      id: 'try-one-path', title: 'Start with one factor-replacement request',
      paragraphs: [
        'In a test account, try replacing an MFA factor with only the current session. Then repeat with the required existing factor. The companion guide shows the two expected outcomes and distinguishes normal replacement from lost-factor recovery. A repository scan cannot test a support agent’s decisions or an identity provider’s live settings.',
      ],
    },
  ],
  sourceNote: 'DOJ supplies the case facts. OfRoot’s suggested checks are separate analysis.',
  sources,
};

export const ACCOUNT_RECOVERY_GUIDE: SecurityArticleContent = {
  publishedAt: '2026-11-19', sourcesCheckedAt: '2026-11-19', kind: 'guide',
  slug: 'review-account-recovery-and-mfa-changes', href: guidePath,
  title: 'Test MFA replacement with and without the existing factor',
  label: 'Application security / Practical guide',
  description: 'A concrete session-only MFA replacement test, with a separate path for users who have lost their factors.',
  summary: 'Use one test account and two browser sessions to check whether a session alone can replace an authentication factor. The legitimate replacement must work with the required proof; the session-only attempt must leave the factor unchanged. Test lost-factor recovery separately.',
  sections: [
    {
      id: 'start-here', title: 'A session should not be enough to replace MFA',
      paragraphs: [
        'Multifactor authentication, or MFA, adds proof beyond a password. Replacing that proof is a sensitive account change: someone holding a session should not automatically gain control of the next sign-in.',
        'OWASP recommends reauthentication with an existing enrolled factor and additional risk checks before an ordinary factor replacement. Lost-factor recovery is a different flow; requiring a factor the person no longer has would make that flow unusable.',
      ],
      sourceIds: [3],
    },
    {
      id: 'worked-example', title: 'Worked example: Alice’s session cannot replace Alice’s factor',
      paragraphs: [
        'Use a fictional account in an isolated test app. Alice has an enrolled security key. One test browser has her active session but cannot use that key; Alice’s own browser can complete the key challenge. The exercise represents a stolen-session risk without using a real stolen session.',
        'Both browsers attempt the same MFA-replacement action. These are illustrative expected outcomes, not measured results from a customer system.',
      ],
      points: [
        'Before: the session-only browser can enroll a replacement factor without proving control of the existing one.',
        'Fix: the server requires and validates the existing-factor challenge before completing normal replacement; a client-side prompt alone is insufficient.',
        'After: session-only replacement is denied and the enrolled factor stays unchanged. Alice completes the required challenge and can replace it.',
        'Separate recovery check: a user who has lost every factor follows the approved recovery process; an unverified request must not silently fall back to the normal replacement endpoint.',
      ],
      sourceIds: [3],
    },
    {
      id: 'other-doors', title: 'Check where the same change can happen',
      paragraphs: [
        'The account-settings screen may enforce the rule while a mobile API or support console skips it. Follow the factor replacement through each place that can perform it. Also check whether a phone-number update changes the destination for future recovery codes.',
        'For support-assisted recovery, ask what evidence the operator needs and what happens when that evidence is missing. A recovery exception should not become an undocumented shortcut around the normal proof.',
      ],
    },
    {
      id: 'authentication', title: 'A stronger sign-in method needs a usable recovery path',
      paragraphs: [
        'NIST distinguishes phishing-resistant methods from manually entered one-time codes, which can be relayed to an impostor. Evaluate a suitable passkey or security-key implementation, especially for sensitive roles, alongside its fallback and recovery behavior.',
        'A passkey does not by itself fix a support process that grants replacement access too easily. Test legitimate recovery as well as rejection. Citing NIST guidance is not a claim that the application meets a particular assurance level.',
      ],
      sourceIds: [2],
    },
    {
      id: 'what-the-test-proves', title: 'What this check proves',
      paragraphs: [
        'The example answers one question: can the tested session replace its factor without the required proof? It does not test phone-number ownership, every identity-provider setting or a real support conversation. OfRoot Repository Check can flag selected staged-code patterns, but these live decisions need application and process testing.',
        'DOJ’s sentencing update prompted this guide. Neither the case nor this fictional exercise establishes a vulnerability in your application.',
      ],
      sourceIds: [1],
    },
  ],
  sources,
};
