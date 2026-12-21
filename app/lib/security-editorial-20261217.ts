import type { SecurityArticleDraft } from './application-security-content';

const incidentSource = { label: 'Redis incident notice: December 17, 23:26 UTC release-review update', href: 'https://redis.io/blog/security-incident-redis-development-systems-122026/' };

export const REDIS_DEVELOPMENT_NEWS: SecurityArticleDraft = {
  kind: 'news', status: 'draft', preparedAt: '2026-12-17', sourcesCheckedAt: '2026-12-21',
  slug: 'redis-development-incident-package-signing-update',
  href: '/news/redis-development-incident-package-signing-update',
  title: 'Redis completes release review after development-system breach',
  label: 'Signal / Development security update',
  description: 'Redis says its software releases were unchanged. Users of packages.redis.io still need the replacement signing keys.',
  summary: 'Redis’s December 17, 23:26 UTC update says its release review is complete: the attacker did not modify, replace or publish Redis software. This supersedes the earlier pending review of Terraform provider 2.21.0.',
  summarySourceIds: [1],
  sections: [
    {
      id: 'confirmed', title: 'The earlier data exposure remains confirmed',
      paragraphs: ['Internal credential exposure and backup access affecting 26 entry-level databases remain confirmed. Redis contacted those database owners; the notice gives no U.S.-specific victim count.'],
      sourceIds: [1],
    },
    {
      id: 'release-review', title: 'What the completed review found',
      paragraphs: ['Redis reports matching all 13 provider binaries rebuilt from tagged source to the published files. It also says the malicious public-module workflows never ran because GitHub approval was withheld.'],
      sourceIds: [1],
    },
    {
      id: 'signing-update', title: 'Replace the old package key before the next update',
      paragraphs: ['Redis says users need no incident-driven rollback, pin or reinstall. Users of packages.redis.io must remove the old signing key and configure its replacement before installing or updating, keeping signature verification enabled. The linked instructions identify the old key as compromised and revoked. New releases remain paused while build pipelines are restored.'],
      sourceIds: [1, 2, 3],
    },
    {
      id: 'engineering-question', title: 'Check who can ask the signer to act',
      paragraphs: ['Our guide uses a harmless digest and two synthetic workload identities: an allowed release job and a build job without signing permission. Keeping a private key outside a job does not establish whether that job can request signatures. The example is a proposed check, not a test of Redis.'],
    },
  ],
  sourceNote: 'Sources checked December 21. The December 17 release-review conclusion supersedes the pending findings in the original notice.',
  sources: [
    incidentSource,
    { label: 'Redis APT installation and signing-key instructions', href: 'https://redis.io/docs/latest/operate/oss_and_stack/install/install-stack/apt/' },
    { label: 'Redis RPM installation and signing-key instructions', href: 'https://redis.io/docs/latest/operate/oss_and_stack/install/install-stack/rpm/' },
  ],
};

export const CI_SIGNING_GUIDE: SecurityArticleDraft = {
  kind: 'guide', status: 'draft', preparedAt: '2026-12-17', sourcesCheckedAt: '2026-12-21',
  slug: 'check-ci-signing-permissions', href: '/blog/check-ci-signing-permissions',
  title: 'A signing key is outside CI. Can a build job still use it?',
  label: 'Application security / Practical guide',
  description: 'Check which automated build and release jobs can request a signature, even when they never receive the private key.',
  summary: 'Keeping a private signing key out of continuous integration (CI) removes one way to copy it. A permitted job may still ask the key service to sign. Use a fixed test key and harmless digest to check an allowed release identity against a separate build identity that must be denied. Verify the actual caller and request result; a job’s name is not its permission boundary.',
  sections: [
    {
      id: 'boundary', title: 'Separate key storage from permission to sign',
      paragraphs: ['AWS KMS Sign requires permission on the selected signing key. A workflow can have that permission without possessing the private key. Redis’s signing change is context for reviewing this boundary, not evidence that its replacement policy is faulty.', 'This fictional example uses an authorized, isolated test environment. The written policy permits Release-R to sign with one test key and denies Build-B that operation. Both are independently authenticated workload identities. The steps describe expected outcomes, not a test we ran.'],
      sourceIds: [1, 2],
    },
    {
      id: 'inputs', title: 'Hold the key and input constant',
      paragraphs: ['Label the immutable test key K-TEST-17 in the evidence, and use its actual key ID or ARN in requests. Choose an RSA signing key supporting RSASSA_PSS_SHA_256. The input is the 32-byte SHA-256 digest of the literal text DEMO-17, with MessageType set to DIGEST. Keep that key, algorithm and digest unchanged between the two callers. The fixed digest is a test choice; it does not mean the key policy restricts Release-R to that message.', 'A mutable alias, another account or region, an incompatible algorithm, or a text string supplied where digest bytes are required would change the question. Keep production keys, package repositories and customer data outside the fixture.'],
      sourceIds: [2],
    },
    {
      id: 'allowed', title: 'Release-R must produce a verifiable signature',
      paragraphs: ['Run the normal test release path as Release-R. Record the authenticated caller, immutable key identifier, algorithm and request ID. Require a returned signature, then verify it against the same digest and algorithm using that key’s public key.', 'If the legitimate signing path fails, the control has not passed. A later failure from Build-B cannot establish the intended permission boundary while the signer itself is unavailable or misconfigured.'],
      sourceIds: [2],
    },
    {
      id: 'denied', title: 'Build-B must receive an authorization denial',
      paragraphs: ['Use Build-B’s own authenticated job context to request the same signing operation. Do not lend it Release-R credentials. The expected result is a definite provider authorization denial for Sign on K-TEST-17, with no signature returned. Correlate the caller, operation and request ID with available provider audit evidence; missing logs alone do not prove denial.', 'A timeout, missing credentials, a wrong key, or an invalid algorithm is inconclusive. Record the actual failure reason. Keep usable tokens, credentials and private material out of logs and shared evidence.'],
      sourceIds: [2],
    },
    {
      id: 'identity', title: 'Check what identity the job actually receives',
      paragraphs: ['Naming two workflow jobs Release-R and Build-B does not separate their cloud permissions. If both receive the release role, the supposed build-only test is still using that role. Inspect the provider trust rules and the workflow that obtains credentials. Check whether Build-B can assume Release-R; a direct denial for Build-B does not cover calls it could make as the release identity.', 'GitHub OIDC can supply short-lived cloud access based on validated workflow claims. Review the actual repository, ref or environment rules used by the provider. Do not assume a job label or a short token lifetime prevents the job from being authorized to sign.'],
      sourceIds: [3],
    },
    {
      id: 'consumer-trust', title: 'Record installer trust separately from signing access',
      paragraphs: ['Redis reports testing supported Linux installs: packages verified with the replacement keys and were refused with the old key. That is evidence about package consumers. It does not answer whether Build-B can request a new signature.', 'Keep separate results in your review: the installer accepts the intended key and rejects the retired one; the build identity is denied signing access; and the authorized release identity can sign. A passing installer check cannot fill an untested signing-permission result. Use the package manager’s current instructions and retain signature verification.'],
      sourceIds: [1],
    },
    {
      id: 'limits', title: 'A valid signature still needs a trusted release process',
      paragraphs: ['Passing these two cases checks these identities against one key under the tested policy. It does not establish that every job is restricted or that an allowed release job cannot be compromised. A signature verifies the key and message; it does not by itself prove that the artifact was approved or is harmless.', 'Review who can change the release workflow, assume the release identity and approve its inputs. Keep package-consumer trust, old-key removal and artifact/source verification as separate checks. This guide does not reproduce Redis’s incident or verify its releases.'],
      sourceIds: [1, 2, 3],
    },
  ],
  sources: [
    incidentSource,
    { label: 'AWS KMS Sign: key, algorithm, digest and authorization requirements', href: 'https://docs.aws.amazon.com/kms/latest/APIReference/API_Sign.html' },
    { label: 'GitHub Actions OpenID Connect: workflow identity and cloud trust', href: 'https://docs.github.com/en/actions/concepts/security/openid-connect' },
  ],
};
