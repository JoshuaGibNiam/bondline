// Friend invites (Bondline 1.50). Each person has one invite code. When someone they invited makes a new account and
// answers their first questions, both get 7 days of Pro. Runs with the service account, so it needs no Firestore rules.
// Limits: new accounts only, one invite per account, a verified email (Google accounts are verified), and up to 10 rewards per inviter.
import { json, verifyIdToken, fsGet, fsCreate, fsPatch, fsChange, shortCode, DAY } from '../shared/store.mjs';
export const config = { path: '/api/invite' };
const DAYS = 7, MAX = 10;
async function reward(uid, now) {
  await fsChange('entitlements', uid, e => ({ grantUntil: Math.max(now, +(e?.grantUntil || 0), +(e?.passUntil || 0), +(e?.subUntil || 0)) + DAYS * DAY, grantBy: 'invite', updated: now }));
}
export default async (req) => {
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
  let uid, tok = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  let claims;
  try { claims = await verifyIdToken(tok); uid = claims.sub; } catch { return json({ error: 'Please sign in again.' }, 401); }
  if (claims.firebase?.sign_in_provider === 'anonymous') return json({ error: 'Class-only accounts can’t use invites.' }, 403);
  let b; try { b = await req.json(); } catch { return json({ error: 'Bad request' }, 400); }
  const now = Date.now();
  try {
    if (b.action === 'get') {
      const code = shortCode('invite:' + uid);
      await fsCreate('inviteCodes', code, { uid, n: 0, at: now });
      const c = await fsGet('inviteCodes/' + code);
      return json({ code, joined: +(c?.n || 0), max: MAX, days: DAYS });
    }
    if (b.action === 'claim') {
      const code = String(b.code || '').toUpperCase();
      if (!/^[2-9A-HJ-NP-Z]{7}$/.test(code)) return json({ error: 'That invite link isn’t complete.', stop: true }, 400);
      const c = await fsGet('inviteCodes/' + code);
      if (!c) return json({ error: 'That invite link doesn’t exist.', stop: true }, 404);
      if (c.uid === uid) return json({ error: 'That’s your own invite link.', stop: true }, 400);
      if (!claims.email_verified) return json({ error: 'Verify your email address first, then you’ll both get your Pro days.', verify: true }, 403);
      // When was this account made? Google answers only for the owner of the token.
      if (!/^AIza[\w-]{20,60}$/.test(String(b.key || ''))) return json({ error: 'Bad request' }, 400);
      const r = await fetch('https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=' + b.key, { method: 'POST', headers: { 'content-type': 'application/json', referer: 'https://bondline.site/' }, body: JSON.stringify({ idToken: tok }) });
      const u = r.ok ? (await r.json()).users?.[0] : null;
      if (!u || u.localId !== uid) return json({ error: 'We couldn’t check your account just now. It will try again later.' }, 503);
      if (now - (+u.createdAt || 0) > 21 * DAY) return json({ error: 'Invites are for new accounts.', stop: true }, 409);
      if (!(await fsCreate('inviteClaims', uid, { code, by: c.uid, at: now }))) return json({ error: 'This account has already used an invite.', stop: true }, 409);
      await reward(uid, now);
      const after = await fsChange('inviteCodes', code, x => ({ n: +(x?.n || 0) + 1, last: now }));
      if (+after.n <= MAX) await reward(c.uid, now);
      return json({ ok: true, days: DAYS });
    }
    return json({ error: 'Bad request' }, 400);
  } catch (e) { console.error(e); return json({ error: 'Something went wrong on our side. Try again in a minute.' }, 500); }
};
