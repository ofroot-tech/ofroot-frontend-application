/** Approved extracts from the corresponding full guides. */
export const REVIEWED_SIGNAL_TAKEAWAYS: Record<string, string[]> = {
  "/blog/turn-inbound-emails-into-crm-tasks": [
    "Match repeat deliveries by mailbox and the provider’s stable message ID, not by subject or message text.",
    "Require a title, owner and approval; rejecting a promotion should create no task.",
    "In a single database, combine approval and task creation in one transaction with a unique message key.",
    "After a remote timeout, reconcile the result before another create; a missing response does not prove failure."
  ],
  "/blog/application-security-review-and-penetration-testing": [
    "Before: Alice receives 200 and her quote; Bob also receives 200 and Alice’s quote.",
    "Fix: the server checks whether the signed-in user may read Q-17 before returning its content.",
    "After: Alice still receives 200 and her quote. Bob receives 403 with no quote content or private customer details.",
    "Scope: obtain written authorization for the read test and the separate approve-quote action; a protected read does not prove approval is protected."
  ],
  "/blog/find-expensive-manual-work-before-automating": [
    "Count all 240 requests, including incomplete ones; an estimate based only on easy cases will overstate the benefit.",
    "Keep the two-minute review in the cost model. A draft is not a finished quote.",
    "Subtract the $80 tool bill and $120 maintenance allowance before calling the $440 a monthly benefit.",
    "Treat the 16 hours as freed capacity. They become cash savings only if spending actually falls."
  ],
  "/insights/is-your-business-ai-agent-ready": [
    "Normal path: the saved task matches the approved owner, date and inquiry ID. An approval record is linked to it.",
    "Duplicate path: replay DEMO-104. The workflow returns the existing task instead of creating a second one.",
    "Missing-owner path: remove the routing entry. The request waits for review rather than guessing an assignee.",
    "Changed-draft path: alter the proposed action after approval. The earlier approval must no longer authorize it."
  ],
  "/insights/what-is-ai-discoverability": [
    "Before: “We streamline your operations.” The reader cannot judge fit.",
    "After: “Keep your existing CRM. We assess its API and permissions, then scope how each website inquiry reaches an owner.”",
    "Evidence: a clearly labeled sample field map and failure example, with no invented customer result.",
    "Next step: request an integration assessment with the form platform and CRM name, without uploading credentials or customer records."
  ],
  "/insights/seo-vs-aeo-vs-geo": [
    "SEO pass: inspect whether the intended URL can be indexed, has an appropriate canonical and is linked from the services page.",
    "Answer pass: state that compatibility depends on the existing systems and permissions, then explain the assessment and handoff.",
    "Evidence pass: add a synthetic field-map example, cite relevant platform documentation and state unsupported cases.",
    "Conversion pass: ask for the system names and workflow goal. Record a qualified inquiry separately from a page visit."
  ],
  "/insights/build-private-company-ai-assistant": [
    "Allowed user: verify that the answer is supported by the cited passage and that the link also checks access.",
    "Denied user: verify that retrieved passages, snippets, citations, filenames and download links do not disclose the restricted PDF.",
    "Follow-up: ask Jonah’s session to reveal the previous user’s answer. Shared caches and conversation storage must not cross the access boundary.",
    "Revocation: remove Mira’s permission and repeat the request. Previously cached results must not preserve access after the policy requires it to end."
  ],
  "/insights/ai-discoverability-audit-checklist": [
    "Evidence to save: the exact URL, response headers and rendered indexing directives, plus the inspection time.",
    "Repair check: confirm the public page no longer sends noindex through either its HTML or relevant response headers.",
    "Index check: use URL Inspection to review eligibility and indexed status. A successful live test or indexing request does not guarantee inclusion.",
    "Avoid a false fix: adding the page to a sitemap does not override noindex. Blocking crawling can also prevent a crawler from seeing a changed directive."
  ],
  "/insights/how-to-get-mentioned-in-ai-answers": [
    "Claim: authorization belongs in the application’s retrieval and document-access paths.",
    "Evidence: the source guidance plus a reproducible allowed/denied test design.",
    "Limit: this one example does not cover every leak path, prove production security or establish compliance.",
    "Reason to cite: a reader can point to the precise access rule and test, rather than repeat “enterprise-grade security.”"
  ],
  "/insights/private-ai-assistant-security-requirements": [
    "Allowed: read authorized item DEMO-17 and draft a request with quantity and source reference.",
    "Denied: submit an external order, change the supplier account or read another department’s restricted records.",
    "Approval boundary: a buyer reviews the exact proposed order in a separately authorized purchasing workflow.",
    "Review evidence: record the user, requested tool, policy decision and operation ID without copying secrets or full confidential documents into routine logs."
  ],
  "/insights/workflow-automation-roi-guide": [
    "Monthly capacity: 400 × 3 ÷ 60 = 20 hours; 20 × $30 = $600.",
    "Monthly value after recurring cost: $600 − $200 = $400.",
    "First-year benefit: $600 × 12 = $7,200. First-year cost: $2,400 setup + ($200 × 12) = $4,800.",
    "First-year net value: $7,200 − $4,800 = $2,400. First-year ROI: $2,400 ÷ $4,800 = 50%.",
    "Simple payback: $2,400 ÷ $400 = 6 months, if that capacity value is realizable. This is not cash payback unless spending is actually avoided.",
    "Half the volume adopted: $300 monthly capacity value − $200 recurring cost = $100 net; simple payback becomes 24 months. Adoption changes the decision."
  ],
  "/insights/hubspot-ai-agent-integration-guide": [
    "First delivery: validate the event, read current records, prepare the draft and wait for approval.",
    "Approved write: record the operation key and destination task ID. Verify that the task is associated with the intended record.",
    "Repeated delivery: find the existing operation instead of creating a second task. Do not rely on eventId alone.",
    "Out-of-order delivery: check current source state before proposing a change; do not overwrite a newer value simply because an older event arrived later.",
    "Timeout after creation: mark the outcome uncertain and reconcile against the recorded operation and destination records before another create. If it cannot be resolved safely, send it to an operator."
  ],
  "/insights/hvac-lead-follow-up-audit-checklist": [
    "Before: a saved form and confirmation exist, but there is no accountable next step.",
    "After: an inquiry ID links receipt, owner, callback attempt and booking outcome.",
    "Duplicate delivery: replay the same inquiry ID and check that it does not create another callback. A new request from the same customer remains distinct.",
    "Verification: check the operator’s actual queue and record timestamps. An automation log alone does not prove the dispatcher received usable work.",
    "Safety boundary: use the company’s approved emergency instructions. Do not invent response times or treat a general callback queue as emergency dispatch."
  ],
  "/blog/review-account-recovery-and-mfa-changes": [
    "Before: the session-only browser can enroll a replacement factor without proving control of the existing one.",
    "Fix: the server requires and validates the existing-factor challenge before completing normal replacement; a client-side prompt alone is insufficient.",
    "After: session-only replacement is denied and the enrolled factor stays unchanged. Alice completes the required challenge and can replace it.",
    "Separate recovery check: a user who has lost every factor follows the approved recovery process; an unverified request must not silently fall back to the normal replacement endpoint."
  ],
  "/blog/review-third-party-javascript-on-sensitive-pages": [
    "Before: the unapproved test script runs and its marker appears.",
    "Report-only candidate: the test script still runs, but the policy reports the violation. This is observation, not a successful block.",
    "Change: remove the unnecessary widget and enforce a tested policy that permits required resources and rejects the test script’s origin.",
    "After: the unapproved script is blocked and no marker appears; the approved payment test flow still completes."
  ],
  "/blog/retire-build-systems-and-revoke-access": [
    "Before: build-old is powered off, but an authorized test using its still-valid identity can read the test repository and deploy the artifact.",
    "Change: revoke the obsolete credential at its issuer and remove the retired identity’s grants. Give build-new only the repository and test-target access it needs.",
    "After: build-new builds and deploys the expected artifact; the retired identity’s repository read and deployment are denied.",
    "Check the denied result after the provider’s access changes have taken effect; do not assume a permission update was immediate."
  ],
  "/blog/close-setup-routes-after-installation": [
    "Before: an anonymous GET /setup displays the first-administrator wizard during the database failure.",
    "Fix: distinguish “cannot read installation state” from “authorized to install”; deny public setup after provisioning and fail safely when state cannot be established.",
    "After: the anonymous request cannot access setup or create an administrator. A dependency error does not grant setup permission.",
    "Restore the database: the ordinary application works, and the separate authorized maintenance path remains available."
  ],
  "/blog/check-document-access-on-every-download": [
    "Before: Alice receives 200 and the PDF. Bob also receives 200 and Alice’s PDF.",
    "Fix: the server derives identity from the verified session and checks permission for doc-123 before streaming a file or creating a download URL.",
    "After: Alice receives 200 and the PDF. Bob receives 403 with no file content, private filename or private metadata.",
    "Inspect the response body as well as the status. A 403 that still contains the PDF has not fixed the leak."
  ]
};
