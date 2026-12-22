// Shared server helpers for Bondline's Netlify functions (version 44): Firestore over REST with the
// service account, Firebase ID-token checks, and gift codes. Imported by gift-code, redeem and stripe-webhook.
// Environment variables: FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, FIREBASE_PRIVATE_KEY,
// and for gift codes GIFT_SECRET (any long random text; falls back to STRIPE_WEBHOOK_SECRET), PASS_DAYS, EXAM_DAYS.
import crypto from 'node:crypto';

export const DAY = 864e5;
export const env = k => (process.env[k] || '').trim();
export const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

// ---------- Firestore REST ----------
let tok = { v: '', exp: 0 };
async function token() {
  if (tok.v && Date.now() < tok.exp - 60e3) return tok.v;
  const email = env('FIREBASE_CLIENT_EMAIL'), key = env('FIREBASE_PRIVATE_KEY').replace(/\\n/g, '\n');
  if (!email || !key) throw new Error('Firebase service account not set');
  const t = Math.floor(Date.now() / 1000), b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url');
  const unsigned = b64({ alg: 'RS256', typ: 'JWT' }) + '.' + b64({ iss: email, scope: 'https://www.googleapis.com/auth/datastore', aud: 'https://oauth2.googleapis.com/token', iat: t, exp: t + 3600 });
  const sig = crypto.createSign('RSA-SHA256').update(unsigned).sign(key).toString('base64url');
  const r = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: unsigned + '.' + sig }) });
  const j = await r.json();
  if (!r.ok) throw new Error('Token error ' + r.status);
  tok = { v: j.access_token, exp: Date.now() + (j.expires_in || 3600) * 1000 };
  return tok.v;
}
const base = () => `https://firestore.googleapis.com/v1/projects/${env('FIREBASE_PROJECT_ID')}/databases/(default)/documents/`;
const enc = v => typeof v === 'number' ? { integerValue: String(Math.round(v)) } : typeof v === 'boolean' ? { booleanValue: v } : { stringValue: String(v ?? '') };
const dec = f => f.integerValue != null ? +f.integerValue : f.doubleValue != null ? +f.doubleValue : f.stringValue != null ? f.stringValue : f.booleanValue != null ? f.booleanValue : null;
const fieldsOf = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, enc(v)]));

// Returns the document's fields plus _updated (its updateTime), or null.
export async function fsGet(p) {
  const r = await fetch(base() + p, { headers: { authorization: 'Bearer ' + await token() } });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error('Firestore read ' + r.status);
  const j = await r.json(), o = { _updated: j.updateTime };
  for (const [k, f] of Object.entries(j.fields || {})) o[k] = dec(f);
  return o;
}
// Updates some fields. With ifUpdated, only if nobody changed the document since it was read (returns false if they did).
export async function fsPatch(p, fields, ifUpdated) {
  const q = Object.keys(fields).map(k => 'updateMask.fieldPaths=' + encodeURIComponent(k));
  if (ifUpdated) q.push('currentDocument.updateTime=' + encodeURIComponent(ifUpdated));
  const r = await fetch(base() + p + '?' + q.join('&'), { method: 'PATCH', headers: { authorization: 'Bearer ' + await token(), 'content-type': 'application/json' }, body: JSON.stringify({ fields: fieldsOf(fields) }) });
  if (ifUpdated && (r.status === 400 || r.status === 409 || r.status === 412)) return false;
  if (!r.ok) throw new Error('Firestore write ' + r.status + ' ' + await r.text());
  return true;
}
// Creates a document only if it doesn't exist yet. Returns false if it already did.
export async function fsCreate(col, id, fields) {
  const r = await fetch(base() + col + '?documentId=' + encodeURIComponent(id), { method: 'POST', headers: { authorization: 'Bearer ' + await token(), 'content-type': 'application/json' }, body: JSON.stringify({ fields: fieldsOf(fields) }) });
  if (r.status === 409) return false;
  if (!r.ok) throw new Error('Firestore create ' + r.status + ' ' + await r.text());
  return true;
}

// ---------- Firebase ID tokens ----------
let certs = { v: null, exp: 0 };
async function googleCerts() {
  if (certs.v && Date.now() < certs.exp) return certs.v;
  const r = await fetch('https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com');
  if (!r.ok) throw new Error('certs ' + r.status);
  const age = /max-age=(\d+)/.exec(r.headers.get('cache-control') || '');
  certs = { v: await r.json(), exp: Date.now() + (age ? +age[1] * 1000 : 3600e3) };
  return certs.v;
}
export async function verifyIdToken(t) {
  const parts = String(t || '').split('.');
  if (parts.length !== 3) throw new Error('token');
  const d = s => JSON.parse(Buffer.from(s, 'base64url').toString('utf8'));
  const h = d(parts[0]), p = d(parts[1]), project = env('FIREBASE_PROJECT_ID'), now = Math.floor(Date.now() / 1000);
  if (h.alg !== 'RS256' || !h.kid) throw new Error('alg');
  const pem = (await googleCerts())[h.kid];
  if (!pem) throw new Error('kid');
  const key = new crypto.X509Certificate(pem).publicKey;
  if (!crypto.verify('RSA-SHA256', Buffer.from(parts[0] + '.' + parts[1]), key, Buffer.from(parts[2], 'base64url'))) throw new Error('sig');
  if (p.aud !== project || p.iss !== 'https://securetoken.google.com/' + project) throw new Error('aud');
  if (!(p.exp > now) || !(p.iat <= now + 300) || !p.sub) throw new Error('exp');
  return p;
}

// ---------- gift codes ----------
// A gift code is BOND-XXXX-XXXX (40 random-looking bits made from the checkout session id with a secret key,
// so the buyer's page and the webhook arrive at the same code). giftOrders/{payment} points at the code and is the
// record of truth: whichever of the two gets there first decides it. Only the server can read either collection.
const ALPH = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'; // no 0/O, 1/I
export function normCode(s) {
  const c = String(s || '').toUpperCase().replace(/[^0-9A-Z]/g, '').replace(/^BOND/, '');
  return /^[2-9A-HJ-NP-Z]{8}$/.test(c) ? `BOND-${c.slice(0, 4)}-${c.slice(4)}` : '';
}
function codeFor(session) {
  const h = crypto.createHmac('sha256', env('GIFT_SECRET') || env('STRIPE_WEBHOOK_SECRET') || 'bondline').update('gift:' + session).digest();
  let s = '';
  for (let i = 0; i < 8; i++) s += ALPH[h[i] % 32];
  return `BOND-${s.slice(0, 4)}-${s.slice(4)}`;
}
export const giftDays = plan => plan === 'exam' ? (+env('EXAM_DAYS') || 60) : (+env('PASS_DAYS') || 150);
const clean = s => String(s || '').replace(/[^\p{L}\p{N} .'-]/gu, '').slice(0, 30);

// Makes (or finds) the gift code for a paid Stripe checkout session. Returns the code's record.
export async function ensureGift(s) {
  const order = String(s.payment_intent || s.id), m = s.metadata || {};
  const known = await fsGet('giftOrders/' + encodeURIComponent(order));
  if (known && known.code) return { code: known.code, ...(await fsGet('giftCodes/' + known.code)) };
  const plan = m.plan === 'exam' ? 'exam' : 'semester', code = codeFor(s.id);
  const rec = { plan, days: giftDays(plan), order, session: String(s.id), email: String(s.customer_details?.email || s.customer_email || '').slice(0, 190),
    to: clean(m.to), from: clean(m.frm), created: Date.now(), redeemedBy: '', redeemedAt: 0, void: 0 };
  await fsCreate('giftCodes', code, rec);
  if (!(await fsCreate('giftOrders', order, { code }))) {
    const k = await fsGet('giftOrders/' + encodeURIComponent(order));
    if (k && k.code && k.code !== code) return { code: k.code, ...(await fsGet('giftCodes/' + k.code)) };
  }
  return { code, ...(await fsGet('giftCodes/' + code)) };
}

// A pass added to an account: extends any pass it already has. tag marks where it came from, so it can be undone.
export async function addPass(uid, plan, days, tag, now = Date.now()) {
  const cur = await fsGet('entitlements/' + uid);
  if (cur?.passOrder === tag) return false;
  await fsPatch('entitlements/' + uid, { passUntil: Math.max(now, +(cur?.passUntil || 0)) + days * DAY, passOrder: tag, passPlan: plan, passFrom: +(cur?.passUntil || 0), updated: now });
  return true;
}

// A refund or dispute on a gift purchase: the code stops working, and if it was already used, the pass it added goes.
export async function voidGift(order, now = Date.now()) {
  const k = await fsGet('giftOrders/' + encodeURIComponent(order));
  if (!k || !k.code) return 'No gift code for this payment';
  const g = await fsGet('giftCodes/' + k.code);
  if (!g) return 'Gift code missing';
  await fsPatch('giftCodes/' + k.code, { void: 1, voidAt: now });
  if (g.redeemedBy) {
    const cur = await fsGet('entitlements/' + g.redeemedBy);
    if (cur?.passOrder === 'gift:' + k.code) await fsPatch('entitlements/' + g.redeemedBy, { passUntil: +(cur.passFrom || 0), updated: now });
  }
  return 'Gift code cancelled';
}

// ---------- version 1.50 helpers ----------
export async function fsDelete(p) { await fetch(base() + p, { method: 'DELETE', headers: { authorization: 'Bearer ' + await token() } }).catch(() => {}); }
// Documents in a collection where every field equals the given value. Returns [{_id, …fields}].
export async function fsWhere(col, where, limit = 300) {
  const filters = Object.entries(where).map(([k, v]) => ({ fieldFilter: { field: { fieldPath: k }, op: 'EQUAL', value: enc(v) } }));
  const q = { structuredQuery: { from: [{ collectionId: col }], where: filters.length === 1 ? filters[0] : { compositeFilter: { op: 'AND', filters } }, limit } };
  const r = await fetch(base().replace(/\/$/, '') + ':runQuery', { method: 'POST', headers: { authorization: 'Bearer ' + await token(), 'content-type': 'application/json' }, body: JSON.stringify(q) });
  if (!r.ok) throw new Error('Firestore query ' + r.status + ' ' + await r.text());
  return (await r.json()).filter(x => x.document).map(x => { const o = { _id: x.document.name.split('/').pop(), _updated: x.document.updateTime }; for (const [k, f] of Object.entries(x.document.fields || {})) o[k] = dec(f); return o; });
}
// Reads, changes and writes one document, trying again if someone else changed it meanwhile. fn gets the fields (or null) and returns the new ones.
export async function fsChange(col, id, fn) {
  for (let i = 0; i < 6; i++) {
    const cur = await fsGet(col + '/' + encodeURIComponent(id)), next = fn(cur);
    if (!next) return cur;
    if (cur ? await fsPatch(col + '/' + encodeURIComponent(id), next, cur._updated) : await fsCreate(col, id, next)) return { ...(cur || {}), ...next };
    await new Promise(r => setTimeout(r, 60 + Math.random() * 200));
  }
  throw new Error('Too busy');
}
export const shortCode = (s, n = 7) => { const h = crypto.createHmac('sha256', env('GIFT_SECRET') || env('STRIPE_WEBHOOK_SECRET') || env('FIREBASE_PRIVATE_KEY') || 'bondline').update(s).digest(); let o = ''; for (let i = 0; i < n; i++) o += ALPH[h[i] % 32]; return o; };
