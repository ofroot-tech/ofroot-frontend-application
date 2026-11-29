import type { SecurityArticleContent } from './application-security-content';

const newsPath = '/news/optimizely-configured-commerce-build-server-incident';
const guidePath = '/blog/retire-build-systems-and-revoke-access';
const sources = [
  { label: 'Optimizely: Configured Commerce incident status record', href: 'https://status.optimizely.com/incidents/qyy4qsvxpp66' },
  { label: 'OWASP CI/CD Security Cheat Sheet', href: 'https://cheatsheetseries.owasp.org/cheatsheets/CI_CD_Security_Cheat_Sheet.html' },
  { label: 'AWS IAM security best practices', href: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html' },
];

export const CONFIGURED_COMMERCE_NEWS: SecurityArticleContent = {
  publishedAt: '2026-11-23', sourcesCheckedAt: '2026-11-23', kind: 'news',
  slug: 'optimizely-configured-commerce-build-server-incident', href: newsPath,
  title: 'Optimizely reports a separate Configured Commerce incident',
  label: 'Signal / Vendor incident update',
  description: 'A dated vendor statement, with practical questions about retiring build systems and their access.',
  summary: 'Optimizely says unauthorized access to a retiring Configured Commerce build server occurred November 10–12, 2026. It reports removing an injected script from two sites and shutting down the server. The vendor describes this as separate from its Web Experimentation incident.',
  summarySourceIds: [1],
  sections: [
    {
      id: 'incident', title: 'A retiring server was still part of delivery',
      paragraphs: [
        'Optimizely says unauthorized access to a retiring Configured Commerce build server occurred November 10–12, 2026 and was detected November 12. It reports removing an injected script from two sites and shutting down the server. The vendor describes this as separate from its Web Experimentation incident.',
        'The status heading mentions November 19; the visible posted timestamp is November 21 at 00:35 UTC. The statement says the investigation is ongoing. Its regional service labels do not identify customers or U.S.-specific impacts, and it does not establish data exfiltration.',
      ],
      sourceIds: [1],
    },
    {
      id: 'remaining-access', title: 'Why shutting down a runner is not the whole retirement',
      paragraphs: [
        'A build server can hold access to repositories, artifacts and deployments. Switching it off does not itself revoke that access at the services that issued it. This is a general retirement concern, not a claim about how the Optimizely attacker entered.',
        'OWASP recommends least privilege across pipeline identities and secrets. AWS recommends temporary workload credentials and removal of unused access. The practical question is whether the retired identity can still act after the replacement is working.',
      ],
      sourceIds: [2, 3],
    },
    {
      id: 'next-check', title: 'Test an old identity against a harmless target',
      paragraphs: [
        'The companion guide uses a sandbox repository and a test artifact to compare an old runner with its replacement: the new runner should complete its intended job, and the retired identity should be denied. Check for shared credentials before revocation affects other jobs.',
        'Customers should consult their notices for site-specific exposure. If compromise is suspected, preserve evidence through the incident-response process before ordinary decommissioning deletes it.',
      ],
    },
  ],
  sourceNote: 'Vendor statement checked November 23. OfRoot’s suggested checks are separate analysis.',
  sources,
};

export const BUILD_SYSTEM_RETIREMENT_GUIDE: SecurityArticleContent = {
  publishedAt: '2026-11-23', sourcesCheckedAt: '2026-11-23', kind: 'guide',
  slug: 'retire-build-systems-and-revoke-access', href: guidePath,
  title: 'Retire the build runner and the access it leaves behind',
  label: 'Application security / Practical guide',
  description: 'Compare an old runner with its replacement using a sandbox repository, a harmless artifact and explicit denied-access checks.',
  summary: 'Turning off an old build server does not revoke its credentials. This worked example keeps a replacement build running while removing the retired identity’s repository and deployment access, then checks both the working path and the denied paths.',
  sections: [
    {
      id: 'access-outlives-host', title: 'A powered-off runner can leave working credentials',
      paragraphs: [
        'Retiring a runner means removing its ability to read repositories, fetch artifacts or deploy. Deleting its local secret file does not revoke the credential at its issuer. Before changing access, identify the old runner’s jobs, grants and any credentials shared with other systems.',
        'For routine retirement, prove the replacement can do the required work before removing obsolete access. If compromise is suspected, follow incident-response sequencing instead; preserve evidence before deleting the host or its logs.',
      ],
    },
    {
      id: 'worked-example', title: 'Worked example: build-old is off, but its identity still works',
      paragraphs: [
        'In this fictional sandbox, build-new replaces build-old. Both can reach a test repository and deploy a harmless artifact to a test target. The old identity is separate from the new one; the exercise uses no production credentials.',
        'Compare the identities, not just the servers. These outcomes illustrate what to test; they are not observed results from an OfRoot or vendor environment.',
      ],
      points: [
        'Before: build-old is powered off, but an authorized test using its still-valid identity can read the test repository and deploy the artifact.',
        'Change: revoke the obsolete credential at its issuer and remove the retired identity’s grants. Give build-new only the repository and test-target access it needs.',
        'After: build-new builds and deploys the expected artifact; the retired identity’s repository read and deployment are denied.',
        'Check the denied result after the provider’s access changes have taken effect; do not assume a permission update was immediate.',
      ],
      sourceIds: [2, 3],
    },
    {
      id: 'replacement-permissions', title: 'Do not copy the old permission set wholesale',
      paragraphs: [
        'OWASP’s CI/CD guidance applies least privilege to job identities, secrets and pipeline connections. A replacement that only deploys one service should not inherit unrelated repository or production permissions merely because its predecessor had them.',
        'For AWS workloads, use the supported role-based temporary-credential model where appropriate. Other platforms have their own identity mechanisms. Check shared credentials before revocation so an unrelated job is not disabled. Record identifiers and grants without copying secret values into a report.',
      ],
      sourceIds: [2, 3],
    },
    {
      id: 'end-state', title: 'Keep service recovery separate from restoring old privilege',
      paragraphs: [
        'The useful end state is a working supported build and an old identity that can no longer act. If the replacement fails, restore service through an approved identity and deployment path. Re-enabling a suspected compromised credential is not a safe fallback.',
        'Optimizely’s Configured Commerce statement prompted this guide; it does not establish a flaw in your pipeline. Repository pattern checks can help review code, but live grants and credential revocation must be checked at the services that control them.',
      ],
      sourceIds: [1],
    },
  ],
  sources,
};
