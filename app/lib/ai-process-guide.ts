export const AI_PROCESS_GUIDE = {
  slug: 'find-expensive-manual-work-before-automating',
  href: '/blog/find-expensive-manual-work-before-automating',
  title: 'How to Find the Manual Work Worth Automating First',
  description: 'A practical method for mapping recurring work, calculating its real cost, scoring opportunities, and choosing the smallest automation with a defensible business case.',
  eyebrow: 'AI process field guide',
  publishedAt: '2026-08-07',
  displayDate: 'August 7, 2026',
  readingTime: '5 minute read',
} as const;

export const AI_PROCESS_EXAMPLE = {
  id: 'worked-example',
  title: 'A quote inbox: 24 hours of copying each month',
  paragraphs: [
    'This is a fictional example, not a customer result. A service company receives 240 quote requests a month. An employee spends six minutes copying each request into its CRM and assigning it. At a loaded labor cost of $40 an hour, that is 24 hours, or $960 a month.',
    'Suppose a form-to-CRM connection reduces handling to two minutes per request. Review still takes eight hours, worth $320 a month. Add $80 for tools and $120 for maintenance: the new monthly cost is $520. The modeled benefit is $440 a month, with 16 hours returned to other work. A hypothetical $1,760 build would take four months to pay back if those assumptions hold.',
  ],
  points: [
    'Count all 240 requests, including incomplete ones; an estimate based only on easy cases will overstate the benefit.',
    'Keep the two-minute review in the cost model. A draft is not a finished quote.',
    'Subtract the $80 tool bill and $120 maintenance allowance before calling the $440 a monthly benefit.',
    'Treat the 16 hours as freed capacity. They become cash savings only if spending actually falls.',
  ],
};
