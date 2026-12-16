import type { SecurityArticleContent } from './application-security-content';

const sources = [
  { label: 'College Board incident statement: updated December 15 at 4:00 PM EST', href: 'https://newsroom.collegeboard.org/securityupdate' },
  { label: 'OWASP Forgot Password Cheat Sheet', href: 'https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html' },
  { label: 'OWASP Session Management Cheat Sheet', href: 'https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html' },
  { label: 'CSS Profile service homepage: checked December 16', href: 'https://cssprofile.collegeboard.org/' },
  { label: 'College Board General FAQ: restored accounts and ongoing investigation, checked December 16', href: 'https://newsroom.collegeboard.org/securityupdate/faq/general' },
];

export const COLLEGE_BOARD_NEWS: SecurityArticleContent = {
  kind: 'news', publishedAt: '2026-12-03', modifiedAt: '2026-12-16', sourcesCheckedAt: '2026-12-16',
  slug: 'college-board-account-access-password-reset-update',
  href: '/news/college-board-account-access-password-reset-update',
  title: 'College Board restores account settings; CSS Profile and IDOC remain offline',
  label: 'Signal / U.S. incident update',
  description: 'Student and professional account functions are available again. Financial-aid applications remain a separate restoration effort.',
  summary: 'College Board’s December 15 update says all affected student and professional account functions are restored, including professional profile settings and dashboards. CSS Profile and Institutional Document Service (IDOC) remain unavailable. The coming-weeks target concerns certain institutional functions, including viewing submitted applications, rather than a confirmed full reopening.',
  summarySourceIds: [1, 4],
  sections: [
    {
      id: 'availability', title: 'Account creation and application access have different states',
      paragraphs: ['The December 15, 4:00 PM EST notice says education professionals can view and update profile information and manage access through dashboards for available tools. It reports all account functionality affected by the incident available again to students and professionals.', 'The CSS Profile homepage still reports it unavailable. The notice targets the coming weeks for selected institutional functionality, including access to submitted applications. Check official guidance; a target does not establish that a function is available.'],
      sourceIds: [1, 4],
    },
    {
      id: 'investigation', title: 'Personal-information impact is still under review',
      paragraphs: ['The General FAQ still describes an ongoing investigation into the personal-information impact. Earlier findings included basic account information and some unauthorized reset requests. Restored account functions do not settle who was affected or the full data scope.'],
      sourceIds: [5],
    },
    {
      id: 'engineering-check', title: 'Check restored settings as well as protected reads',
      paragraphs: ['Our companion guide uses synthetic account DEMO-USER and private record DEMO-17. It now checks a settings write separately from a protected read: a fresh session can change a synthetic display name, while an old session must be denied and leave the stored value unchanged. An unavailable settings route cannot prove session invalidation.', 'These are expected outcomes under the fictional recovery policy, not observed College Board results or a claim about the incident’s technical cause.'],
      sourceIds: [2, 3],
    },
  ],
  sourceNote: 'Sources checked December 16. Restoration targets and investigation findings remain separate; no intrusion date is inferred from the statement update.',
  sources,
};

export const SESSION_REVOCATION_GUIDE: SecurityArticleContent = {
  kind: 'guide', publishedAt: '2026-12-03', modifiedAt: '2026-12-16', sourcesCheckedAt: '2026-12-16',
  slug: 'check-old-sessions-after-password-reset',
  href: '/blog/check-old-sessions-after-password-reset',
  title: 'After a password reset, can an old session still read or change data?',
  label: 'Application security / Practical guide',
  description: 'Use one synthetic account and two browser sessions to separate password replacement from ending existing access.',
  summary: 'A successful password reset does not prove that existing sessions have ended. Verify that a fresh session can read the private test record, then check the old sessions. Test settings changes separately: a permitted fresh-session write must work, while an old-session attempt must be denied and leave stored state unchanged. An unavailable legitimate path leaves that check inconclusive.',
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
      id: 'settings-write', title: 'Test a settings change as its own protected path',
      paragraphs: [
        'Extend the fictional account with display name Demo Original. Repeat the original sign-in and reset setup in clean, equivalent fixtures for the permitted case and each old-session case. Let reset completion invalidate A and B; do not manually sign them out to prepare the check.',
        'In the permitted case, fresh session C changes the display name to Demo Updated through the normal settings route. Require a definite success response and verify the stored value with a fresh read. If this legitimate write is unavailable or fails, the write control has not passed.',
        'In separate old-session cases starting from Demo Original, A or B submits a change to Demo Unverified through that same route after the reset. Require a definite authentication denial and verify with fresh session C that the stored name is still Demo Original. A rejected read does not prove that a different write endpoint checks session invalidation. These are expected results, not an executed settings test.',
        'Keep normal request protections in place, including each session’s own CSRF token, which helps prevent another site submitting changes. Do not substitute C’s session-bound token or disable that protection. A CSRF, input-validation or role-permission error alone leaves session invalidation inconclusive; record the actual failure reason.',
      ],
      sourceIds: [2, 3],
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
      sourceIds: [5, 2],
    },
  ],
  sources,
};
