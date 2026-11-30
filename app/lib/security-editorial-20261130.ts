import type { SecurityArticleDraft } from './application-security-content';

const sources = [
  { label: 'Acquia status: November 30, 04:53 UTC service update', href: 'https://status.acquia.com/incidents/h7p2shzyb9r3' },
  { label: 'Acquia customer actions: updated November 29, 19:23 UTC', href: 'https://docs.acquia.com/resources/help/102016-customer-actions-november-2026-security-incident' },
  { label: 'Acquia Cloud Platform API v2 authentication', href: 'https://docs.acquia.com/acquia-cloud-platform/cloud-platform-api-v2-authentication' },
  { label: 'OWASP Secrets Management Cheat Sheet', href: 'https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html' },
];

export const ACQUIA_RECOVERY_NEWS: SecurityArticleDraft = {
  kind: 'news', status: 'draft', preparedAt: '2026-11-30', sourcesCheckedAt: '2026-11-30',
  slug: 'acquia-sign-in-restored-code-studio-key-replacement',
  href: '/news/acquia-sign-in-restored-code-studio-key-replacement',
  title: 'Acquia restores sign-in; Code Studio keys still need replacing',
  label: 'Signal / Incident recovery update',
  description: 'Acquia’s latest service update separates restored access from the credential work customers still need to finish.',
  summary: 'Acquia says sign-in and several connected services returned at 04:00 UTC on November 30. Code Studio customers still need new keys, and Pipelines may remain degraded. Being able to sign in does not establish that a customer’s automated jobs are working again.',
  summarySourceIds: [1],
  sections: [
    {
      id: 'restored-access', title: 'What the latest service update confirms',
      paragraphs: [
        'The 04:53 UTC update says AcquiaID, Cloud UI, Cloud API, Code Studio and other listed services are available. It gives no time for full Pipelines restoration. Cloud log downloads remain unavailable.',
        'This is a service-access update, not a declaration that incident recovery is complete. Check the current status entry before planning a restart.',
      ],
      sourceIds: [1],
    },
    {
      id: 'customer-actions', title: 'The key replacement is customer work too',
      paragraphs: [
        'Acquia’s November 29 instructions add a Code Studio recovery step. The provider says it revoked user-owned secret and API keys present there as a precaution. It replaced some keys, but customers must reconfigure most; pipelines may fail until that work is done.',
        'The investigation’s finding about copied configuration and environment variables remains preliminary. These sources do not identify U.S.-specific victims or establish that every stored credential was stolen.',
      ],
      sourceIds: [2],
    },
    {
      id: 'engineering-check', title: 'Check the job and the old credential separately',
      paragraphs: [
        'For your own recovery review, verify one permitted operation with the replacement credential, then verify that the retired credential is rejected by its issuing service. A successful login or a changed environment variable answers neither question. Check any already-issued access tokens separately.',
        'The companion guide works through a fictional two-key example, including a timeout that must not be mistaken for successful revocation. This is general engineering guidance, not an assessment of an Acquia customer.',
      ],
      sourceIds: [3, 4],
    },
  ],
  sourceNote: 'Sources checked November 30. Acquia supplies the incident and service facts; the replacement-key example is OfRoot’s separate analysis.',
  sources,
};

export const CREDENTIAL_REPLACEMENT_GUIDE: SecurityArticleDraft = {
  kind: 'guide', status: 'draft', preparedAt: '2026-11-30', sourcesCheckedAt: '2026-11-30',
  slug: 'verify-replacement-api-key-and-revoke-old-key',
  href: '/blog/verify-replacement-api-key-and-revoke-old-key',
  title: 'A new API key works. Does the old one still work too?',
  label: 'Application security / Practical guide',
  description: 'Use two synthetic keys and one harmless inventory request to check the replacement, the retired key and the evidence a timeout cannot give you.',
  summary: 'A key replacement needs two checks: the new credential performs the intended operation, and the old credential no longer grants access. Changing a stored value or restarting an app does not revoke a credential at its issuer. Already-issued tokens and sessions need their own checks.',
  sections: [
    {
      id: 'worked-example', title: 'One inventory request, two test keys',
      paragraphs: [
        'This fictional example uses an isolated inventory service, synthetic item DEMO-17 and two test-key identifiers: A and B. It accepts keys directly, without issuing bearer tokens. Key A currently allows a read of DEMO-17. Key B is its replacement with the same limited read permission.',
        'Use the same harmless request for each check so the credential is the only thing that changes. The list below describes the expected outcomes of this test design.',
      ],
      points: [
        'Before: the application uses A and reads DEMO-17 successfully.',
        'Change: configure the test application to use B. Confirm its actual running process reads DEMO-17 with B, rather than relying on a saved settings screen.',
        'Incomplete replacement: try A directly against the test issuer. If A still reads the item, changing the application did not retire it.',
        'Complete for this test: revoke A at the issuer. B still reads DEMO-17; A receives an authentication denial and no item data.',
        'Inconclusive: a timeout with A proves only that no response arrived. Restore connectivity and obtain a definite result before recording the denial as checked.',
      ],
    },
    {
      id: 'issuer', title: 'Remove the access at the service that grants it',
      paragraphs: [
        'Deleting A from your environment settings removes one copy. It does not tell the inventory service to stop accepting A. Revocation belongs at the issuing service. Use that service’s documented removal or revocation process and verify its promised behavior.',
        'The example demonstrates a planned test replacement. In a suspected compromise, the incident response owner may need to revoke access immediately, before every consumer is ready. Do not delay containment simply to follow the example’s order.',
      ],
      sourceIds: [4],
    },
    {
      id: 'derived-tokens', title: 'An API key and the token it creates are different credentials',
      paragraphs: [
        'Some APIs exchange a long-lived key and secret for a temporary access token. Acquia documents that pattern for Cloud Platform API v2, with a token lifetime of 300 seconds. The direct-key example above does not test that second credential.',
        'For a provider that issues tokens, check both whether the retired key can obtain a new token and what happens to tokens issued earlier. Verify the provider’s revocation and expiry rules; do not assume removing the parent key immediately cancels every existing token or session.',
      ],
      sourceIds: [3],
    },
    {
      id: 'consumers', title: 'Check the worker that actually uses the key',
      paragraphs: [
        'The website may have B while a scheduled job or queue worker still has A. In the isolated example, run one inventory read from each real consumer path and verify the credential identifier used. An old process, cached secret or missed deployment can explain why a settings change did not reach the job.',
        'Keep key identifiers, environment, request ID, time and allow/deny result in the review record. Keep secret values and authorization headers out. If a replacement fails, use a fresh approved credential or an earlier application version configured with the new credential. Re-enabling a key suspected of exposure is not a safe rollback.',
      ],
      sourceIds: [4],
    },
    {
      id: 'context', title: 'Why this check matters during service recovery',
      paragraphs: [
        'Acquia’s Code Studio recovery instructions are the context for this guide. They do not make this fictional direct-key service a reproduction of the incident. Use the current vendor instructions for affected products, and use this example to frame the two questions your own implementation must answer.',
      ],
      sourceIds: [1, 2],
    },
  ],
  sources,
};
