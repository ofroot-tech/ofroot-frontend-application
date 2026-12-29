import { REVIEWED_SIGNAL_TAKEAWAYS } from './reviewed-signal-takeaways';
import { DELAYED_REQUEST_GUIDE } from './security-editorial-20261227';
import { WORKSPACE_INVITATION_GUIDE } from './security-editorial-20261207';
import { SESSION_REVOCATION_GUIDE } from './security-editorial-20261201';
import { CREDENTIAL_REPLACEMENT_GUIDE } from './security-editorial-20261130';
import { AI_PROCESS_GUIDE } from './ai-process-guide';
import { insights } from './insights-content';
import { SECURITY_GUIDE } from './application-security-content';
import { ACCOUNT_RECOVERY_GUIDE } from './security-editorial-20261118';
import { THIRD_PARTY_SCRIPT_GUIDE } from './security-editorial-20261119';
import { BUILD_SYSTEM_RETIREMENT_GUIDE } from './security-editorial-20261122';
import { SETUP_ROUTE_GUIDE } from './security-editorial-20261125';
import { DOCUMENT_ACCESS_GUIDE } from './security-editorial-20261127';
import type { PilotArticle } from './signal-pilot';
import { INBOUND_EMAIL_GUIDE } from './signal-weekly-20261126';
import { AI_REQUEST_BUDGET_GUIDE } from './signal-weekly-20261210';

/** Short versions use the published guide itself, never a title-only rewrite.
 * Keep existing narration transcripts stable while adding readable takeaways. */
export function ofrootArticleTakeaways(article: PilotArticle): string[] {
  const reviewed = REVIEWED_SIGNAL_TAKEAWAYS[article.sourcePath];
  if (reviewed) return reviewed;
  if (article.sourcePath === DELAYED_REQUEST_GUIDE.href) {
    return [
      'In this fictional test design, REQ-17 creates TICKET-42 but its response is lost. The intended result remains one ticket for the Room 2 repair.',
      'Reuse the original request ID, team, retry key and inputs. A fresh key can create a second ticket.',
      'A local database lock cannot make a separate service part of its transaction. Recover the receiver’s recorded result using its documented duplicate-request contract.',
      'Use separate clean fixtures for lost responses, concurrent copies and changed Room 3 input. Expect one ticket for a repeated operation and a conflict for changed intent under the example policy.',
      'Authorize the caller before returning a saved result. Another team presenting the key should receive a definite denial without ticket details.',
      'Check provider-specific retry windows and error behavior. After a key expires, hold uncertain work for reconciliation instead of silently issuing a new create request.',
      'These are expected checks, not executed results or claims about the hospital’s systems. A correct retry result does not establish complete incident recovery.',
    ];
  }
  if (article.sourcePath === WORKSPACE_INVITATION_GUIDE.href) {
    return [
      'In this fictional example, RED invites Sam as a viewer. Sam and Lee start with no membership or protected access in RED or BLUE.',
      'Use separate clean fixtures and fresh invitations for each recipient or scope check, including its positive control. Reusing membership from an earlier check can hide a missing permission check.',
      'Sam accepting an unchanged invitation should create exactly one RED viewer membership, with no administrator privileges or BLUE access.',
      'Lee accepting Sam’s invitation, or Sam changing the workspace to BLUE or the role to administrator, should receive a definite denial without new membership or access under the stated policy.',
      'Test expired, revoked and already accepted invitations separately. Check the roster and a fresh protected request after every attempt; an error response alone does not prove that access stayed unchanged.',
      'These are expected results for an authorized isolated test, not findings about Pipedream’s undisclosed implementation. Keep usable invitation tokens and credentials out of reports.',
      'For a separate pending-registration fixture, Sam has no RED access before approval. Self-approval is denied and the request stays pending. An authorized RED administrator can create exactly the stated viewer membership, without BLUE access or administrator privileges.',
      'Use clean fixtures and positive controls for approval checks too. Test automatic SSO provisioning against its own policy; the pending-request result does not cover it.',
    ];
  }
  if (article.sourcePath === SESSION_REVOCATION_GUIDE.href) {
    return [
      'In the fictional example, DEMO-USER has separate browser sessions A and B reading private record DEMO-17. The stated policy automatically ends existing sessions after a completed reset.',
      'Complete the normal reset flow from signed-out profile C. Do not manually sign out A or B; that would hide a missing reset-flow check.',
      'First verify that fresh session C, using the new password and required factors, can read DEMO-17. If that permitted read fails, the control has not passed; old-session failures do not prove reset invalidation.',
      'With the fresh read working, check that old sessions A and B receive a definite authentication denial with no record data, and that the old password cannot create a new session. A timeout is inconclusive.',
      'Check independently issued access tokens separately. Removing a refresh token does not prove an existing access token stopped working.',
      'Check settings writes in clean, equivalent fixtures too. Fresh session C can change Demo Original to Demo Updated. An old-session attempt to set Demo Unverified is denied, and a fresh read confirms the stored name stayed Demo Original. A blocked legitimate write leaves this check inconclusive. CSRF, validation or role errors alone do not prove session invalidation.',
      'These are expected results for an isolated test, not findings about College Board’s technical cause or proof of complete account recovery.',
    ];
  }
  if (article.sourcePath === CREDENTIAL_REPLACEMENT_GUIDE.href) {
    return [
      'In the fictional inventory example, A is the old read-only key and B is its replacement. Both checks use synthetic item DEMO-17.',
      'Confirm that the running application actually reads the item with B; a saved settings screen does not prove the process switched keys.',
      'In the extended example, the web process uses B while a worker still loads A from a configuration file. After A is revoked, check the worker’s expected denial, update its approved secret binding, and repeat the worker read with B.',
      'A scheduler command can contain a separate copy of A. Updating the worker file does not replace that copy; check a run started through the actual scheduler after updating its approved binding.',
      'Deleting A from CI removes a stored copy; it does not revoke A at the issuer. After issuer revocation, B should still read the item and A should receive a definite authentication denial with no item data.',
      'A timeout is inconclusive. Check again when connectivity returns before recording the old key as denied.',
      'If the provider issues access tokens, check whether the old key can mint a new token and separately verify the behavior of tokens issued earlier.',
      'A direct read with B can pass while a repository event starts no job. Verify a test event produces a matching run and the intended read; check trigger delivery separately from the key.',
      'In the database example, a worker still using A may pass a pooled read. Recycle only its isolated test pool, check the next connection, update the stale binding to B and verify a scheduler-started run. Check already-open sessions separately.',
      'For log forwarding, track synthetic marker DEMO-17-LOG to the external destination within an agreed window. A downloaded log or saved configuration does not prove arrival; a missing marker leaves delivery unverified.',
      'The read-only replacement B should read DEMO-17 but be denied a forbidden change. Check the stored item afterward to verify that it stayed unchanged.',
      'Freshly scoped tokens and older tokens need separate checks. Pipedream documents that earlier tokens keep their previous scopes until expiry, for up to one hour after a client-scope change.',
    ];
  }
  if (article.sourcePath === DOCUMENT_ACCESS_GUIDE.href) {
    return [
      'Map downloads, previews, exports and direct storage links against the document’s intended audience.',
      'In the fictional example, users A and B can open a restored account card, but PDF DEMO-17 belongs only to A. Check A’s allowed download and preview against B’s definite denial, including private metadata.',
      'If file retrieval remains disabled for both users, record it as unavailable. A working account card does not establish that the private-file workflow has been restored.',
      'Check temporary-link scope and expiry separately from application sessions, including the promised revocation behavior.',
      'Retest after permission changes and record results without customer files, usable signed links or secrets.',
    ];
  }
  if (article.sourcePath === SETUP_ROUTE_GUIDE.href) {
    return [
      'Map installation, configuration and first-administrator routes, including alternate entry paths.',
      'Use an isolated environment and synthetic data to test denied requests and dependency failures.',
      'Keep setup restrictions in place through deployment while preserving authorized maintenance.',
      'Record the tested version, observed results, unresolved paths and rollback plan.',
    ];
  }
  if (article.sourcePath === AI_REQUEST_BUDGET_GUIDE.href) {
    return [
      'Estimate the maximum cost of a request from the input, the output limit and provider rates.',
      'Check the budget and record the hold in one database transaction. Reuse the request ID if the budget check is retried.',
      'When the charge arrives, record it once and release the hold. Check with the provider before retrying an uncertain request.',
    ];
  }
  if (article.sourcePath === INBOUND_EMAIL_GUIDE.href) return INBOUND_EMAIL_GUIDE.steps.map(step => step.takeaway);
  if (article.sourcePath === BUILD_SYSTEM_RETIREMENT_GUIDE.href) {
    return [
      'Inventory the jobs, identities, repositories and deployment targets before retiring a build system.',
      'Give the supported replacement only the permissions it needs, using temporary workload credentials where the platform supports them.',
      'Revoke obsolete credentials at their issuing service and verify removed access in an authorized test environment.',
      'Preserve required logs and record rollback through an approved deployment path and identity.',
    ];
  }
  if (article.sourcePath === ACCOUNT_RECOVERY_GUIDE.href) {
    return [
      'Map password resets, lost-factor recovery, phone-number changes and support-assisted recovery.',
      'Evaluate phishing-resistant authentication together with its fallback and recovery behavior.',
      'Protect factor replacement with existing-factor reauthentication and risk checks.',
      'Test an authorized transition with synthetic accounts and record exclusions and rollback.',
    ];
  }
  if (article.sourcePath === THIRD_PARTY_SCRIPT_GUIDE.href) {
    return [
      'Inventory the scripts loaded by one sensitive journey, including tag managers and embedded services.',
      'Review supplier-side publishing access and change history.',
      'Test a report-only Content Security Policy while retaining existing enforced protection; report-only does not block execution.',
      'Use synthetic data, verify the legitimate journey and keep a rollback ready.',
    ];
  }
  if (article.sourcePath === SECURITY_GUIDE.href) {
    return [
      'Agree the targets, methods, tester and written authorization before active testing.',
      'Use a review and an authorized penetration test to answer different security questions.',
      'Rank findings by evidence and impact, assign fixes, and retest the affected behavior.',
      'Record the tested version, exclusions and unresolved findings; a report is not a security guarantee.',
    ];
  }
  if (article.sourcePath === AI_PROCESS_GUIDE.href) {
    return [
      'Map one unit of work from its trigger to its outcome, including owners, delays and exceptions.',
      'Count labor, delay, rework and error exposure using approved assumptions.',
      'Compare value, feasibility, risk and adoption before choosing the first automation.',
      'Build the smallest reversible change and compare the same measurements after launch.',
    ];
  }
  const insight = insights.find(item => `/insights/${item.slug}` === article.sourcePath);
  return insight?.outline.flatMap(section => section.points.slice(0, 1)).slice(0, 4) ?? [];
}
