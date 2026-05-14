import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

interface OrderItem {
  name: string;
  size: string;
  colorName: string;
  quantity: number;
  price: number;
}

function formatPrice(price: number) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(price);
}

function buildEmailHTML(order: {
  orderId: string;
  customerName: string;
  customerEmail: string;
  items: OrderItem[];
  total: number;
  address: string;
  paymentId: string;
}) {
  const itemRows = order.items.map((item) => `
    <tr>
      <td style="padding:12px 0;border-bottom:1px solid #1a1a1a;color:#F7F5F2;font-size:13px;">${item.name}</td>
      <td style="padding:12px 0;border-bottom:1px solid #1a1a1a;color:#8a8680;font-size:12px;text-align:center;">${item.size} · ${item.colorName}</td>
      <td style="padding:12px 0;border-bottom:1px solid #1a1a1a;color:#8a8680;font-size:12px;text-align:center;">×${item.quantity}</td>
      <td style="padding:12px 0;border-bottom:1px solid #1a1a1a;color:#C9A84C;font-size:13px;text-align:right;">${formatPrice(item.price * item.quantity)}</td>
    </tr>
  `).join('');

  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#080808;font-family:'DM Sans',Helvetica,Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#080808;min-height:100vh;">
    <tr><td align="center" style="padding:40px 20px;">
      <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">

        <!-- Gold top line -->
        <tr><td style="height:1px;background:linear-gradient(to right,transparent,#C9A84C,transparent);"></td></tr>

        <!-- Header -->
        <tr>
          <td style="background:#080808;padding:48px 40px 32px;text-align:center;border:1px solid #1a1a1a;border-top:none;">
            <p style="font-family:Georgia,serif;font-size:32px;font-weight:300;letter-spacing:0.4em;color:#C9A84C;margin:0;">AVEN</p>
            <p style="font-size:10px;letter-spacing:0.35em;text-transform:uppercase;color:#8a8680;margin:8px 0 0;">Crafted for Presence</p>
          </td>
        </tr>

        <!-- Body -->
        <tr>
          <td style="background:#0f0f0f;padding:40px;border:1px solid #1a1a1a;border-top:none;">
            <p style="font-family:Georgia,serif;font-size:26px;font-weight:300;color:#F7F5F2;margin:0 0 8px;">Order Confirmed</p>
            <p style="font-size:12px;color:#8a8680;margin:0 0 32px;">Thank you, ${order.customerName}. Your order has been received.</p>

            <!-- Order ID -->
            <div style="background:#1a1a1a;border:1px solid #2a2a2a;padding:16px 20px;margin-bottom:32px;">
              <p style="font-size:9px;letter-spacing:0.35em;text-transform:uppercase;color:#C9A84C;opacity:0.7;margin:0 0 4px;">Order Number</p>
              <p style="font-family:Georgia,serif;font-size:20px;color:#F7F5F2;font-weight:300;margin:0;">${order.orderId}</p>
            </div>

            <!-- Items -->
            <p style="font-size:9px;letter-spacing:0.35em;text-transform:uppercase;color:#C9A84C;opacity:0.7;margin:0 0 12px;">Your Items</p>
            <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:24px;">
              ${itemRows}
            </table>

            <!-- Total -->
            <div style="border-top:1px solid #2a2a2a;padding-top:16px;margin-bottom:32px;">
              <table width="100%">
                <tr>
                  <td style="font-size:10px;letter-spacing:0.2em;text-transform:uppercase;color:#8a8680;">Total Paid</td>
                  <td style="text-align:right;font-family:Georgia,serif;font-size:20px;color:#F7F5F2;font-weight:300;">${formatPrice(order.total)}</td>
                </tr>
              </table>
            </div>

            <!-- Delivery -->
            <div style="background:#1a1a1a;border:1px solid #2a2a2a;padding:16px 20px;margin-bottom:32px;">
              <p style="font-size:9px;letter-spacing:0.35em;text-transform:uppercase;color:#C9A84C;opacity:0.7;margin:0 0 6px;">Delivering To</p>
              <p style="font-size:12px;color:#8a8680;margin:0;">${order.address}</p>
              <p style="font-size:11px;color:#555;margin:8px 0 0;">Expected delivery: 4–7 business days</p>
            </div>

            <!-- Payment ID -->
            <p style="font-size:10px;color:#555;margin:0 0 32px;">Payment ID: ${order.paymentId}</p>

            <!-- CTA -->
            <div style="text-align:center;margin-bottom:8px;">
              <a href="mailto:mikesatheesh@gmail.com" style="display:inline-block;background:#C9A84C;color:#080808;font-size:10px;letter-spacing:0.25em;text-transform:uppercase;padding:14px 32px;text-decoration:none;font-weight:500;">Need Help? Contact Us</a>
            </div>
          </td>
        </tr>

        <!-- Footer -->
        <tr>
          <td style="background:#080808;padding:24px 40px;border:1px solid #1a1a1a;border-top:none;text-align:center;">
            <p style="font-size:9px;letter-spacing:0.2em;text-transform:uppercase;color:#555;margin:0 0 8px;">© 2024 AVEN. All Rights Reserved.</p>
            <p style="font-size:9px;color:#555;margin:0;">Designed & Crafted in India</p>
          </td>
        </tr>

        <!-- Gold bottom line -->
        <tr><td style="height:1px;background:linear-gradient(to right,transparent,#C9A84C,transparent);"></td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>
  `;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { customerEmail, customerName, orderId, items, total, address, paymentId } = body;

    if (!customerEmail) {
      return NextResponse.json({ error: 'Customer email required' }, { status: 400 });
    }

    // Skip if Resend not configured
    if (!process.env.RESEND_API_KEY || process.env.RESEND_API_KEY === 'YOUR_RESEND_API_KEY') {
      console.log('Resend not configured — skipping email for order:', orderId);
      return NextResponse.json({ success: true, skipped: true });
    }

    const html = buildEmailHTML({ orderId, customerName, customerEmail, items, total, address, paymentId });

    // Send to customer
    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev',
      to: customerEmail,
      subject: `Order Confirmed — ${orderId} | AVEN`,
      html,
    });

    // Send copy to store owner
    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev',
      to: 'mikesatheesh@gmail.com',
      subject: `New Order ${orderId} — ${formatPrice(total)} | AVEN`,
      html: `<p style="font-family:sans-serif;color:#333;">New order received: <strong>${orderId}</strong></p>
             <p style="font-family:sans-serif;color:#333;">Customer: ${customerName} (${customerEmail})</p>
             <p style="font-family:sans-serif;color:#333;">Total: ${formatPrice(total)}</p>
             <p style="font-family:sans-serif;color:#333;">Items: ${items.map((i: OrderItem) => `${i.name} (${i.size})`).join(', ')}</p>`,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Email send error:', error);
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
  }
}
