import type { Insight } from './insights-content';

// First editorial batch. Set the publication and modification dates to the
// actual approved release date before merging this review branch.
const dates = { updated: 'December 22, 2026', published: '2026-12-22', modified: '2026-12-22' };

export const firstBuyerInsights: Insight[] = [
  {
    slug: 'nonprofit-municipal-website-redesign-cost',
    title: 'What Does It Cost to Redesign a Nonprofit or Municipal Website?',
    seoTitle: 'Nonprofit and Municipal Website Redesign Cost Guide',
    description: 'Build a realistic website redesign budget for a nonprofit or municipality, including migration, accessibility, integrations, training and ongoing costs.',
    category: 'Website planning',
    ...dates,
    directAnswer: 'The cost depends on the work behind the website: how much content needs moving, which resident or donor tasks must work, what accessibility testing is required, and how staff will maintain the site. Compare an itemized implementation scope and three-year operating cost rather than a price per page.',
    introduction: [
      'If a resident cannot find a permit application, or a donor cannot finish a gift, a new homepage alone will not solve the problem. Start by identifying the public tasks that must improve and the people who need to maintain the information after launch.',
      'A quote for five new page layouts is not comparable to a quote that includes migrating hundreds of documents, verifying accessible forms, and connecting a payment system. This guide shows how a small organization can compare both proposals using the same worksheet.',
    ],
    outline: [
      {
        title: 'Decide what needs to change',
        body: [
          'Start with a short inventory rather than an assumed rebuild. Identify your current content management system (CMS), hosting, domain and renewal dates. Ask staff to demonstrate how they publish an announcement, replace a form or remove an old document today.',
          'List the five most important tasks people need to complete. A nonprofit might choose donate, find eligibility information, apply for help, contact a program and volunteer. A municipality might choose pay a bill, report a problem, find meeting materials, apply for a permit and contact a department.',
        ],
        points: ['Repair is a sensible first option if existing templates and staff editing work well.', 'A rebuild may be appropriate where the CMS is unsupported, editing is difficult, or navigation and templates cannot support the required tasks.', 'Keep functional integrations such as an established payment portal unless replacing them is part of a clear requirement.'],
      },
      {
        title: 'Count the work hidden in migration',
        body: [
          'Page count is a useful input, but it does not describe the full effort. Ten carefully written pages made from approved copy differ from ten pages with inconsistent data, embedded forms, scanned PDFs and no named owner.',
          'Export or inventory pages, files, redirects and integrations. Group content by template and decide which items transfer as-is, need editing, need accessibility remediation, or can be retired with the organization’s approval. Assign responsibility for approving each group.',
        ],
        points: ['Ask for separate quantities and assumptions for pages, documents, images, forms and languages.', 'Specify which legacy URLs need permanent redirects and who verifies them.', 'For outside systems, agree whether the vendor will link to them, embed them or implement a supported API integration.'],
      },
      {
        title: 'Budget accessibility and acceptance separately',
        body: [
          'The Department of Justice’s Title II web accessibility rule sets a WCAG 2.1 Level AA technical standard for state and local government web content and mobile apps within its scope. Verify the current rule, deadlines and exceptions that apply to your organization. A nonprofit’s obligations can differ based on its activities, funding and circumstances.',
          'Accessibility testing is part of implementation, not just a last-minute scan. The W3C recommends evaluation throughout development and knowledgeable human review. Define the pages, documents and workflows covered by a review before comparing proposals; an automated score alone cannot establish conformance.',
        ],
        points: ['Include keyboard navigation, visible focus, forms and errors, contrast, screen-reader labels, and mobile layouts on an agreed test sample.', 'Ask the vendor to list exclusions, open issues and the retest process.', 'If an independent review is required, include its separate scope, responsibility and cost.'],
      },
      {
        title: 'Use an illustrative cost worksheet',
        body: [
          'Here is a fictional small website scope. It assumes an existing CMS approach, a limited number of accessible templates, an agreed inventory of content, existing external tools retained, and no large-scale document remediation or custom portal. The hours and rate below are invented planning inputs, not industry averages, a real client project, or an OfRoot quote.',
          'Inventory and planning: 16 hours. Navigation, page design and reusable templates: 25 hours. Development and content editor setup: 42 hours. Agreed content migration and redirects: 24 hours. Integration checks, accessibility testing and remediation: 30 hours. Launch, staff training and handoff: 13 hours. Total: 150 hours.',
          'If a buyer uses an illustrative blended rate of $100 per hour, the model gives $15,000 for implementation. If that buyer also assumes $250 per month for hosting, monitoring, maintenance and support, three years of operating costs adds $9,000. The hypothetical three-year total is $24,000 before applicable tax, additional licensing, or changes in scope.',
        ],
        points: ['Replace the example hours and rate with your own qualified estimates and clarify what the recurring fee covers.', 'Get separate quotes for extensive document remediation, translation, payment processing, custom portals and independent testing if required.', 'Ask what triggers a change order and how unanticipated content is priced.'],
      },
      {
        title: 'Compare proposals on the same basis',
        body: [
          'Create one comparison worksheet, with a column for your requirements and a column for each bidder. The goal is to find uncovered scope, not automatically choose the lowest headline price.',
          'Record the implementation fee, monthly or annual fees, third-party costs, migration quantities, testing evidence, included support and ownership arrangements. Multiply recurring fees over the same three-year period. Ask each bidder to explain assumptions rather than guessing what a blank cell means.',
        ],
        points: ['Confirm a realistic schedule, who provides copy and approvals, and which milestone unlocks the next phase.', 'Define deliverables such as a URL inventory and redirect map, accessibility findings and retest notes, launch checklist, and staff training.', 'Ensure the organization controls its domain, CMS administrative access, content exports, licenses and backup arrangements.'],
      },
      {
        title: 'Make the first conversation productive',
        body: ['Bring your public website URL, your major user tasks, the current CMS if known, the target launch date and any accessibility requirements. Share approximate content and document volumes. You do not need to share private donor, patient or resident information at this stage.'],
        points: ['Ask whether repair or redesign would better deliver the needed outcome.', 'Request an itemized scope, clear exclusions and three-year cost view before accepting a proposal.', 'Decide what successful launch and useful staff handoff will look like.'],
      },
    ],
    faq: [
      { question: 'Is a rebuild always necessary to improve accessibility?', answer: 'No. Targeted template, content, form and navigation fixes can be a better first investment when the current platform is supportable. A review can identify what repair can accomplish and what cannot be resolved on the existing platform.' },
      { question: 'What recurring costs should our board or council budget for?', answer: 'Consider hosting, domain renewal, licenses, support, security updates, backups, monitoring and periodic accessibility checks. Ask which costs the vendor controls and which are billed directly by a third party.' },
      { question: 'Does an accessibility audit certify the entire website?', answer: 'Not automatically. A review covers its agreed scope and evaluation conditions at a point in time. A proposal should name tested pages or workflows, exclusions, findings and retests. The applicable legal requirements should be assessed separately.' },
    ],
    sources: [
      { label: 'U.S. Department of Justice: state and local government web accessibility first steps', href: 'https://www.ada.gov/resources/web-rule-first-steps/' },
      { label: 'W3C: Planning and Managing Web Accessibility', href: 'https://www.w3.org/WAI/planning-and-managing/' },
      { label: 'W3C: Evaluating Web Accessibility', href: 'https://www.w3.org/WAI/test-evaluate/' },
    ],
    relatedService: { label: 'Website Accessibility Audits and Redesign', href: '/services/website-accessibility-redesign' },
    contactCta: { label: 'Discuss your website scope', href: '/book?focus=website-accessibility&source=insight-website-redesign-cost' },
    relatedInsights: [{ label: 'Website and growth services', href: '/services/website-app-development' }, { label: 'OfRoot engagement options and pricing', href: '/pricing' }],
  },
  {
    slug: 'ai-built-application-production-readiness',
    title: 'Your AI-Built Application Works in a Demo. Is It Ready for Production?',
    seoTitle: 'AI-Built App Production Readiness Checklist',
    description: 'Use a practical release checklist to decide whether an AI-assisted prototype can become reliable software, needs targeted repair, or requires a larger rebuild.',
    category: 'Technical implementation',
    ...dates,
    directAnswer: 'A working demo is not proof of production readiness. Before real customers or employees rely on an AI-built application, verify that it uses authorized data, enforces permissions, handles failures, protects changes, can be deployed and rolled back, and has a named owner. Repair the highest-risk gaps before expanding features.',
    introduction: [
      'A prototype created with an AI coding assistant can be a useful starting point. The risk appears when the prototype only works for the developer who built it, or when a button looks finished but its backend still uses a simulated response.',
      'The following checklist works whether you used a conventional codebase or an AI-assisted builder. It does not assume an AI model is running inside the finished app. Where the product itself uses an AI model, there are additional checks for model behavior, permissions, costs and oversight.',
    ],
    outline: [
      {
        title: 'Define one real user journey',
        body: [
          'Choose the first workflow that matters to the business, such as an employee reviewing a request or a customer booking a service. Write down the trigger, inputs, status changes, owner and evidence that the request completed correctly.',
          'Ask the developer to demonstrate this journey against an isolated production-like environment with fictional data. Watch the underlying records as well as the screens. If the interface shows a success message but no expected record was created, the workflow has not been completed.',
        ],
        points: ['List which services and data are real, mocked or not connected yet.', 'Check empty, invalid and duplicate inputs as well as the happy path.', 'Agree on one measurable acceptance test and which features are explicitly out of scope.'],
      },
      {
        title: 'Prove access works on the server',
        body: [
          'A hidden button does not necessarily prevent a user from taking an action. Authorization should be enforced where records are retrieved or changed.',
          'For example, set up two fictional organizations with separate users and sample requests. Confirm that each user can access the permitted records and cannot read or edit those belonging to the other organization. Repeat the test after a role or account is removed. Ask for the result from both the normal interface and the authorized test of server access.',
        ],
        points: ['Use company-owned credentials and separate development, preview and production environments.', 'Keep keys and sensitive records out of front-end code, test fixtures and logs.', 'If the app handles regulated data, establish the applicable privacy, security and contractual requirements before exposing real data.'],
      },
      {
        title: 'Test the integrations when they fail',
        body: [
          'A connected CRM, payment provider, file store or email service can return an error, deliver an event twice, or stop responding. Demonstrate that the app does something understandable in each case instead of quietly losing data.',
          'In a fictional request workflow, resend the same approved event twice. The expected result is one durable request with one appropriate follow-up, not two customer emails or duplicate financial records. Disable a test integration and confirm the item stays recoverable and an operator can identify the problem.',
        ],
        points: ['Keep a unique record or operation identifier for retryable work.', 'Show pending, failed and completed states that reflect the backend rather than only button clicks.', 'Make exceptions visible to the person responsible for resolving them.'],
      },
      {
        title: 'Check AI behavior only where the app uses AI',
        body: [
          'If the app generates answers or takes actions using a model, prepare a small evaluation set with realistic questions, missing evidence, ambiguous requests and denied actions. A search assistant should show the approved source supporting a consequential answer or make uncertainty clear.',
          'NIST’s voluntary AI Risk Management Framework and Generative AI Profile provide useful risk-management context. OWASP’s Application Security Verification Standard is a useful reference for conventional web application security regardless of how the code was written. Neither reference alone is proof that an individual application is safe.',
        ],
        points: ['Measure task completion and useful answers, not token volume or demo screenshots.', 'Test that the system does not reveal information outside a user’s access or take actions beyond its approved scope.', 'Set a usage budget, human review boundaries and a safe fallback when the model or provider fails.'],
      },
      {
        title: 'Make release and recovery repeatable',
        body: [
          'An application cannot be operated reliably if the only copy works on one laptop. The business should know where source code, database migrations, documentation, deployment configuration and backups are maintained.',
          'Build from the clean repository in a separate environment. Review errors, automated checks, performance of the chosen workflow, mobile usability and accessibility. Demonstrate restoration or rollback safely in staging as applicable, and document what an operator does if an important service becomes unavailable.',
        ],
        points: ['Ensure someone can reproduce a build without relying on the original developer’s local files.', 'Confirm data backups and restoration obligations before changing live records.', 'Name who can approve a release, pause affected workflows and handle customer-impacting incidents.'],
      },
      {
        title: 'Choose repair or rebuild with evidence',
        body: [
          'The practical deliverable is a written readiness decision. Mark each important workflow as verified, incomplete, blocked by an outside dependency, or unsafe to release. Include the test evidence, affected business outcome, fix and accountable owner.',
          'An existing app with good ownership, a supportable architecture and a few clear integration or permission gaps may be a strong repair candidate. A larger rebuild may be justified if critical behavior is simulated throughout, data ownership is unknown, or the foundation cannot safely support the expected workflows. Do not discard working components simply because an AI tool helped generate them.',
        ],
        points: ['Prioritize launch blockers over new screens and nice-to-have features.', 'Use a narrow first release or internal pilot when users and consequences can be controlled.', 'Compare repair effort, long-term support and replacement cost after examining the actual code and workflows.'],
      },
    ],
    faq: [
      { question: 'Can an application created with AI coding tools become a real production system?', answer: 'Yes. How the first version was built is less important than the quality, maintainability and verified behavior of the finished software. Some prototypes need targeted fixes; others need deeper architectural work.' },
      { question: 'Is a demo plus a passing build enough to go live?', answer: 'No. A passing build is useful evidence, but it does not prove authorization, real integrations, correct record changes, performance, accessibility or recovery behavior.' },
      { question: 'Do I need to replace the entire application?', answer: 'Not necessarily. Start with the existing code and the most important user journey. Determine whether the gaps can be closed safely while keeping the work that already functions.' },
    ],
    sources: [
      { label: 'NIST: AI Risk Management Framework', href: 'https://www.nist.gov/itl/ai-risk-management-framework' },
      { label: 'NIST: Generative AI Profile', href: 'https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence' },
      { label: 'OWASP: Application Security Verification Standard', href: 'https://asvs.owasp.org/' },
    ],
    relatedService: { label: 'Integrations and Internal Tools', href: '/services/automation-systems' },
    contactCta: { label: 'Discuss your application', href: '/book?focus=software-rescue&source=insight-ai-app-production-readiness' },
    relatedInsights: [{ label: 'Is Your Business AI-Agent Ready?', href: '/insights/is-your-business-ai-agent-ready' }, { label: 'Application Security Review and Penetration Testing', href: '/blog/application-security-review-and-penetration-testing' }],
  },
];
