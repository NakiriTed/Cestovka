export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method Not Allowed' });
    return;
  }

  try {
    const { planTitle, price, email, planId } = typeof req.body === 'string'
      ? JSON.parse(req.body || '{}')
      : (req.body || {});

    const stripeKey = process.env.VITE_STRIPE_SECRET_KEY || process.env.STRIPE_SECRET_KEY;
    if (!stripeKey) {
      res.status(500).json({ error: 'Stripe secret key is not configured in environment variables.' });
      return;
    }

    const proto = req.headers['x-forwarded-proto'] || 'https';
    const host = req.headers['x-forwarded-host'] || req.headers.host || 'cestovka-sigma.vercel.app';
    const origin = `${proto}://${host}`;

    const stripeRes = await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${stripeKey}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        'payment_method_types[0]': 'card',
        ...(email ? { customer_email: email } : {}),
        'line_items[0][price_data][currency]': 'czk',
        'line_items[0][price_data][product_data][name]': planTitle || 'Zájezd',
        'line_items[0][price_data][product_data][description]': `Zájezd: ${planId || ''}`,
        'line_items[0][price_data][unit_amount]': String(Math.round((Number(price) || 49900) * 100)),
        'line_items[0][quantity]': '1',
        'mode': 'payment',
        'success_url': `${origin}/profile?payment=success`,
        'cancel_url': `${origin}/planner?payment=canceled`,
      }),
    });

    const data = await stripeRes.json();
    if (data.url) {
      res.status(200).json({ id: data.id, url: data.url });
    } else {
      res.status(400).json({ error: data.error?.message || 'Chyba Stripe API' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
