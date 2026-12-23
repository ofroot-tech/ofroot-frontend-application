import type { Insight } from '../../app/lib/insights-content';

// REVIEW DRAFTS ONLY. These entries are not in the live insight registry,
// static params, blog, sitemap or agent-discovery index. Assign actual
// published/modified dates and import the reviewed entries in a separate release.
export const followupBuyerInsights: Insight[] = [
  {
    slug: 'missed-after-hours-calls-home-service-jobs',
    title: 'How Many Jobs Are You Losing to Missed After-Hours Calls?',
    seoTitle: 'Missed After-Hours Calls: Calculate Lost Home-Service Jobs',
    category: 'Conversion systems',
    description: 'Track unanswered home-service calls through callback, booking and completed work. Use a simple baseline to estimate what a better response process could be worth.',
    updated: 'December 22, 2026',
    directAnswer: 'Measure unique, eligible after-hours inquiries rather than all missed calls. Follow each one through response, booking and job completion, then estimate the contribution from a realistic improvement in booking rate. This shows whether a callback process or an answering service might be worth its cost without assuming every missed call is lost revenue.',
    introduction: [
      'A phone report can say a call was answered even when no employee spoke to the customer. A missed call can also be a repeat attempt, a supplier, spam, or someone looking for a service you do not provide. The question is not how many calls were missed; it is how many serviceable inquiries were never moved to a useful next step.',
      'Start with seven days of real operating evidence. The method below works for HVAC, plumbing, electrical and other home-service businesses even if your phone system and booking software are different tools.',
    ],
    outline: [
      {
        title: 'Set a seven-day baseline',
        body: [
          'Export or review the after-hours call log and use the same business-hours definition every day. Where appropriate, include unanswered calls, contacts sent to voicemail, abandoned calls and answered calls that did not receive a useful next action.',
          'CallRail, for example, may mark calls answered by another phone system as answered and may classify undetected voicemail as missed. That is why an answer-status field alone is not the same as effective human response. Use your own phone provider’s documented definitions.',
        ],
        points: ['Record a non-sensitive request identifier and time, answer path, serviceability, first useful response, booking and final outcome.', 'Deduplicate repeat attempts for the same request; do not count a caller’s retries as separate jobs.', 'Exclude spam, suppliers, out-of-area or unsupported work from the eligible denominator. Keep a separate count for unknown or unclassified inquiries.'],
      },
      {
        title: 'Follow calls through the schedule',
        body: [
          'For each eligible inquiry, check whether someone responded, who owned the next action, whether an appointment was booked and whether the work was completed. Use the booking record or dispatcher confirmation rather than treating a text reply as a booked job.',
          'Start with the confirmed baseline and leave unknown outcomes visible. Track first useful response time and the percentage of eligible unique inquiries that become confirmed appointments. Record actual completion separately because a booked appointment can be canceled.',
        ],
        points: ['Measure booked jobs divided by eligible distinct inquiries.', 'Measure completed jobs divided by booked jobs.', 'Use the same time period and allow expected booking and completion lag before declaring a lead lost.'],
      },
      {
        title: 'Calculate a realistic opportunity',
        body: [
          'Illustrative model only: suppose a month produces 50 raw after-hours call attempts. After removing repeat calls and ineligible inquiries, 30 distinct eligible inquiries remain. Twelve are booked, so the confirmed booking rate is 40%. That leaves 18 eligible inquiries unbooked, not necessarily lost jobs.',
          'If an improved response workflow lifted booking by 15 percentage points to 55%, the model would estimate 4.5 additional bookings per month on average. At an assumed 80% completion rate, that is 3.6 additional completed jobs. At an illustrative $150 contribution per completed job after direct variable costs, the potential monthly contribution is $540.',
          'These inputs are invented for planning, not measured industry conversion rates or a guarantee. Replace them with your own data and include the cost of staffing, answering services, SMS and implementation. The improvement must be verified before you treat that contribution as real.',
        ],
        points: ['Incremental bookings = eligible inquiries × (new booking rate minus baseline booking rate).', 'Incremental completed jobs = incremental bookings × completion rate.', 'Estimated monthly contribution = incremental completed jobs × contribution per job, minus recurring workflow cost.'],
      },
      {
        title: 'Pick one response improvement',
        body: [
          'The smallest change may be a reliable next-morning callback queue rather than a new AI phone assistant. For urgent requests, your approved dispatch policy may require a different process.',
          'Assign a person to the queue, set the response target and define the fallback when that person is unavailable. If you introduce automated texts or voice assistance, establish consent, applicable phone and message rules, disclosure, any exclusions and a clear option to reach a person before activation.',
        ],
        points: ['Do not promise an appointment when the schedule has not been checked.', 'Acknowledge new inquiries only through approved channels and pass full context to the designated owner.', 'Use test calls and fictional contacts to verify ownership, duplicates, fallback and booking before launch.'],
      },
      {
        title: 'Measure again before expanding',
        body: ['Compare equivalent operating periods rather than choosing the busiest week of the year as the baseline. Include new lead quality, available appointments, service area and seasonality. If response is fast but the team cannot accept more jobs, adding more calls does not solve the constraint.'],
        points: ['Track booking and completion rates alongside actual response time.', 'Reconcile booking records to the original request and mark unknown results.', 'Keep the current workflow unless the measured improvement justifies the next change.'],
      },
    ],
    faq: [
      { question: 'Does every missed call represent a lost customer?', answer: 'No. Some are repeat attempts, ineligible requests or inquiries later recovered through a callback. Count unique eligible inquiries, then check what happened in the schedule.' },
      { question: 'Do I need an AI receptionist?', answer: 'Not necessarily. A reliable human callback queue, a clear on-call policy or an existing answering service may solve the first gap. Compare measured results and total costs before choosing a tool.' },
      { question: 'Should this work replace my field-service software?', answer: 'Usually not at first. Start by making the handoff from your existing phone system to the schedule reliable and observable.' },
    ],
    sources: [{ label: 'CallRail: Call answer status definitions', href: 'https://support.callrail.com/hc/en-us/articles/5712088951437-Call-answer-status' }],
    relatedService: { label: 'Home Services Automation', href: '/solutions/home-services-automation' },
    contactCta: { label: 'Discuss your missed-call workflow', href: '/book?focus=home-services-automation&source=insight-missed-after-hours-calls' },
    relatedInsights: [{ label: 'HVAC Lead Follow-Up Audit', href: '/insights/hvac-lead-follow-up-audit-checklist' }, { label: 'Workflow Automation ROI Guide', href: '/insights/workflow-automation-roi-guide' }],
  },
  {
    slug: 'why-crm-accounting-reports-disagree',
    title: 'Why Your CRM and Accounting Reports Disagree, and How to Fix It',
    seoTitle: 'CRM and Accounting Report Reconciliation Guide',
    category: 'Revenue operations',
    description: 'Learn how to reconcile sales, invoice and payment totals with a clear metric definition, reliable matching rules and an exception report.',
    updated: 'December 22, 2026',
    directAnswer: 'CRM and accounting reports often measure different events: a deal won, an invoice issued, recognized revenue or cash collected. Decide which event each number describes, use the same period and record rules, then match records and explain differences rather than forcing both totals to agree.',
    introduction: [
      'Sales says the team closed $12,000 this month. Finance says $8,000 was invoiced for the same group of deals and only $5,000 was collected. All three statements can be accurate.',
      'The problem is not always a broken integration. It becomes a problem when a dashboard calls all three numbers revenue or when staff cannot tell whether missing records reflect ordinary timing, legitimate adjustments or a technical failure.',
    ],
    outline: [
      {
        title: 'Agree on the meaning of each number',
        body: [
          'Write a short definition for each metric. Closed-won amount measures the value of deals at an agreed CRM stage. Invoiced amount measures amounts billed according to the report’s rules. Cash collected measures payments received in the defined period. Accounting revenue may be governed by a separate recognition policy.',
          'HubSpot’s default deal properties distinguish the close date, stage and amount. QuickBooks Online provides cash and accrual report methods whose timing can produce different results. Ask your accountant or finance lead to approve the accounting definitions; a dashboard should not invent a new recognition policy to resolve a discrepancy.',
        ],
        points: ['Name the source system and date field for each metric.', 'Agree on period boundaries, time zone, currency, taxes, exclusions and adjustment treatment.', 'Specify whether the view includes all transactions in a date range or follows a defined group of deals across dates.'],
      },
      {
        title: 'Work one fictional example',
        body: [
          'Suppose one deal cohort has $12,000 in closed-won value. By the comparison cutoff, $8,000 has been invoiced and $5,000 in payments has been allocated to those invoices. Assume one currency, no taxes, credits, discounts or refunds, and invoices tied to that cohort only.',
          'The difference between won and invoiced is $4,000, representing approved work not invoiced in this simplified model. The difference between invoiced and payments is $3,000, the outstanding amount for those invoices. The total $7,000 difference between won and collected is therefore explained by two operational states, not necessarily a processing error.',
          'These are fictional numbers to illustrate reconciliation. A real report must separately include applicable refunds, write-offs, credits, partial allocations, canceled deals, amendments and exchange-rate differences. Deal amount should not be treated as revenue for accounting purposes without the required accounting basis.',
        ],
        points: ['Use separate columns for won, invoiced, collected and unresolved amounts.', 'Do not subtract all calendar-month bank deposits from the CRM cohort: payments may relate to earlier deals.', 'Present each difference with an explanatory category and owner.'],
      },
      {
        title: 'Match the underlying records',
        body: [
          'A name, email address or dollar amount might match more than one customer. Maintain stable identifiers for deals, invoices and payments. Where one sale creates multiple invoices or one payment covers multiple invoices, record those relationships instead of assuming a one-to-one join.',
          'QuickBooks Online’s developer documentation describes linked transactions between invoices and payments. Use supported links or approved external identifiers to build the mapping. Where a relationship is unknown, send the row to a reconciliation queue for review rather than forcing a guessed match.',
        ],
        points: ['Record source identifiers and last successful retrieval for each system.', 'Test duplicate events, multiple invoices per deal and partial payments.', 'Keep unmatched records visible and avoid creating accounting records when only a report is being repaired.'],
      },
      {
        title: 'Expose the discrepancies',
        body: [
          'Produce a reconciliation table that shows the amount and reason for every gap, together with the reporting date and source records. The same table should identify missing data, ordinary timing, legitimate adjustments and actual errors.',
          'For example, the report can show an invoice linked to an older deal, a refund reported after the reporting cutoff, and a failed import awaiting retry. Technical errors should not be disguised as missing sales, and expected timing differences should not be treated as failures.',
        ],
        points: ['Name the person responsible for each exception and its intended next step.', 'Show when each report last refreshed successfully and mark stale data rather than silently showing an outdated total.', 'Run a small test with known totals and edge cases before backfilling anything.'],
      },
      {
        title: 'Keep reconciliation repeatable',
        body: ['Start with a read-only snapshot of a representative period. Agree the metric definitions, run the matching process and ask finance and operations to review the exceptions. If changes to source records are needed, follow the accounting owner’s approved process. Run the same reconciliation regularly and confirm that the exception counts and outstanding amounts are understandable.'],
        points: ['Publish both the headline total and an explainable breakdown.', 'Never change an accounting record solely to make a sales dashboard match.', 'Maintain a repeatable check and alert when a data connection or reporting rule changes.'],
      },
    ],
    faq: [
      { question: 'Should CRM revenue always equal accounting revenue?', answer: 'No. Sales and accounting systems may track different events, rules and reporting dates. Define each metric, compare comparable records and explain the remaining differences.' },
      { question: 'Do we need a new dashboard to fix the problem?', answer: 'Not necessarily. Correcting metric logic, source mappings or exception visibility may solve it inside your existing system. Prove the data path first.' },
      { question: 'Which system should be the source of truth?', answer: 'Assign ownership field by field and metric by metric. CRM may own deal status or attribution; finance may own approved accounting records and payments. The reporting layer should preserve those responsibilities.' },
    ],
    sources: [
      { label: 'HubSpot: default deal properties', href: 'https://knowledge.hubspot.com/properties/hubspots-default-deal-properties' },
      { label: 'Intuit: cash and accrual accounting methods in QuickBooks Online', href: 'https://quickbooks.intuit.com/learn-support/en-us/help-article/product-preferences/choose-cash-accrual-accounting-methods-reports/L64yocn6B_US_en_US' },
      { label: 'Intuit Developer: manage linked transactions', href: 'https://static.developer.intuit.com/output_html/qbo/docs/workflows/manage-linked-transactions.html' },
    ],
    relatedService: { label: 'Integrations and Reporting Systems', href: '/services/automation-systems' },
    contactCta: { label: 'Discuss your reporting discrepancy', href: '/book?focus=reporting&source=insight-crm-accounting-reconciliation' },
    relatedInsights: [{ label: 'Workflow Automation ROI Guide', href: '/insights/workflow-automation-roi-guide' }, { label: 'Reporting and Reconciliation Capability Example', href: '/case-studies/reporting-reconciliation' }],
  },
];
