import type { SecurityArticleContent } from './application-security-content';

export const AI_PROCESS_GUIDE: SecurityArticleContent & { eyebrow: string; displayDate: string; readingTime: string } = {
  "slug": "find-expensive-manual-work-before-automating",
  "href": "/blog/find-expensive-manual-work-before-automating",
  "title": "Which manual task is worth automating? Work through one quote inbox.",
  "description": "A quote inbox handles 240 requests a month. In this fictional calculation, cutting handling from six minutes to two returns 16 hours.",
  "eyebrow": "Workflow guide",
  "publishedAt": "2026-08-07",
  "displayDate": "August 7, 2026",
  "readingTime": "3 minute read",
  "kind": "guide",
  "label": "Workflow guide",
  "modifiedAt": "2026-12-28",
  "summary": "A quote inbox handles 240 requests a month. In this fictional calculation, cutting handling from six minutes to two returns 16 hours. After tools and maintenance, the modeled monthly benefit is $440. Check those assumptions before approving the build.",
  "sections": [
    {
      "id": "a-quote-inbox-24-hours-of-copying-each-month",
      "title": "A quote inbox: 24 hours of copying each month",
      "paragraphs": [],
      "markdown": "This is a fictional example, not a customer result. A service company receives 240 quote requests a month. An employee spends six minutes copying each request into its CRM and assigning it. At a loaded labor cost of $40 an hour, that is 24 hours, or $960 a month.\n\nSuppose a form-to-CRM connection reduces handling to two minutes per request. Review still takes eight hours, worth $320 a month. Add $80 for tools and $120 for maintenance: the new monthly cost is $520. The modeled benefit is $440 a month, with 16 hours returned to other work. Dividing a hypothetical $1,760 build by $440 in monthly net capacity value gives four months of modeled payback. It is cash payback only if that value becomes avoided spending.\n\n- Count all 240 requests, including incomplete ones; an estimate based only on easy cases will overstate the benefit.\n- Keep the two-minute review in the cost model. A draft is not a finished quote.\n- Subtract the $80 tool bill and $120 maintenance allowance before calling the $440 a monthly benefit.\n- Treat the 16 hours as freed capacity. They become cash savings only if spending actually falls."
    },
    {
      "id": "check-the-numbers-before-approving-a-build",
      "title": "Check the numbers before approving a build",
      "paragraphs": [],
      "markdown": "Time a representative sample, including incomplete requests and corrections. Use loaded labor cost rather than wage alone. Keep tool charges, maintenance and human review in the estimate.\n\nAt half the adoption in this example, the modeled time value falls while some running costs remain. Recalculate before treating the original four months as a commitment. Do not count the same returned hours as both reduced payroll and extra sales capacity."
    },
    {
      "id": "test-the-smallest-useful-change",
      "title": "Test the smallest useful change",
      "paragraphs": [],
      "markdown": "If a form already provides structured fields, start with a field map and routing rules. Consider AI extraction for free text only if its errors and review time justify the added cost.\n\nThe pilot should show the inquiry in the operator’s actual queue, with an owner and next action. Track duplicates, correction time and unresolved requests alongside handling time. Use synthetic requests while testing.\n\nThese figures are OfRoot’s planning example, not measured customer savings. The decision is whether your own observed workload supports the build."
    }
  ],
  "sources": []
};
