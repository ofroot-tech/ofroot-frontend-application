import { INBOUND_EMAIL_GUIDE, SIGNAL_NOVEMBER_26 } from './signal-weekly-20261126';
import { AI_REQUEST_BUDGET_GUIDE, SIGNAL_DECEMBER_10 } from './signal-weekly-20261210';
import { SIGNAL_DECEMBER_17 } from './signal-weekly-20261217';

type Source = { label: string; href: string };
type SignalIssue = {
  date: string;
  href: string;
  title: string;
  description: string;
  publishedAt: string;
  intro?: string;
  notes: { id: string; title: string; summary: string; sources: Source[] }[];
  guide: { title: string; summary: string; link: Source };
};

export const signalIssues: readonly SignalIssue[] = [
  { ...SIGNAL_DECEMBER_17, date: '2026-12-17' },
  {
    ...SIGNAL_DECEMBER_10,
    date: '2026-12-10',
    guide: {
      title: AI_REQUEST_BUDGET_GUIDE.title,
      summary: AI_REQUEST_BUDGET_GUIDE.summary,
      link: { href: AI_REQUEST_BUDGET_GUIDE.href, label: 'Read the OfRoot guide' },
    },
  },
  {
    ...SIGNAL_NOVEMBER_26,
    date: '2026-11-26',
    notes: SIGNAL_NOVEMBER_26.notes.map(({ source, ...note }) => ({ ...note, sources: [source] })),
    guide: {
      title: 'A review step for inbox automation',
      summary: INBOUND_EMAIL_GUIDE.summary,
      link: { href: INBOUND_EMAIL_GUIDE.href, label: 'Read the OfRoot guide' },
    },
  },
];

export function getSignalIssue(date: unknown) {
  return typeof date === 'string' && date.length === 10
    ? signalIssues.find(issue => issue.date === date)
    : undefined;
}

const editorialDate = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});

export function signalIssueDateLabel(date: string) {
  return editorialDate.format(new Date(date));
}
