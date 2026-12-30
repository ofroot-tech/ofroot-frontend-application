import { CANONICAL_SITE_URL } from '@/app/config/site';
import { AI_PROCESS_GUIDE } from '@/app/lib/ai-process-guide';
import { featurePages, featurePath, type FeatureContent } from '@/app/lib/feature-content';
import { growthPages, type GrowthPageContent } from '@/app/lib/growth-content';
import { insights, type Insight } from '@/app/lib/insights-content';

export const CONTENT_SIGNAL = 'search=yes, ai-input=yes, ai-train=no';

type ContentLink = { label: string; href: string };
type ContentItem = { title: string; body: string };

function link(item: ContentLink, path: string) {
  return `[${item.label}](${new URL(item.href, `${CANONICAL_SITE_URL}${path}`).href})`;
}

function items(values: ContentItem[]) {
  return values.map(item => `### ${item.title}\n\n${item.body}`).join('\n\n');
}

function document(path: string, title: string, body: string) {
  return `# ${title}\n\nSource: ${CANONICAL_SITE_URL}${path}\n\n${body.trim()}\n`;
}

function growthMarkdown(content: GrowthPageContent) {
  const features = featurePages.filter(feature => `/services/${feature.service}` === content.path);
  return document(content.path, content.title, [
    content.eyebrow, content.description, content.summary,
    'Built around measurable outcomes, visible system behavior, and technical ownership.',
    ...(features.length ? [
      '## Each capability has one clear job.',
      ...features.map(feature => `${link({ label: feature.eyebrow, href: featurePath(feature) }, content.path)}\n\n${feature.description}`),
    ] : []),
    ...content.sections.map(section => [
      `## ${section.title}`, section.eyebrow, section.body,
      section.flow?.map((step, index) => `${index + 1}. ${step}`).join('\n'),
      section.items && items(section.items),
    ].filter(Boolean).join('\n\n')),
    '## Next step', link(content.primaryCta, content.path),
    ...content.related.map(item => link(item, content.path)),
  ].join('\n\n'));
}

function featureMarkdown(content: FeatureContent) {
  const path = featurePath(content);
  return document(path, content.title, [
    `${content.serviceName} / ${content.eyebrow}`, content.description,
    '## Direct answer', content.directAnswer,
    '## The question this solves', content.buyerQuestion,
    '## What changes when the system works', items(content.outcomes),
    '## What the implementation covers', items(content.included),
    '## Implementation path', items(content.process),
    '## What we measure', items(content.measures),
    `## ${content.example.title}`, content.example.body,
    content.example.steps.map((step, index) => `${index + 1}. ${step}`).join('\n'),
    '## Frequently asked questions',
    ...content.faqs.map(faq => `### ${faq.question}\n\n${faq.answer}`),
    '## Next step', link({ label: 'Discuss this system', href: `/book?focus=${content.slug}&source=feature-page` }, path),
    link({ label: `Explore ${content.serviceName}`, href: `/services/${content.service}` }, path),
  ].join('\n\n'));
}

function insightMarkdown(content: Insight) {
  const path = `/insights/${content.slug}`;
  return document(path, content.title, [
    `${content.category}\n\nBy OfRoot Technology\n\nUpdated ${content.updated}`,
    '## Direct answer', content.directAnswer,
    ...(content.introduction || []),
    ...content.outline.map(section => [
      `## ${section.title}`, ...(section.body || []),
      section.points.map(point => `- ${point}`).join('\n'),
    ].join('\n\n')),
    '## Evidence and sources', ...content.sources.map(source => link(source, path)),
    ...(content.relatedInsights?.length ? ['## Continue reading', ...content.relatedInsights.map(item => link(item, path))] : []),
    '## Frequently asked questions',
    ...content.faq.map(faq => `### ${faq.question}\n\n${faq.answer}`),
    '## Related service', link(content.relatedService, path),
  ].join('\n\n'));
}

// Homepage editorial copy follows app/page.tsx and its HomeHero/HomeReading sections.
// Service and article documents below use the same content models as their HTML pages.
function homeMarkdown() {
  return document('/', 'From AI prototype to production system.', `
Production AI, integrations & engineering

Turn promising ideas, manual workflows and aging software into systems your business can operate. We build practical AI, connect existing tools and provide the engineering needed to test, launch and maintain them.

${link({ label: 'Request a workflow review', href: '/book?focus=automation&source=homepage-hero' }, '/')}

${link({ label: 'Discuss your project', href: '/book?source=homepage-project' }, '/')}

Start with one workflow, prototype or application. We’ll review the fit and agree on a practical next step.

${link({ label: 'Staffing or talent partner? Discuss an engineering partnership', href: '/partners/staffing' }, '/')}

From the first working version to ongoing improvement. One accountable partner.

For owners and operations teams at growing businesses.

## AI can generate code. We make it work in the real world.

Your business needs working integrations, dependable data, tested releases and someone accountable for what happens after launch. We connect those pieces around the task you need to get done.

### AI workflow automation: Put practical AI into daily operations.

Reduce repetitive work with human-reviewed automation built around your operations. Connect approved data and defined actions, with checks for accuracy, operating cost and failures.

${link({ label: 'Explore AI workflow automation', href: '/services/private-company-ai' }, '/')}

### Integrations & internal tools: Connect the systems your team relies on.

Connect legacy software, APIs, data and dashboards so people can follow the work without copying records between systems.

${link({ label: 'Explore integrations and internal tools', href: '/services/automation-systems' }, '/')}

### Software rescue & modernization: Get beyond the unfinished demo.

Stabilize AI-generated prototypes and inherited applications. Repair unreliable workflows, add meaningful tests and plan improvements around the work your business needs to keep running.

${link({ label: 'Explore software rescue and application modernization', href: '/services/application-modernization' }, '/')}

### Ongoing engineering partnership: Keep improving after launch.

Work directly with a senior engineering partner on maintenance, integrations and feature delivery. Agree on priorities, capacity and responsibility as your software evolves.

${link({ label: 'Explore ongoing engineering partnerships', href: '/services/engineering-partnership' }, '/')}

### Give customers a clear next step.

Build or improve your website so people understand your offer, trust your business, and know how to get in touch.

${link({ label: 'Discuss your website', href: '/services/ai-discoverability' }, '/')}

### Find and fix security gaps.

Scope a review or specialist penetration test, and get help fixing reported issues.

${link({ label: 'Explore application security and penetration testing', href: '/services/application-security' }, '/')}

### For nonprofits and local governments

${link({ label: 'Website accessibility and redesign', href: '/services/website-accessibility-redesign' }, '/')}

Review current barriers, repair priority tasks, or plan a redesign with a CMS your staff can maintain.

### For home-service companies

${link({ label: 'Home-services automation', href: '/solutions/home-services-automation' }, '/')}

Find where new inquiries and jobs get stuck between the tools you already use.

## See our work in practice

These are owned public examples and a fictional demo, not customer results.

- ${link({ label: 'OfRoot Health public example', href: 'https://ofroot.health/' }, '/')}: The public site shows an example of presenting health information and visit preparation in plain language. The sample is illustrative, not a patient record or a clinical result.
- ${link({ label: 'Company knowledge assistant fictional demo', href: '/demo/private-ai' }, '/')}: Try a guided interface with fictional data, example answers, source citations and workspace boundaries. It is a simulation, not a live AI or a customer system.

## Small changes. A clearer way to work.

Illustrative project scopes. A few examples of work we can scope around your business. Each starts with a real task and a result we can check.

### Give every new inquiry a clear next step.

Connect an inquiry form to your CRM, assign an owner, and flag anything that needs attention.

Inquiry received → CRM updated → Owner notified

### Spend less time rebuilding the same report.

Bring records from different tools into one view, with clear sources and visible discrepancies.

Sources connected → Records checked → Report ready

### Help your team find the answer and its source.

Set up AI to search approved documents and support a defined task, with access rules and human review where needed.

Approved sources → Useful answers → Human review

## One hands-on partner. From prototype onward.

Work directly with Dimitri, a full-stack developer and solutions architect with 11 years in technology. Define what needs to work, review the build and verify the release. Choose a documented handoff or an ongoing partnership for maintenance, fixes and new features.

1. Define: Agree on the scope
2. Build: Test the real workflow
3. Own: Hand off or keep improving

${link({ label: 'Explore an engineering partnership', href: '/services/engineering-partnership' }, '/')}

## Stay informed. Find something useful.

Understand what’s changing, then see how it could apply to the work you do.

### Signal

Technology news with clear sources and short, evidence-based briefs.

${link({ label: 'Explore Signal', href: '/news' }, '/')}

### From the blog

Practical guides for connecting tools, reducing manual work and making useful AI decisions.

${link({ label: 'Browse the blog', href: '/blog' }, '/')}

### ${AI_PROCESS_GUIDE.title}

${AI_PROCESS_GUIDE.description}

${link({ label: 'Read the guide', href: AI_PROCESS_GUIDE.href }, '/')}

## A few useful answers.

You can bring one specific problem or ask for help finding the right place to start.

### Do we have to replace the tools we use?

We start by reviewing what you already have. Where practical, we connect and improve those tools. Any proposed replacement comes with a clear reason before you commit.

### Can we start with one problem?

Yes. We can scope one priority workflow, website change, or internal tool. We agree on the result and how to check it before the build begins.

### Do we need an AI project to work with you?

No. The right first step may be a better report, a website improvement, or connecting two tools. We recommend AI when it fits a useful task.

### How is the work priced?

Scope, software access, complexity, and support needs shape the price. We agree on the deliverables and cost before implementation.

${link({ label: 'Review current engagement options', href: '/pricing' }, '/')}

### What happens when I get in touch?

Tell us about the workflow, prototype or application and the outcome you need. We review your inquiry, clarify the problem and arrange a conversation when there is a useful fit. Scope, cost and any ongoing support are agreed before implementation.

## Let’s build something that works.

Less time chasing busywork. More time running the business. Tell us what you need to build, connect or improve.

${link({ label: 'Discuss your project', href: '/book?source=homepage-final' }, '/')}
`);
}

const documents = new Map<string, () => string>([
  ['/', homeMarkdown],
  ['/insights', () => document('/insights', 'Clear answers for technical growth decisions.', [
    'Practical guides and decision frameworks for discoverability, conversion, automation, company knowledge, and private AI.',
    ...insights.map(insight => `${link({ label: insight.title, href: `/insights/${insight.slug}` }, '/insights')}\n\n${insight.description}`),
  ].join('\n\n'))],
  ...Object.values(growthPages).map(content => [content.path, () => growthMarkdown(content)] as const),
  ...featurePages.map(content => [featurePath(content), () => featureMarkdown(content)] as const),
  ...insights.map(content => [`/insights/${content.slug}`, () => insightMarkdown(content)] as const),
]);

export function getPublicMarkdown(path: string): string | null {
  return documents.get(path)?.() ?? null;
}

export function isPublicMarkdownPath(path: string): boolean {
  return documents.has(path);
}

/** Only an explicit, acceptable Markdown preference selects the alternate body. */
export function prefersMarkdown(accept: string | null): boolean {
  const qualities = new Map<string, number>();
  for (const range of (accept || '').split(',')) {
    const [media, ...parameters] = range.trim().toLowerCase().split(';').map(value => value.trim());
    const qualityParameter = parameters.find(parameter => /^q\s*=/.test(parameter));
    const value = qualityParameter?.split('=')[1]?.trim();
    const quality = value === undefined ? 1 : /^(?:0(?:\.\d{0,3})?|1(?:\.0{0,3})?)$/.test(value) ? Number(value) : 0;
    qualities.set(media, Math.max(qualities.get(media) ?? 0, quality));
  }
  const markdown = qualities.get('text/markdown') ?? 0;
  const html = qualities.get('text/html') ?? qualities.get('text/*') ?? qualities.get('*/*') ?? 0;
  return markdown > 0 && markdown >= html;
}

export function agentDiscoveryHeaders(path: string): Record<string, string> | null {
  if (!isPublicMarkdownPath(path)) return null;
  return {
    Vary: 'Accept',
    'Content-Signal': CONTENT_SIGNAL,
    Link: `</llms.txt>; rel="describedby"; type="text/plain", <${CANONICAL_SITE_URL}${path}>; rel="alternate"; type="text/markdown"`,
  };
}

export function markdownResponse(method: string, path: string, accept: string | null) {
  if (!['GET', 'HEAD'].includes(method) || !prefersMarkdown(accept)) return null;
  const headers = agentDiscoveryHeaders(path);
  if (!headers) return null;
  return {
    body: method === 'HEAD' ? null : getPublicMarkdown(path),
    headers: {
      ...headers,
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=0, must-revalidate',
      'X-Content-Type-Options': 'nosniff',
    },
  };
}
