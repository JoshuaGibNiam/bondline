// Starts a Stripe Checkout for Bondline Pro and returns its address.
// The app (and the "ask a parent" page) POST { plan, uid, email, seats, from } here, then send the buyer to the URL that comes back.
// No npm packages needed. Environment variables (Netlify → Site configuration → Environment variables):
//   STRIPE_SECRET_KEY        your Stripe secret key (sk_live_… or sk_test_…)
//   STRIPE_PRICE_MONTHLY     price ID (price_…) of the monthly subscription
//   STRIPE_PRICE_SEMESTER    price ID of the semester pass (one-off)
//   STRIPE_PRICE_EXAM        price ID of the exam pass (one-off)
//   STRIPE_PRICE_CENTRE      price ID of the centre licence, priced per student (one-off)
//   STRIPE_PRICE_SHEETS      price ID of the cheat sheet pack (one-off, version 44)
//   STRIPE_PRICE_SUPPORTER   price ID of the Bondline Supporter monthly subscription (version 44)
//   Gift codes (from: 'giftcode') reuse the semester and exam pass prices and need no Bondline account.
//   SALE_ENDS                optional, when the launch prices end (default 2026-11-29T23:59:59+08:00, the same as
//                            sale.ends in pro-config.js). From then on each plan uses its _LATER price ID below.
//   STRIPE_PRICE_MONTHLY_LATER, STRIPE_PRICE_SEMESTER_LATER, STRIPE_PRICE_EXAM_LATER, STRIPE_PRICE_CENTRE_LATER
//                            price IDs of the full prices (US$8, US$38, US$18, US$6). A plan without one keeps its
//                            launch price after the sale ends.
//   TRIAL_DAYS               optional, free trial on the monthly plan for accounts that have never subscribed
//                            (default 3; 0 turns trials off). Keep trialDays in pro-config.js the same.
//   CENTRE_MIN_SEATS         optional, smallest centre licence (default 10)
//   STRIPE_API_VERSION       optional, the Stripe API version to use (default 2026-10-28.endive, so checkout behaves the same on every account)
// Checkout settings (ui_mode, address collection, tax, promotion codes and so on) come from Stripe Checkout Studio.
// See STRIPE_INTEGRATION_TODO.md.
import { fsGet } from '../shared/store.mjs';
const SALE_ENDS = '2026-11-29T23:59:59+08:00';
const env = k => (process.env[k] || '').trim();
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

export const config = { path: '/api/checkout' };

export default async (req) => {
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
  const key = env('STRIPE_SECRET_KEY');
  if (!key) return json({ error: 'Payments are not set up yet.' }, 500);
  let b;
  try { b = await req.json(); } catch { return json({ error: 'Bad request' }, 400); }
  const plan = String(b?.plan || ''), uid = String(b?.uid || ''), from = ['gift', 'giftcode'].includes(b?.from) ? b.from : 'app';
  const KEY = { monthly: 'STRIPE_PRICE_MONTHLY', semester: 'STRIPE_PRICE_SEMESTER', exam: 'STRIPE_PRICE_EXAM', centre: 'STRIPE_PRICE_CENTRE', sheets: 'STRIPE_PRICE_SHEETS', supporter: 'STRIPE_PRICE_SUPPORTER' }[plan];
  const saleOver = Date.now() >= Date.parse(env('SALE_ENDS') || SALE_ENDS);
  const price = KEY && ((saleOver && env(KEY + '_LATER')) || env(KEY));
  if (!price) return json({ error: 'That plan is not on sale yet.' }, 400);
  const code = from === 'giftcode';
  if (code && plan !== 'semester' && plan !== 'exam') return json({ error: 'Gift codes are for the semester and exam passes.' }, 400);
  if (!code && !/^[A-Za-z0-9_-]{6,128}$/.test(uid)) return json({ error: 'No Bondline account on this order.' }, 400);
  // A parent pays once; they shouldn't end up with a subscription on a card the student can't manage.
  if (from === 'gift' && !['semester', 'exam'].includes(plan)) return json({ error: 'That plan can’t be bought as a gift.' }, 400);
  const min = +env('CENTRE_MIN_SEATS') || 10;
  const seats = plan === 'centre' ? Math.round(+b?.seats || 0) : 1;
  if (plan === 'centre' && !(seats >= min && seats <= 5000)) return json({ error: `A centre licence is for ${min} students or more.` }, 400);

  const origin = new URL(req.url).origin;
  const name = String(b?.n || '').replace(/[^\p{L}\p{N} .'-]/gu, '').slice(0, 30);
  const clean = s => String(s || '').replace(/[^\p{L}\p{N} .'-]/gu, '').slice(0, 30);
  const meta = code ? { kind: 'giftcode', plan, to: clean(b?.to), frm: clean(b?.frm), from } : { uid, plan, seats: String(seats), from };
  const p = new URLSearchParams();
  const mode = plan === 'monthly' || plan === 'supporter' ? 'subscription' : 'payment';
  // Configured in Stripe Checkout Studio.
  p.set('ui_mode', 'hosted_page');
  p.set('billing_address_collection', 'auto');
  p.set('phone_number_collection[enabled]', 'false');
  p.set('automatic_tax[enabled]', 'false');
  p.set('allow_promotion_codes', 'false');
  if (mode === 'subscription') p.set('payment_method_collection', 'always');
  p.set('submit_type', 'auto');
  p.set('integration_identifier', 'hosted_web_0001');
  p.set('origin_context', 'web');
  p.set('mode', mode);
  p.set('line_items[0][price]', price);
  p.set('line_items[0][quantity]', String(seats));
  if (!code) p.set('client_reference_id', uid);
  const back = { sheets: '/?app&sheets=thanks', supporter: '/?app&supporter=thanks' }[plan];
  if (code) { p.set('success_url', `${origin}/gifts/?session={CHECKOUT_SESSION_ID}`); p.set('cancel_url', `${origin}/gifts/`); }
  else if (back) { p.set('success_url', origin + back); p.set('cancel_url', `${origin}/?app`); }
  else p.set('success_url', from === 'gift' ? `${origin}/gift/?done=1${name ? '&n=' + encodeURIComponent(name) : ''}` : `${origin}/?app&pro=thanks`);
  if (!code && !back) p.set('cancel_url', from === 'gift' ? `${origin}/gift/?for=${encodeURIComponent(uid)}${name ? '&n=' + encodeURIComponent(name) : ''}` : `${origin}/?app&pro=plans`);
  const email = String(b?.email || '');
  if (/^[^\s@]{1,64}@[^\s@]{1,180}\.[^\s@]{2,}$/.test(email)) p.set('customer_email', email);
  for (const [k, v] of Object.entries(meta)) {
    p.set(`metadata[${k}]`, v);
    // Copied onto the subscription or the payment, so later events (renewals, cancellations, refunds) still know whose it is.
    p.set(`${mode === 'subscription' ? 'subscription_data' : 'payment_intent_data'}[metadata][${k}]`, v);
  }

  // Free trial: monthly Pro only, bought in the app, once per account. The card is still collected up front,
  // and if the first payment fails after the trial the subscription is cancelled.
  const trialDays = Math.max(0, Math.min(30, Math.round(env('TRIAL_DAYS') === '' ? 3 : +env('TRIAL_DAYS') || 0)));
  if (plan === 'monthly' && from === 'app' && trialDays) {
    let had = true;
    try { const e = await fsGet(`entitlements/${uid}`); had = !!(e && (e.subId || e.subAt || e.trialUsed)); } catch (err) { console.error('Trial check failed', err?.message); }
    if (!had) {
      p.set('subscription_data[trial_period_days]', String(trialDays));
      p.set('subscription_data[trial_settings][end_behavior][missing_payment_method]', 'cancel');
    }
  }

  const r = await fetch('https://api.stripe.com/v1/checkout/sessions', { method: 'POST', headers: { authorization: 'Bearer ' + key, 'content-type': 'application/x-www-form-urlencoded', 'stripe-version': env('STRIPE_API_VERSION') || '2026-10-28.endive' }, body: p });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.url) { console.error('Stripe checkout error', r.status, j?.error?.message); return json({ error: 'Couldn’t open the checkout. Please try again.', ...(env('CONTEXT') !== 'production' && { detail: String(j?.error?.message || r.status).slice(0, 300) }) }, 502); }
  return json({ url: j.url });
};
