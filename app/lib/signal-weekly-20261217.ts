export const SIGNAL_DECEMBER_17 = {
  href: '/news/issue/2026-12-17',
  title: 'Does Skydive use your ChatGPT allowance while you’re silent?',
  description: 'What counts as Mac automation usage, how NVIDIA’s model makes a choice, and where to switch off Adobe’s generative AI tools.',
  dateLabel: 'December 17, 2026',
  publishedAt: '2026-12-21',
  publishedDateLabel: 'December 21, 2026',
  notes: [
    {
      id: 'openai-skydive',
      title: 'OpenAI brings voice-controlled automation to the Mac',
      summary: 'On December 14, OpenAI began rolling out Skydive, which clicks and types in Mac apps from spoken or typed instructions. At its Mac launch, it was available to Business Premium users wherever ChatGPT is offered, and to Pro users outside the European Economic Area, the UK, and Switzerland. On those plans, even silent listening draws from the same allowance as ChatGPT Work and Codex.',
      sources: [
        { label: 'OpenAI announcement', href: 'https://openai.com/index/meet-skydive/' },
        { label: 'Usage guide', href: 'https://help.openai.com/en/articles/20001745-using-skydive-on-mac-and-windows' },
      ],
    },
    {
      id: 'nvidia-nemotron-decision',
      title: 'NVIDIA releases a model that picks from a list',
      summary: 'On December 15, NVIDIA released Nemotron 3.5 Decision with downloadable model weights. Give it a support ticket and ask whether it’s urgent, and it returns a probability for each answer. NVIDIA says an app can use those scores to send uncertain cases to a person.',
      sources: [
        { label: 'NVIDIA release', href: 'https://developer.nvidia.com/blog/?p=126405' },
        { label: 'Model card', href: 'https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Decision-8B-BF16' },
      ],
    },
    {
      id: 'adobe-generative-ai',
      title: 'Adobe lets you turn off generative AI in Photoshop and Lightroom',
      summary: 'On December 16, Adobe added an off switch for its built-in generative AI tools in Photoshop and Lightroom. The new setting is in Preferences in Photoshop 28.1, Lightroom 10.1, and Lightroom Classic 16.1. Existing generative AI metadata stays in the files, and third-party plugins can still use their own AI.',
      sources: [
        { label: 'Adobe announcement', href: 'https://blog.adobe.com/en/publish/2026/12/16/expanding-choice-control-transparency-over-generative-ai-across-creative-cloud' },
      ],
    },
  ],
  guide: {
    title: 'When should an AI need approval to move a deal?',
    summary: 'If an agent proposes moving a HubSpot deal to Proposal Sent, have a person approve the change and check that the deal is still at the stage the agent reviewed. If it moved while the suggestion was waiting, send it back for review before writing to the record.',
    link: {
      label: 'HubSpot AI Agent Integration Guide',
      href: '/insights/hubspot-ai-agent-integration-guide',
    },
  },
};
