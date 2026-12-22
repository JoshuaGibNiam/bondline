// Study reminders (Bondline 1.50): turn them on or off, and note when someone has already studied today.
import crypto from 'node:crypto';
import { json, fsPatch, fsDelete, fsGet } from '../shared/store.mjs';
import { vapid, okEndpoint } from '../shared/push.mjs';
export const config = { path: '/api/push' };
export default async (req) => {
  try {
    if (req.method === 'GET') return json({ key: (await vapid()).pub });
    if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
    let b; try { b = await req.json(); } catch { return json({ error: 'Bad request' }, 400); }
    if (!okEndpoint(String(b.endpoint || ''))) return json({ error: 'This browser’s notifications aren’t supported.' }, 400);
    const id = crypto.createHash('sha256').update(b.endpoint).digest('hex').slice(0, 40), p = 'pushSubs/' + id, now = Date.now();
    if (b.action === 'off') { await fsDelete(p); return json({ ok: true }); }
    if (b.action === 'seen') { if (await fsGet(p)) await fsPatch(p, { seen: now }); return json({ ok: true }); }
    if (b.action === 'on') {
      const hour = Math.trunc(+b.hour), wday = Math.trunc(+b.wday), freq = b.freq === 'weekly' ? 'weekly' : 'daily';
      if (!(hour >= 0 && hour < 24) || !(wday >= 0 && wday < 7)) return json({ error: 'Bad request' }, 400);
      await fsPatch(p, { ep: b.endpoint, hour, wday, freq, seen: now, at: now, fail: 0 }); return json({ ok: true });
    }
    return json({ error: 'Bad request' }, 400);
  } catch (e) { console.error(e); return json({ error: 'Reminders aren’t available just now. Try again later.' }, 500); }
};
