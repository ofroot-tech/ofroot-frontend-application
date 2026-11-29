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
      id: 'dates', title: 'What the November 24 listing adds',
      paragraphs: [
        'CISA added Drupal core CVE-2026-132165 to its exploited-vulnerability catalog on November 24. Drupal’s advisory was published November 18 and reports exploitation as early as November 19 at 19:00 UTC. Under specific conditions, the installer can permit attempted reinstallation, potentially leading to site takeover or code execution.',
        'The catalog shows a November 27 remediation date and a forensic-triage flag under its referenced federal directive. Those requirements apply to covered federal teams, not as a universal deadline for every Drupal site.',
      ],
      sourceIds: [1, 2],
    },
    {
      id: 'action', title: 'Update Drupal and protect the installer',
      paragraphs: [
        'The advisory identifies fixes in 10.6.22, 11.3.22 and 11.4.13 for their respective release lines. Older unsupported branches need a supported upgrade path. Restrictive settings.php permissions mitigate some attack paths, not all.',
        'Drupal’s installer guide recommends removing the installer file and blocking the route at the web server. Test the direct path, redirects and suffix paths while preserving the normal site and authorized database updates. Deployment or scaffold operations can restore files or replace manual configuration changes, so check the deployed result.',
      ],
      sourceIds: [2, 3],
    },
    {
      id: 'scope', title: 'What the advisory does not tell you',
      paragraphs: [
        'These sources do not identify affected U.S. organizations, quantify stolen data or establish exposure of health information. Drupal’s presence in an inventory is not proof of compromise. If you suspect exploitation, preserve evidence and use the vendor’s incident guidance with your security team.',
        'The companion guide tests a broader setup rule: a configured app should not reopen public installation when a dependency fails. That is OfRoot’s general engineering example, not a claimed condition or reproduction of this Drupal exploit.',
      ],
      sourceIds: [1, 2, 4],
    },
  ],
  sourceNote: 'Sources checked November 27. Advisory, exploitation-report and catalog dates are distinct. OfRoot’s review method is separate analysis.',
  sources,
};

export const SETUP_ROUTE_GUIDE: SecurityArticleContent = {
  publishedAt: '2026-11-27', sourcesCheckedAt: '2026-11-27', kind: 'guide',
  slug: 'close-setup-routes-after-installation', href: guidePath,
  title: 'Keep setup closed when the application is already installed',
  label: 'Application security / Practical guide',
  description: 'A fictional database-failure example and specific Drupal installer paths show how to test that public setup stays closed.',
  summary: 'An unavailable database is not permission to create a new administrator. Use an isolated app to test that failure case, then check the direct setup route, its aliases and an ordinary redeployment. Drupal-specific installer checks are separate from the fictional example.',
  sections: [
    {
      id: 'setup-is-powerful', title: 'Setup can grant more power than ordinary sign-in',
      paragraphs: [
        'A setup handler may write configuration or create the first administrator. Once an app is configured, hiding its setup link is insufficient; a direct request must still be denied. Include aliases and initialization APIs that reach the same action.',
        'Use an isolated copy with synthetic accounts. An installer test can change configuration or database state, so do not try it against customer records or a shared production service.',
      ],
      sourceIds: [4],
    },
    {
      id: 'worked-example', title: 'Worked example: a database error must not reopen setup',
      paragraphs: [
        'This fictional app has an installed state and a /setup route that can create its first administrator. A faulty handler interprets a failed database lookup as “not installed.” The example is a general failure-handling test, not a reproduction of the Drupal vulnerability.',
        'In an isolated copy, complete setup, then make the test database unavailable. The results below are illustrative expected behavior, not results from a live application.',
      ],
      points: [
        'Before: an anonymous GET /setup displays the first-administrator wizard during the database failure.',
        'Fix: distinguish “cannot read installation state” from “authorized to install”; deny public setup after provisioning and fail safely when state cannot be established.',
        'After: the anonymous request cannot access setup or create an administrator. A dependency error does not grant setup permission.',
        'Restore the database: the ordinary application works, and the separate authorized maintenance path remains available.',
      ],
      sourceIds: [4],
    },
    {
      id: 'drupal-check', title: 'For Drupal, test the exact installer paths',
      paragraphs: [
        'Drupal’s installer guide recommends both removing the installer file and blocking it at the web server. The two controls cover different failure modes. Follow its hosting-specific instructions rather than blocking every maintenance script.',
        'Check /core/install.php, the /install.php redirect and a suffix path such as /core/install.php/foo. They should end in 403 or 404 after installation. Keep ordinary pages and authorized database updates working; do not accidentally block update.php.',
      ],
      sourceIds: [3],
    },
    {
      id: 'deploy-again', title: 'Run the check again after an ordinary deployment',
      paragraphs: [
        'A restriction that only exists in a developer’s checkout can disappear in the deployed artifact. Drupal warns that dependency or scaffold operations may restore installer files or replace manual .htaccess edits. In the isolated environment, deploy normally and repeat the direct, redirect and suffix requests.',
        'The narrow result you need is that public setup stays closed while supported operation and maintenance work. That test does not determine whether an existing Drupal deployment was compromised; use the advisory and incident guidance for that question.',
      ],
      sourceIds: [2, 3],
    },
  ],
  sources,
};
