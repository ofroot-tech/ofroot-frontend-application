import { renderToStaticMarkup } from 'react-dom/server';
import SalesInquiryQueue from '@/app/dashboard/owner/funnel/SalesInquiryQueue';
import type { SalesInquiryRecord } from '@/app/lib/supabase-store';

it('shows engineering context in the existing owner queue without losing legacy request text', () => {
  const common = { id: 1, name: 'Synthetic QA', email: 'qa@example.test', business_name: 'Synthetic Staffing', business_formation_status: null, llc_upsell_opportunity: false, created_at: '2026-11-16T12:00:00.000Z' };
  const items: SalesInquiryRecord[] = [
    { ...common, payload: { message: 'Synthetic API modernization', requestId: 'synthetic-reference', form: { form_type: 'engineering_partnership', need: 'embedded', partnerType: 'staffing', timeframe: 'planning', budget: 'To discuss', utm: { source: 'synthetic-staffing-referral' } } } },
    { ...common, id: 2, payload: { form: { growthBottleneck: 'Reporting', desiredOutcome: 'Legacy report workflow' } } },
  ];
  const html = renderToStaticMarkup(<SalesInquiryQueue initialItems={items} />);
  for (const value of ['Engineering: embedded', 'Synthetic API modernization', 'synthetic-reference', 'synthetic-staffing-referral', 'Legacy report workflow', 'Reporting', 'unsent drafts requiring founder approval']) expect(html).toContain(value);
});

it('shows distinct provider outcomes and never equates acceptance with delivery', () => {
  const common = { id: 1, name: 'Synthetic QA', email: 'qa@example.test', business_name: 'Synthetic Staffing', business_formation_status: null, llc_upsell_opportunity: false, created_at: '2026-11-16T12:00:00.000Z' };
  const items: SalesInquiryRecord[] = [
    { ...common, payload: { notifications: { status: 'provider_tracking', founder: { status: 'accepted' }, acknowledgement: { status: 'failed', httpStatus: 429 } } } },
    { ...common, id: 2, payload: { notifications: { status: 'provider_tracking', founder: { status: 'unconfirmed' }, acknowledgement: { status: 'pending' } } } },
    { ...common, id: 3, payload: { notifications: { status: 'provider_tracking', founder: { status: 'unconfigured' }, acknowledgement: { status: 'unconfigured' } } } },
    { ...common, id: 4, payload: { notifications: { status: 'approval_required' } } },
    { ...common, id: 5, payload: {} },
  ];
  const html = renderToStaticMarkup(<SalesInquiryQueue initialItems={items} />);
  for (const value of ['Email status', 'Owner alert', 'Acknowledgment', 'Provider accepted (delivery unverified)', 'Provider request failed (HTTP 429)', 'Transport unconfirmed', 'Pending or status unrecorded', 'Not configured', 'Approval required', 'Not tracked']) expect(html).toContain(value);
});
