import Stripe from 'stripe';
import { createClient } from '@supabase/supabase-js';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2023-10-16' as any,
});

const supabase = createClient(
  process.env.VITE_SUPABASE_URL || '',
  process.env.SUPABASE_SERVICE_ROLE_KEY || ''
);

export default async function handler(req: any, res: any) {
  // CORS Headers for API calls
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  const { bookingId } = req.body;
  if (!bookingId) {
    return res.status(400).json({ message: 'Missing bookingId' });
  }

  try {
    // 1. Fetch booking details from database using service role (bypass RLS)
    const { data: booking, error: fetchError } = await supabase
      .from('bookings')
      .select('*')
      .eq('id', bookingId)
      .single();

    if (fetchError || !booking) {
      console.error('[Stripe Session] Error fetching booking:', fetchError);
      return res.status(404).json({ message: 'Booking not found', details: fetchError?.message });
    }

    console.log('[Stripe Session] Booking fetched:', { id: booking.id, status: booking.status, final_price: booking.final_price, original_price: booking.original_price });

    // 2. Validate status is pending_payment
    if (booking.status !== 'pending_payment' || booking.payment_status !== 'pending') {
      // If already confirmed or cancelled, do not allow payment retry
      return res.status(400).json({ message: `Booking status is ${booking.status}, cannot initiate payment` });
    }

    if (booking.booking_type === 'programme' ? !booking.programme_id : !booking.service_id) {
      return res.status(400).json({ message: 'This booking has an invalid consultation or programme reference.' });
    }

    // 3. Determine description and name for line items
    let lineItemName = 'Nutrition Consultation';
    if (booking.booking_type === 'programme') {
      if (booking.programme_id) {
        const { data: programme } = await supabase
          .from('programmes')
          .select('title')
          .eq('id', booking.programme_id)
          .single();
        if (programme) {
          lineItemName = programme.title;
        }
      }
    } else {
      if (booking.service_id) {
        const { data: service } = await supabase
          .from('services')
          .select('title, payment_type, price_pence, is_active')
          .eq('id', booking.service_id)
          .single();
        if (!service || !service.is_active || service.payment_type !== 'paid' ||
            service.price_pence <= 0 || service.price_pence !== booking.original_price) {
          return res.status(409).json({ message: 'The consultation price or availability has changed. Please book again.' });
        }
        lineItemName = service.title;
      }
    }

    // Ensure final_price is valid (it is stored in pence, e.g. 18000 for £180)
    // A zero total must never fall back to a full-price charge.
    const pricePence = booking.final_price ?? booking.original_price ?? 0;
    console.log('[Stripe Session] Price in pence:', pricePence, '(final_price:', booking.final_price, ', original_price:', booking.original_price, ')');
    if (!Number.isSafeInteger(pricePence) || pricePence <= 0 || pricePence > booking.original_price) {
      return res.status(400).json({ message: `Invalid booking price: final_price=${booking.final_price}, original_price=${booking.original_price}` });
    }

    // 4. Create Stripe Checkout Session
    const production = process.env.VERCEL_ENV === 'production' || process.env.NODE_ENV === 'production' && !process.env.VERCEL_ENV;
    const siteOrigin = 'https://nutritionwithteagan.co.uk';
    const host = req.headers['x-forwarded-host'] || req.headers.host;
    const protocol = (req.headers['x-forwarded-proto'] || 'https').split(',')[0].trim();
    const baseUrl = production || !host ? siteOrigin : `${protocol}://${host}`;

    const checkoutUrl = (override: string | undefined, fallback: string) => {
      if (!override) return baseUrl + fallback;
      if (!production) return override;
      const url = new URL(override, siteOrigin);
      return siteOrigin + url.pathname + url.search + url.hash;
    };
    const statusPath = `/booking/status?booking_id=${booking.id}`;
    const successUrl = checkoutUrl(process.env.STRIPE_SUCCESS_URL, statusPath + '&status=success&session_id={CHECKOUT_SESSION_ID}');
    const cancelUrl = checkoutUrl(process.env.STRIPE_CANCEL_URL, statusPath + '&status=cancel');

    if (booking.stripe_session_id) {
      const existingSession = await stripe.checkout.sessions.retrieve(booking.stripe_session_id);
      if (existingSession.status === 'open' && existingSession.url) {
        return res.status(200).json({ url: existingSession.url });
      }
      return res.status(409).json({ message: 'This checkout is no longer open. Check your booking status or choose a new appointment.' });
    }

    const expiresAt = Math.floor(new Date(booking.created_at).getTime() / 1000) + 45 * 60;
    if (expiresAt - Math.floor(Date.now() / 1000) <= 30 * 60) {
      return res.status(409).json({ message: 'This reservation is too old to start a new checkout. Please choose a new appointment.' });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      customer_email: booking.client_email,
      expires_at: expiresAt,
      line_items: [
        {
          price_data: {
            currency: 'gbp',
            product_data: {
              name: lineItemName,
              description: `Appointment scheduled for ${new Date(booking.scheduled_at).toLocaleDateString('en-GB')}`,
            },
            unit_amount: pricePence,
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      metadata: {
        bookingId: booking.id,
      },
      success_url: successUrl,
      cancel_url: cancelUrl,
    }, { idempotencyKey: `checkout/${booking.id}` });

    // 5. Update booking with stripe_session_id
    const { error: updateError } = await supabase
      .from('bookings')
      .update({ stripe_session_id: session.id })
      .eq('id', booking.id);

    if (updateError) {
      console.error('[Stripe Session] Error updating booking session ID:', updateError);
      return res.status(500).json({ message: 'Failed to save Stripe session ID' });
    }

    return res.status(200).json({ url: session.url });
  } catch (error: any) {
    console.error('[Stripe Session] Session creation error:', error);
    return res.status(500).json({ message: error.message || 'Internal Server Error' });
  }
}
