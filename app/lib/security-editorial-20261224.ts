import type { SecurityArticleContent } from './application-security-content';

export const APPLICATION_CREDENTIAL_INVENTORY_GUIDE: SecurityArticleContent = {
  "kind": "guide",
  "sourcesCheckedAt": "2026-12-28",
  "slug": "review-application-credentials-after-secret-rotation",
  "href": "/blog/review-application-credentials-after-secret-rotation",
  "title": "You replaced the integration secret. Check the other credentials too.",
  "label": "Application security / Practical guide",
  "description": "A working replacement secret establishes that one credential works. It does not establish that each application contains only approved credentials.",
  "summary": "A working replacement secret establishes that one credential works. It does not establish that each application contains only approved credentials. Compare the whole authorized inventory.",
  "sections": [
    {
      "id": "start-with-an-approved-change",
      "title": "Start with an approved change",
      "paragraphs": [],
      "markdown": "This fictional, read-only exercise uses tenant T1 and two application objects. APP-INBOX has secret A. APP-REPORT has certificate R1. Approved change CHG-17 replaces A with B and leaves R1 unchanged. No secret values or real tenant records are used.\n\nIdentify rows by tenant, object type, stable object ID, credential kind and key ID. A reused display name must not inherit another object’s approval. Apply CHG-17 to the approved baseline before comparing it with the current snapshot.\n\n| Current credential | Expected? | Result |\n|---|---|---|\n| APP-INBOX / secret B | Yes, approved by CHG-17 | Matches |\n| APP-REPORT / certificate R1 | Yes, unchanged | Matches |\n| APP-REPORT / secret X | No approval found | Investigate |"
    },
    {
      "id": "make-the-finding-specific",
      "title": "Make the finding specific",
      "paragraphs": [],
      "markdown": "Record that secret key ID X exists on APP-REPORT but is absent from the reviewed approval records. Include the snapshot time, creation/expiry metadata, owner and missing change evidence. Keep usable secrets, tokens and private keys out of the note.\n\nThe owner may find a legitimate change. Verify that record before amending the baseline. If X is unauthorized, the incident owner decides containment and removal while preserving evidence. The comparison alone neither proves use nor authorizes deletion."
    },
    {
      "id": "report-gaps-too",
      "title": "Report gaps too",
      "paragraphs": [],
      "markdown": "If R1 is missing, report a missing expected credential separately. If objects or approval records were not available, mark the comparison incomplete. Zero additions from an incomplete snapshot is not a clean result.\n\nMicrosoft’s [investigation playbook](https://learn.microsoft.com/en-us/security/zero-trust/security-operations-playbook-compromised-malicious-app) covers application and service-principal objects, secrets and certificates. Check owners, permissions and consent separately. Do not delay urgent containment to finish an inventory.\n\nThis exercise sends no authentication requests. Verify that B works, retired A is denied, and earlier sessions behave as required through separately authorized [replacement-key checks](https://www.ofroot.technology/blog/verify-replacement-api-key-and-revoke-old-key)."
    }
  ],
  "sources": [
    {
      "label": "Microsoft investigation, December 22: Storm-3429 and Ivanti integration credentials",
      "href": "https://www.microsoft.com/en-us/security/blog/2026/12/22/storm-3429-aofs-targets-ivanti-integration-credentials-microsoft-graph-reconnaissance-mailbox-access/"
    },
    {
      "label": "investigation playbook",
      "href": "https://learn.microsoft.com/en-us/security/zero-trust/security-operations-playbook-compromised-malicious-app"
    }
  ],
  "publishedAt": "2026-12-28",
  "modifiedAt": "2026-12-28"
};

export const IVANTI_INTEGRATION_NEWS: SecurityArticleContent = {
  "kind": "news",
  "sourcesCheckedAt": "2026-12-28",
  "slug": "ivanti-integration-credentials-added-application-access",
  "href": "/news/ivanti-integration-credentials-added-application-access",
  "title": "Ivanti incident: rotating the original secret may leave other access behind",
  "label": "Signal / Integration security investigation",
  "description": "Microsoft’s December 22 investigation reports that attackers used exposed Ivanti ITSM integration credentials, added secrets and certificates to other applications, and later authenticated with some of those additions. Access depended on the permissions of the affected application identities.",
  "summary": "Microsoft’s December 22 investigation reports that attackers used exposed Ivanti ITSM integration credentials, added secrets and certificates to other applications, and later authenticated with some of those additions. Access depended on the permissions of the affected application identities. Microsoft investigation",
  "sections": [
    {
      "id": "context",
      "title": "The details",
      "paragraphs": [],
      "markdown": "NHS England’s same-day alert reports customer-system and mailbox access and directs affected organizations to current Ivanti credential-rotation instructions and suspicious-activity review. Its dated suspension statement does not establish today’s service availability. [NHS England alert](https://digital.nhs.uk/cyber-alerts/2026/cc-4928)\n\nReplacing the first secret does not establish that credentials added elsewhere were removed. Neither source gives a U.S.-specific affected-customer count.\n\nOur [companion guide](https://www.ofroot.technology/blog/review-application-credentials-after-secret-rotation) compares two fictional applications with approved credential records. An unexplained addition becomes a specific investigation item, not an automatic deletion or proof of compromise."
    }
  ],
  "sources": [
    {
      "label": "Microsoft investigation",
      "href": "https://www.microsoft.com/en-us/security/blog/2026/12/22/storm-3429-aofs-targets-ivanti-integration-credentials-microsoft-graph-reconnaissance-mailbox-access/"
    },
    {
      "label": "NHS England alert",
      "href": "https://digital.nhs.uk/cyber-alerts/2026/cc-4928"
    }
  ],
  "publishedAt": "2026-12-28",
  "modifiedAt": "2026-12-28",
  "sourceNote": "Sources checked December 28, 2026. This is a dated summary of the cited disclosures, not a live status report. The companion example is separate engineering analysis."
};
