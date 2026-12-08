import type { SecurityArticleDraft } from './application-security-content';

const sources = [
  { label: 'Pipedream incident updates: December 5–8; latest December 8, 04:32 UTC', href: 'https://status.pipedream.com/' },
  { label: 'OWASP Authorization Cheat Sheet', href: 'https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html' },
  { label: 'OWASP Multi-Tenant Security Cheat Sheet', href: 'https://cheatsheetseries.owasp.org/cheatsheets/Multi_Tenant_Security_Cheat_Sheet.html' },
  { label: 'OWASP Insecure Direct Object Reference Prevention Cheat Sheet', href: 'https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html' },
];

export const PIPEDREAM_NEWS: SecurityArticleDraft = {
  kind: 'news', status: 'draft', preparedAt: '2026-12-07', sourcesCheckedAt: '2026-12-08',
  slug: 'pipedream-workspace-invitation-incident-update',
  href: '/news/pipedream-workspace-invitation-incident-update',
  title: 'Pipedream reports workspace invitation abuse and stolen API keys',
  label: 'Signal / Incident update',
  description: 'Pipedream is reassessing its recovery timeline; returning backend services do not establish webhook delivery or full availability.',
  summary: 'Pipedream says an attacker joined a limited number of workspaces through an invitation-system flaw on December 3, took some static API keys and made calls to third-party systems. Its December 8 update says the recovery timeline may change. Returning backend services do not establish that Connect, Workflows or webhook delivery are restored.',
  summarySourceIds: [1],
  sections: [
    {
      id: 'sequence', title: 'Two access paths, reported after the incidents',
      paragraphs: ['The December 5 findings distinguish development-environment access and copied code on December 2 from the invitation flaw on December 3. Further suspicious attempts on December 4 prompted a precautionary shutdown. Pipedream describes a subset of customers and end users, without a public affected count.'],
      sourceIds: [1],
    },
    {
      id: 'recovery', title: 'Backend activity is not full restoration',
      paragraphs: ['The December 8, 04:32 UTC update reports additional remediation complexity and promises a timing update by noon PST that day. That is a time for an announcement, not a service-restoration deadline. The earlier December 8, 5 PM PST Connect target is subject to confirmation or adjustment.'],
      sourceIds: [1],
    },
    {
      id: 'webhooks', title: 'Internal trigger activity is not webhook delivery',
      paragraphs: ['The December 7, 18:20 UTC update says some trigger-related backend services are returning but events are not yet being emitted to subscribed webhooks. It does not establish that customer endpoints received events.'],
      sourceIds: [1],
    },
    {
      id: 'next-checks', title: 'Separate membership, credentials and service availability',
      paragraphs: ['Pipedream says it contacted known affected customers and asked vendors to revoke impacted end-user keys. Follow official notices for your account; the disclosure does not establish that every reader or workspace was compromised.', 'For your own application, an invitation creates access. Our companion guide checks its recipient, workspace and role separately, then inspects the resulting membership. That test design is OfRoot’s analysis, not a reconstruction of Pipedream’s undisclosed implementation.'],
      sourceIds: [1, 2, 3],
    },
  ],
  sourceNote: 'Sources checked December 8. Incident dates, disclosure updates and recovery estimates are separate. Pipedream supplies the incident findings; the test design is OfRoot’s analysis.',
  sources,
};

export const WORKSPACE_INVITATION_GUIDE: SecurityArticleDraft = {
  kind: 'guide', status: 'draft', preparedAt: '2026-12-07', sourcesCheckedAt: '2026-12-08',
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
  sources,
};
