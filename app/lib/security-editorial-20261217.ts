import type { SecurityArticleContent } from './application-security-content';

export const CI_SIGNING_GUIDE: SecurityArticleContent = {
  "kind": "guide",
  "sourcesCheckedAt": "2026-12-28",
  "slug": "check-ci-signing-permissions",
  "href": "/blog/check-ci-signing-permissions",
  "title": "Your build cannot copy the signing key. Can it still ask for a signature?",
  "label": "Application security / Practical guide",
  "description": "Keeping a private signing key outside continuous integration (CI) protects the key from one kind of exposure. A job may still have permission to ask the signing service to use it.",
  "summary": "Keeping a private signing key outside continuous integration (CI) protects the key from one kind of exposure. A job may still have permission to ask the signing service to use it. Check that permission directly.",
  "sections": [
    {
      "id": "hold-the-request-constant",
      "title": "Hold the request constant",
      "paragraphs": [],
      "markdown": "This fictional check uses an isolated AWS KMS test key and two separately authenticated workloads: Release-R may sign; Build-B may not. It is a test design, not an executed test.\n\nUse one immutable key ID or ARN throughout. For a key supporting RSASSA_PSS_SHA_256, use the same 32-byte SHA-256 digest of the harmless text DEMO-17, with MessageType DIGEST. Keep the account, region and algorithm unchanged. A mutable alias or incompatible request could produce an unrelated failure. [AWS KMS Sign requirements](https://docs.aws.amazon.com/kms/latest/APIReference/API_Sign.html)"
    },
    {
      "id": "require-both-outcomes",
      "title": "Require both outcomes",
      "paragraphs": [],
      "markdown": "| Caller | Expected result | Evidence |\n|---|---|---|\n| Release-R | Signature returned and verified for the same digest and key | Caller, immutable key ID, algorithm and request ID |\n| Build-B | Definite authorization denial for that signing operation; no signature | Caller, operation, request ID and available audit record |\n\nA timeout, missing credentials or wrong key does not demonstrate a permission boundary. If Release-R cannot sign, first fix the legitimate test path. Do not lend Release-R’s credentials to Build-B."
    },
    {
      "id": "check-the-identity-behind-the-job-label",
      "title": "Check the identity behind the job label",
      "paragraphs": [],
      "markdown": "Two differently named jobs can receive the same cloud role. Inspect the actual trust rules and whether Build-B can assume Release-R. A denial under one identity does not cover calls it could make under the other. [GitHub OIDC guidance](https://docs.github.com/en/actions/concepts/security/openid-connect) explains how workflow claims connect to cloud access.\n\nKeep package installation checks separate: accepting the new package key and rejecting the retired one does not test who may sign. A valid signature also does not prove that the artifact was reviewed or is harmless."
    }
  ],
  "sources": [
    {
      "label": "Redis incident notice: December 17, 23:26 UTC release-review update",
      "href": "https://redis.io/blog/security-incident-redis-development-systems-122026/"
    },
    {
      "label": "AWS KMS Sign requirements",
      "href": "https://docs.aws.amazon.com/kms/latest/APIReference/API_Sign.html"
    },
    {
      "label": "GitHub OIDC guidance",
      "href": "https://docs.github.com/en/actions/concepts/security/openid-connect"
    }
  ],
  "publishedAt": "2026-12-28",
  "modifiedAt": "2026-12-28"
};

export const REDIS_DEVELOPMENT_NEWS: SecurityArticleContent = {
  "kind": "news",
  "sourcesCheckedAt": "2026-12-28",
  "slug": "redis-development-incident-package-signing-update",
  "href": "/news/redis-development-incident-package-signing-update",
  "title": "Redis reports unchanged releases, with exposed-credential follow-up continuing",
  "label": "Signal / Development security update",
  "description": "Redis’s December 22 update reports no additional affected customers identified and no evidence that published software was changed. It also describes continued attempts to use exposed credentials, restricted access obtained through some of them, and ongoing verification that affected credentials and sessions no longer work.",
  "summary": "Redis’s December 22 update reports no additional affected customers identified and no evidence that published software was changed. It also describes continued attempts to use exposed credentials, restricted access obtained through some of them, and ongoing verification that affected credentials and sessions no longer work. Redis incident updates",
  "sections": [
    {
      "id": "context",
      "title": "The details",
      "paragraphs": [],
      "markdown": "Its December 17 release review had already concluded that Redis software was not modified, replaced or published by the attacker. The previously disclosed backup exposure affecting 26 entry-level databases remains a separate finding.\n\nUsers installing from packages.redis.io still need the replacement signing keys before their next installation or update. Follow the linked APT or RPM instructions and keep signature verification enabled. Redis says the incident does not require a version rollback, pin or reinstall.\n\nOur [signing-permission guide](https://www.ofroot.technology/blog/check-ci-signing-permissions) asks a different question: which build identities can request a signature? It does not test Redis’s infrastructure or releases."
    }
  ],
  "sources": [
    {
      "label": "Redis incident updates",
      "href": "https://redis.io/blog/security-incident-redis-development-systems-122026/"
    }
  ],
  "publishedAt": "2026-12-28",
  "modifiedAt": "2026-12-28",
  "sourceNote": "Sources checked December 28, 2026. This is a dated summary of the cited disclosures, not a live status report. The companion example is separate engineering analysis."
};
