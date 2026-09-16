/**
 * Unique Boutique — Automated Order Notification Service
 * Sends automated real-time order alerts to store owner WhatsApp (+92 323 0723602)
 * Supports Meta WhatsApp Business Cloud API with Twilio and Email fallbacks.
 */

export interface OrderNotificationPayload {
  orderId: string;
  customer: {
    fullName: string;
    phone: string;
    email: string;
    address: string;
    city: string;
    postalCode?: string;
    notes?: string;
  };
  items: Array<{
    name: string;
    quantity: number;
    price: number;
    fabric?: string;
    designNumber?: string;
  }>;
  subtotal: number;
  shipping: number;
  total: number;
  advanceAmount: number;
  balanceAmount: number;
  paymentMethod: string;
  paymentReference?: string;
  createdAt: string;
}

export interface NotificationResult {
  success: boolean;
  channel: 'meta_cloud_api' | 'twilio' | 'email' | 'system_logged';
  messageId?: string;
  details: string;
}

const STORE_OWNER_WHATSAPP = process.env.STORE_OWNER_WHATSAPP || '923230723602';

/**
 * Format order details into a luxury editorial WhatsApp message
 */
export function formatOrderWhatsAppMessage(order: OrderNotificationPayload): string {
  const itemsText = order.items
    .map(
      (item, idx) =>
        `  ${idx + 1}. *${item.name}* (x${item.quantity})\n     SKU: ${item.designNumber || 'N/A'} | PKR ${(item.price * item.quantity).toLocaleString()}`
    )
    .join('\n');

  const lines = [
    `👑 *NEW ORDER RECEIVED — UNIQUE BOUTIQUE ATELIER*`,
    `----------------------------------------`,
    `*Order ID:* ${order.orderId}`,
    `*Timestamp:* ${new Date(order.createdAt).toLocaleString('en-PK', { timeZone: 'Asia/Karachi' })} PKT`,
    `----------------------------------------`,
    `*CUSTOMER PROFILE:*`,
    `• *Name:* ${order.customer.fullName}`,
    `• *Phone / WhatsApp:* ${order.customer.phone}`,
    `• *Email:* ${order.customer.email}`,
    `• *Delivery Address:* ${order.customer.address}, ${order.customer.city} ${order.customer.postalCode || ''}`,
    order.customer.notes ? `• *Order Notes:* "${order.customer.notes}"` : null,
    `----------------------------------------`,
    `*ENERGIZED ENSEMBLES ORDERED:*`,
    itemsText,
    `----------------------------------------`,
    `*PAYMENT BREAKDOWN:*`,
    `• *Payment Method:* ${order.paymentMethod.toUpperCase()}`,
    order.paymentReference ? `• *Transaction Reference:* ${order.paymentReference}` : null,
    `• *Subtotal:* PKR ${order.subtotal.toLocaleString()}`,
    `• *Nationwide Shipping:* PKR ${order.shipping.toLocaleString()}`,
    `• *Total Value:* PKR ${order.total.toLocaleString()}`,
    `• *50% Advance (Deposit):* PKR ${order.advanceAmount.toLocaleString()}`,
    `• *Remaining on Delivery:* PKR ${order.balanceAmount.toLocaleString()}`,
    `----------------------------------------`,
    `*TRACK & MANAGE ORDER:*`,
    `${process.env.NEXT_PUBLIC_SITE_URL || 'https://uniqueboutique1.vercel.app'}/orders/track?id=${order.orderId}`,
    `----------------------------------------`,
    `_Sent automatically from Unique Boutique Digital Atelier Checkout._`,
  ].filter(Boolean);

  return lines.join('\n');
}

/**
 * Generate a 1-click wa.me URL for the customer to confirm their order directly with the owner
 */
export function generateCustomerOrderWhatsAppLink(order: OrderNotificationPayload): string {
  const cleanPhone = STORE_OWNER_WHATSAPP.replace(/\D/g, '');
  const message = `*ORDER CONFIRMATION REQUEST*\nAssalam-o-Alaikum Unique Boutique!\n\nI have just placed order *${order.orderId}* on your website for *PKR ${order.total.toLocaleString()}* (${order.items.length} item(s)).\n\n*My Name:* ${order.customer.fullName}\n*Payment Method:* ${order.paymentMethod.toUpperCase()}${order.paymentReference ? `\n*Transaction Ref:* ${order.paymentReference}` : ''}\n\nPlease confirm my order and share dispatch timeline. Thank you!`;
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

/**
 * Dispatches automated order notification to the store owner
 */
export async function notifyStoreOwnerOfOrder(
  order: OrderNotificationPayload
): Promise<NotificationResult> {
  const messageText = formatOrderWhatsAppMessage(order);
  const recipientPhone = STORE_OWNER_WHATSAPP.replace(/\D/g, '');

  // 1. Primary: Meta WhatsApp Business Cloud API
  const cloudApiToken = process.env.WHATSAPP_CLOUD_API_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;

  if (cloudApiToken && phoneNumberId) {
    try {
      const metaRes = await fetch(
        `https://graph.facebook.com/v20.0/${phoneNumberId}/messages`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${cloudApiToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            messaging_product: 'whatsapp',
            recipient_type: 'individual',
            to: recipientPhone,
            type: 'text',
            text: { preview_url: true, body: messageText },
          }),
        }
      );

      const metaData = await metaRes.json();
      if (metaRes.ok && metaData.messages?.[0]?.id) {
        console.log(`[WhatsApp Cloud API] Alert sent successfully for Order ${order.orderId}`);
        return {
          success: true,
          channel: 'meta_cloud_api',
          messageId: metaData.messages[0].id,
          details: 'Meta WhatsApp Cloud API dispatched message to store owner.',
        };
      }
      console.warn('[WhatsApp Cloud API] Failed with response:', metaData);
    } catch (err) {
      console.error('[WhatsApp Cloud API] Network error:', err);
    }
  }

  // 2. Fallback: Twilio WhatsApp API
  const twilioSid = process.env.TWILIO_ACCOUNT_SID;
  const twilioToken = process.env.TWILIO_AUTH_TOKEN;
  const twilioFrom = process.env.TWILIO_WHATSAPP_NUMBER || 'whatsapp:+14155238886';

  if (twilioSid && twilioToken) {
    try {
      const basicAuth = Buffer.from(`${twilioSid}:${twilioToken}`).toString('base64');
      const params = new URLSearchParams();
      params.append('From', twilioFrom.startsWith('whatsapp:') ? twilioFrom : `whatsapp:${twilioFrom}`);
      params.append('To', `whatsapp:+${recipientPhone}`);
      params.append('Body', messageText);

      const twilioRes = await fetch(
        `https://api.twilio.com/2010-04-01/Accounts/${twilioSid}/Messages.json`,
        {
          method: 'POST',
          headers: {
            Authorization: `Basic ${basicAuth}`,
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: params.toString(),
        }
      );

      const twilioData = await twilioRes.json();
      if (twilioRes.ok && twilioData.sid) {
        console.log(`[Twilio WhatsApp] Alert sent successfully for Order ${order.orderId}`);
        return {
          success: true,
          channel: 'twilio',
          messageId: twilioData.sid,
          details: 'Twilio WhatsApp API dispatched message to store owner.',
        };
      }
      console.warn('[Twilio WhatsApp] Failed with response:', twilioData);
    } catch (err) {
      console.error('[Twilio WhatsApp] Network error:', err);
    }
  }

  // 3. Fallback: Resend / Email Notification (if configured)
  const resendApiKey = process.env.RESEND_API_KEY;
  const adminEmail = process.env.ADMIN_NOTIFICATION_EMAIL || 'abdullahmalik3230@gmail.com';

  if (resendApiKey) {
    try {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Unique Boutique Orders <orders@uniqueboutique.pk>',
          to: [adminEmail],
          subject: `👑 New Order ${order.orderId} (PKR ${order.total.toLocaleString()}) - ${order.customer.fullName}`,
          text: messageText,
        }),
      });

      const resendData = await resendRes.json();
      if (resendRes.ok) {
        return {
          success: true,
          channel: 'email',
          messageId: resendData.id,
          details: `Order email alert sent to store owner at ${adminEmail}.`,
        };
      }
    } catch (err) {
      console.error('[Email Notification] Failed:', err);
    }
  }

  // 4. Fallback: Structured System Audit Log
  // When credentials are not yet entered in Vercel environment variables, log cleanly with setup guide.
  console.log('================================================================');
  console.log(`👑 [STORE OWNER ORDER ALERT] Order #${order.orderId}`);
  console.log(`To Store WhatsApp: +${recipientPhone}`);
  console.log('Message Payload:');
  console.log(messageText);
  console.log('================================================================');
  console.log(
    'ℹ️ NOTICE: To receive automated WhatsApp alerts directly on +92 323 0723602, set WHATSAPP_CLOUD_API_TOKEN and WHATSAPP_PHONE_NUMBER_ID in Vercel settings.'
  );

  return {
    success: true,
    channel: 'system_logged',
    details:
      'Order alert formatted and logged. Add WHATSAPP_CLOUD_API_TOKEN and WHATSAPP_PHONE_NUMBER_ID to Vercel to receive real-time push alerts on +92 323 0723602.',
  };
}
