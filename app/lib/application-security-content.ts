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
  sections: Array<{ id: string; title: string; paragraphs: string[]; points?: string[]; sourceIds?: number[]; markdown?: string }>;
  sources: Array<{ label: string; href: string }>;
};

export type SecurityArticleDraft = Omit<SecurityArticleContent, 'publishedAt' | 'modifiedAt'> & {
  status: 'draft';
  preparedAt: string;
};

export const SECURITY_SERVICE_PATH = '/services/application-security';

export const SECURITY_GUIDE: SecurityArticleContent = {
  "kind": "guide",
  "slug": "application-security-review-and-penetration-testing",
  "href": "/blog/application-security-review-and-penetration-testing",
  "title": "Security review or penetration test? Start with the question",
  "description": "Alice owns quote Q-17; Bob has no access. Follow that fictional access-control failure from review to authorized testing to a repair that denies Bob while preserving Alice’s read.",
  "label": "Application security guide",
  "publishedAt": "2026-11-17",
  "summary": "Alice owns quote Q-17; Bob has no access. Follow that fictional access-control failure from review to authorized testing to a repair that denies Bob while preserving Alice’s read. A useful finding makes that retest clear.",
  "sections": [
    {
      "id": "a-quote-that-belongs-to-another-customer",
      "title": "A quote that belongs to another customer",
      "paragraphs": [],
      "markdown": "This fictional example uses a sandbox quote portal. Alice owns quote Q-17; Bob is an ordinary user with no access to it. Both accounts are test accounts, and the quote contains invented data. The rule is simple: Alice can read Q-17; Bob cannot.\n\nA reviewer traces GET /api/quotes/Q-17 and finds a sign-in check without a quote-level permission check. Within written test authorization, a tester requests that same quote as Bob. The results below illustrate the failure and the intended retest; they are not results from an OfRoot engagement.\n\n- Before: Alice receives 200 and her quote; Bob also receives 200 and Alice’s quote.\n- Fix: the server checks whether the signed-in user may read Q-17 before returning its content.\n- After: Alice still receives 200 and her quote. Bob receives 403 with no quote content or private customer details.\n- Scope: obtain written authorization for the read test and the separate approve-quote action; a protected read does not prove approval is protected."
    },
    {
      "id": "agree-on-what-the-tester-may-do",
      "title": "Agree on what the tester may do",
      "paragraphs": [],
      "markdown": "Written authorization should name the application, environment, test accounts, permitted methods, dates and stop conditions. Use synthetic records where practical. Production testing, destructive actions, social engineering and third-party targets need explicit permission appropriate to their risk.\n\nOfRoot coordinates formal penetration testing with client-approved security specialists. The tester, availability, scope, confidentiality and data access are agreed before an engagement is committed. OfRoot owns the engineering follow-through and client communication."
    },
    {
      "id": "a-finding-should-make-the-repair-clear",
      "title": "A finding should make the repair clear",
      "paragraphs": [],
      "markdown": "For the quote example, the useful finding contains the affected endpoint, Bob’s test role, the permission rule, a sanitized request and the unexpected response. “Authorization needs improvement” gives the engineer too little to fix. Keep demonstrated access separate from possible consequences that were not tested.\n\nThe repair is complete for this finding when the original denied request fails and the legitimate request still works on the fixed version. A closing report should identify unresolved findings and excluded paths. That evidence answers the scoped question at the time of testing; it does not guarantee that the application has no other vulnerabilities."
    }
  ],
  "sources": [
    {
      "label": "OWASP Application Security Verification Standard 5.0.0",
      "href": "https://asvs.owasp.org/"
    },
    {
      "label": "OWASP Web Security Testing Guide",
      "href": "https://owasp.org/projects/web-security-testing-guide"
    }
  ],
  "modifiedAt": "2026-12-28"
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
  summary: 'Recent security records give application owners three useful checks: compare exposed systems with CISA’s exploited-vulnerability catalog, verify framework and runtime updates, and keep evidence of the deployed fix. The items below distinguish new November catalog entries from October vendor advisories that remain relevant. Each summary links to its primary source; applicability depends on the software and versions you actually run.',
  sections: [
    {
      id: 'cisa', title: 'November 17: CISA adds a Puppet Enterprise vulnerability.',
      paragraphs: [
        'CISA’s November 17 catalog adds CVE-2026-115731 in Perforce Puppet Enterprise. The entry describes report processing that can allow a client with a CA-signed agent certificate to execute code as the Puppet Server service user. If certificate requests are automatically signed without strong verification, a network attacker can obtain such a certificate. Recent November 13 additions also cover Check Point and UnrealIRCd. Catalog inclusion signals evidence of exploitation, not proof that a particular organization is compromised.',
        'OfRoot’s reading: match the exact products and versions to your inventory, then consult current vendor instructions. Keep infrastructure dependencies in an application review even when the application code itself is unchanged. Federal remediation dates are scoped to covered agencies; they are not universal customer deadlines.',
      ],
      sourceIds: [4, 1],
    },
    {
      id: 'nextjs', title: 'October 14: Next.js fixes upstream security issues.',
      paragraphs: [
        'Next.js’s October 14 advisory addresses two remote-code-execution issues and a denial-of-service issue involving specific App Router and image-processing paths. It identifies 15.5.28 and 16.4.1 as patched releases for the supported branches at that time. The exact conditions differ across the issues, so the advisory’s impact sections matter.',
        'OfRoot’s reading: inspect the deployed dependency tree and hosting configuration, check for newer security releases, and verify the rebuilt application. A patched version in a local package file does not establish which version is serving production traffic.',
      ],
      sourceIds: [2],
    },
    {
      id: 'php', title: 'October 21: PHP publishes critical runtime fixes.',
      paragraphs: [
        'PHP’s October 21 advisory describes CVE-2026-109618 and CVE-2026-109619, two critical issues that can permit unauthenticated remote code execution. It names fixes in PHP 8.5.12, 8.4.27, 8.3.36 and 8.2.35, and directs users of distribution-managed packages to their vendors. The advisory says mitigations do not replace an update.',
        'OfRoot’s reading: confirm the running web-worker version and the hosting vendor’s patch status, rather than relying only on a command-line version check. Review newer advisories and package rebuilds before choosing an update target; the versions named here describe the October release, not a permanent recommendation.',
      ],
      sourceIds: [3],
    },
    {
      id: 'next-check', title: 'Turn the news into a bounded engineering task.',
      paragraphs: ['For each relevant advisory, identify an owner, check affected versions and exposure, choose a tested change, and record the release and rollback path. If compromise is suspected, involve an incident-response specialist before treating patching as the complete response. A penetration test answers a separately scoped question about attack paths; it does not replace routine patching.'],
      points: ['Identify the asset and its actual deployed version.', 'Separate source facts from assumptions about your environment.', 'Retest the affected behavior and keep release evidence.'],
    },
  ],
  sources: [
    { label: 'CISA official KEV data mirror, catalog edition 2026.11.13', href: 'https://github.com/cisagov/kev-data/blob/574763c593fe6b0ba0fadd1805caa01cdc73deff/known_exploited_vulnerabilities.json' },
    { label: 'Next.js security update, October 14, 2026', href: 'https://nextjs.org/blog/nextjs-security-update-october-14-2026' },
    { label: 'PHP security advisory, October 21, 2026', href: 'https://www.php.net/archive/2026.php#2026-10-21-5' },
    { label: 'CISA Known Exploited Vulnerabilities catalog, edition 2026.11.17 checked November 17', href: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog' },
  ],
};
