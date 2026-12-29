import { outboundEmailEnabled, sendOutboundEmail } from '@/app/lib/outbound-email';
import { NextResponse } from 'next/server';
import { createSalesInquiryRecord, updateSalesInquiryNotifications, type SalesInquiryNotificationAttempt, type SalesInquiryNotifications } from '@/app/lib/supabase-store';
import { z } from 'zod';
import { HOUSTON_AC_FIELD_LIMITS as limits, HOUSTON_AC_OFFER as offer, HOUSTON_AC_ROLES as roles } from '@/app/lib/houston-rental-ac';

const houstonReview = z.object({
  role: z.enum(['hvac', 'property_manager']),
  company: z.string().trim().min(1).max(limits.company),
  email: z.string().trim().email().max(limits.email),
  size: z.number().int().min(1).max(limits.size),
  software: z.string().trim().min(1).max(limits.software),
  bottleneck: z.string().trim().min(1).max(limits.bottleneck),
});


const TO_EMAIL = process.env.CONTACT_EMAIL || process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'communications@ofroot.technology';
const FROM_EMAIL = process.env.RESEND_FROM || 'no-reply@ofroot.technology';
const FROM_NAME = process.env.RESEND_FROM_NAME || 'OfRoot';

type EmailRequest = {
  from: string;
  to: string[];
  subject: string;
  text: string;
};

async function requestEmail(key: string, email: EmailRequest): Promise<SalesInquiryNotificationAttempt> {
  try {
    const response = await sendOutboundEmail({
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${key}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(email),
      signal: AbortSignal.timeout(6_000),
    });
    // HTTP success means provider acceptance, not delivery to an inbox.
    if (response.ok) return { status: 'accepted' };
    return { status: 'failed', httpStatus: response.status };
  } catch {
    // A timeout or lost connection may occur after acceptance; never imply
    // the email definitively failed or retry it automatically.
    return { status: 'unconfirmed' };
  }
}

// Capture the inquiry before attempting optional email notifications.
export async function POST(req: Request) {
  try {
    let body = await req.json().catch(() => ({}));
    const isHoustonReview = body?.offer === offer.id;
    if (isHoustonReview) {
      const parsed = houstonReview.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json({ ok: false, error: 'Complete all workflow review fields.' }, { status: 400 });
      }

      const { company, email, role, size, software, bottleneck } = parsed.data;
      const sizeLabel = role === 'hvac' ? 'Service vehicles' : 'Properties';
      const summary = [
        `Role: ${roles[role]}`,
        `${sizeLabel}: ${size}`,
        `Software: ${software}`,
        `Bottleneck: ${bottleneck}`,
      ].join('\n');
      body = {
        name: company,
        email,
        businessName: company,
        message: `${offer.name}\n\n${summary}`,
        payload: {
          ...parsed.data,
          offer: offer.id,
          ctaSource: offer.id,
          landingPage: offer.path,
          growthBottleneck: 'Rental maintenance',
          desiredOutcome: summary,
        },
      };
    }

    const {
      name,
      email,
      message,
      businessName,
      businessFormationStatus,
      llcUpsellOpportunity,
      payload,
    } = body || {};

    if (!name || !email) {
      return NextResponse.json({ ok: false, error: 'Missing required fields' }, { status: 400 });
    }

    const capturedAt = new Date().toISOString();
    const resendKey = outboundEmailEnabled() ? process.env.RESEND_API_KEY?.trim() : undefined;
    const initialStatus = !outboundEmailEnabled() ? 'paused' : resendKey ? 'pending' : 'unconfigured';
    const record = await createSalesInquiryRecord({
      name: String(name),
      email: String(email),
      business_name: String(businessName || '').trim() || null,
      business_formation_status: String(businessFormationStatus || '').trim() || null,
      llc_upsell_opportunity: Boolean(llcUpsellOpportunity),
      payload: {
        message: String(message || ''),
        form: payload && typeof payload === 'object' ? payload : {},
        notifications: {
          status: 'provider_tracking',
          founder: { status: initialStatus },
          acknowledgement: { status: initialStatus },
          updatedAt: capturedAt,
        },
        pipeline: {
          stage: 'new',
          nextAction: 'Review inquiry and reply by email',
          nextActionAt: capturedAt,
          updatedAt: capturedAt,
        },
      },
    });

    // This row is already durable. Neither notification failure nor a
    // notification-status write failure should make a visitor resubmit it.
    if (resendKey) {
      try {
        const [founder, acknowledgement] = await Promise.all([
          requestEmail(resendKey, {
            from: `${FROM_NAME} <${FROM_EMAIL}>`,
            to: [TO_EMAIL],
            subject: isHoustonReview ? 'New Houston rental maintenance pilot request' : 'New sales inquiry',
            text: `Name: ${name}\nEmail: ${email}\nMessage: ${message || '-'}\nTime: ${capturedAt}`,
          }),
          requestEmail(resendKey, {
            from: `${FROM_NAME} <${FROM_EMAIL}>`,
            to: [String(email)],
            subject: isHoustonReview ? 'We received your Houston rental maintenance pilot request' : 'We received your workflow audit request',
            text: [
              `Hi ${String(name).trim()},`,
              '',
              isHoustonReview
                ? 'Thanks for reaching out to OfRoot about your rental maintenance workflow.'
                : 'Thanks for reaching out to OfRoot. We received your workflow-audit request and will review it personally.',
              '',
              isHoustonReview
                ? 'We’ll review your request and follow up by email about a time to talk.'
                : 'You can expect a reply by email within one business day with either a short fit-check question or a link to schedule a conversation.',
              '',
              '— OfRoot Technology',
            ].join('\n'),
          }),
        ]);
        const notifications: SalesInquiryNotifications = {
          status: 'provider_tracking',
          founder,
          acknowledgement,
          updatedAt: new Date().toISOString(),
        };

        if (founder.status !== 'accepted' || acknowledgement.status !== 'accepted') {
          console.warn('sales_inquiry_notification_unconfirmed', {
            inquiryId: record.id, founder, acknowledgement,
          });
        }
        try {
          const saved = await updateSalesInquiryNotifications(record.id, notifications);
          if (!saved) throw new Error('Notification metadata was not saved');
        } catch {
          // The row remains pending. Preserve safe outcome metadata in the
          // warning for the owner to reconcile without sending duplicates.
          console.warn('sales_inquiry_notification_status_write_failed', {
            inquiryId: record.id, founder, acknowledgement,
          });
        }
      } catch {
        // Do not log provider responses, recipient addresses, request bodies,
        // database exceptions or credentials. A pending row remains visible.
        console.warn('sales_inquiry_notification_attempt_error', { inquiryId: record.id });
      }
    } else {
      console.warn('sales_inquiry_notifications_not_configured', { inquiryId: record.id });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: 'The inquiry could not be saved.' }, { status: 500 });
  }
}
