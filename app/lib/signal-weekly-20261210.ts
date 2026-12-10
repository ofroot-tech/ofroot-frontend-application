export const SIGNAL_DECEMBER_10 = {
  href: '/news/issue/2026-12-10',
  title: 'Can two AI requests spend the same budget?',
  description: 'Cloudflare adds AI spending rules, Gemini connects to more work apps, and Nano Banana 3 adds targeted image edits.',
  publishedAt: '2026-12-10',
  dateLabel: 'December 10, 2026',
  intro: 'Cloudflare now lets teams set AI budgets by user or team. We tested what happens when two requests try to use the last 20 cents at the same time. Also this week, Google added more ways for Gemini to work with business apps and edit images.',
  notes: [
    {
      id: 'cloudflare-ai-spending',
      title: 'Cloudflare adds AI model rules and spending caps for teams',
      summary: 'On December 4, Cloudflare added AI Gateway policies that let teams choose which models people can use and set budgets by user or team. Once the first policy is active, requests that match no policy are blocked. Estimated costs count after requests finish, so several requests running at once can still push spending over the cap.',
      sources: [
        { label: 'Cloudflare announcement', href: 'https://developers.cloudflare.com/changelog/post/2026-12-04-policies/' },
        { label: 'How Cloudflare policies work', href: 'https://developers.cloudflare.com/ai-gateway/features/policies/' },
      ],
    },
    {
      id: 'gemini-partner-plugins',
      title: 'Google adds partner plugins to its Gemini agent',
      summary: 'On December 9, Google Cloud announced more than 20 ready-made partner plugins and support for more than 300 app connectors for the Gemini agent on Team and Enterprise plans. A plugin pairs an app connection with instructions for common tasks. Google says the Smartsheet plugin can show overdue work and update rows from the same chat.',
      sources: [
        { label: 'Google Cloud announcement', href: 'https://cloud.google.com/blog/topics/partners/introducing-partner-plugins' },
      ],
    },
    {
      id: 'nano-banana-3',
      title: 'Nano Banana 3 adds transparent images and targeted edits',
      summary: 'Google released Nano Banana 3 on December 8. It can create images with transparent backgrounds and edit just the area you select. On Google Cloud’s Gemini platform, selected-area edits keep the input size and max out at 2K. Some other image tasks go up to 8K.',
      sources: [
        { label: 'Google Cloud model documentation', href: 'https://docs.cloud.google.com/gemini/platform/models/gemini/nano-banana-3' },
        { label: 'Image editing size limits', href: 'https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-limitations' },
      ],
    },
  ],
};

export const AI_REQUEST_BUDGET_GUIDE = {
  href: '/blog/ai-request-budget-reservations',
  title: 'How to keep two AI requests from spending the same budget',
  description: 'Reserve each AI request’s maximum cost before sending it, then settle the reservation when the actual charge arrives.',
  summary: 'We simulated two 15-cent AI requests with 20 cents left. A check that counted only finished charges let both through. Reserving the maximum during the budget check let one start and held the other.',
  publishedAt: SIGNAL_DECEMBER_10.publishedAt,
};
