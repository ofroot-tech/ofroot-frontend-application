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
      id: 'dates', title: 'Incident and update dates',
      paragraphs: ['The status record’s heading mentions November 19. Its visible posted timestamp is November 21 at 00:35 UTC. The vendor says it detected the activity on November 12 and its investigation is ongoing.'],
      sourceIds: [1],
    },
    {
      id: 'scope', title: 'Affected services and open questions',
      paragraphs: ['The record lists several regional service components, without identifying customers or U.S.-specific impacts. It does not establish whether data was exfiltrated.', 'If you use Configured Commerce, review customer-specific notices with your security team and ask the vendor which sites and exposure periods apply. A regional service label alone cannot determine your organization’s exposure.'],
      sourceIds: [1],
    },
    {
      id: 'engineering-reading', title: 'OfRoot’s reading: include access in the retirement plan',
      paragraphs: ['Build and deployment services can connect private repositories, artifact stores and production environments. When you replace one, map its remaining permissions and dependencies as well as the jobs it runs. This is a preventive review method, not an explanation of how this attacker gained access.', 'OWASP’s CI/CD guidance covers pipeline identities, secrets and least privilege. AWS also recommends temporary credentials for workloads and regular removal of unused identities and permissions. Use the guidance relevant to your own platform.'],
      sourceIds: [2, 3],
    },
    {
      id: 'next-review', title: 'Choose a controlled next check',
      paragraphs: ['The companion guide turns one retiring build system into a small review: identify its owner and dependencies, plan access removal, test the replacement and record the result. Use an authorized environment and synthetic data.', 'For suspected compromise, follow your incident-response process before deleting hosts or evidence. Routine decommissioning and an incident investigation can require different sequencing.'],
    },
  ],
  sourceNote: 'Vendor statement checked November 23. OfRoot’s suggested checks are separate analysis.',
  sources,
};

export const BUILD_SYSTEM_RETIREMENT_GUIDE: SecurityArticleContent = {
  "publishedAt": "2026-11-23",
  "sourcesCheckedAt": "2026-11-23",
  "kind": "guide",
  "slug": "retire-build-systems-and-revoke-access",
  "href": "/blog/retire-build-systems-and-revoke-access",
  "title": "Retire the build runner and the access it leaves behind",
  "label": "Application security / Practical guide",
  "description": "Turning off an old build server does not revoke its credentials. This worked example keeps a replacement build running while removing the retired identity’s repository and deployment access, then checks both the working path and the denied paths.",
  "summary": "Turning off an old build server does not revoke its credentials. This worked example keeps a replacement build running while removing the retired identity’s repository and deployment access, then checks both the working path and the denied paths.",
  "sections": [
    {
      "id": "a-powered-off-runner-can-leave-working-credentials",
      "title": "A powered-off runner can leave working credentials",
      "paragraphs": [],
      "markdown": "Retiring a runner means removing its ability to read repositories, fetch artifacts or deploy. Deleting its local secret file does not revoke the credential at its issuer. Before changing access, identify the old runner’s jobs, grants and any credentials shared with other systems.\n\nFor routine retirement, prove the replacement can do the required work before removing obsolete access. If compromise is suspected, follow incident-response sequencing instead; preserve evidence before deleting the host or its logs."
    },
    {
      "id": "build-old-is-off-but-its-identity-still-works",
      "title": "Build-old is off, but its identity still works",
      "paragraphs": [],
      "markdown": "In this fictional sandbox, build-new replaces build-old. Both can reach a test repository and deploy a harmless artifact to a test target. The old identity is separate from the new one; the exercise uses no production credentials.\n\nCompare the identities, not just the servers. These outcomes illustrate what to test; they are not observed results from an OfRoot or vendor environment.\n\n- Before: build-old is powered off, but an authorized test using its still-valid identity can read the test repository and deploy the artifact.\n- Change: revoke the obsolete credential at its issuer and remove the retired identity’s grants. Give build-new only the repository and test-target access it needs.\n- After: build-new builds and deploys the expected artifact; the retired identity’s repository read and deployment are denied.\n- Check the denied result after the provider’s access changes have taken effect; do not assume a permission update was immediate."
    },
    {
      "id": "do-not-copy-the-old-permission-set-wholesale",
      "title": "Do not copy the old permission set wholesale",
      "paragraphs": [],
      "markdown": "OWASP’s CI/CD guidance applies least privilege to job identities, secrets and pipeline connections. A replacement that only deploys one service should not inherit unrelated repository or production permissions merely because its predecessor had them.\n\nFor AWS workloads, use the supported role-based temporary-credential model where appropriate. Other platforms have their own identity mechanisms. Check shared credentials before revocation so an unrelated job is not disabled. Record identifiers and grants without copying secret values into a report."
    },
    {
      "id": "keep-service-recovery-separate-from-restoring-old-privilege",
      "title": "Keep service recovery separate from restoring old privilege",
      "paragraphs": [],
      "markdown": "The useful end state is a working supported build and an old identity that can no longer act. If the replacement fails, restore service through an approved identity and deployment path. Re-enabling a suspected compromised credential is not a safe fallback.\n\nOptimizely’s Configured Commerce statement prompted this guide; it does not establish a flaw in your pipeline. Repository pattern checks can help review code, but live grants and credential revocation must be checked at the services that control them."
    }
  ],
  "sources": [
    {
      "label": "Optimizely: Configured Commerce incident status record",
      "href": "https://status.optimizely.com/incidents/qyy4qsvxpp66"
    },
    {
      "label": "OWASP CI/CD Security Cheat Sheet",
      "href": "https://cheatsheetseries.owasp.org/cheatsheets/CI_CD_Security_Cheat_Sheet.html"
    },
    {
      "label": "AWS IAM security best practices",
      "href": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
    }
  ],
  "modifiedAt": "2026-12-28"
};
