interface Booking {
  id: string;
  client_name: string;
  client_email: string;
  scheduled_at: string;
  duration_minutes: number;
}

export async function sendBookingConfirmation(booking: Booking, title: string, payment: string) {
  const { RESEND_API_KEY, BOOKING_EMAIL_FROM, BOOKING_ADMIN_EMAIL } = process.env;
  if (!RESEND_API_KEY || !BOOKING_EMAIL_FROM || !BOOKING_ADMIN_EMAIL) {
    console.error('[Booking Email] Missing delivery configuration');
    return;
  }

  const date = new Date(booking.scheduled_at).toLocaleString('en-GB', {
    timeZone: 'Europe/London', dateStyle: 'full', timeStyle: 'short',
  });
  const details = `${title}\n${date} (UK time)\nDuration: ${booking.duration_minutes} minutes\n${payment}\nReference: ${booking.id}`;
  const recipients = [
    { role: 'client', to: booking.client_email, intro: `Hi ${booking.client_name}, your booking is confirmed.` },
    { role: 'admin', to: BOOKING_ADMIN_EMAIL, intro: `New confirmed booking for ${booking.client_name} (${booking.client_email}).` },
  ];

  await Promise.all(recipients.map(async ({ role, to, intro }) => {
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${RESEND_API_KEY}`,
          'Content-Type': 'application/json',
          'Idempotency-Key': `booking-confirmed/${booking.id}/${role}`,
        },
        body: JSON.stringify({
          from: BOOKING_EMAIL_FROM, to: [to], subject: 'Nutrition with Teagan booking confirmation',
          text: intro + '\n\n' + details,
        }),
        signal: AbortSignal.timeout(5000),
      });
      if (!response.ok) console.error('[Booking Email] Delivery rejected', role, response.status);
    } catch (error) {
      console.error('[Booking Email] Delivery failed', role, error);
    }
  }));
}
