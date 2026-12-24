import type { SecurityArticleDraft } from './application-security-content';

const investigation = { label: 'Microsoft investigation, December 22: Storm-3429 and Ivanti integration credentials', href: 'https://www.microsoft.com/en-us/security/blog/2026/12/22/storm-3429-aofs-targets-ivanti-integration-credentials-microsoft-graph-reconnaissance-mailbox-access/' };
const nhs = { label: 'NHS England alert CC-4928, published and updated December 22', href: 'https://digital.nhs.uk/cyber-alerts/2026/cc-4928' };

export const IVANTI_INTEGRATION_NEWS: SecurityArticleDraft = {
  kind: 'news', status: 'draft', preparedAt: '2026-12-24', sourcesCheckedAt: '2026-12-24',
  slug: 'ivanti-integration-credentials-added-application-access', href: '/news/ivanti-integration-credentials-added-application-access',
  title: 'Ivanti incident: check credentials added to other applications',
  label: 'Signal / Integration security investigation',
  description: 'Microsoft reports added application credentials, creating a separate recovery check after the original secret is replaced.',
  summary: 'Microsoft’s December 22 investigation reports that attackers used exposed Ivanti ITSM integration secrets and added credentials to other applications. Some added secrets later authenticated successfully. Replacing the original secret does not establish that this extra access ended.',
  summarySourceIds: [1],
  sections: [
    {
      id: 'confirmed', title: 'Customer access is confirmed; current service availability is a separate question',
      paragraphs: ['NHS England’s December 22 alert reports access to customer systems and mailboxes using stolen Ivanti ITSM Cloud credentials. It directs affected organizations to the vendor’s credential-rotation guidance and review of suspicious account activity.', 'That dated alert records service suspension. Use the current vendor advisory linked from it for availability and customer instructions; this summary does not establish today’s restoration state.'],
      sourceIds: [2],
    },
    {
      id: 'other-apps', title: 'The extra credentials were not limited to the original integration',
      paragraphs: ['The report dates added credentials to December 18–21. Service principals are application identities within a tenant. The access observed depended on the applications’ permissions; a matching name does not prove compromise.'],
      sourceIds: [1],
    },
    {
      id: 'scope', title: 'Keep reported evidence separate from your own exposure',
      paragraphs: ['Neither source supplies a U.S.-specific affected-customer count. Review your own application IDs and activity to establish exposure.'],
      sourceIds: [1, 2],
    },
    {
      id: 'practical-check', title: 'Compare the approved credential set with what exists now',
      paragraphs: ['Our companion guide follows two fictional applications. The approved replacement appears on the inbox integration, but a second application contains an unexplained credential. The output is one item for human investigation, rather than an automatic deletion or a claim of confirmed compromise.'],
    },
  ],
  sourceNote: 'Sources checked December 24. Both reports are dated December 22; the investigation describes earlier activity. This is a dated summary, not a live service-status report.',
  sources: [investigation, nhs],
};

export const APPLICATION_CREDENTIAL_INVENTORY_GUIDE: SecurityArticleDraft = {
  kind: 'guide', status: 'draft', preparedAt: '2026-12-24', sourcesCheckedAt: '2026-12-24',
  slug: 'review-application-credentials-after-secret-rotation', href: '/blog/review-application-credentials-after-secret-rotation',
  title: 'You rotated the integration secret. What other credentials are still there?',
  label: 'Application security / Practical guide',
  description: 'Compare approved credential IDs with a current inventory across two applications, and send unexplained entries for human review.',
  summary: 'A successful key replacement answers one question. A credential inventory answers another: does each application contain only the credentials your team approved? In this fictional example, the inbox app has its expected replacement, while a reporting app has an unexplained extra credential. Keep that finding open until its owner and change history establish what it is.',
  sections: [
    {
      id: 'question', title: 'Check the set of credentials, not only the replaced entry',
      paragraphs: ['Microsoft reports extra credentials on other applications. Its response playbook calls for checking application and service-principal objects. A review confined to the original app can miss changes elsewhere.', 'The following fictional inventory exercise uses synthetic identifiers and no secret values. It is a review design, not a tenant scan or a test we ran.'],
      sourceIds: [1, 2],
    },
    {
      id: 'inputs', title: 'Start with two approved records and one recorded change',
      paragraphs: ['In tenant T1, the approved inventory contains application object APP-INBOX with secret credential A, and application object APP-REPORT with certificate credential R1. An independently approved change, CHG-17, retires A and replaces it with B on APP-INBOX. R1 is unchanged.', 'Identify each row by tenant, object type, object ID, credential kind and key ID. APP-INBOX and APP-REPORT stand for stable object identifiers, not display names. A name reused by another object must not inherit its approval. B and R1 are credential identifiers, not usable keys or certificate contents.'],
    },
    {
      id: 'comparison', title: 'The expected result is one unexplained addition',
      paragraphs: ['After applying CHG-17 to the approved inventory, the expected set is APP-INBOX/secret/B and APP-REPORT/certificate/R1. The current snapshot contains those two rows plus APP-REPORT/secret/X.'],
      points: [
        'APP-INBOX / secret B: matches the approved replacement in CHG-17.',
        'APP-REPORT / certificate R1: matches the unchanged approved record.',
        'APP-REPORT / secret X: no matching approval record; report it for review.',
      ],
    },
    {
      id: 'decision', title: 'Write down the uncertainty before choosing a fix',
      paragraphs: ['The useful finding is specific: tenant T1, application object APP-REPORT, secret key ID X is present but absent from the reviewed approval records. Include the snapshot time, observed creation/expiry metadata, owner and the evidence still needed. Do not include secret values, tokens or private keys.', 'The owner may identify a legitimate earlier change. Verify that record’s provenance before updating the approved inventory. If the credential is unauthorized, the incident owner should decide containment and issuer-side removal, preserve relevant evidence, and then verify a fresh inventory. This comparison does not authorize deletion or prove that X was used.'],
      sourceIds: [2],
    },
    {
      id: 'incomplete', title: 'Missing evidence is not a clean result',
      paragraphs: ['If R1 is absent, report an expected credential missing as a separate result. If the approval records or part of the current inventory are unavailable, mark the comparison incomplete. Zero reported additions from an incomplete snapshot does not establish that none exist.', 'Check both secrets and certificate credentials on the authorized application and service-principal objects. Review owners, permissions and consent changes separately: a matching credential list cannot establish that those settings stayed correct. Missing logs leave historical use unresolved; they do not prove no activity occurred. Do not delay necessary containment to finish this inventory.'],
      sourceIds: [2],
    },
    {
      id: 'separate-checks', title: 'Keep the replacement and session checks as separate results',
      paragraphs: ['The inventory above does not send authentication requests. Verifying that B works, that retired A receives a definite denial, and that earlier tokens or sessions follow the provider’s rules requires separately authorized checks. Our existing key-replacement guide covers that distinction.', 'The end result is a review record tied to exact objects and evidence, with unexplained additions and missing expected entries visible. It is not a declaration that the tenant is secure.'],
    },
  ],
  sources: [
    investigation,
    { label: 'Microsoft investigation playbook: credential changes on applications and service principals', href: 'https://learn.microsoft.com/en-us/security/zero-trust/security-operations-playbook-compromised-malicious-app' },
  ],
};
