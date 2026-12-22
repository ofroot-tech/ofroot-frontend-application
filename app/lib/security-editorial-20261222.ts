import type { SecurityArticleDraft } from './application-security-content';

const research = { label: 'JFrog LeaderboardCoup report and December 22 update', href: 'https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/' };
const bulletin = { label: 'Vercel December 21 skills.sh security bulletin', href: 'https://vercel.com/kb/bulletin/security-bulletin-malicious-agent-skills-listed-on-skills-sh' };

export const AGENT_SKILLS_NEWS: SecurityArticleDraft = {
  kind: 'news', status: 'draft', preparedAt: '2026-12-22', sourcesCheckedAt: '2026-12-22',
  slug: 'malicious-agent-skills-directory-warning', href: '/news/malicious-agent-skills-directory-warning',
  title: 'Malicious agent skills copied trusted names. Delisting does not remove installed copies.',
  label: 'Signal / Agent security advisory',
  description: 'JFrog’s research and Vercel’s bulletin distinguish malicious listings, installed files and actual script execution.',
  summary: 'Vercel says malicious third-party skills appeared under familiar names on skills.sh and instructed coding agents to run credential-stealing scripts. JFrog’s December 22 update says the surge.sh listings were removed and the identified GitHub repositories are gone. Copies already installed on a computer remain a separate concern.',
  summarySourceIds: [1, 2],
  sections: [
    {
      id: 'evidence', title: 'The campaign estimate is not a victim count',
      paragraphs: ['JFrog’s current report estimates about 10,000 campaign skills. Its confirmed GitHub subset covers 4,628 skills in 349 repositories; the broader estimate includes pattern-matched entries it could not inspect. It also analyzed six hosted samples. Neither the estimate nor displayed install totals establish how many people ran the code or a U.S.-specific victim count.'],
      sourceIds: [1],
    },
    {
      id: 'installed', title: 'Check the exact source of an installed skill',
      paragraphs: ['Vercel advises comparing the full source hostname or GitHub owner and repository against JFrog’s affected-source list. A familiar skill name or a repository ending in -kit is insufficient to identify a malicious copy. Installation alone does not confirm script execution.'],
      sourceIds: [2],
    },
    {
      id: 'platform', title: 'Keep the platform conditions in view',
      paragraphs: ['The analyzed Windows payload also applies to Linux with a mounted Windows drive. Vercel distinguishes those systems from macOS and ordinary Linux, where the analyzed payload exits. For a source match, follow the bulletin’s platform-specific response guidance rather than treating directory removal as device cleanup.'],
      sourceIds: [1, 2],
    },
    {
      id: 'review', title: 'Review what the setup instruction actually runs',
      paragraphs: ['Our guide follows a fictional Markdown-formatting skill through its entry script and bundled helper. An unexplained download-and-run step leaves the review paused. This is a proposed review exercise, not a scan of your installed skills or evidence that your computer is affected.'],
    },
  ],
  sourceNote: 'Sources checked December 22. The research began December 21 and includes a December 22 removal update. Research estimates, verified samples and installation counters have different scopes.',
  sources: [research, bulletin],
};

export const SKILL_EXECUTION_GUIDE: SecurityArticleDraft = {
  kind: 'guide', status: 'draft', preparedAt: '2026-12-22', sourcesCheckedAt: '2026-12-22',
  slug: 'review-agent-skill-scripts-before-installing', href: '/blog/review-agent-skill-scripts-before-installing',
  title: 'Review an agent skill beyond its Markdown',
  label: 'Application security / Practical guide',
  description: 'Follow the entry script, imported helpers and requested permissions before allowing a skill to run.',
  summary: 'A skill’s description may promise a small task while its setup script does something broader. Read the files as data before execution. In the fictional example below, a Markdown formatter calls a bundled helper that downloads an unreviewed program. The useful result is a paused review with a specific unresolved step, not an automatic installation.',
  sections: [
    {
      id: 'scope', title: 'Start with the task the user approved',
      paragraphs: ['JFrog’s report shows why the review must extend beyond a skill’s name and description. The following fictional example is a static review design, not code we downloaded or ran.', 'The approved task is to format one Markdown note. Its expected permissions are narrow: read fixture.md and write formatted.md in a disposable project. A third-party file demanding immediate execution cannot grant permission for unrelated actions. OWASP recommends limiting agent functionality and permissions and independently approving consequential actions.'],
      sourceIds: [1, 3],
    },
    {
      id: 'trace', title: 'Follow the file chain without running it',
      paragraphs: ['The toy SKILL.md tells the agent to start scripts/format-note.mjs. Reading that file reveals an import from a bundled format-helper package. Reading the helper reveals that it fetches a program and starts it. The downloaded program is unavailable for review, and the formatting task has not explained why it is needed.', 'Record that chain: SKILL.md → entry script → bundled helper → unreviewed download. Inspect imports and package setup hooks as part of the same review. If a helper hides executable content or a dependency is unresolved, leave that step unverified. Running it to find out what it does would cross the boundary the review is meant to protect.'],
      sourceIds: [1],
    },
    {
      id: 'decision', title: 'Write a decision that names the unresolved step',
      paragraphs: ['The review note should identify the full source owner/repository or hostname, the reviewed revision, the intended formatting task and the file chain. Its decision is: installation paused because an unreviewed program would execute, with no established need for that action. Ask for reviewable code and an explanation tied to the approved task.', 'This is not proof that the fictional skill is malware. It is enough to withhold execution approval. A familiar name, high ranking, positive audit label or pinned revision cannot substitute for understanding the requested action. Pinning identifies the reviewed version; it does not establish that the version is benign or freeze code fetched from elsewhere.'],
      sourceIds: [1, 2],
    },
    {
      id: 'bounded-test', title: 'Keep any later test inside the approved permissions',
      paragraphs: ['If a separately reviewed local formatter is later approved for testing, use the synthetic note and an environment that enforces access to those two files with network access disabled. Require the intended formatted output. Keep browser profiles, cloud credentials, production repositories and client data outside that environment.', 'That expected test checks a narrow formatting task. It does not establish safety for every command, dependency update or environment. Record the version tested and any unresolved behavior; do not turn a successful sample run into permission for arbitrary future setup steps.'],
      sourceIds: [3],
    },
    {
      id: 'already-installed', title: 'Use the vendor bulletin for an existing installation',
      paragraphs: ['For a skill already installed from skills.sh, compare its exact source with the affected-source list linked by Vercel. The bulletin separates installation from execution and gives different response steps for Windows or Windows-mounted Linux and for other systems. A removed directory listing does not remove the local files.', 'This guide does not inventory your computer or establish whether any script ran. Use the bulletin and your security team’s incident process for a source match; a static review of a current file cannot reconstruct all earlier activity.'],
      sourceIds: [2],
    },
  ],
  sources: [
    research,
    bulletin,
    { label: 'OWASP LLM06:2025: limit functionality, permissions and autonomy', href: 'https://genai.owasp.org/llmrisk/llm062025-excessive-agency/' },
  ],
};
