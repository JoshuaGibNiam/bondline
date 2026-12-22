// School against school (Bondline 1.50): each week, schools are ranked by their players' average daily Bondle score.
// The score is read from the finished game already saved in bondlePlays, never from the request. A school shows once three
// different players have played that week. It stores the school name, the score and
// the browser's random ID (so nobody is counted twice), and shows only the school's name, average and player count. No Firestore rules needed.
import crypto from 'node:crypto';
import { json, fsGet, fsCreate, fsChange, fsWhere } from '../shared/store.mjs';
export const config = { path: '/api/school' };
// Short words match only as whole words, so Scunthorpe, Dickson and Hancock can play.
const MIN = 3, BAD = /(fuck|bullshit|nigg(er|a)|porn|penis|vagina|bitch|whore|hitler|lanjiao|cibai|http|www\.|\.com)|(?<!\p{L})(shit|cunt|fag|faggot|rape|dick|cock|pussy|slut|nazi|kkk|isis|puki|pukimak|pantat|babi|sial|bodoh|poop|idiots?|losers?)(?!\p{L})/iu;
export const weekOf = d => { const t = new Date(d + 'T12:00:00Z'); t.setUTCDate(t.getUTCDate() + 4 - (t.getUTCDay() || 7)); const y = t.getUTCFullYear(); return y + '-W' + String(Math.ceil(((t - Date.UTC(y, 0, 1)) / 864e5 + 1) / 7)).padStart(2, '0'); };
const clean = s => String(s || '').normalize('NFKC').replace(/[^\p{L}\p{N} .,'’()&/-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 60);
const slug = s => crypto.createHash('sha1').update(s.toLowerCase().normalize('NFD').replace(/[^\p{L}\p{N}]/gu, '')).digest('hex').slice(0, 20);
const table = L => L.filter(x => +x.players >= MIN).map(x => ({ id: x.slug, name: x.name, avg: Math.round(x.sum / x.plays), players: +x.players, plays: +x.plays })).sort((a, b) => b.avg - a.avg || b.players - a.players).map((x, i) => ({ ...x, rank: i + 1 }));
export default async (req) => {
  try {
    if (req.method === 'GET') {
      const w = new URL(req.url).searchParams.get('week') || weekOf(new Date().toISOString().slice(0, 10));
      if (!/^\d{4}-W\d{2}$/.test(w)) return json({ error: 'Bad request' }, 400);
      const r = json({ week: w, min: MIN, table: table(await fsWhere('schoolWeeks', { week: w }, 1000)).slice(0, 50) }); r.headers.set('cache-control', 'public, max-age=60'); return r;
    }
    if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
    let b; try { b = await req.json(); } catch { return json({ error: 'Bad request' }, 400); }
    const day = String(b.day || ''), vid = String(b.vid || ''), name = clean(b.school);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || !/^[a-z0-9]{16,40}$/i.test(vid) || Math.abs(Date.now() - Date.parse(day + 'T12:00:00Z')) > 2.2 * 864e5) return json({ error: 'Bad request' }, 400);
    if (name.length < 4 || !/\p{L}{3}/u.test(name)) return json({ error: 'Type your school’s full name.' }, 400);
    if (BAD.test(name)) return json({ error: 'Use your school’s real name.' }, 400);
    const play = await fsGet('bondlePlays/' + day + '_' + vid);
    if (!play) return json({ error: 'Finish today’s Bondle first.' }, 409);
    const week = weekOf(day), id = slug(name), tot = Math.max(0, Math.min(600, +play.tot || 0));
    if (await fsCreate('schoolPlays', day + '_' + vid, { week, slug: id, tot, at: Date.now() })) {
      const fresh = await fsCreate('schoolMembers', week + '_' + vid + '_' + id, { at: Date.now() });
      await fsChange('schoolWeeks', week + '_' + id, c => ({ week, slug: id, name: c?.name || name, sum: +(c?.sum || 0) + tot, plays: +(c?.plays || 0) + 1, players: +(c?.players || 0) + (fresh ? 1 : 0) }));
    }
    const all = await fsWhere('schoolWeeks', { week }, 1000), t = table(all), me = all.find(x => x.slug === id);
    return json({ ok: true, week, min: MIN, of: t.length, me: me && { name: me.name, avg: Math.round(me.sum / me.plays), players: +me.players, plays: +me.plays, rank: (t.find(x => x.id === id) || {}).rank || 0 }, top: t.slice(0, 5) });
  } catch (e) { console.error(e); return json({ error: 'The school table isn’t available just now.' }, 500); }
};
