// Web push without any set-up (Bondline 1.50). The signing key is made on first use and kept in serverKeys/vapid, which only
// the server can read. Pushes carry no message: the service worker writes the text on the person's own device.
import crypto from 'node:crypto';
import { fsGet, fsCreate } from './store.mjs';
let K = null;
export async function vapid() {
  if (K) return K;
  let d = await fsGet('serverKeys/vapid');
  if (!d) {
    const { privateKey } = crypto.generateKeyPairSync('ec', { namedCurve: 'P-256' }), j = privateKey.export({ format: 'jwk' });
    await fsCreate('serverKeys', 'vapid', { x: j.x, y: j.y, d: j.d, at: Date.now() });
    d = await fsGet('serverKeys/vapid');
  }
  const pub = Buffer.concat([Buffer.from([4]), Buffer.from(d.x, 'base64url'), Buffer.from(d.y, 'base64url')]).toString('base64url');
  K = { pub, key: crypto.createPrivateKey({ key: { kty: 'EC', crv: 'P-256', x: d.x, y: d.y, d: d.d }, format: 'jwk' }) };
  return K;
}
const HOSTS = /^(fcm\.googleapis\.com|([a-z0-9-]+\.)*push\.services\.mozilla\.com|([a-z0-9-]+\.)*push\.apple\.com|([a-z0-9-]+\.)*notify\.windows\.com)$/;
export const okEndpoint = u => { try { const x = new URL(u); return x.protocol === 'https:' && !x.port && HOSTS.test(x.hostname) && u.length < 1000; } catch { return false; } };
export async function push(endpoint) {
  const k = await vapid(), b = o => Buffer.from(JSON.stringify(o)).toString('base64url');
  const t = b({ typ: 'JWT', alg: 'ES256' }) + '.' + b({ aud: new URL(endpoint).origin, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: 'mailto:bondlinenotes@gmail.com' });
  const sig = crypto.sign('sha256', Buffer.from(t), { key: k.key, dsaEncoding: 'ieee-p1363' }).toString('base64url');
  const r = await fetch(endpoint, { method: 'POST', headers: { authorization: `vapid t=${t}.${sig}, k=${k.pub}`, ttl: '21600', urgency: 'normal', topic: 'bondline', 'content-length': '0' }, signal: AbortSignal.timeout(8000) });
  return r.status;
}
