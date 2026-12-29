import { POST } from '@/app/api/sales-inquiry/route';
import { createSalesInquiryRecord, updateSalesInquiryNotifications } from '@/app/lib/supabase-store';

jest.mock('@/app/lib/supabase-store', () => ({
  createSalesInquiryRecord: jest.fn(),
  updateSalesInquiryNotifications: jest.fn(),
}));

// No database or email request leaves this test process.
describe('production inquiry capture preservation', () => {
  const realFetch = global.fetch;
  const originalKey = process.env.RESEND_API_KEY;
  const originalEmailFlag = process.env.OFROOT_EMAIL_SENDING_ENABLED;
  const fetchMock = jest.fn();
  const capture = jest.mocked(createSalesInquiryRecord);
  const persistStatus = jest.mocked(updateSalesInquiryNotifications);
  let warnings: jest.SpyInstance;

  const inquiry = (body: Record<string, unknown> = { name: 'Synthetic QA', email: 'qa@example.test' }) =>
    POST(new Request('http://localhost/api/sales-inquiry', { method: 'POST', body: JSON.stringify(body) }));

  beforeEach(() => {
    process.env.OFROOT_EMAIL_SENDING_ENABLED = 'true';
    process.env.RESEND_API_KEY = 'synthetic-test-key';
    capture.mockReset().mockResolvedValue({ id: 1 } as Awaited<ReturnType<typeof createSalesInquiryRecord>>);
    persistStatus.mockReset().mockResolvedValue(true);
    fetchMock.mockReset().mockResolvedValue({ ok: true, status: 200 });
    global.fetch = fetchMock;
    warnings = jest.spyOn(console, 'warn').mockImplementation(() => {});
  });

  afterEach(() => {
    if (originalEmailFlag === undefined) delete process.env.OFROOT_EMAIL_SENDING_ENABLED;
    else process.env.OFROOT_EMAIL_SENDING_ENABLED = originalEmailFlag;
    global.fetch = realFetch;
    if (originalKey === undefined) delete process.env.RESEND_API_KEY;
    else process.env.RESEND_API_KEY = originalKey;
    warnings.mockRestore();
  });

  it('saves an inquiry while email is off, even when a provider key exists', async () => {
    delete process.env.OFROOT_EMAIL_SENDING_ENABLED;
    const response = await inquiry();
    expect(response.status).toBe(200);
    expect(capture).toHaveBeenCalledWith(expect.objectContaining({
      payload: expect.objectContaining({ notifications: expect.objectContaining({
        founder: { status: 'paused' }, acknowledgement: { status: 'paused' },
      }) }),
    }));
    expect(fetchMock).not.toHaveBeenCalled();
    expect(persistStatus).not.toHaveBeenCalled();
  });

  it('retains form attribution and initializes the owner follow-up pipeline before either email is requested', async () => {
    const form = { landingPage: '/book', ctaSource: 'synthetic', utm: { source: 'test' } };
    fetchMock.mockImplementation(async () => {
      expect(capture).toHaveBeenCalledTimes(1);
      return { ok: true, status: 200 };
    });
    const response = await inquiry({ name: 'Synthetic QA', email: 'qa@example.test', payload: form });
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ ok: true });
    expect(capture).toHaveBeenCalledWith(expect.objectContaining({
      payload: expect.objectContaining({
        form, pipeline: expect.objectContaining({ stage: 'new', nextAction: 'Review inquiry and reply by email' }),
        notifications: expect.objectContaining({ status: 'provider_tracking', founder: { status: 'pending' }, acknowledgement: { status: 'pending' } }),
      }),
    }));
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(fetchMock.mock.calls.every(([, init]) => init.signal instanceof AbortSignal)).toBe(true);
    expect(persistStatus).toHaveBeenCalledWith(1, expect.objectContaining({
      founder: { status: 'accepted' }, acknowledgement: { status: 'accepted' },
    }));
    expect(warnings).not.toHaveBeenCalled();
  });

  it('retains Houston offer and role attribution', async () => {
    const response = await inquiry({ offer: 'houston_rental_ac_sprint', role: 'hvac', company: 'Synthetic QA', email: 'qa@example.test', size: 5, software: 'Synthetic', bottleneck: 'Test workflow' });
    expect(response.status).toBe(200);
    expect(capture).toHaveBeenCalledWith(expect.objectContaining({ payload: expect.objectContaining({ form: expect.objectContaining({ ctaSource: 'houston_rental_ac_sprint', role: 'hvac', size: 5 }) }) }));
    expect(JSON.parse(fetchMock.mock.calls[0][1].body).subject).toBe('New Houston rental maintenance pilot request');
    expect(JSON.parse(fetchMock.mock.calls[1][1].body).subject).toBe('We received your Houston rental maintenance pilot request');
  });

  it('records an HTTP failure without blocking the independent acknowledgment or inviting a duplicate submission', async () => {
    fetchMock.mockResolvedValueOnce({ ok: false, status: 429 }).mockResolvedValueOnce({ ok: true, status: 200 });
    const response = await inquiry();
    expect(await response.json()).toEqual({ ok: true });
    expect(response.status).toBe(200);
    expect(capture).toHaveBeenCalledTimes(1);
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(persistStatus).toHaveBeenCalledWith(1, expect.objectContaining({
      founder: { status: 'failed', httpStatus: 429 }, acknowledgement: { status: 'accepted' },
    }));
    expect(warnings).toHaveBeenCalledWith('sales_inquiry_notification_unconfirmed', { inquiryId: 1, founder: { status: 'failed', httpStatus: 429 }, acknowledgement: { status: 'accepted' } });
  });

  it('records an uncertain transport outcome separately, without logging the exception or retrying', async () => {
    fetchMock.mockRejectedValueOnce(new Error('private qe@example.test synthetic-test-key')).mockResolvedValueOnce({ ok: true, status: 200 });
    const response = await inquiry();
    expect(response.status).toBe(200);
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(persistStatus).toHaveBeenCalledWith(1, expect.objectContaining({
      founder: { status: 'unconfirmed' }, acknowledgement: { status: 'accepted' },
    }));
    expect(JSON.stringify(warnings.mock.calls)).not.toMatch(/qe@example\.test|synthetic-test-key/);
  });

  it('persists the absence of email configuration rather than silently assuming success', async () => {
    delete process.env.RESEND_API_KEY;
    const response = await inquiry();
    expect(response.status).toBe(200);
    expect(capture).toHaveBeenCalledWith(expect.objectContaining({ payload: expect.objectContaining({
      notifications: expect.objectContaining({ founder: { status: 'unconfigured' }, acknowledgement: { status: 'unconfigured' } }),
    }) }));
    expect(fetchMock).not.toHaveBeenCalled();
    expect(persistStatus).not.toHaveBeenCalled();
    expect(warnings).toHaveBeenCalledWith('sales_inquiry_notifications_not_configured', { inquiryId: 1 });
  });

  it('keeps a durable capture successful when the secondary status update throws', async () => {
    persistStatus.mockRejectedValueOnce(new Error('private database connection'));
    const response = await inquiry();
    expect(response.status).toBe(200);
    expect(capture).toHaveBeenCalledTimes(1);
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(warnings).toHaveBeenCalledWith('sales_inquiry_notification_status_write_failed', { inquiryId: 1, founder: { status: 'accepted' }, acknowledgement: { status: 'accepted' } });
    expect(JSON.stringify(warnings.mock.calls)).not.toContain('private database connection');
  });

  it('records a warning if the secondary status update does not find the captured row', async () => {
    persistStatus.mockResolvedValueOnce(false);
    const response = await inquiry();
    expect(response.status).toBe(200);
    expect(warnings).toHaveBeenCalledWith('sales_inquiry_notification_status_write_failed', { inquiryId: 1, founder: { status: 'accepted' }, acknowledgement: { status: 'accepted' } });
  });

  it('returns an error and sends nothing if the initial capture fails', async () => {
    capture.mockRejectedValueOnce(new Error('private database connection'));
    const response = await inquiry();
    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({ ok: false, error: 'The inquiry could not be saved.' });
    expect(fetchMock).not.toHaveBeenCalled();
    expect(persistStatus).not.toHaveBeenCalled();
  });

  it('rejects incomplete requests before accessing the database', async () => {
    const response = await inquiry({});
    expect(response.status).toBe(400);
    expect(capture).not.toHaveBeenCalled();
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
