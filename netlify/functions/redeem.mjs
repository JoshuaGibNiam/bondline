// Redeems a Bondline Pro gift code (version 44). The app POSTs { code } with the person's Firebase ID token.
// Each code works once; it adds its pass to the account (on top of any pass already there).
// Environment variables: the Firebase service account (see netlify/shared/store.mjs).
import { json, fsGet, fsPatch, verifyIdToken, normCode, addPass } from '../shared/store.mjs';

export const config = { path: '/api/redeem' };
const tries = new Map(); // per warm instance: slows down anyone guessing codes

export default async (req) => {
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
  let uid;
  try { uid = (await verifyIdToken((req.headers.get('authorization') || '').replace(/^Bearer\s+/i, ''))).sub; }
  catch { return json({ error: 'Please sign in again, then try the code.' }, 401); }
  const now = Date.now(), t = (tries.get(uid) || []).filter(x => now - x < 3600e3);
  if (t.length >= 10) return json({ error: 'Too many tries. Please wait an hour and try again.' }, 429);
  t.push(now); tries.set(uid, t);
  let body;
  try { body = await req.json(); } catch { return json({ error: 'Bad request' }, 400); }
  const code = normCode(body?.code);
  if (!code) return json({ error: 'Gift codes look like BOND-XXXX-XXXX. Check the code and try again.' }, 400);
  try {
    const g = await fsGet('giftCodes/' + code);
    if (!g) return json({ error: 'That code doesn’t exist. Check it and try again.' }, 404);
    if (g.void) return json({ error: 'That code was cancelled (the purchase was refunded).' }, 410);
    if (g.redeemedBy) return json({ error: g.redeemedBy === uid ? 'You’ve already used this code. Your Pro is on your account.' : 'That code has already been used.' }, 409);
    if (!(await fsPatch('giftCodes/' + code, { redeemedBy: uid, redeemedAt: now }, g._updated))) return json({ error: 'That code has already been used.' }, 409);
    try { await addPass(uid, g.plan, +g.days || 150, 'gift:' + code, now); }
    catch (err) { await fsPatch('giftCodes/' + code, { redeemedBy: '', redeemedAt: 0 }).catch(() => {}); throw err; }
    const e = await fsGet('entitlements/' + uid);
    return json({ ok: true, plan: g.plan, days: g.days, from: g.from || '', until: +(e?.passUntil || 0) });
  } catch (e) {
    console.error(e);
    return json({ error: 'Something went wrong on our side. Your code is still valid; try again in a minute.' }, 500);
  }
};
