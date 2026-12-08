import type { SecurityArticleContent } from './application-security-content';

const sources = [
  { label: 'College Board incident statement: updated December 7 at 8:15 PM EST', href: 'https://newsroom.collegeboard.org/securityupdate' },
  { label: 'OWASP Forgot Password Cheat Sheet', href: 'https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html' },
  { label: 'OWASP Session Management Cheat Sheet', href: 'https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html' },
  { label: 'CSS Profile service homepage: checked December 8', href: 'https://cssprofile.collegeboard.org/' },
];

export const COLLEGE_BOARD_NEWS: SecurityArticleContent = {
  kind: 'news', publishedAt: '2026-12-03', modifiedAt: '2026-12-08', sourcesCheckedAt: '2026-12-08',
  slug: 'college-board-account-access-password-reset-update',
  href: '/news/college-board-account-access-password-reset-update',
  title: 'College Board plans phased professional account creation; CSS Profile remains unavailable',
  label: 'Signal / U.S. incident update',
  description: 'College Board’s December 7 update outlines a phased return of professional account creation while password resets continue.',
  summary: 'College Board expects to begin restoring some professional account-creation capabilities in phases this week. Its December 7 notice confirms neither availability nor a CSS Profile reopening. Precautionary password resets and the investigation continue; earlier findings involved basic account information and some unauthorized reset requests.',
  summarySourceIds: [1, 4],
  sections: [
    {
      id: 'confirmed', title: 'What the disclosure establishes',
      paragraphs: [
        'The statement, first dated November 27 and updated December 7 at 8:15 PM EST, reports no evidence of improper test-score or test-content repository access. It gives no affected-user count or specific technical entry method. College Board’s attribution to AI tools is preliminary.',
      ],
      sourceIds: [1],
    },
    {
      id: 'sat-access', title: 'A restoration plan is not a reopened service',
      paragraphs: [
        'The phased plan covers certain capabilities for professionals, not a blanket reopening of all account creation. CSS Profile’s homepage still reports it unavailable. The earlier December 5 SAT report and December 18 score date remain separate from these access restrictions.',
      ],
      sourceIds: [1, 4],
    },
    {
      id: 'recovery', title: 'Recovery involves more than a new password',
      paragraphs: [
        'College Board reports session sign-outs, forced password resets, disabled affected accounts and one-time sign-in codes. Use CollegeBoard.org’s recovery tools. The notice does not establish that every CSS Profile record was accessed.',
      ],
      sourceIds: [1],
    },
    {
      id: 'engineering-check', title: 'OfRoot’s check: can an old session still read data?',
      paragraphs: [
        'A browser session can carry access independently of the password entered at sign-in. Our companion guide uses one synthetic account in two browsers to check what happens after a completed reset. It tests the old sessions and a fresh sign-in separately, following a stated recovery policy.',
        'This is a general application test design. The disclosure does not identify an old-session flaw as the cause of College Board’s incident.',
      ],
      sourceIds: [2, 3],
    },
  ],
  sourceNote: 'Sources checked December 8. The incident statement was updated December 7 at 8:15 PM EST; the date of the underlying intrusion is not established here. College Board supplies the incident facts; OfRoot’s session test is separate analysis.',
  sources,
};

export const SESSION_REVOCATION_GUIDE: SecurityArticleContent = {
  kind: 'guide', publishedAt: '2026-12-03', modifiedAt: '2026-12-08', sourcesCheckedAt: '2026-12-08',
  slug: 'check-old-sessions-after-password-reset',
  href: '/blog/check-old-sessions-after-password-reset',
  title: 'After a password reset, can an old session still read data?',
  label: 'Application security / Practical guide',
  description: 'Use one synthetic account and two browser sessions to separate password replacement from ending existing access.',
  summary: 'A successful password reset does not prove that existing browser sessions have ended. State the recovery policy, complete a valid reset, and test each old session against a protected read. Then verify a fresh sign-in. A changed screen or a timeout cannot substitute for a definite server response.',
  sections: [
    {
      id: 'policy', title: 'Choose the result before running the check',
      paragraphs: [
        'A session is the proof of sign-in that a browser sends with later requests. Changing the password and invalidating that proof are separate controls. OWASP recommends offering to invalidate existing sessions after an ordinary reset or doing so automatically; suspected account compromise also requires a broader recovery review.',
        'Use an authorized, isolated environment. For this fictional example, the application’s policy automatically ends all existing sessions after a completed password reset. A request for a reset alone does not change the account. The steps below are expected outcomes, not results of a test we ran.',
      ],
      sourceIds: [2, 3],
    },
    {
      id: 'example', title: 'One account, two sessions, one private record',
      paragraphs: [
        'Create synthetic account DEMO-USER and a private record DEMO-17. Sign in through browser profiles A and B. Both should be able to read that record before the reset. Keep the two sessions distinct; two tabs in one profile usually share the same cookie.',
      ],
      points: [
        'Request a reset from a signed-out profile C using the isolated test inbox. Before a valid reset is completed, the request alone should not change the account under this policy.',
        'Complete the normal reset flow with a valid, unused reset token and a new test password. Do not manually sign out A or B or revoke their sessions; the reset flow must perform the promised invalidation.',
        'Repeat the protected DEMO-17 read with each old session from A and B. Both must receive a definite authentication denial or reauthentication requirement, with no record data in the response.',
        'Sign in afresh from C with the new password and the application’s required factors. The new session should read DEMO-17. The old password should not create a new session.',
      ],
      sourceIds: [2, 3],
    },
    {
      id: 'evidence', title: 'Check the server response, not just the screen',
      paragraphs: [
        'A browser may keep showing a previously loaded record. Inspect a new protected request and its response. A login screen is insufficient if another API still returns the data. A timeout is inconclusive; obtain a definite response before recording access as denied.',
        'Record the application version, test account identifier, request time, expected policy and allow-or-deny result. Keep passwords, reset links, cookies and authorization headers out of the report. A successful UI redirect alone does not show that the server rejected an old session.',
      ],
    },
    {
      id: 'failure', title: 'If an old session still works, trace what grants access',
      paragraphs: [
        'For a server-managed session, check that reset completion invalidates the account’s existing session records and that protected requests consult that state. Clearing a cookie in one browser cannot remove another browser’s session at the server.',
        'If the application accepts independently valid access tokens, inspect the actual issuer and API rules. Removing a refresh token does not by itself prove an already-issued access token is rejected. Choose an enforcement mechanism that meets the stated recovery policy, then repeat the same protected reads. Do not call a remaining access window immediate revocation.',
      ],
      sourceIds: [3],
    },
    {
      id: 'incident-context', title: 'Keep the test separate from the incident findings',
      paragraphs: [
        'College Board reports session sign-outs and password resets as protective measures. Its disclosure does not demonstrate the fictional failure above. If an account may be compromised, its owner and response team must also review recovery addresses, enrolled factors and other access; passing this session test does not establish complete recovery.',
      ],
      sourceIds: [1, 2],
    },
  ],
  sources,
};
