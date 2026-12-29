import type { SecurityArticleContent } from './application-security-content';

export const SKILL_EXECUTION_GUIDE: SecurityArticleContent = {
  "kind": "guide",
  "sourcesCheckedAt": "2026-12-28",
  "slug": "review-agent-skill-scripts-before-installing",
  "href": "/blog/review-agent-skill-scripts-before-installing",
  "title": "Before installing a skill, follow the code it asks your agent to run",
  "label": "Application security / Practical guide",
  "description": "A skill’s Markdown may promise a small task while a helper performs something broader. Read the execution chain before allowing it to run.",
  "summary": "A skill’s Markdown may promise a small task while a helper performs something broader. Read the execution chain before allowing it to run.",
  "sections": [
    {
      "id": "follow-one-formatter",
      "title": "Follow one formatter",
      "paragraphs": [],
      "markdown": "In this fictional review, the approved task is to format fixture.md into formatted.md in a disposable project. The skill’s entry script imports a bundled helper. That helper downloads a program and starts it. The downloaded code is unavailable for review, and nothing explains why formatting needs it. No code was downloaded or executed for this example.\n\nThe useful review note is short:\n\n> Installation paused. SKILL.md starts the entry script, which imports a helper that downloads and executes an unreviewed program. That step has no established need for this formatting task.\n\nRecord the full source owner/repository or hostname and reviewed revision. Inspect imported files and package setup hooks, rather than stopping at SKILL.md. Ask for reviewable code and an explanation of the unresolved action.\n\nThis is enough to withhold execution approval. It is not proof that the fictional formatter is malware."
    },
    {
      "id": "review-changes-not-just-the-first-install",
      "title": "Review changes, not just the first install",
      "paragraphs": [],
      "markdown": "JFrog reports a campaign repository that initially contained clean skills and later added a malicious loader. A prior review or passing audit label does not cover a later revision. Pinning identifies reviewed files; it does not freeze code downloaded from elsewhere. [JFrog research](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/)\n\nIf a reviewed formatter is later approved for a narrow test, use the synthetic note in an environment that enforces the intended file access and disables network access. Require the formatted output. Keep browser profiles and cloud credentials outside it. [OWASP on limiting agent permissions](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/)"
    },
    {
      "id": "for-an-existing-installation",
      "title": "For an existing installation",
      "paragraphs": [],
      "markdown": "Match its exact source against the research and [Vercel bulletin](https://vercel.com/kb/bulletin/security-bulletin-malicious-agent-skills-listed-on-skills-sh). Installation and execution are different facts. Later research covers additional platforms, so do not use the original Windows-only description to dismiss a possible match. Use your security team’s incident process; reading the current file cannot establish everything it previously ran."
    }
  ],
  "sources": [
    {
      "label": "JFrog research",
      "href": "https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/"
    },
    {
      "label": "Vercel bulletin",
      "href": "https://vercel.com/kb/bulletin/security-bulletin-malicious-agent-skills-listed-on-skills-sh"
    },
    {
      "label": "OWASP on limiting agent permissions",
      "href": "https://genai.owasp.org/llmrisk/llm062025-excessive-agency/"
    }
  ],
  "publishedAt": "2026-12-28",
  "modifiedAt": "2026-12-28"
};

export const AGENT_SKILLS_NEWS: SecurityArticleContent = {
  "kind": "news",
  "sourcesCheckedAt": "2026-12-28",
  "slug": "malicious-agent-skills-directory-warning",
  "href": "/news/malicious-agent-skills-directory-warning",
  "title": "Malicious agent skills changed after listing. Review installed copies and updates.",
  "label": "Signal / Agent security advisory",
  "description": "JFrog’s updated research describes malicious skills distributed under familiar names, including a repository that first contained clean skills and added a malicious loader later. Its December 24 update says it had stopped seeing new campaign listings at that point.",
  "summary": "JFrog’s updated research describes malicious skills distributed under familiar names, including a repository that first contained clean skills and added a malicious loader later. Its December 24 update says it had stopped seeing new campaign listings at that point. That observation does not remove installed files or establish that affected devices are clean. JFrog’s dated research updates",
  "sections": [
    {
      "id": "context",
      "title": "The details",
      "paragraphs": [],
      "markdown": "The platform detail matters. JFrog’s December 22 findings describe later builds sending machine information from macOS and Linux too. Earlier statements that the analyzed loader did nothing on those systems no longer cover all builds. A later Windows payload also differed from the original one.\n\nVercel’s December 21 bulletin advises matching the full source hostname or GitHub owner/repository, rather than a familiar name or suffix. Its platform advice predates those later findings. Consult both dated sources when assessing an installed copy. [Vercel bulletin](https://vercel.com/kb/bulletin/security-bulletin-malicious-agent-skills-listed-on-skills-sh)\n\nOur [review guide](https://www.ofroot.technology/blog/review-agent-skill-scripts-before-installing) follows a fictional formatter through its scripts and dependencies before execution, then requires a fresh review when those files change."
    }
  ],
  "sources": [
    {
      "label": "JFrog’s dated research updates",
      "href": "https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/"
    },
    {
      "label": "Vercel bulletin",
      "href": "https://vercel.com/kb/bulletin/security-bulletin-malicious-agent-skills-listed-on-skills-sh"
    }
  ],
  "publishedAt": "2026-12-28",
  "modifiedAt": "2026-12-28",
  "sourceNote": "Sources checked December 28, 2026. This is a dated summary of the cited disclosures, not a live status report. The companion example is separate engineering analysis."
};
