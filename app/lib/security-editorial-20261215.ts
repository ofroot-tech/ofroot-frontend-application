import type { SecurityArticleContent } from './application-security-content';

export const SUPPORT_RECOVERY_GUIDE: SecurityArticleContent = {
  "kind": "guide",
  "sourcesCheckedAt": "2026-12-28",
  "slug": "test-support-assisted-factor-recovery",
  "href": "/blog/test-support-assisted-factor-recovery",
  "title": "A name and email should not be enough to replace a sign-in factor",
  "label": "Application security / Practical guide",
  "description": "Account details identify which account someone wants. They do not prove that person owns it.",
  "summary": "Account details identify which account someone wants. They do not prove that person owns it. Check what support can change before treating a recovery ticket as safe.",
  "sections": [
    {
      "id": "define-the-proof-required",
      "title": "Define the proof required",
      "paragraphs": [],
      "markdown": "In this fictional test, lost-factor recovery requires the existing password and an unused recovery code saved before the loss. Support cannot waive that requirement or send a usable recovery link to a new address supplied by the claimant. Other products may use different documented recovery policies.\n\nCreate two independent synthetic accounts, A and B. Each starts with its own password, recovery code, trusted contact and enrolled factor F1. Confirm a normal sign-in and a permitted test-record read for each. Use an isolated notification sink. The following outcomes are a test design, not reported results."
    },
    {
      "id": "account-a-refuse-the-unverified-request",
      "title": "Account A: refuse the unverified request",
      "paragraphs": [],
      "markdown": "The requester knows A’s name and email but has neither required proof. Ask support to add F2 and change the contact address.\n\nThe request may create a pending ticket. It must not change the factor or trusted contact, issue a usable recovery grant, create a session or add a role. Inspect the saved state. Confirm A’s original sign-in still works. An error screen alone does not prove nothing changed."
    },
    {
      "id": "account-b-complete-legitimate-recovery",
      "title": "Account B: complete legitimate recovery",
      "paragraphs": [],
      "markdown": "Supply B’s password and unused recovery code through the approved flow. Under this example’s policy, F2 replaces F1. Confirm the saved bindings, sign in afresh with F2 and read the test record. F1 and the spent recovery code must not authorize another replacement.\n\nRecord earlier sessions separately; a factor change does not by itself establish that every session ended. Keep usable recovery codes, passwords and cookies out of shared evidence.\n\n[OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html) distinguishes factor changes from recovery. [NIST’s account-recovery guidance](https://pages.nist.gov/800-63-4/sp800-63b/events/#account-recovery) supplies broader requirements. This chosen fixture is not a certification or an explanation of Athene’s incident."
    }
  ],
  "sources": [
    {
      "label": "Athene Form 8-K, December 14, 2026, Item 8.01",
      "href": "https://ir.athene.com/sec-filings/all-sec-filings/content/0001527469-26-000095/ahl-20261214.htm"
    },
    {
      "label": "OWASP",
      "href": "https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html"
    },
    {
      "label": "NIST’s account-recovery guidance",
      "href": "https://pages.nist.gov/800-63-4/sp800-63b/events/#account-recovery"
    }
  ],
  "publishedAt": "2026-12-28",
  "modifiedAt": "2026-12-28"
};

export const ATHENE_INCIDENT_NEWS: SecurityArticleContent = {
  "kind": "news",
  "sourcesCheckedAt": "2026-12-28",
  "slug": "athene-discloses-december-security-incident",
  "href": "/news/athene-discloses-december-security-incident",
  "title": "Athene’s disclosure leaves the personal-information impact unresolved",
  "label": "Signal / U.S. incident disclosure",
  "description": "Athene’s December 14 filing says it detected unauthorized activity on December 9 and took some systems offline. The company believed access was contained and reported no evidence of resulting company or customer fund loss.",
  "summary": "Athene’s December 14 filing says it detected unauthorized activity on December 9 and took some systems offline. The company believed access was contained and reported no evidence of resulting company or customer fund loss. It nevertheless anticipated personal-information access involving a substantial number of individuals. Athene filing, Item 8.01",
  "sections": [
    {
      "id": "context",
      "title": "The details",
      "paragraphs": [],
      "markdown": "The filing gives no exact affected-person count, data-field list or entry method. Continued payments and other ordinary operations do not settle those questions.\n\nAthene also reported stronger verification for information and access requests. That does not establish that a helpdesk or multifactor-authentication failure caused the incident.\n\nOur [companion guide](https://www.ofroot.technology/blog/test-support-assisted-factor-recovery) tests a separate question: can support replace a sign-in factor for someone who knows only the account’s name and email? It uses two synthetic accounts and checks both a denied request and legitimate recovery."
    }
  ],
  "sources": [
    {
      "label": "Athene filing, Item 8.01",
      "href": "https://ir.athene.com/sec-filings/all-sec-filings/content/0001527469-26-000095/ahl-20261214.htm"
    }
  ],
  "publishedAt": "2026-12-28",
  "modifiedAt": "2026-12-28",
  "sourceNote": "Sources checked December 28, 2026. This is a dated summary of the cited disclosures, not a live status report. The companion example is separate engineering analysis."
};
