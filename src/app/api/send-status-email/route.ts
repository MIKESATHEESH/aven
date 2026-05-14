import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

function formatPrice(price: number) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(price);
}

const STATUS_CONFIG: Record<string, { subject: string; headline: string; subline: string; color: string; icon: string }> = {
  Shipped: {
    subject: 'Your AVEN Order is On Its Way',
    headline: 'Your order has shipped.',
    subline: 'Sit back — your AVEN pieces are on their way to you.',
    color: '#4A9EFF',
    icon: '&#128230;',
  },
  Delivered: {
    subject: 'Your AVEN Order Has Been Delivered',
    headline: 'Delivered.',
    subline: 'Your order has arrived. We hope you love every piece.',
    color: '#C9A84C',
    icon: '&#10003;',
  },
  Cancelled: {
    subject: 'Your AVEN Order Has Been Cancelled',
    headline: 'Order Cancelled.',
    subline: 'Your order has been cancelled. A refund will be processed within 7-10 business days.',
    color: '#EF4444',
    icon: '&#10005;',
  },
};

export async function POST(req: NextRequest) {
  try {
    const { customerEmail, customerName, orderId, status, total, items, trackingNumber } = await req.json();
    const config = STATUS_CONFIG[status];
    if (!config) return NextResponse.json({ error: 'Invalid status' }, { status: 400 });

    // Skip if Resend not configured
    if (!process.env.RESEND_API_KEY || process.env.RESEND_API_KEY === 'YOUR_RESEND_API_KEY') {
      console.log('Resend not configured — skipping status email');
      return NextResponse.json({ success: true, skipped: true });
    }

    const itemRows = (items || []).map((item: any) =>
      `<div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid #1a1a1a;">
        <div>
          <p style="font-size:13px;color:#F7F5F2;margin:0;">${item.name}</p>
          <p style="font-size:11px;color:#555;margin:3px 0 0;">${item.size} &middot; ${item.colorName} &middot; x${item.quantity}</p>
        </div>
        <p style="font-size:12px;color:#C9A84C;margin:0;">${formatPrice(item.price * item.quantity)}</p>
      </div>`
    ).join('');

    const trackingBlock = trackingNumber
      ? `<div style="background:#1a1a1a;border:1px solid rgba(74,158,255,0.2);padding:16px 20px;margin-bottom:24px;">
          <p style="font-size:9px;letter-spacing:0.35em;text-transform:uppercase;color:${config.color};opacity:0.7;margin:0 0 4px;">Tracking Number</p>
          <p style="font-family:Georgia,serif;font-size:18px;color:#F7F5F2;font-weight:300;margin:0;">${trackingNumber}</p>
          <p style="font-size:11px;color:#555;margin:6px 0 0;">Use this to track your order on the courier website.</p>
        </div>` : '';

    const html = `<!DOCTYPE html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#080808;font-family:Helvetica,Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#080808;">
<tr><td align="center" style="padding:40px 20px;">
<table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">
<tr><td style="height:1px;background:linear-gradient(to right,transparent,${config.color},transparent);"></td></tr>
<tr><td style="background:#080808;padding:48px 40px 32px;text-align:center;border:1px solid #1a1a1a;border-top:none;">
  <p style="font-family:Georgia,serif;font-size:32px;font-weight:300;letter-spacing:0.4em;color:#C9A84C;margin:0;">AVEN</p>
</td></tr>
<tr><td style="background:#0f0f0f;padding:40px;border:1px solid #1a1a1a;border-top:none;">
  <div style="text-align:center;margin-bottom:32px;">
    <p style="font-family:Georgia,serif;font-size:28px;font-weight:300;color:#F7F5F2;margin:0 0 8px;">${config.headline}</p>
    <p style="font-size:13px;color:#8a8680;margin:0;">Hi ${customerName} — ${config.subline}</p>
  </div>
  <div style="background:#1a1a1a;border:1px solid #2a2a2a;padding:16px 20px;margin-bottom:24px;">
    <p style="font-size:9px;letter-spacing:0.35em;text-transform:uppercase;color:#C9A84C;opacity:0.7;margin:0 0 4px;">Order Number</p>
    <p style="font-family:Georgia,serif;font-size:20px;color:#F7F5F2;font-weight:300;margin:0;">${orderId}</p>
  </div>
  ${trackingBlock}
  <p style="font-size:9px;letter-spacing:0.35em;text-transform:uppercase;color:#C9A84C;opacity:0.7;margin:0 0 12px;">Your Items</p>
  ${itemRows}
  <div style="margin-top:20px;padding-top:16px;border-top:1px solid #2a2a2a;text-align:right;">
    <p style="font-family:Georgia,serif;font-size:18px;color:#F7F5F2;font-weight:300;margin:0;">${formatPrice(total)}</p>
  </div>
  <div style="text-align:center;margin-top:32px;">
    <a href="mailto:mikesatheesh@gmail.com" style="display:inline-block;background:#C9A84C;color:#080808;font-size:10px;letter-spacing:0.25em;text-transform:uppercase;padding:14px 32px;text-decoration:none;font-weight:500;">Need Help?</a>
  </div>
</td></tr>
<tr><td style="background:#080808;padding:20px 40px;border:1px solid #1a1a1a;border-top:none;text-align:center;">
  <p style="font-size:9px;letter-spacing:0.2em;text-transform:uppercase;color:#555;margin:0;">&#169; 2024 AVEN. Designed &amp; Crafted in India</p>
</td></tr>
<tr><td style="height:1px;background:linear-gradient(to right,transparent,${config.color},transparent);"></td></tr>
</table></td></tr></table>
</body></html>`;

    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev',
      to: customerEmail,
      subject: `${config.subject} | ${orderId}`,
      html,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Status email error:', error);
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
  }
}
