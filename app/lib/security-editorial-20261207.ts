import type { SecurityArticleContent } from './application-security-content';

const sources = [
  { label: 'Pipedream incident updates: latest December 10, 22:27 UTC', href: 'https://status.pipedream.com/' },
  { label: 'OWASP Authorization Cheat Sheet', href: 'https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html' },
  { label: 'OWASP Multi-Tenant Security Cheat Sheet', href: 'https://cheatsheetseries.owasp.org/cheatsheets/Multi_Tenant_Security_Cheat_Sheet.html' },
  { label: 'OWASP Insecure Direct Object Reference Prevention Cheat Sheet', href: 'https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html' },
];

export const PIPEDREAM_NEWS: SecurityArticleContent = {
  kind: 'news', publishedAt: '2026-12-08', modifiedAt: '2026-12-11', sourcesCheckedAt: '2026-12-11',
  slug: 'pipedream-workspace-invitation-incident-update',
  href: '/news/pipedream-workspace-invitation-incident-update',
  title: 'Pipedream Connect returns; Workflows and event recovery remain separate',
  label: 'Signal / Incident update',
  description: 'Connect is available. Client-secret users must rotate credentials, while Workflows and retained trigger events need separate checks.',
  summary: 'Pipedream confirmed Connect availability on December 10 at 22:27 UTC. Workflows remain disabled, and some integrations still need configuration or remain unavailable. Connect clients using a secret need a newly issued secret; private-key JWT clients are excluded from that rotation step.',
  summarySourceIds: [1, 2],
  sections: [
    {
      id: 'credentials', title: 'Preventive revocation is separate from confirmed theft',
      paragraphs: ['Pipedream proactively revoked its Connect client secrets and user API keys, reporting no evidence that those own-service credentials were compromised. The earlier December 3 theft involved static third-party API keys. These are different credential sets.', 'Its restoration guide says revoked credentials return 401. A changed error code does not by itself verify the application’s authentication, permissions or integration availability.'],
      sourceIds: [1, 2],
    },
    {
      id: 'events', title: 'Check which events can actually be recovered',
      paragraphs: ['The guide says events sent roughly December 4 at 17:03 UTC through December 8 at 16:00 UTC did not reach Pipedream. Webhook-trigger events received since December 8 are not automatically delivered: retrieve them per trigger. Only the last 100 events per trigger are retained, for up to 30 days.', 'Reconcile the documented window and available event IDs with your own source records. Do not assume a complete backlog or automatic replay. Workflows, polling triggers and CLI commands remain unavailable in the restoration guide.'],
      sourceIds: [2],
    },
    {
      id: 'permissions', title: 'A replacement credential still needs the right permissions',
      paragraphs: ['The authentication documentation now supports client and token scopes. Existing clients can retain broad access until narrowed, and previously issued tokens keep their earlier scopes until expiry, for up to one hour after a client-scope change.', 'Our companion key guide checks a permitted read, a forbidden change and the retired credential separately. These are fictional expected outcomes, not tests of Pipedream. The invitation guide covers the earlier workspace-access boundary.'],
      sourceIds: [3, 4],
    },
  ],
  sourceNote: 'Sources checked December 11. Connect availability does not establish full platform recovery or complete event retention. Follow the current app-specific restoration instructions.',
  sources: [sources[0], { label: 'Pipedream service restoration and retained-event limits', href: 'https://pipedream.com/docs/service-restoration' }, { label: 'Pipedream authentication and API client scopes', href: 'https://pipedream.com/docs/connect/api-reference/authentication#api-client-scopes' }, sources[1]],
};

export const WORKSPACE_INVITATION_GUIDE: SecurityArticleContent = {
  kind: 'guide', publishedAt: '2026-12-08', modifiedAt: '2026-12-11', sourcesCheckedAt: '2026-12-11',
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
