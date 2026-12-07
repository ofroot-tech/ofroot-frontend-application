import type { SecurityArticleContent } from './application-security-content';

const sources = [
  { label: 'Acquia status: recovery updates through December 7, 14:20 UTC', href: 'https://status.acquia.com/incidents/h7p2shzyb9r3' },
  { label: 'Acquia customer actions: December 4, 18:36 UTC changelog; December 3 page header', href: 'https://docs.acquia.com/resources/help/102016-customer-actions-november-2026-security-incident' },
  { label: 'Acquia Cloud Platform API v2 authentication', href: 'https://docs.acquia.com/acquia-cloud-platform/cloud-platform-api-v2-authentication' },
  { label: 'OWASP Secrets Management Cheat Sheet', href: 'https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html' },
];

export const ACQUIA_RECOVERY_NEWS: SecurityArticleContent = {
  kind: 'news', publishedAt: '2026-11-30', modifiedAt: '2026-12-07', sourcesCheckedAt: '2026-12-07',
  slug: 'acquia-sign-in-restored-code-studio-key-replacement',
  href: '/news/acquia-sign-in-restored-code-studio-key-replacement',
  title: 'Acquia ID is restored; customer recovery checks remain',
  label: 'Signal / Incident recovery update',
  description: 'Acquia’s December 7 notice confirms its identity service is restored, including user creation. Connector and credential checks remain separate.',
  summary: 'Acquia says Acquia ID is fully restored, including creating and adding users across products that use it. The December 7 notice still directs customers to the recovery actions. Its latest DAM connector update remains partial, and scheduled commands containing rotated credentials need their own checks.',
  summarySourceIds: [1, 2],
  sections: [
    {
      id: 'identity-restored', title: 'User creation is available again',
      paragraphs: ['At 14:20 UTC on December 7, Acquia reports its identity service fully restored. This supersedes the earlier restriction on creating and adding Acquia ID users. It does not announce that every DAM connector is restored or that each customer’s credential changes are complete.'],
      sourceIds: [1],
    },
    {
      id: 'scheduled-jobs', title: 'A credential inside a scheduled command is another consumer',
      paragraphs: ['The December 4, 18:36 UTC changelog adds a scheduled-job warning, although the page header still says December 3. Commands containing a credential need updating after rotation or the job will fail. Check the applicable vendor instructions; this is not a new finding of credential theft.'],
      sourceIds: [2],
    },
    {
      id: 'dam-connectors', title: 'Keep the two Drupal modules distinct',
      paragraphs: ['At 03:20 UTC on December 5, Acquia lists Acquia DAM Drupal Module 1.1.21 among working integrations. Drupal Media: Acquia DAM Module is still under reconnection, alongside integrations including WordPress and Zapier. Use the status for the actual connector you operate.'],
      sourceIds: [1],
    },
    {
      id: 'stored-credentials', title: 'Check stored copies and actual SSH access',
      paragraphs: ['The December 3, 16:15 UTC clarification explicitly includes the nobackup directory and SAML keys in the credential review. Reissuing a certificate also requires handling the old certificate and private key through the documented process.', 'A key appearing in Cloud Platform does not establish that SSH or Git accepts it. Acquia says to use a new name each time a key is added. Follow the applicable instructions and verify the intended connection rather than relying on the list entry.'],
      sourceIds: [2],
    },
    {
      id: 'restored-access', title: 'The new environment and connector requirements',
      paragraphs: [
        'The December 1, 16:01 UTC notice tells Cloud CDE customers to delete and recreate environments they still need. The 20:11 UTC notice requires Acquia DAM Drupal Module 1.1.21, which contains updated integration credentials. Earlier module versions encounter authorization errors.',
        'Before removing an environment, identify what must be retained and follow the supported recreation process. Apply only relevant outstanding steps, including any step-specific repeat requirements.',
      ],
      sourceIds: [1, 2],
    },
    {
      id: 'current-service-status', title: 'A configuration task that needs no action',
      paragraphs: [
        'At 13:30 UTC on December 2, Acquia reports Customer Data Platform operational again. It also says a Cloud Next task labeled Update environment config applies no configuration changes and requires no customer action. That task is separate from the Cloud CDE recreation requirement.',
        'The December 2, 20:38 UTC update directs new support cases to the support portal; email no longer accepts new cases.',
      ],
      sourceIds: [1],
    },
    {
      id: 'pipelines-restart', title: 'Pipelines users have steps to repeat',
      paragraphs: [
        'The November 30 Pipelines instructions require activation with a new token and external-repository reconnection, including users who completed the November 25–27 steps. Follow the conditional instructions for Cloud API tokens and encrypted YAML secrets. Replacing a credential does not establish that a job can start.',
      ],
      sourceIds: [2],
    },
    {
      id: 'customer-actions', title: 'The key replacement is customer work too',
      paragraphs: [
        'The existing Code Studio guidance requires users to replace keys Acquia revoked. Acquia replaced some keys, while most need customer configuration; pipelines may fail until that work is done.',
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
  sourceNote: 'Sources checked December 7. The identity-service notice is December 7, 14:20 UTC; the connector update is December 5. The customer-actions changelog has a December 4 entry despite its December 3 header. The investigation remains preliminary. The credential checks are OfRoot’s separate analysis, not proof that incident recovery is complete.',
  sources,
};

export const CREDENTIAL_REPLACEMENT_GUIDE: SecurityArticleContent = {
  kind: 'guide', publishedAt: '2026-11-30', modifiedAt: '2026-12-07', sourcesCheckedAt: '2026-12-07',
  slug: 'verify-replacement-api-key-and-revoke-old-key',
  href: '/blog/verify-replacement-api-key-and-revoke-old-key',
  title: 'A new API key works. Does the old one still work too?',
  label: 'Application security / Practical guide',
  description: 'Use two synthetic keys and one harmless inventory request to check the replacement, the retired key and the evidence a timeout cannot give you.',
  summary: 'A key replacement needs two checks: the new credential performs the intended operation, and the old credential no longer grants access. Changing a stored value or restarting an app does not revoke a credential at its issuer. Already-issued tokens, sessions and job triggers need their own checks.',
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
        'The website may have B while a scheduled job or queue worker still has A. Extend the fictional DEMO-17 example: the web process reads B from environment settings, but a worker loads A from a configuration file. After A is revoked, the expected result is that the web read succeeds and the worker read is denied. Update the worker’s approved secret binding, restart it if required, and repeat its actual read with B. These are expected outcomes, not observed test results. If a scheduler command contains A directly, changing the worker’s configuration file will not update that command. Replace that separate binding through the approved process and verify a run started by the scheduler, not only a manual run.',
        'Keep key identifiers, environment, request ID, time and allow/deny result in the review record. Keep secret values and authorization headers out. If a replacement fails, use a fresh approved credential or an earlier application version configured with the new credential. Re-enabling a key suspected of exposure is not a safe rollback.',
      ],
      sourceIds: [4],
    },
    {
      id: 'trigger-path', title: 'A working key does not prove the job can start',
      paragraphs: [
        'Extend the same isolated example: a repository event is meant to start the DEMO-17 inventory read. A direct read with B may succeed while the event starts no job. That result checks the key, but leaves the trigger path unverified.',
        'Send one test event through the normal trigger path. The expected result is a matching run identifier, a job using B and a successful read of DEMO-17. If a manual run works but the event creates no run, inspect event delivery and the repository connection. If the job starts but its read is denied, inspect its credential and permissions. Record these as separate results.',
        'Acquia’s November 30 instructions require Pipelines users to reactivate jobs and reconnect external repositories even after earlier recovery steps. This is separate from replacing Code Studio keys.',
      ],
      sourceIds: [2],
    },
    {
      id: 'context', title: 'Why this check matters during service recovery',
      paragraphs: [
        'Acquia’s December 4 changelog explicitly includes credentials in scheduled commands. Its earlier clarification includes credentials outside environment settings and warns that an SSH key can appear in a list without working. Its earlier CDE recreation and DAM module requirements still need their own checks. A passing inventory read does not verify those prerequisites.',
        'Before removing an environment, preserve what the supported recreation process requires and use the authorized change process. Then test the actual consumer path again. The inventory example is a separate test design, not a reproduction of Acquia’s incident.',
      ],
      sourceIds: [1, 2],
    },
  ],
  sources,
};
