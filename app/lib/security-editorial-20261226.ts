import type { SecurityArticleDraft } from './application-security-content';

const advisory = { label: 'Adminer maintainer advisory GHSA-ppcf-545x-q33p, December 25', href: 'https://github.com/vrana/adminer/security/advisories/GHSA-ppcf-545x-q33p' };
const release = { label: 'Adminer 6.3.4 release, December 25', href: 'https://github.com/vrana/adminer/releases/tag/v6.3.4' };

export const ADMINER_PATCH_NEWS: SecurityArticleDraft = {
  kind: 'news', status: 'draft', preparedAt: '2026-12-26', sourcesCheckedAt: '2026-12-26',
  slug: 'adminer-634-security-update-running-version', href: '/news/adminer-634-security-update-running-version',
  title: 'Adminer 6.3.4 fixes a login-page flaw. Check the file actually running.',
  label: 'Signal / Application security advisory',
  description: 'The maintainer identifies a pre-login code-execution issue. A published patch does not establish that each deployed copy has changed.',
  summary: 'Adminer released 6.3.4 on December 25. Its maintainer’s critical advisory lists 6.3.3 and earlier as affected by code execution through the login page under the described runtime conditions. No database login is needed in that scenario. The fixed release is 6.3.4.',
  summarySourceIds: [1, 2],
  sections: [
    {
      id: 'conditions', title: 'Check exposure and the actual installation',
      paragraphs: ['The advisory concerns the PDO PostgreSQL path and specific server conditions. Match it to the installed file, enabled driver and reachable deployment; a version label alone does not establish every condition or prove compromise.', 'The maintainer reports that the login-ip plugin did not stop its tested case. It labels proposed interim workarounds as untested. Do not treat an application login restriction as evidence that the patch is installed.'],
      sourceIds: [1],
    },
    {
      id: 'evidence', title: 'This is a patch advisory, not a confirmed customer-breach count',
      paragraphs: ['The cited sources describe the vulnerability, maintainer testing and release. They do not establish that your installation was attacked or provide a U.S. victim count. Use the current maintainer guidance for remediation.'],
      sourceIds: [1, 2],
    },
    {
      id: 'deployed-copy', title: 'An image update can leave an older file serving requests',
      paragraphs: ['Our guide uses two fictional instances. One still runs the older image; the other runs the intended image but mounts an older Adminer file over it. The review checks each served file against the approved artifact and verifies normal operation separately. No exploit is used in the example.'],
    },
  ],
  sourceNote: 'Sources checked December 26. The advisory and release are dated December 25. We have not tested Adminer, inventoried customer installations or verified the current contents of every public image tag.',
  sources: [advisory, release],
};

export const RUNNING_ADMINER_GUIDE: SecurityArticleDraft = {
  kind: 'guide', status: 'draft', preparedAt: '2026-12-26', sourcesCheckedAt: '2026-12-26',
  slug: 'verify-adminer-file-in-running-containers', href: '/blog/verify-adminer-file-in-running-containers',
  title: 'Which Adminer file is your container actually serving?',
  label: 'Application security / Practical guide',
  description: 'Check two deployment mistakes: an old container that was never replaced, and an old file mounted over a new image.',
  summary: 'Downloading a fixed image does not update a running container. Replacing the container can still leave an older host file mounted over the intended version. In this fictional example, two instances look ready but both serve the old Adminer file. Verify the actual file and instance identity, then check that the intended administration workflow still works.',
  sections: [
    {
      id: 'fixture', title: 'Use an approved artifact and two isolated instances',
      paragraphs: ['Adminer’s December 25 release identifies 6.3.4 as the fixed version for this advisory. The following fictional deployment exercise is a test design, not an Adminer test we ran. Use an isolated lab, a disposable database and synthetic record DEMO-17.', 'The approved image, IMG-NEW, contains the reviewed 6.3.4 file. Its trusted artifact manifest records fingerprint FILE-NEW. IMG-OLD contains 6.3.3 with fingerprint FILE-OLD. These are explanatory labels, not real image IDs or checksums. Do not connect the exercise to a production database.'],
      sourceIds: [1],
    },
    {
      id: 'pull', title: 'Instance A still runs the old image',
      paragraphs: ['IMG-NEW has been downloaded, but instance A still runs IMG-OLD and serves FILE-OLD. That is an incomplete rollout. Docker documents that Compose pull downloads a service image without starting its containers; fetching an image is separate from replacing a running instance.', 'Use the lab’s approved deployment process to recreate A with IMG-NEW. Inspect the resulting container identity and the file its web-server route resolves to. The expected result is FILE-NEW. A successful download or an image tag in a configuration file does not establish that result.'],
      sourceIds: [2, 3],
    },
    {
      id: 'mount', title: 'Instance B has the new image and the old mounted file',
      paragraphs: ['B already runs IMG-NEW, but a bind mount places an older host copy of adminer.php over the image’s file. Docker documents that mounted content obscures the existing content at the destination. The expected file in this case is still FILE-OLD despite the new image identity.', 'Review B’s mount source and destination. Update the approved source file or remove the overlay through the lab deployment process, then recreate B as required. Check the resolved file again. Merely recreating B with the same old mount would preserve the problem.', 'PHP’s OPcache stores compiled code. If it does not check file timestamps, changing the file alone can leave older code executing. After the file change, require the deployment’s approved cache reset or web-server restart and record that it completed. A matching file fingerprint alone does not settle this check.'],
      sourceIds: [4, 5],
    },
    {
      id: 'evidence', title: 'Require a result for each serving instance',
      paragraphs: ['Record instance identity, running image identity, resolved Adminer file, mounted source if present, fingerprint, completed cache-refresh step and observation time. Compare the actual served artifact with the trusted manifest; an editable version string alone is weaker evidence. A load-balanced request that reaches A leaves B unverified.', 'The expected result is FILE-NEW on both A and B, with the cache-refresh step confirmed. Separately verify an authorized login and harmless read of DEMO-17 through each lab instance. A working login or HTTP 200 response does not establish that the file was replaced. If the file cannot be inspected, the cache step is unconfirmed or the answering instance is unknown, leave that result unverified.'],
    },
    {
      id: 'boundaries', title: 'Keep access controls and recovery as separate checks',
      paragraphs: ['Keep the database administration interface restricted to its intended operators throughout the change. A blocked anonymous request can confirm an access boundary while an older file remains behind it; it is not patch evidence.', 'Do not send exploit payloads to establish the deployed version. If a release fails, retain isolation and use an approved fixed artifact or repair the deployment. Returning to a known affected file is not a safe patch rollback. If compromise is suspected, involve the incident owner; replacing a file alone does not resolve that investigation.'],
    },
  ],
  sources: [
    release,
    { label: 'Docker Compose pull: download service images', href: 'https://docs.docker.com/reference/cli/docker/compose/pull/' },
    { label: 'Docker Compose up: recreate changed containers', href: 'https://docs.docker.com/reference/cli/docker/compose/up/' },
    { label: 'Docker bind mounts: existing content is obscured', href: 'https://docs.docker.com/engine/storage/bind-mounts/' },
    { label: 'PHP OPcache: filesystem changes and timestamp validation', href: 'https://www.php.net/manual/en/opcache.configuration.php#ini.opcache.validate-timestamps' },
  ],
};
