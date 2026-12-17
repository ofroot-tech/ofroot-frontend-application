import type { SecurityArticleDraft } from './application-security-content';

const sources = [
  { label: 'Athene Form 8-K, December 14, 2026, Item 8.01', href: 'https://ir.athene.com/sec-filings/all-sec-filings/content/0001527469-26-000095/ahl-20261214.htm' },
  { label: 'OWASP Multifactor Authentication Cheat Sheet: resetting and changing factors', href: 'https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html' },
  { label: 'NIST SP 800-63B-4: account recovery', href: 'https://pages.nist.gov/800-63-4/sp800-63b/events/#account-recovery' },
];

export const ATHENE_INCIDENT_NEWS: SecurityArticleDraft = {
  kind: 'news', status: 'draft', preparedAt: '2026-12-15', sourcesCheckedAt: '2026-12-15',
  slug: 'athene-discloses-december-security-incident',
  href: '/news/athene-discloses-december-security-incident',
  title: 'Athene discloses unauthorized access; personal-information scope remains under review',
  label: 'Signal / U.S. incident disclosure',
  description: 'Detection on December 9 preceded the December 14 filing. An affected-person count and entry path are undisclosed.',
  summary: 'Athene reports unauthorized activity on certain systems and anticipates personal-information access involving a substantial number of individuals. Its investigation continues. The company reports no evidence of resulting company or customer fund loss; that finding does not settle the personal-information impact.',
  summarySourceIds: [1],
  sections: [
    {
      id: 'dates', title: 'Detection and disclosure are different dates',
      paragraphs: ['The December 14 filing says Athene detected the activity December 9 and took some systems offline. It does not establish when intrusion began.'],
      sourceIds: [1],
    },
    {
      id: 'scope', title: 'Continuing operations do not settle the data investigation',
      paragraphs: ['Athene says business largely continues as usual and believes unauthorized access is contained. The nature and full impact remain unknown. No specific affected-person count or personal-data fields are provided.'],
      sourceIds: [1],
    },
    {
      id: 'engineering-question', title: 'Check recovery requests without assuming an entry path',
      paragraphs: ['The filing reports strengthened verification for information and system-access requests. It does not identify a helpdesk or MFA failure as the cause.', 'Our guide asks whether an unverified request can replace a sign-in factor. It checks stored account state and a separate legitimate recovery path using synthetic accounts. These are proposed engineering checks, not findings about Athene.'],
      sourceIds: [1, 2, 3],
    },
  ],
  sourceNote: 'Sources checked December 15. Company findings remain preliminary; OfRoot’s example is separate analysis.',
  sources,
};

export const SUPPORT_RECOVERY_GUIDE: SecurityArticleDraft = {
  kind: 'guide', status: 'draft', preparedAt: '2026-12-15', sourcesCheckedAt: '2026-12-15',
  slug: 'test-support-assisted-factor-recovery',
  href: '/blog/test-support-assisted-factor-recovery',
  title: 'Can support replace a sign-in factor using only a name and email?',
  label: 'Application security / Practical guide',
  description: 'Use two clean synthetic accounts to check that an unverified request changes nothing while legitimate recovery still works.',
  summary: 'A name and email identify an account; they do not establish who is requesting access. Check the recovery policy against two independent cases: an impersonator without the required proof, and an owner who supplies it. Inspect the stored factors and a fresh sign-in, rather than judging the result from a support ticket or error screen.',
  sections: [
    {
      id: 'policy', title: 'State which proof this recovery route requires',
      paragraphs: ['An authentication factor is a kind of proof used to sign in. Replacing a registered authenticator changes who can produce that proof. OWASP distinguishes changing a factor you still control from recovering an account after losing it. Ordinary factor changes should require reauthentication with an enrolled factor; a lost-factor route needs its own rigorous checks.', 'This fictional example uses an authorized, isolated application. Its lost-factor policy requires the existing password plus an unused recovery code saved before the loss. Support cannot waive that proof or send a usable recovery token to a new address supplied in the request. This is a chosen test policy, not a claim of NIST certification. The outcomes below are expected, not tests we ran.'],
      sourceIds: [2, 3],
    },
    {
      id: 'baseline', title: 'Start two independent accounts from a known state',
      paragraphs: ['Create synthetic accounts RECOVERY-A and RECOVERY-B. Each has its own password, unused recovery code, trusted contact and registered authenticator F1. Confirm legitimate sign-in and a permitted private test-record read for each. Record the registered factors, recovery contacts, roles and access grants before either request.', 'Keep the fixtures independent. The failed request for A must not create state that the successful check for B depends on. Use synthetic contact details and an isolated notification sink; no email needs to leave the test environment.'],
    },
    {
      id: 'denied', title: 'A request with account details alone must not grant access',
      paragraphs: ['For RECOVERY-A, the impersonator knows the name and email but has neither the password nor the recovery code. Submit a lost-factor request through the normal support route asking to register replacement F2 and use a new contact address.', 'Under this policy, the request stays unverified or is denied. Check stored state: F1 and the trusted contact remain unchanged, F2 is absent, and no new session, role, usable recovery token or access grant was created. A pending ticket or audit entry is acceptable. Confirm the original permitted sign-in/read still works; a route that breaks access for everyone has not passed.'],
      sourceIds: [2, 3],
    },
    {
      id: 'allowed', title: 'The separate legitimate recovery must work',
      paragraphs: ['For clean RECOVERY-B, complete the normal recovery flow with its password and unused saved code. The fictional policy retires F1 when F2 is bound. Verify those exact stored bindings, then obtain a fresh sign-in with the password and F2 and read the permitted test record. F1 must no longer satisfy the factor check.', 'Try the spent recovery code again: it must not authorize another replacement or create another grant. Check required notifications in the isolated sink. Treat existing sessions and independently issued tokens separately; binding F2 does not by itself prove they ended.'],
      sourceIds: [2, 3],
    },
    {
      id: 'evidence', title: 'Record a definite result and the remaining boundary',
      paragraphs: ['Keep the tested version, policy, fixture identifiers, before/after state and fresh allow-or-deny responses. A timeout or an error screen alone is inconclusive. Keep passwords, usable recovery codes, cookies and customer records out of shared evidence.', 'If the claimant cannot supply the selected recovery proof, follow the application’s documented escalation process. Do not invent an operator override to make this test pass. Other recovery methods and assurance levels need their own review.', 'Athene’s filing supplies current context for reviewing access requests. It does not establish the fictional failure described here or show how Athene’s recovery system works.'],
      sourceIds: [1, 2, 3],
    },
  ],
  sources,
};
