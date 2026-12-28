import type { SecurityArticleDraft } from './application-security-content';

const hospitalUpdate = { label: 'Orlando Health cyber-event updates and FAQ, checked December 28', href: 'https://www.orlandohealth.com/updates' };
const retryReference = { label: 'AWS Builders’ Library: making retries safe with idempotent APIs', href: 'https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/' };
const retentionReference = { label: 'Stripe API: idempotent requests and retention limits', href: 'https://docs.stripe.com/api/idempotent_requests' };

export const ORLANDO_RECOVERY_NEWS: SecurityArticleDraft = {
  kind: 'news', status: 'draft', preparedAt: '2026-12-27', sourcesCheckedAt: '2026-12-28',
  slug: 'orlando-health-containment-restoration-update', href: '/news/orlando-health-containment-restoration-update',
  title: 'Orlando Health outlines an Epic reload and single-site testing',
  label: 'Signal / U.S. incident update',
  description: 'The December 27 update sets out the next Epic recovery steps; it does not announce a full return.',
  summary: 'Orlando Health’s December 27 update expected hospital census reloading into Epic to begin that night, followed by testing at one facility. The notice does not confirm that either step has finished. The earlier containment statement and this recovery plan do not establish that Epic is back online across the network.',
  summarySourceIds: [1],
  sections: [
    {
      id: 'planned-steps', title: 'Treat the announced steps as a plan',
      paragraphs: ['A planned start on December 27 is not evidence that the reload ran. Testing at one facility would not, by itself, establish readiness across the hospital network.'],
      sourceIds: [1],
    },
    {
      id: 'availability', title: 'Read each feature’s status separately',
      paragraphs: ['The notice’s MyChart FAQ lists some health-information features as available while scheduling, bill payment and prescription refill requests remain unavailable.'],
      sourceIds: [1],
    },
    {
      id: 'scope', title: 'Recovery does not answer every incident question',
      paragraphs: ['The FAQ dates the precautionary shutdown to December 20. The page gives no confirmed patient-data exposure total or complete technical cause.'],
      sourceIds: [1],
    },
    {
      id: 'delayed-work', title: 'Check delayed work before retrying it',
      paragraphs: ['For teams restoring an application, delayed work raises a separate integrity question: did a request finish even though its caller never received the answer? A timeout does not settle that question.', 'Our companion guide uses a fictional service-desk request to show how a retry can return the original ticket instead of creating a second one. It is general engineering guidance, not a claim that Orlando Health processed duplicates or uses this design.'],
    },
  ],
  sourceNote: 'December 27 plan checked December 28. OfRoot has not independently verified its execution or full-system recovery.',
  sources: [hospitalUpdate],
};

export const DELAYED_REQUEST_GUIDE: SecurityArticleDraft = {
  kind: 'guide', status: 'draft', preparedAt: '2026-12-27', sourcesCheckedAt: '2026-12-28',
  slug: 'retry-delayed-requests-without-duplicate-records', href: '/blog/retry-delayed-requests-without-duplicate-records',
  title: 'Your request timed out. Did it create the ticket?',
  label: 'Application security / Data integrity',
  description: 'Use a stable request ID and check the receiving system before repeating work with an unknown result.',
  summary: 'A service can create a record and lose the response on its way back. If the caller then sends a new request, it may create a duplicate. Keep one identity for the original operation, retain its intended inputs and recover its result. This behavior is called idempotency: repeating the request preserves the intended effect.',
  sections: [
    {
      id: 'example', title: 'One repair request, one ticket',
      paragraphs: ['This fictional test design uses an isolated service-desk app and synthetic data. It is not a test we ran. Team A submits request REQ-17 to repair the printer in Room 2. The downstream ticket service creates TICKET-42, but the response is lost before the app records success. Its local status stays pending.', 'The intended result is one ticket for REQ-17, with the same Room 2 details. A timeout means the result is unknown; it does not mean the ticket was never created.'],
    },
    {
      id: 'identity', title: 'Keep the operation’s identity across retries',
      paragraphs: ['Before dispatch, save the request ID, team, intended inputs and pending state. Generate one downstream retry key for that operation and retain it. Retrying REQ-17 must reuse that key and the original inputs, rather than generating a new key on each attempt.', 'Authorize the current caller before returning a saved result. A retry key identifies work; possession of it must not grant access to another team’s ticket.'],
      sourceIds: [2],
    },
    {
      id: 'downstream', title: 'A local lock does not protect a second service',
      paragraphs: ['Claiming REQ-17 once in the app’s database prevents two local workers from starting it together. It cannot make a separate ticket service part of that database transaction. A crash after ticket creation but before the local success write still leaves an uncertain result.', 'The receiving service needs a documented duplicate-request contract. Within that contract, retry with the same key and inputs to recover TICKET-42 without another creation. If the service lacks that support, use its documented lookup or reconciliation process. A missing search result may reflect a delay; do not turn an inconclusive lookup into a new create request.'],
      sourceIds: [2],
    },
    {
      id: 'checks', title: 'Check the ticket records, not only the response',
      paragraphs: ['Use separate clean fixtures for these expected outcomes. Inspect the receiving service through an authorized read and compare ticket IDs and original inputs. These checks cover record creation; they do not establish whether a separate notification or other downstream action also happened once.'],
      points: ['Lost response: create the synthetic ticket, withhold the response, then retry REQ-17 with the same key and inputs. Expect the original TICKET-42 and exactly one created ticket.', 'Concurrent delivery: send two copies of REQ-17 together in a clean fixture. Expect one ticket and a documented way for both callers to obtain its result.', 'Changed input: reuse REQ-17 but change Room 2 to Room 3. Under this example’s policy, expect a conflict and no changed or additional ticket. A legitimate second repair needs a separate approved request.', 'Unauthorized read: another team presents REQ-17’s key. Expect a definite permission denial with no ticket details. A hidden button does not verify that boundary.'],
      sourceIds: [2],
    },
    {
      id: 'late', title: 'An old retry key may no longer prevent a duplicate',
      paragraphs: ['Check the receiving API’s retention and error rules before replaying a long backlog. For example, Stripe’s API v1 removes stored keys once they are at least 24 hours old; reusing a removed key is a new request. It also replays saved 500 responses. Those are Stripe-specific rules, not promises about the fictional ticket service.', 'If REQ-17 is older than the ticket service’s supported retry window, hold it for reconciliation. Confirm the outcome using the provider’s authoritative records and documented consistency limits. Keep unresolved work visible for an owner to review. Do not silently assign a new key because the old attempt timed out.'],
      sourceIds: [3],
    },
    {
      id: 'recovery', title: 'Keep the backlog behind the recovery gate',
      paragraphs: ['Orlando Health’s December 26 notice describes delayed cafeteria transactions reaching banks. It does not say duplicate processing occurred. The example above addresses a general software problem raised by delayed work.', 'Follow the incident owner’s approved recovery sequence before resuming any backlog. Record the request ID, target, outcome and unresolved items without copying credentials or private payloads. A correct retry design does not prove the system is free of an attacker or that every workflow is restored.'],
      sourceIds: [1],
    },
  ],
  sources: [hospitalUpdate, retryReference, retentionReference],
};
