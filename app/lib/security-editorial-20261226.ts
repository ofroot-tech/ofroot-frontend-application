import type { SecurityArticleContent } from './application-security-content';

export const RUNNING_ADMINER_GUIDE: SecurityArticleContent = {
  "kind": "guide",
  "sourcesCheckedAt": "2026-12-28",
  "slug": "verify-adminer-file-in-running-containers",
  "href": "/blog/verify-adminer-file-in-running-containers",
  "title": "Which Adminer file is each container actually serving?",
  "label": "Application security / Practical guide",
  "description": "Downloading a fixed image does not replace a running container. A new container can also serve an old host file mounted over the intended version.",
  "summary": "Downloading a fixed image does not replace a running container. A new container can also serve an old host file mounted over the intended version. Check each serving instance.",
  "sections": [
    {
      "id": "two-instances-two-incomplete-updates",
      "title": "Two instances, two incomplete updates",
      "paragraphs": [],
      "markdown": "This fictional lab uses an isolated database and synthetic record DEMO-17. The approved image contains the reviewed Adminer 6.3.4 file. A trusted manifest identifies that file as FILE-NEW; the older file is FILE-OLD. These labels are not real checksums or image IDs. No Adminer test was executed for this guide.\n\n| Instance | What happened | What still needs fixing |\n|---|---|---|\n| A | New image downloaded; old container still running | Replace the running instance through the approved lab process |\n| B | New image running; old adminer.php bind-mounted over it | Correct the mount source or overlay, then recreate as needed |\n\n[Docker Compose pull](https://docs.docker.com/reference/cli/docker/compose/pull/) downloads an image without starting its containers. [Bind mounts](https://docs.docker.com/engine/storage/bind-mounts/) can hide files already present at the destination. Recreating B with the same old mount preserves the problem."
    },
    {
      "id": "check-the-served-file-and-cached-code",
      "title": "Check the served file and cached code",
      "paragraphs": [],
      "markdown": "For each instance, record its identity, image identity, the file its web route resolves to, any mount source and the file fingerprint. Compare that file with the trusted manifest. An editable version string or configuration tag is weaker evidence.\n\nPHP OPcache can retain compiled code. If file timestamps are not checked, record completion of the approved cache reset or web-server restart after replacing the file. A new fingerprint alone does not show that old cached code stopped running. [PHP OPcache configuration](https://www.php.net/manual/en/opcache.configuration.php#ini.opcache.validate-timestamps)"
    },
    {
      "id": "keep-patch-and-workflow-results-separate",
      "title": "Keep patch and workflow results separate",
      "paragraphs": [],
      "markdown": "Require FILE-NEW and the completed cache step on both A and B. Then verify an authorized login and harmless DEMO-17 read through each lab instance. One load-balanced response leaves the other instance unverified. A successful login does not prove patching; a missing file/cache check stays unresolved.\n\nKeep operator access restricted. Do not use exploit requests to identify the version. If rollout fails, retain isolation and repair with an approved fixed artifact; returning to a known affected file is not a safe patch rollback."
    }
  ],
  "sources": [
    {
      "label": "Adminer 6.3.4 release, December 25",
      "href": "https://github.com/vrana/adminer/releases/tag/v6.3.4"
    },
    {
      "label": "Docker Compose pull",
      "href": "https://docs.docker.com/reference/cli/docker/compose/pull/"
    },
    {
      "label": "Docker Compose up: recreate changed containers",
      "href": "https://docs.docker.com/reference/cli/docker/compose/up/"
    },
    {
      "label": "Bind mounts",
      "href": "https://docs.docker.com/engine/storage/bind-mounts/"
    },
    {
      "label": "PHP OPcache configuration",
      "href": "https://www.php.net/manual/en/opcache.configuration.php#ini.opcache.validate-timestamps"
    }
  ],
  "publishedAt": "2026-12-28",
  "modifiedAt": "2026-12-28"
};

export const ADMINER_PATCH_NEWS: SecurityArticleContent = {
  "kind": "news",
  "sourcesCheckedAt": "2026-12-28",
  "slug": "adminer-634-security-update-running-version",
  "href": "/news/adminer-634-security-update-running-version",
  "title": "Adminer 6.3.4 fixes a pre-login flaw. Verify each deployed copy.",
  "label": "Signal / Application security advisory",
  "description": "Adminer published version 6.3.4 on December 25. Its maintainer’s critical advisory lists 6.3.3 and earlier as affected by code execution through the login page under the described PDO PostgreSQL and server conditions.",
  "summary": "Adminer published version 6.3.4 on December 25. Its maintainer’s critical advisory lists 6.3.3 and earlier as affected by code execution through the login page under the described PDO PostgreSQL and server conditions. No database login is required in that scenario. Maintainer advisory · 6.3.4 release",
  "sections": [
    {
      "id": "context",
      "title": "The details",
      "paragraphs": [],
      "markdown": "The maintainer reports that the login-ip plugin did not stop its tested case and labels proposed interim workarounds untested. A login restriction does not establish that the fixed file is installed.\n\nThe advisory does not prove your installation was attacked or supply a U.S. victim count. Check current maintainer guidance against your actual installation.\n\nOur [deployment guide](https://www.ofroot.technology/blog/verify-adminer-file-in-running-containers) follows two fictional instances: one still runs the old image, while another mounts an old file over the new image. Both need verification of the file actually served."
    }
  ],
  "sources": [
    {
      "label": "Maintainer advisory",
      "href": "https://github.com/vrana/adminer/security/advisories/GHSA-ppcf-545x-q33p"
    },
    {
      "label": "6.3.4 release",
      "href": "https://github.com/vrana/adminer/releases/tag/v6.3.4"
    }
  ],
  "publishedAt": "2026-12-28",
  "modifiedAt": "2026-12-28",
  "sourceNote": "Sources checked December 28, 2026. This is a dated summary of the cited disclosures, not a live status report. The companion example is separate engineering analysis."
};
