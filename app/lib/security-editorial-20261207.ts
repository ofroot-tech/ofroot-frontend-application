import type { SecurityArticleContent } from './application-security-content';

const sources = [
  { label: 'Pipedream incident updates: December 5–8; latest December 8, 20:46 UTC', href: 'https://status.pipedream.com/' },
  { label: 'OWASP Authorization Cheat Sheet', href: 'https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html' },
  { label: 'OWASP Multi-Tenant Security Cheat Sheet', href: 'https://cheatsheetseries.owasp.org/cheatsheets/Multi_Tenant_Security_Cheat_Sheet.html' },
  { label: 'OWASP Insecure Direct Object Reference Prevention Cheat Sheet', href: 'https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html' },
];

export const PIPEDREAM_NEWS: SecurityArticleContent = {
  kind: 'news', publishedAt: '2026-12-08', modifiedAt: '2026-12-09', sourcesCheckedAt: '2026-12-09',
  slug: 'pipedream-workspace-invitation-incident-update',
  href: '/news/pipedream-workspace-invitation-incident-update',
  title: 'Pipedream moves Connect estimate to December 11; Workflows timing separate',
  label: 'Signal / Incident update',
  description: 'Connect availability is estimated for December 11. Accepted inbound events do not establish delivery to webhooks or workflows.',
  summary: 'Pipedream now estimates Connect availability by December 11 at 5 PM PST and will announce Workflows timing separately. It says inbound events are accepted, but they are not yet being sent to subscribed webhooks or workflows. These updates do not confirm full recovery.',
  summarySourceIds: [1],
  sections: [
    {
      id: 'sequence', title: 'Two access paths, reported after the incidents',
      paragraphs: ['The December 5 findings separate development-environment access and copied code on December 2 from invitation abuse, static API key theft and third-party calls on December 3. Suspicious attempts on December 4 prompted a shutdown.'],
      sourceIds: [1],
    },
    {
      id: 'recovery', title: 'Backend activity is not full restoration',
      paragraphs: ['The estimate, posted December 8 at 20:46 UTC, replaces the December 8 target. It is not confirmation that Connect has reopened.'],
      sourceIds: [1],
    },
    {
      id: 'webhooks', title: 'Accepted inbound events are not delivered events',
      paragraphs: ['The December 8, 17:38 UTC notice says inbound events have been accepted since 15:58 UTC, but are not yet being emitted to subscribed webhooks or workflows. Acceptance and downstream delivery are separate steps.'],
      sourceIds: [1],
    },
    {
      id: 'next-checks', title: 'Separate membership, credentials and service availability',
      paragraphs: ['Pipedream reports a limited subset of affected customers and no public count. Follow its direct credential instructions if notified; do not infer that every workspace was compromised.', 'For your own application, an invitation creates access. Our companion guide checks its recipient, workspace and role separately, then inspects the resulting membership. That test design is OfRoot’s analysis, not a reconstruction of Pipedream’s undisclosed implementation.'],
      sourceIds: [1, 2, 3],
    },
  ],
  sourceNote: 'Sources checked December 9. Recovery estimates are not confirmed availability. The practical test is OfRoot’s separate analysis.',
  sources,
};

export const WORKSPACE_INVITATION_GUIDE: SecurityArticleContent = {
  kind: 'guide', publishedAt: '2026-12-08', modifiedAt: '2026-12-10', sourcesCheckedAt: '2026-12-10',
  slug: 'check-workspace-invitation-boundaries',
  href: '/blog/check-workspace-invitation-boundaries',
  title: 'Can an invitation grant access to the wrong workspace?',
  label: 'Application security / Practical guide',
  description: 'Use two workspaces and a viewer invitation to check the recipient, role and membership created by acceptance.',
  summary: 'A valid-looking invitation page does not prove that the server grants the intended access. Test the intended recipient, a different signed-in user, and changed workspace or role fields with separate fresh invitations. Inspect both the response and resulting membership; an already expired or used link can hide a missing permission check.',
  sections: [
    {
      id: 'policy', title: 'Define one invitation before testing it',
      paragraphs: ['This fictional example uses an authorized isolated app, workspaces RED and BLUE, and synthetic users Sam and Lee. Neither user is a member. An authorized RED administrator invites Sam as a viewer. The stated policy permits only Sam to accept, only for RED, only as a viewer, before expiry, and once. Revoked invitations grant no access, and altered workspace or role fields must be rejected under this policy. These are expected outcomes, not a test we ran.', 'Use a separate clean fixture for every recipient or scope case and its positive control. Before issuing each fresh invitation, verify that the accepting actor has no membership or protected access in either workspace. Resetting only the token leaves membership from earlier checks and can hide a missing permission check. Use synthetic fixtures or a test inbox, without sending real invitations. Keep lifecycle cases in their own fixtures with their starting membership recorded.'],
    },
    {
      id: 'checks', title: 'Change one boundary at a time',
      paragraphs: [],
      points: ['Positive control: Sam accepts an unchanged, unused invitation. The server creates exactly one RED viewer membership. Sam can perform the permitted read, cannot perform an administrator action and has no BLUE access.', 'Recipient: signed-in Lee presents a fresh invitation intended for Sam. Expect a definite denial and no membership or new protected access for Lee. Check Sam’s positive control with a separate invitation.', 'Scope: signed-in Sam presents separate fresh invitations while changing the workspace selector to BLUE or the requested role to administrator. Expect rejection with no changed membership; the server must not trust those fields as authorization.', 'Lifecycle: test expired, revoked and already accepted invitations in separate fixtures. Expect no additional membership or privilege. Record those results separately from recipient and scope checks.'],
      sourceIds: [2, 3, 4],
    },
    {
      id: 'registration-approval', title: 'Check pending registrations as a separate access path',
      paragraphs: ['Acquia’s December 9 DAM notice requires approval for requests without a registration code and excludes automatic user creation through customer SSO. OfRoot’s test design below treats approval as its own access change.', 'Extend the fictional RED workspace example with separate clean fixtures for each case and its positive control. Sam’s registration request is pending, and neither Sam nor Lee has membership or protected access in RED or BLUE. The test policy requires an authorized RED administrator to approve a RED viewer role.'],
      points: ['Before approval: a fresh protected read by Sam must be denied. A pending label on the screen is not enough.', 'Without administrator authority: Sam and Lee each try to approve Sam’s request in separate fixtures. Expect a definite denial, the request still pending and no new membership or protected access.', 'Positive control: in a separate fixture, an authorized RED administrator approves the viewer request. Expect exactly one RED viewer membership, the permitted read, no administrator action and no BLUE access.', 'Check automatic SSO provisioning separately against its stated policy. A passing pending-request check does not cover that route.'],
      sourceIds: [2, 3, 5],
    },
    {
      id: 'evidence', title: 'Check the membership, not just the response',
      paragraphs: ['After each attempt, use an authorized roster read and a new request from the test user to compare access with the recorded starting state. An error response is insufficient if the server created membership before returning it. A hidden menu or timeout also leaves the permission decision unproven.', 'Record the app version, synthetic actor, expected workspace and role, invitation state, response and resulting membership. Keep usable invitation tokens, cookies and authorization headers out of reports. If concurrent acceptance matters, verify that two simultaneous requests cannot create extra memberships or broader access.'],
      sourceIds: [2, 3],
    },
    {
      id: 'fix', title: 'Enforce the decision where membership is created',
      paragraphs: ['Resolve the invitation’s workspace, recipient and allowed role from verified server state. Check the accepting identity and current invitation status before granting access. Apply the same rule at every acceptance route and make acceptance atomic so a reused token cannot create another grant.', 'Repeat the denied cases and the legitimate acceptance after a fix. Removing a visible invitation button does not protect another API route. This check covers one access transition; Pipedream’s public notice does not establish that its flaw behaved like this fictional example.'],
      sourceIds: [2, 3, 4],
    },
  ],
  sources: [...sources, { label: 'Acquia DAM registration approval update, December 9, 17:37 UTC', href: 'https://status.acquia.com/incidents/h7p2shzyb9r3' }],
};
