import type { SecurityArticleContent } from './application-security-content';

export const SAAS_RECOVERY_GUIDE: SecurityArticleContent = {
  "sourcesCheckedAt": "2026-12-28",
  "kind": "guide",
  "slug": "verify-saas-recovery-beyond-the-status-page",
  "href": "/blog/verify-saas-recovery-beyond-the-status-page",
  "title": "The dashboard is back. Can your team complete the work?",
  "label": "Application security / Practical guide",
  "description": "A status page can tell you that access has returned. It cannot tell you whether your own workflow saves the right result.",
  "summary": "A status page can tell you that access has returned. It cannot tell you whether your own workflow saves the right result. Check one important job before calling it recovered.",
  "sections": [
    {
      "id": "use-one-record-and-two-roles",
      "title": "Use one record and two roles",
      "paragraphs": [],
      "markdown": "This fictional test uses an isolated tenant, record RECOVERY-17 and two accounts. Operator-O may update its status. Viewer-V may read it but cannot change it. These are expected outcomes, not tests OfRoot has run.\n\nFirst, follow the provider’s current instructions for your tenant. Preserve incident evidence and complete required remediation before reconnecting credentials or resuming work. CISA’s Mail Assure entry and N-able’s update provide context; this example is a separate engineering method."
    },
    {
      "id": "check-what-was-saved",
      "title": "Check what was saved",
      "paragraphs": [],
      "markdown": "As Operator-O, change RECOVERY-17 from Pending to Reviewed through the normal interface. Open a fresh read and inspect the stored record. Both should show Reviewed on that record, with the expected operator and history entry. A success banner without the saved change leaves the result unresolved.\n\nAs Viewer-V, try the same update using that account’s own session. Require a definite permission denial and confirm the stored status and history are unchanged. Then confirm Viewer-V can still perform its permitted read. A broken service that denies everyone has not passed."
    },
    {
      "id": "hand-over-a-small-specific-result",
      "title": "Hand over a small, specific result",
      "paragraphs": [],
      "markdown": "Record the tenant, time, roles, record ID, expected outcomes and observed results. Keep tokens and customer data out of the handoff. [OWASP logging guidance](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html) explains the event and sensitive-data considerations.\n\nThe conclusion should be narrow: this workflow and this permission rule passed, failed or remain unverified. Keep missing history, other integrations and the provider’s investigation as separate open items.\n\nIf delayed requests need replaying, review [safe retries](https://www.ofroot.technology/blog/retry-delayed-requests-without-duplicate-records) first. A successful read/write check does not establish that replaying old work is safe."
    }
  ],
  "sources": [
    {
      "label": "N-able: Mail Assure incident update, November 22, 2026",
      "href": "https://www.n-able.com/blog/mail-assure-incident-update"
    },
    {
      "label": "OWASP logging guidance",
      "href": "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html"
    },
    {
      "label": "CISA Known Exploited Vulnerabilities catalog, November 23, 2026",
      "href": "https://raw.githubusercontent.com/cisagov/kev-data/develop/known_exploited_vulnerabilities.json"
    }
  ],
  "publishedAt": "2026-12-28",
  "modifiedAt": "2026-12-28"
};

export const MAIL_ASSURE_NEWS: SecurityArticleContent = {
  "sourcesCheckedAt": "2026-12-28",
  "kind": "news",
  "slug": "n-able-mail-assure-recovery-update",
  "href": "/news/n-able-mail-assure-recovery-update",
  "title": "Mail Assure: restored access and an exploitation warning answer different questions",
  "label": "Signal / Exploitation and recovery update",
  "description": "CISA added Mail Assure flaw CVE-2026-134624 to its exploited-vulnerability catalog on November 23. The entry describes an authenticated API connection check that can reach internal destinations it should not reach.",
  "summary": "CISA added Mail Assure flaw CVE-2026-134624 to its exploited-vulnerability catalog on November 23. The entry describes an authenticated API connection check that can reach internal destinations it should not reach. CISA catalog",
  "sections": [
    {
      "id": "context",
      "title": "The details",
      "paragraphs": [],
      "markdown": "N-able’s November 22 update says dashboard and API access returned on November 21 at 23:45 UTC. Mail flow and spam filtering continued. The company reported no evidence of exploitation beyond one hosted server and said outside investigators were reviewing the incident. [N-able update](https://www.n-able.com/blog/mail-assure-incident-update)\n\nThose dated statements do not identify affected U.S. customers, establish PHI exposure or prove the cataloged flaw caused the earlier intrusion. The catalog’s federal remediation requirements are not a universal customer deadline.\n\nFor service owners, the next useful question is whether a permitted workflow works and its access rules still hold. Our [recovery guide](https://www.ofroot.technology/blog/verify-saas-recovery-beyond-the-status-page) checks that with two test roles and one synthetic record. It does not establish the scope of N-able’s investigation."
    }
  ],
  "sources": [
    {
      "label": "CISA catalog",
      "href": "https://raw.githubusercontent.com/cisagov/kev-data/develop/known_exploited_vulnerabilities.json"
    },
    {
      "label": "N-able update",
      "href": "https://www.n-able.com/blog/mail-assure-incident-update"
    }
  ],
  "publishedAt": "2026-12-28",
  "modifiedAt": "2026-12-28",
  "sourceNote": "Sources checked December 28, 2026. This is a dated summary of the cited disclosures, not a live status report. The companion example is separate engineering analysis."
};
