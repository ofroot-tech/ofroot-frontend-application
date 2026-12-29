import type { SecurityArticleContent } from './application-security-content';

export const SIGNAL_NOVEMBER_26 = {
  href: '/news/issue/2026-11-26',
  title: 'Who pays for Copilot reviews?',
  description: 'GitHub’s Copilot billing change, Cloudflare’s search beta, and a safer way to turn emails into tasks.',
  publishedAt: '2026-11-26',
  intro: 'This week, GitHub is changing which account pays for some Copilot reviews, Cloudflare has a new way for AI tools to search a public site, and Vercel says its workflow engine spends less time between steps. Our guide works through a fictional email-to-task workflow, including duplicate deliveries and an approval that runs twice.',
  notes: [
    {
      id: 'github-copilot-billing',
      title: 'GitHub will change the default for Copilot review billing on December 30',
      summary: 'For eligible Copilot Business and Enterprise accounts with no billing choice saved, GitHub says it will start charging the organization that owns the repository for reviews requested by members with paid Copilot licenses. Existing billing choices stay in effect. If you want those reviews to keep using members’ allowances, select Member in Copilot policy before the switch.',
      source: {
        label: 'GitHub’s November 25 announcement',
        href: 'https://github.blog/changelog/2026-11-25-copilot-code-review-billing-will-default-to-the-organization/',
      },
    },
    {
      id: 'cloudflare-search-for-agents',
      title: 'Cloudflare adds a way for AI tools to search your public website',
      summary: 'Cloudflare’s new Search for Agents beta gives AI tools a search address on your domain that returns relevant text from your pages. It is available on all Cloudflare plans, subject to AI Search pricing and limits. Before turning it on, check which pages you want to make searchable.',
      source: {
        label: 'Cloudflare’s November 25 product documentation',
        href: 'https://developers.cloudflare.com/ai-search/how-to/search-for-agents/',
      },
    },
    {
      id: 'vercel-workflow-sdk',
      title: 'Vercel reports less waiting between workflow steps',
      summary: 'In Vercel’s benchmark, three quarters of the waits between steps were 7 milliseconds or less in Workflow SDK 5.8, down from 85 milliseconds in version 5.2. The new engine applies to new runs on supported setups after upgrading. Check that steps which write records or send messages can run again without creating duplicates.',
      source: {
        label: 'Vercel’s November 25 changelog',
        href: 'https://vercel.com/changelog/workflows-speculative-execution',
      },
    },
  ],
};

export const INBOUND_EMAIL_GUIDE: SecurityArticleContent & { steps: Array<{ title: string; detail: string; takeaway: string }>; checks: Array<{ action: string; result: string }> } = {
  "slug": "turn-inbound-emails-into-crm-tasks",
  "href": "/blog/turn-inbound-emails-into-crm-tasks",
  "title": "How to turn inbound emails into CRM tasks with an approval step",
  "description": "A quote request should create a draft for review, not an immediate CRM task. Follow one fictional message through duplicate deliveries and repeated approval, then handle the harder case: the CRM saves a task but your workflow never receives its response.",
  "summary": "A quote request should create a draft for review, not an immediate CRM task. Follow one fictional message through duplicate deliveries and repeated approval, then handle the harder case: the CRM saves a task but your workflow never receives its response.",
  "publishedAt": "2026-11-26",
  "steps": [
    {
      "title": "Identify the message before creating a draft.",
      "detail": "For a fictional mailbox called sales-test and provider message ID msg-42, store both values on the draft. A repeated delivery with that same pair must find the existing draft. A second, genuinely new email needs its own identity even if the text is identical.",
      "takeaway": "Match repeat deliveries by mailbox and the provider’s stable message ID, not by subject or message text."
    },
    {
      "title": "Approve a specific draft.",
      "detail": "Show the original message, proposed title and owner. In this example, a reviewer assigns the quote to Jamie. A blank title or missing owner leaves it pending. Rejecting a vendor promotion closes its draft without creating a task.",
      "takeaway": "Require a title, owner and approval; rejecting a promotion should create no task."
    },
    {
      "title": "Make repeated approval safe.",
      "detail": "When the draft and task share one database, enforce one task per message key and commit the approval and task together in a transaction. That is an all-or-nothing write. Two clicks or workers must not create two tasks.",
      "takeaway": "In a single database, combine approval and task creation in one transaction with a unique message key."
    },
    {
      "title": "Treat an external CRM timeout as uncertain.",
      "detail": "A local transaction cannot undo a task already saved in a remote CRM. Use a destination-supported idempotency key or enforced unique external key. Otherwise serialize creates for each message and reconcile uncertain attempts before another create. Looking up a task and then creating it is not enough when two workers can race.",
      "takeaway": "After a remote timeout, reconcile the result before another create; a missing response does not prove failure."
    }
  ],
  "checks": [
    {
      "action": "Deliver sales-test / msg-42",
      "result": "One pending draft; zero tasks."
    },
    {
      "action": "Deliver that same message again",
      "result": "The same draft; still zero tasks."
    },
    {
      "action": "Approve twice, including concurrent approvals",
      "result": "One task for that message key, assigned to Jamie."
    },
    {
      "action": "Reject a promotion",
      "result": "A closed draft; no task."
    },
    {
      "action": "Approve without a title or owner",
      "result": "The draft stays pending with the missing field shown."
    },
    {
      "action": "Lose the CRM response after it saves the task",
      "result": "An uncertain attempt awaiting reconciliation; no blind create retry."
    }
  ],
  "kind": "guide",
  "label": "Workflow guide",
  "modifiedAt": "2026-12-28",
  "sections": [
    {
      "id": "context",
      "title": "The example",
      "paragraphs": [],
      "markdown": "This fictional design uses the sales-test mailbox and message msg-42. Jamie reviews the proposed task. The table gives expected outcomes, not reported CRM test results."
    },
    {
      "id": "identify-the-message-before-creating-a-draft",
      "title": "Identify the message before creating a draft.",
      "paragraphs": [],
      "markdown": "For a fictional mailbox called sales-test and provider message ID msg-42, store both values on the draft. A repeated delivery with that same pair must find the existing draft. A second, genuinely new email needs its own identity even if the text is identical."
    },
    {
      "id": "approve-a-specific-draft",
      "title": "Approve a specific draft.",
      "paragraphs": [],
      "markdown": "Show the original message, proposed title and owner. In this example, a reviewer assigns the quote to Jamie. A blank title or missing owner leaves it pending. Rejecting a vendor promotion closes its draft without creating a task."
    },
    {
      "id": "make-repeated-approval-safe",
      "title": "Make repeated approval safe.",
      "paragraphs": [],
      "markdown": "When the draft and task share one database, enforce one task per message key and commit the approval and task together in a transaction. That is an all-or-nothing write. Two clicks or workers must not create two tasks."
    },
    {
      "id": "treat-an-external-crm-timeout-as-uncertain",
      "title": "Treat an external CRM timeout as uncertain.",
      "paragraphs": [],
      "markdown": "A local transaction cannot undo a task already saved in a remote CRM. Use a destination-supported idempotency key or enforced unique external key. Otherwise serialize creates for each message and reconcile uncertain attempts before another create. Looking up a task and then creating it is not enough when two workers can race."
    },
    {
      "id": "check-the-destination",
      "title": "Check the destination",
      "paragraphs": [],
      "markdown": "| Action | Expected outcome |\n|---|---|\n| Deliver sales-test / msg-42 | One pending draft; zero tasks. |\n| Deliver that same message again | The same draft; still zero tasks. |\n| Approve twice, including concurrent approvals | One task for that message key, assigned to Jamie. |\n| Reject a promotion | A closed draft; no task. |\n| Approve without a title or owner | The draft stays pending with the missing field shown. |\n| Lose the CRM response after it saves the task | An uncertain attempt awaiting reconciliation; no blind create retry. |\n\nBefore launch, check the CRM’s actual duplicate-control scope and expiry. Inspect the saved task, owner and association, rather than relying on an automation log. A new genuine message needs its own identity.\n\nFor the deeper lost-response and concurrent-worker cases, use the [safe-retry guide](https://www.ofroot.technology/blog/retry-delayed-requests-without-duplicate-records). This workflow drafts and creates internal tasks; it does not send customer email."
    }
  ],
  "sources": [
    {
      "label": "AWS Builders’ Library: making retries safe with idempotent APIs",
      "href": "https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/"
    }
  ]
};
