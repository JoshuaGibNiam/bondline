// Runs every hour and sends the reminders due at this hour (UTC). Daily ones are skipped if the person has already studied today.
import { fsWhere, fsDelete, fsPatch } from '../shared/store.mjs';
import { push } from '../shared/push.mjs';
export const config = { schedule: '3 * * * *' };
export default async () => {
  const now = new Date(), t = +now, end = t + 24000;
  const L = (await fsWhere('pushSubs', { hour: now.getUTCHours() }, 2000)).filter(s => (s.freq === 'weekly' ? +s.wday === now.getUTCDay() : t - (+s.seen || 0) > 15 * 36e5) && t - (+s.sent || 0) > 20 * 36e5 && t - (+s.seen || 0) < 60 * 864e5);
  let n = 0;
  for (let i = 0; i < L.length && Date.now() < end; i += 25) await Promise.all(L.slice(i, i + 25).map(async s => {
    try { const st = await push(s.ep); if (st === 404 || st === 410) await fsDelete('pushSubs/' + s._id); else if (st < 300) { n++; await fsPatch('pushSubs/' + s._id, { sent: t, fail: 0 }); } else if ((+s.fail || 0) >= 5) await fsDelete('pushSubs/' + s._id); else await fsPatch('pushSubs/' + s._id, { fail: (+s.fail || 0) + 1 }); } catch (e) { console.error('push', String(e).slice(0, 120)); }
  }));
  console.log(`reminders: ${n} sent of ${L.length} due`);
};
