// Shows the buyer their gift code after paying (Bondline version 44).
// The /gifts/ page calls GET /api/gift-code?session=cs_… with the Stripe checkout session id from its return address.
// The code is only given out for a paid gift checkout. Environment variables: STRIPE_SECRET_KEY, the Firebase
// service account (FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, FIREBASE_PRIVATE_KEY) and GIFT_SECRET (see netlify/shared/store.mjs).
import { env, json, ensureGift } from '../shared/store.mjs';

export const config = { path: '/api/gift-code' };

export default async (req) => {
  if (req.method !== 'GET') return json({ error: 'Method not allowed' }, 405);
  const id = new URL(req.url).searchParams.get('session') || '';
  if (!/^cs_(test|live)_[A-Za-z0-9]{10,250}$/.test(id)) return json({ error: 'That link isn’t complete.' }, 400);
  const key = env('STRIPE_SECRET_KEY');
  if (!key) return json({ error: 'Payments are not set up yet.' }, 500);
  try {
    const r = await fetch('https://api.stripe.com/v1/checkout/sessions/' + encodeURIComponent(id), { headers: { authorization: 'Bearer ' + key, 'stripe-version': env('STRIPE_API_VERSION') || '2026-10-28.endive' } });
    if (r.status === 404) return json({ error: 'We couldn’t find that order.' }, 404);
    const s = await r.json();
    if (!r.ok) throw new Error('Stripe ' + r.status);
    if ((s.metadata || {}).kind !== 'giftcode') return json({ error: 'That order isn’t a gift.' }, 400);
    if (s.payment_status !== 'paid') return json({ pending: true });
    const g = await ensureGift(s);
    return json({ code: g.code, plan: g.plan, days: g.days, to: g.to || '', from: g.from || '', used: !!g.redeemedBy, void: !!g.void });
  } catch (e) {
    console.error(e);
    return json({ error: 'We couldn’t load your code just now. Refresh the page in a minute; your payment is safe.' }, 500);
  }
};
