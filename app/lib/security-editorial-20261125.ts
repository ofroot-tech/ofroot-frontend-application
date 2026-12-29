import type { SecurityArticleContent } from './application-security-content';

const newsPath = '/news/drupal-installer-exploited-vulnerability-update';
const guidePath = '/blog/close-setup-routes-after-installation';
const sources = [
  { label: 'CISA Known Exploited Vulnerabilities catalog: Drupal core, added November 24', href: 'https://raw.githubusercontent.com/cisagov/kev-data/develop/known_exploited_vulnerabilities.json' },
  { label: 'Drupal security advisory SA-CORE-2026-017', href: 'https://www.drupal.org/sa-core-2026-017' },
  { label: 'Drupal: Securing the installer, updated November 27', href: 'https://www.drupal.org/docs/administering-a-drupal-site/security-in-drupal/securing-the-installer-installphp' },
  { label: 'OWASP Authorization Cheat Sheet', href: 'https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html' },
];

export const DRUPAL_INSTALLER_NEWS: SecurityArticleContent = {
  publishedAt: '2026-11-27', sourcesCheckedAt: '2026-11-27', kind: 'news',
  slug: 'drupal-installer-exploited-vulnerability-update', href: newsPath,
  title: 'CISA lists Drupal installer flaw as exploited',
  label: 'Signal / Advisory update',
  description: 'The November 24 catalog addition, the earlier Drupal advisory and practical checks for application owners.',
  summary: 'CISA added Drupal core vulnerability CVE-2026-132165 to its Known Exploited Vulnerabilities catalog on November 24. Drupal says that, under specific conditions, an attacker can use the installer to attempt reinstallation, potentially taking over a site or executing code. Its advisory already reports exploitation on live sites.',
  summarySourceIds: [1, 2],
  sections: [
    {
      id: 'dates', title: 'The catalog update is new; the advisory is earlier',
      paragraphs: ['Drupal published its advisory on November 18. Its updated text reports exploitation as early as November 19 at 19:00 UTC. CISA’s November 24 listing is a later exploitation signal, rather than a claim that the attack first happened that day.', 'CISA’s entry shows a November 27 remediation date and a forensic-triage flag under its referenced federal directive. Covered federal teams should consult those requirements. That date is not a universal deadline for every Drupal customer.'],
      sourceIds: [1, 2],
    },
    {
      id: 'updates', title: 'Check the supported release and installer protection',
      paragraphs: ['The advisory names fixes in Drupal 10.6.22, 11.3.22 and 11.4.13 for their respective release lines. Older unsupported branches need a supported upgrade path. Restrictive settings.php permissions mitigate some attack paths, not all of them.', 'Drupal also recommends securing the installer after setup. Its separate guide explains route blocking and verification, including preserving ordinary site and database-update functions. Check the current vendor instructions for your hosting configuration.'],
      sourceIds: [2, 3],
    },
    {
      id: 'scope', title: 'What these sources do not establish',
      paragraphs: ['The catalog and advisory do not identify affected U.S. organizations, quantify stolen data or establish exposure of health information. The phrase “under specific conditions” matters: finding Drupal in an inventory does not prove that a particular site was compromised.', 'If the advisory applies to your deployment, use your security team’s response process and vendor guidance to assess it. Preserve relevant evidence before routine cleanup when compromise is suspected.'],
      sourceIds: [1, 2],
    },
    {
      id: 'engineering-reading', title: 'OfRoot’s reading: setup is a separate access boundary',
      paragraphs: ['The broader engineering question is whether an application keeps setup closed after it is configured, including when a dependency fails. The companion guide proposes a small, isolated check of that boundary. This is OfRoot’s general review method, not a reproduction of the Drupal exploit.', 'OWASP recommends denying access by default, checking permission on every request and handling authorization failures safely. Those principles also help frame a review of installation and initial-setup paths.'],
      sourceIds: [4],
    },
  ],
  sourceNote: 'Sources checked November 27. Advisory, exploitation-report and catalog dates are distinct. OfRoot’s review method is separate analysis.',
  sources,
};

export const SETUP_ROUTE_GUIDE: SecurityArticleContent = {
  "publishedAt": "2026-11-27",
  "sourcesCheckedAt": "2026-11-27",
  "kind": "guide",
  "slug": "close-setup-routes-after-installation",
  "href": "/blog/close-setup-routes-after-installation",
  "title": "Keep setup closed when the application is already installed",
  "label": "Application security / Practical guide",
  "description": "An unavailable database is not permission to create a new administrator. Use an isolated app to test that failure case, then check the direct setup route, its aliases and an ordinary redeployment.",
  "summary": "An unavailable database is not permission to create a new administrator. Use an isolated app to test that failure case, then check the direct setup route, its aliases and an ordinary redeployment. Drupal-specific installer checks are separate from the fictional example.",
  "sections": [
    {
      "id": "setup-can-grant-more-power-than-ordinary-sign-in",
      "title": "Setup can grant more power than ordinary sign-in",
      "paragraphs": [],
      "markdown": "A setup handler may write configuration or create the first administrator. Once an app is configured, hiding its setup link is insufficient; a direct request must still be denied. Include aliases and initialization APIs that reach the same action.\n\nUse an isolated copy with synthetic accounts. An installer test can change configuration or database state, so do not try it against customer records or a shared production service."
    },
    {
      "id": "a-database-error-must-not-reopen-setup",
      "title": "A database error must not reopen setup",
      "paragraphs": [],
      "markdown": "This fictional app has an installed state and a /setup route that can create its first administrator. A faulty handler interprets a failed database lookup as “not installed.” The example is a general failure-handling test, not a reproduction of the Drupal vulnerability.\n\nIn an isolated copy, complete setup, then make the test database unavailable. The results below are illustrative expected behavior, not results from a live application.\n\n- Before: an anonymous GET /setup displays the first-administrator wizard during the database failure.\n- Fix: distinguish “cannot read installation state” from “authorized to install”; deny public setup after provisioning and fail safely when state cannot be established.\n- After: the anonymous request cannot access setup or create an administrator. A dependency error does not grant setup permission.\n- Restore the database: the ordinary application works, and the separate authorized maintenance path remains available."
    },
    {
      "id": "for-drupal-test-the-exact-installer-paths",
      "title": "For Drupal, test the exact installer paths",
      "paragraphs": [],
      "markdown": "Drupal’s installer guide recommends both removing the installer file and blocking it at the web server. The two controls cover different failure modes. Follow its hosting-specific instructions rather than blocking every maintenance script.\n\nCheck /core/install.php, the /install.php redirect and a suffix path such as /core/install.php/foo. They should end in 403 or 404 after installation. Keep ordinary pages and authorized database updates working; do not accidentally block update.php."
    },
    {
      "id": "run-the-check-again-after-an-ordinary-deployment",
      "title": "Run the check again after an ordinary deployment",
      "paragraphs": [],
      "markdown": "A restriction that only exists in a developer’s checkout can disappear in the deployed artifact. Drupal warns that dependency or scaffold operations may restore installer files or replace manual .htaccess edits. In the isolated environment, deploy normally and repeat the direct, redirect and suffix requests.\n\nThe narrow result you need is that public setup stays closed while supported operation and maintenance work. That test does not determine whether an existing Drupal deployment was compromised; use the advisory and incident guidance for that question."
    }
  ],
  "sources": [
    {
      "label": "CISA Known Exploited Vulnerabilities catalog: Drupal core, added November 24",
      "href": "https://raw.githubusercontent.com/cisagov/kev-data/develop/known_exploited_vulnerabilities.json"
    },
    {
      "label": "Drupal security advisory SA-CORE-2026-017",
      "href": "https://www.drupal.org/sa-core-2026-017"
    },
    {
      "label": "Drupal: Securing the installer, updated November 27",
      "href": "https://www.drupal.org/docs/administering-a-drupal-site/security-in-drupal/securing-the-installer-installphp"
    },
    {
      "label": "OWASP Authorization Cheat Sheet",
      "href": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
    }
  ],
  "modifiedAt": "2026-12-28"
};
