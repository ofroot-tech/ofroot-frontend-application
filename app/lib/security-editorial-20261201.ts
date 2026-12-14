import type { SecurityArticleContent } from './application-security-content';

const sources = [
  { label: 'College Board incident statement: updated December 11 at 9:00 PM EST', href: 'https://newsroom.collegeboard.org/securityupdate' },
  { label: 'OWASP Forgot Password Cheat Sheet', href: 'https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html' },
  { label: 'OWASP Session Management Cheat Sheet', href: 'https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html' },
  { label: 'CSS Profile service homepage: checked December 14', href: 'https://cssprofile.collegeboard.org/' },
];

export const COLLEGE_BOARD_NEWS: SecurityArticleContent = {
  kind: 'news', publishedAt: '2026-12-03', modifiedAt: '2026-12-14', sourcesCheckedAt: '2026-12-14',
  slug: 'college-board-account-access-password-reset-update',
  href: '/news/college-board-account-access-password-reset-update',
  title: 'College Board restores student account creation; CSS Profile and IDOC remain offline',
  label: 'Signal / U.S. incident update',
  description: 'New accounts can be created again. Remaining professional account functions and financial-aid services have separate restoration targets.',
  summary: 'College Board says student and professional account creation is restored across its sites as of December 11. Remaining professional account-management functions have a separate restoration target. CSS Profile and Institutional Document Service (IDOC) remain offline; some financial-aid functionality is targeted over several weeks, with timing subject to change.',
  summarySourceIds: [1, 4],
  sections: [
    {
      id: 'availability', title: 'Account creation and application access have different states',
      paragraphs: ['The December 11, 9:00 PM EST update confirms students, including those registering for upcoming exams, can create accounts again. It targets the following week for remaining professional account-management functions; that is an estimate, not confirmation that they are restored.', 'The CSS Profile homepage still reports it unavailable. Check official institution and College Board instructions; a restoration target is not a guaranteed reopening date.'],
      sourceIds: [1, 4],
    },
    {
      id: 'investigation', title: 'Personal-information impact is still under review',
      paragraphs: ['College Board continues precautionary password resets and its investigation into the nature, scope and personal-information impact of the incident. Its earlier findings described basic account information and some unauthorized reset requests; this update does not supply an affected-user count.'],
      sourceIds: [1],
    },
    {
      id: 'engineering-check', title: 'Check a working fresh session before judging old sessions',
      paragraphs: ['Our companion guide uses synthetic account DEMO-USER and private record DEMO-17. After the reset, fresh session C must successfully read the record before failures from old sessions A and B can support the test conclusion. An unavailable feature is not evidence that reset invalidation worked.', 'These are expected outcomes under the fictional recovery policy, not observed College Board results or a claim about the incident’s technical cause.'],
      sourceIds: [2, 3],
    },
  ],
  sourceNote: 'Sources checked December 14. Restoration targets and investigation findings remain separate; no intrusion date is inferred from the statement update.',
  sources,
};

export const SESSION_REVOCATION_GUIDE: SecurityArticleContent = {
  kind: 'guide', publishedAt: '2026-12-03', modifiedAt: '2026-12-11', sourcesCheckedAt: '2026-12-14',
  slug: 'check-old-sessions-after-password-reset',
  href: '/blog/check-old-sessions-after-password-reset',
  title: 'After a password reset, can an old session still read data?',
  label: 'Application security / Practical guide',
  description: 'Use one synthetic account and two browser sessions to separate password replacement from ending existing access.',
  summary: 'A successful password reset does not prove that existing sessions have ended. State the recovery policy, complete the reset, and verify that a fresh session can read the protected test record. Then check the old sessions. If the fresh read fails, old-session failures do not establish that reset invalidation worked.',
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
        'Sign in afresh from C with the new password and required factors, and verify that the permitted DEMO-17 read succeeds. This working read is the comparison that shows the record is available to the account. The old password must not create a new session.',
        'With the fresh-session read working, repeat the protected DEMO-17 read with each old session from A and B. Both must receive a definite authentication denial or reauthentication requirement, with no record data in the response.',
      ],
      sourceIds: [2, 3],
    },
    {
      id: 'evidence', title: 'Check the server response, not just the screen',
      paragraphs: [
        'A browser may keep showing a previously loaded record. Inspect a new protected request and its response. A login screen is insufficient if another API still returns the data. A timeout is inconclusive; obtain a definite response before recording access as denied. If the permitted read also fails for fresh session C, the control has not passed. Keep the old-session result inconclusive until the fresh read works; a disabled feature cannot prove session invalidation.',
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
