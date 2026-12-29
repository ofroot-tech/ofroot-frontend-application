import { sendOutboundEmail } from '@/app/lib/outbound-email';
import { POST as submitAuditInquiry } from '@/app/api/audit-inquiry/route';

const originalFlag = process.env.OFROOT_EMAIL_SENDING_ENABLED;
afterEach(() => {
  if (originalFlag === undefined) delete process.env.OFROOT_EMAIL_SENDING_ENABLED;
  else process.env.OFROOT_EMAIL_SENDING_ENABLED = originalFlag;
});

it.each([undefined, 'false', '1', 'TRUE'])('does not contact the email provider when the flag is %s', async value => {
  if (value === undefined) delete process.env.OFROOT_EMAIL_SENDING_ENABLED;
  else process.env.OFROOT_EMAIL_SENDING_ENABLED = value;
  const transport = jest.fn();
  await expect(sendOutboundEmail({ method: 'POST', body: 'synthetic' }, transport)).rejects.toThrow('Email delivery is paused.');
  expect(transport).not.toHaveBeenCalled();
});

it('does not report an unsaved audit inquiry as accepted while email is paused', async () => {
  delete process.env.OFROOT_EMAIL_SENDING_ENABLED;
  const log = jest.spyOn(console, 'log').mockImplementation(() => {});
  try {
    const response = await submitAuditInquiry(new Request('http://localhost/api/audit-inquiry', {
      method: 'POST', body: JSON.stringify({ name: 'Synthetic', email: 'qa@example.test', website: 'https://example.test' }),
    }));
    expect(response.status).toBe(503);
    expect(await response.json()).toMatchObject({ ok: false, error: expect.stringContaining('temporarily unavailable') });
    expect(log).not.toHaveBeenCalled();
  } finally { log.mockRestore(); }
});
