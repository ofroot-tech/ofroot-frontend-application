import type { SecurityArticleContent } from './application-security-content';

const sources = [
  { label: 'Acquia status: December 11 Site Factory rotation notice; December 14 AI restoration update', href: 'https://status.acquia.com/incidents/h7p2shzyb9r3' },
  { label: 'Acquia customer actions: December 7, 18:20 UTC changelog', href: 'https://docs.acquia.com/resources/help/102016-customer-actions-november-2026-security-incident' },
  { label: 'Acquia Cloud Platform API v2 authentication', href: 'https://docs.acquia.com/acquia-cloud-platform/cloud-platform-api-v2-authentication' },
  { label: 'OWASP Secrets Management Cheat Sheet', href: 'https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html' },
];

export const ACQUIA_RECOVERY_NEWS: SecurityArticleContent = {
  kind: 'news', publishedAt: '2026-11-30', modifiedAt: '2026-12-14', sourcesCheckedAt: '2026-12-14',
  slug: 'acquia-sign-in-restored-code-studio-key-replacement',
  href: '/news/acquia-sign-in-restored-code-studio-key-replacement',
  title: 'Acquia schedules Site Factory database rotation; check direct consumers',
  label: 'Signal / Incident recovery update',
  description: 'Site Factory database credentials are due to change during regional maintenance windows. A working pooled connection does not verify a replacement.',
  summary: 'Acquia’s December 11 notice schedules Site Factory database-credential rotation over several nights, with production windows beginning December 14 at 11 PM local region time. It warns of brief database downtime and tells customers to review custom credential references. The notice does not confirm rotation is complete.',
  summarySourceIds: [1],
  sections: [
    {
      id: 'rotation-window', title: 'Match the notice to the product and environment',
      paragraphs: ['For Site Factory, the announced nightly window is 11 PM–7 AM local region time: non-production from December 13 at 11 PM through December 17 at 7 AM; production from December 14 at 11 PM through December 18 at 7 AM. Acquia says the work continues until all credentials are rotated.', 'This is a Site Factory notice, separate from the earlier Cloud Platform database notice. Do not treat an announced window as a completed change or apply one product’s schedule to another.'],
      sourceIds: [1],
    },
    {
      id: 'direct-consumers', title: 'Find the processes that use the database password directly',
      paragraphs: ['Acquia advises against storing database credentials in environment variables or custom code. Where an application or workflow already references them in custom configuration, review and update those references as required. Brief database-service downtime is possible during rotation.', 'Our guide extends its fictional DEMO-17 example to a web process and a worker. An old pooled connection can keep a worker looking healthy while its next connection fails. Check each actual consumer through a fresh test connection; a passing website request alone does not cover a scheduled job.'],
      sourceIds: [1, 2, 4],
    },
    {
      id: 'host-identity', title: 'A repository host warning needs a different check',
      paragraphs: ['The December 10 repository notice covers SSH host-key rotation beginning December 9 at 11:00 UTC. Acquia says Git URLs, repository permissions and customer SSH keys are unchanged. This identifies the server; it is separate from replacing a database password.', 'Verify the expected fingerprint for the exact destination through trusted provider or support information before updating only its affected known-host entry, keeping host-key checking enabled. Do not disable host-key checking or delete the whole known-hosts file. Stop if the fingerprint cannot be verified.'],
      sourceIds: [1, 3],
    },
    {
      id: 'service-status', title: 'Restored AI does not establish database-rotation completion',
      paragraphs: ['Acquia reported its AI service restored on December 11 and repeated that update December 14 at 15:08 UTC. That service announcement does not confirm that every database rotation, connector or customer recovery action is finished. Follow the current product notice and customer-action list.'],
      sourceIds: [1, 2],
    },
  ],
  sourceNote: 'Sources checked December 14. Maintenance windows are announced plans, not observed completion. The examples are test designs, not tests of Acquia or a customer environment.',
  sources: [sources[0], sources[1], { label: 'Acquia SSH and RSA key warnings: fingerprint verification and caution', href: 'https://docs.acquia.com/acquia-cloud-platform/ssh-and-rsa-key-warnings-after-infrastructure-relaunch' }, sources[3]],
};

export const CREDENTIAL_REPLACEMENT_GUIDE: SecurityArticleContent = {
  kind: 'guide', publishedAt: '2026-11-30', modifiedAt: '2026-12-14', sourcesCheckedAt: '2026-12-14',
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
      id: 'permissions', title: 'A working replacement can still have too much access',
      paragraphs: ['Extend the same read-only inventory example: B should read DEMO-17, while a forbidden change with B must receive a definite permission denial and leave the synthetic item unchanged. Verify the stored item with an authorized read after the attempt. The old credential’s authentication denial and B’s limited permissions answer different questions.', 'For an API that issues tokens, check freshly issued tokens separately from older ones. Pipedream documents that tokens issued before a client-scope change keep their previous scopes until expiry, for up to one hour. A newly restricted token does not prove earlier tokens lost their permissions immediately.'],
      sourceIds: [5, 6],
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
      id: 'database-connections', title: 'For a database, distinguish a fresh connection from a pool',
      paragraphs: ['If adapting the method to an authorized test database, start a fresh connection with replacement credential B and verify the permitted DEMO-17 read. After retiring A through the test issuer, a separate fresh connection using A should receive a definite authentication denial. These are expected results, not a database test we ran.', 'A query through an already open pooled connection does not establish which credential can create a new connection. Record existing-session behavior separately; do not assume the provider terminates sessions already authenticated with A. Verify the promised revocation scope before declaring access removed.', 'Extend the same fictional test: the web process has B, but a worker still has A and an open connection. A pooled worker read may pass after A is retired. Recycle only that isolated test worker’s pool through its normal lifecycle, then check its next DEMO-17 read. A definite authentication denial exposes the stale binding. Update the worker’s approved credential source to B, reload it as required, and verify a fresh connection and a run started by its normal scheduler. These are expected outcomes; do not infer fresh authentication from a connection that was already open.'],
      sourceIds: [2, 4],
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
      id: 'log-delivery', title: 'Check receipt at the external log destination',
      paragraphs: ['Acquia’s restored Cloud UI log downloads do not verify its separate forwarding path. Its customer instructions require recreating destination credentials and updating the destination in Cloud Platform.', 'For a separate isolated logging check, configure forwarding with the destination’s replacement test credential, authorized only for that test destination. Choose an unused marker such as DEMO-17-LOG and confirm it is absent there. Then emit one harmless synthetic log event with that marker and record its time and environment. The expected result is that the same marker appears at the intended destination within the agreed delivery window. A saved configuration or downloaded local file does not establish that arrival.', 'If the marker is absent, record delivery as unverified and inspect the forwarding configuration, destination credential and delivery errors. Absence is not proof of an authentication denial. Keep real user data and secret values out of the event and evidence. These are expected outcomes, not observed delivery results.'],
      sourceIds: [1, 2, 4],
    },
    {
      id: 'context', title: 'Why this check matters during service recovery',
      paragraphs: [
        'Acquia’s Site Factory notice adds regional rotation windows to the earlier distinction between direct database consumers and provider-managed connections. Its customer-action table also covers scheduled commands. Apply the actual product’s instructions and use a fresh test connection when checking authentication; a passing inventory read does not establish that an unrelated connector or environment is restored.',
        'Before removing an environment, preserve what the supported recreation process requires and use the authorized change process. Then test the actual consumer path again. The inventory example is a separate test design, not a reproduction of Acquia’s incident.',
      ],
      sourceIds: [1, 2],
    },
  ],
  sources: [...sources, { label: 'OWASP Authorization Cheat Sheet', href: 'https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html' }, { label: 'Pipedream API client scopes and existing-token lifetime', href: 'https://pipedream.com/docs/connect/api-reference/authentication#api-client-scopes' }],
};
