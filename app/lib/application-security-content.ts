export type SecurityArticleContent = {
  kind: 'guide' | 'news';
  slug: string;
  href: string;
  title: string;
  description: string;
  label: string;
  publishedAt: string;
  modifiedAt?: string;
  sourcesCheckedAt?: string;
  sourceNote?: string;
  summary: string;
  summarySourceIds?: number[];
  sections: Array<{ id: string; title: string; paragraphs: string[]; points?: string[]; sourceIds?: number[] }>;
  sources: Array<{ label: string; href: string }>;
};

export type SecurityArticleDraft = Omit<SecurityArticleContent, 'publishedAt' | 'modifiedAt'> & {
  status: 'draft';
  preparedAt: string;
};

export const SECURITY_SERVICE_PATH = '/services/application-security';

export const SECURITY_GUIDE: SecurityArticleContent = {
  kind: 'guide',
  slug: 'application-security-review-and-penetration-testing',
  href: '/blog/application-security-review-and-penetration-testing',
  title: 'Security review or penetration test? Start with the question',
  description: 'Use a fictional two-user quote portal to see what a security review, penetration test and useful retest each establish.',
  label: 'Application security guide',
  publishedAt: '2026-11-17',
  summary: 'A useful security assessment answers a specific question and gives engineers a reproducible repair. This guide follows one fictional quote-access failure from review through authorized testing to a checked fix, then explains what to agree before a real engagement.',
  sections: [
    {
      id: 'choose-the-question', title: 'What do you need the assessment to answer?',
      paragraphs: [
        'A code review can show where a permission check is missing. A vulnerability scan can flag selected known weaknesses. A penetration test can investigate whether an attacker can use a weakness against an authorized target. Choose the work by the question you need answered.',
        'For example, “Can one customer read another customer’s quote?” needs an application-level permission test. A dependency scan alone cannot answer it. OWASP’s ASVS supplies security requirements; its Web Security Testing Guide supplies testing methods. Neither turns a completed checklist into a certification.',
      ],
      sourceIds: [1, 2],
    },
    {
      id: 'worked-example', title: 'Worked example: a quote that belongs to another customer',
      paragraphs: [
        'This fictional example uses a sandbox quote portal. Alice owns quote Q-17; Bob is an ordinary user with no access to it. Both accounts are test accounts, and the quote contains invented data. The rule is simple: Alice can read Q-17; Bob cannot.',
        'A reviewer traces GET /api/quotes/Q-17 and finds a sign-in check without a quote-level permission check. Within written test authorization, a tester requests that same quote as Bob. The results below illustrate the failure and the intended retest; they are not results from an OfRoot engagement.',
      ],
      points: [
        'Before: Alice receives 200 and her quote; Bob also receives 200 and Alice’s quote.',
        'Fix: the server checks whether the signed-in user may read Q-17 before returning its content.',
        'After: Alice still receives 200 and her quote. Bob receives 403 with no quote content or private customer details.',
        'Scope: obtain written authorization for the read test and the separate approve-quote action; a protected read does not prove approval is protected.',
      ],
      sourceIds: [1, 2],
    },
    {
      id: 'permission', title: 'Agree on what the tester may do',
      paragraphs: [
        'Written authorization should name the application, environment, test accounts, permitted methods, dates and stop conditions. Use synthetic records where practical. Production testing, destructive actions, social engineering and third-party targets need explicit permission appropriate to their risk.',
        'OfRoot coordinates formal penetration testing with client-approved security specialists. The tester, availability, scope, confidentiality and data access are agreed before an engagement is committed. OfRoot owns the engineering follow-through and client communication.',
      ],
    },
    {
      id: 'useful-finding', title: 'A finding should make the repair clear',
      paragraphs: [
        'For the quote example, the useful finding contains the affected endpoint, Bob’s test role, the permission rule, a sanitized request and the unexpected response. “Authorization needs improvement” gives the engineer too little to fix. Keep demonstrated access separate from possible consequences that were not tested.',
        'The repair is complete for this finding when the original denied request fails and the legitimate request still works on the fixed version. A closing report should identify unresolved findings and excluded paths. That evidence answers the scoped question at the time of testing; it does not guarantee that the application has no other vulnerabilities.',
      ],
    },
  ],
  sources: [
    { label: 'OWASP Application Security Verification Standard 5.0.0', href: 'https://asvs.owasp.org/' },
    { label: 'OWASP Web Security Testing Guide', href: 'https://owasp.org/projects/web-security-testing-guide' },
  ],
};

export const SECURITY_NEWS: SecurityArticleContent = {
  kind: 'news',
  sourcesCheckedAt: '2026-11-17',
  slug: 'security-briefing-november-2026',
  href: '/news/security-briefing-november-2026',
  title: 'Security briefing: exploited vulnerabilities and web application updates',
  description: 'A November 17, 2026 reading of recent CISA, Next.js and PHP security records, with short summaries, source dates and practical questions for application owners.',
  label: 'Signal / Security briefing',
  publishedAt: '2026-11-17',
  summary: 'As checked November 17, CISA had added a Puppet Enterprise issue to its exploited-vulnerability catalog. October Next.js and PHP advisories also identify fixes relevant to web application owners. Below: what each source says, the dates that matter and the deployed software to check.',
  summarySourceIds: [4, 2, 3],
  sections: [
    {
      id: 'cisa', title: 'November 17: Puppet Enterprise enters CISA’s exploited list',
      paragraphs: [
        'CISA added CVE-2026-115731 in Perforce Puppet Enterprise on November 17. Its entry describes report processing that can let a client with a CA-signed agent certificate execute code as the Puppet Server service user. Weak automatic certificate signing can allow a network attacker to obtain the certificate needed. November 13 additions also covered Check Point and UnrealIRCd.',
        'For application owners, the useful question is whether these products sit behind your app’s deployment or infrastructure. Match the product and version to current vendor instructions. A catalog entry indicates evidence of exploitation; it does not prove your organization is compromised. Federal remediation dates apply to covered agencies.',
      ],
      sourceIds: [4, 1],
    },
    {
      id: 'nextjs', title: 'October 14: Next.js patches three issues',
      paragraphs: [
        'The October 14 Next.js advisory covers two remote-code-execution issues and one denial-of-service issue involving specific App Router and image-processing paths. It names 15.5.28 and 16.4.1 as patched releases at that date. Applicability differs by issue, so check the advisory’s affected configurations.',
        'Check the version and configuration actually serving traffic, not just package.json on a developer’s computer. Use current vendor guidance when choosing an upgrade target; these versions describe the October fixes, not an evergreen recommendation.',
      ],
      sourceIds: [2],
    },
    {
      id: 'php', title: 'October 21: PHP fixes unauthenticated code-execution issues',
      paragraphs: [
        'PHP’s October 21 advisory describes CVE-2026-109618 and CVE-2026-109619 as critical issues that can permit unauthenticated remote code execution. It names fixes in 8.5.12, 8.4.27, 8.3.36 and 8.2.35. Distribution-managed packages may carry vendor patches; consult that vendor. The advisory says mitigations do not replace an update.',
        'Check the web worker’s runtime and hosting vendor’s patch status. A command-line PHP version can differ from the runtime handling web requests. If you suspect compromise, preserve evidence and involve incident responders; installing a patch does not establish what happened before it.',
      ],
      sourceIds: [3],
    },
  ],
  sources: [
    { label: 'CISA official KEV data mirror, catalog edition 2026.11.13', href: 'https://github.com/cisagov/kev-data/blob/574763c593fe6b0ba0fadd1805caa01cdc73deff/known_exploited_vulnerabilities.json' },
    { label: 'Next.js security update, October 14, 2026', href: 'https://nextjs.org/blog/nextjs-security-update-october-14-2026' },
    { label: 'PHP security advisory, October 21, 2026', href: 'https://www.php.net/archive/2026.php#2026-10-21-5' },
    { label: 'CISA Known Exploited Vulnerabilities catalog, edition 2026.11.17 checked November 17', href: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog' },
  ],
};
