/** Email remains paused unless the owner explicitly enables this server flag. */
export function outboundEmailEnabled(): boolean {
  return process.env.OFROOT_EMAIL_SENDING_ENABLED === 'true';
}

export async function sendOutboundEmail(init: RequestInit, fetcher: typeof fetch = fetch): Promise<Response> {
  if (!outboundEmailEnabled()) throw new Error('Email delivery is paused.');
  return fetcher('https://api.resend.com/emails', init);
}
