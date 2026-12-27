// Checks who can do what under firestore.rules: classes, co-teacher codes, shared notebooks and invite links.
//   node tools/check/rules.mjs [another rules file]
// This is a small reader for the parts of the rules language Bondline uses, so it runs without Java or a Google account.
// It isn't Google's own engine. The Firebase console still has the last word when you press Publish.
import fs from 'node:fs';
import path from 'node:path';
const file = process.argv[2] || path.resolve(import.meta.dirname, '../../firestore.rules');

// ---------- reading the rules ----------
const src = fs.readFileSync(file, 'utf8');
let i = 0;
const fail = m => { throw new SyntaxError(`${file}:${src.slice(0, i).split('\n').length}: ${m}`); };
const ws = () => { for (;;) { const m = /^(\s+|\/\/[^\n]*)/.exec(src.slice(i, i + 4000)); if (!m) return; i += m[0].length; } };
const peek = s => { ws(); return src.startsWith(s, i) && !(/\w$/.test(s) && /\w/.test(src[i + s.length] || '')); };
const eat = s => peek(s) && (i += s.length, true);
const need = s => eat(s) || fail(`expected ${s}, found ${src.slice(i, i + 20)}`);
const word = () => { ws(); const m = /^[A-Za-z_]\w*/.exec(src.slice(i, i + 80)); if (!m) fail('expected a name'); i += m[0].length; return m[0]; };
const left = (ops, next) => () => { let a = next(); for (;;) { const op = ops.find(peek); if (!op) return a; eat(op); a = [op, a, next()]; } };
const primary = () => {
  ws();
  let m, a;
  if (eat('(')) { a = expr(); need(')'); }
  else if (eat('[')) { a = ['list', args(']')]; }
  else if (eat('{')) { need('}'); a = ['map']; }
  else if (src[i] === '/') {
    const parts = [];
    while (src[i] === '/') { i++; if (src.startsWith('$(', i)) { i += 2; parts.push(expr()); need(')'); } else { m = /^\w+/.exec(src.slice(i, i + 80)); if (!m) fail('bad path'); i += m[0].length; parts.push(['lit', m[0]]); } }
    a = ['path', parts];
  }
  else if ((m = /^'([^'\\]*)'/.exec(src.slice(i, i + 200)))) { i += m[0].length; a = ['lit', m[1]]; }
  else if ((m = /^\d+/.exec(src.slice(i, i + 20)))) { i += m[0].length; a = ['lit', +m[0]]; }
  else { const w = word(); a = w === 'true' ? ['lit', true] : w === 'false' ? ['lit', false] : w === 'null' ? ['lit', null] : eat('(') ? ['call', w, args(')')] : ['var', w]; }
  for (;;) {
    if (eat('.')) { const n = word(); a = eat('(') ? ['meth', a, n, args(')')] : ['get', a, ['lit', n]]; }
    else if (eat('[')) { a = ['get', a, expr()]; need(']'); }
    else return a;
  }
};
const args = end => { const out = []; if (eat(end)) return out; do out.push(expr()); while (eat(',')); need(end); return out; };
const unary = () => peek('!=') ? fail('unexpected !=') : eat('!') ? ['!', unary()] : primary();
const add = left(['+'], unary);
const rel = left(['<=', '>=', '<', '>', 'in', 'is'], add);
const eq = left(['==', '!='], rel), and = left(['&&'], eq), or = left(['||'], and);
function expr() { const a = or(); if (!eat('?')) return a; const b = expr(); need(':'); return ['?', a, b, expr()]; }

const fns = {}, rules = [];
const block = prefix => {
  while (!eat('}')) {
    if (eat('function')) {
      const n = word(); need('('); const ps = []; if (!eat(')')) { do ps.push(word()); while (eat(',')); need(')'); } need('{');
      const lets = []; while (eat('let')) { const v = word(); need('='); lets.push([v, expr()]); need(';'); }
      need('return'); const body = expr(); eat(';'); need('}'); if (fns[n]) fail(`two functions called ${n}`); fns[n] = { ps, lets, body };
      if (lets.length > 10) fail(`${n} has more than 10 lets`);
    } else if (eat('match')) {
      ws(); const m = /^(\/(\w+|\{\w+(=\*\*)?\}))+/.exec(src.slice(i, i + 200)) || fail('bad match'); i += m[0].length; need('{'); block(prefix.concat(m[0].slice(1).split('/')));
    } else {
      need('allow'); const ops = []; do ops.push(word()); while (eat(',')); need(':'); need('if'); const c = expr(); need(';');
      rules.push({ at: prefix.slice(3), ops: ops.flatMap(o => o === 'read' ? ['get', 'list'] : o === 'write' ? ['create', 'update', 'delete'] : [o]), c });
    }
  }
};
eat('rules_version'); need('='); need("'2'"); need(';'); need('service'); word(); need('.'); word(); need('{'); block([]); ws();
if (i !== src.length) fail('text after the end');

// ---------- working out an answer ----------
class Diff { constructor(a, b) { this.a = a; this.b = b; } }
const J = v => v instanceof Set ? 'S' + JSON.stringify([...v].sort()) : v && typeof v === 'object' && !Array.isArray(v) ? JSON.stringify(Object.keys(v).sort().map(k => [k, J(v[k])])) : JSON.stringify(v);
const same = (a, b) => J(a) === J(b), bad = m => { throw new Error(m); }, isMap = v => v && Object.getPrototypeOf(v) === Object.prototype;
const TYPES = { string: v => typeof v === 'string', number: v => typeof v === 'number', int: Number.isInteger, bool: v => typeof v === 'boolean', list: Array.isArray, map: isMap };
const METH = {
  size: v => typeof v === 'string' || Array.isArray(v) ? v.length : v instanceof Set ? v.size : isMap(v) ? Object.keys(v).length : bad('size'),
  keys: v => isMap(v) ? new Set(Object.keys(v)) : bad('keys'), toSet: v => Array.isArray(v) ? new Set(v) : bad('toSet'), lower: v => v.toLowerCase(),
  get: (v, k, d) => isMap(v) ? (k in v ? v[k] : d) : bad('get'),
  hasOnly: (v, l) => [...v].every(x => l.includes(x)), hasAny: (v, l) => [...v].some(x => l.includes(x)), hasAll: (v, l) => l.every(x => [...v].includes(x)),
  union: (v, w) => new Set([...v, ...w]), difference: (v, w) => new Set([...v].filter(x => !w.has(x))),
  diff: (v, w) => isMap(v) && isMap(w) ? new Diff(v, w) : bad('diff'),
  addedKeys: d => new Set(Object.keys(d.a).filter(k => !(k in d.b))), removedKeys: d => new Set(Object.keys(d.b).filter(k => !(k in d.a))),
  changedKeys: d => new Set(Object.keys(d.a).filter(k => k in d.b && !same(d.a[k], d.b[k]))),
  affectedKeys: d => new Set([...METH.addedKeys(d), ...METH.removedKeys(d), ...METH.changedKeys(d)]),
};
const doc = (db, p) => p in db ? { data: db[p] } : null;
function ev(n, E) {
  const [op, a, b, c] = n, v = x => ev(x, E), tf = x => { const r = v(x); return typeof r === 'boolean' ? r : bad('not true or false'); };
  switch (op) {
    case 'lit': return a;
    case 'map': return {};
    case 'list': return a.map(v);
    case 'path': return a.map(x => { const r = v(x); return typeof r === 'string' ? r : bad('path part'); }).slice(3).join('/');
    case 'var': return a in E.vars ? E.vars[a] : bad('no variable ' + a);
    // In rules, an error on one side doesn't matter when the other side settles it.
    case '&&': case '||': { const stop = op === '||'; let err; for (const s of [a, b]) try { if (tf(s) === stop) return stop; } catch (e) { err = e; } if (err) throw err; return !stop; }
    case '!': return !tf(a);
    case '?': return tf(a) ? v(b) : v(c);
    case '==': return same(v(a), v(b));
    case '!=': return !same(v(a), v(b));
    case '+': { const x = v(a), y = v(b); return typeof x === typeof y && x !== null && typeof x !== 'object' ? x + y : bad('+'); }
    case '<': case '>': case '<=': case '>=': { const x = v(a), y = v(b); if (typeof x !== typeof y || typeof x === 'object') bad(op); return op === '<' ? x < y : op === '>' ? x > y : op === '<=' ? x <= y : x >= y; }
    case 'in': { const x = v(a), y = v(b); return Array.isArray(y) ? y.includes(x) : y instanceof Set ? y.has(x) : isMap(y) ? x in y : bad('in'); }
    case 'is': return (TYPES[b[1]] || bad('type ' + b[1]))(v(a));
    case 'get': { const o = v(a), k = v(b); return isMap(o) && Object.hasOwn(o, k) ? o[k] : bad(`no field ${k}`); }
    case 'meth': return Object.hasOwn(METH, b) ? METH[b](v(a), ...c.map(v)) : bad('no method ' + b);
    case 'call': {
      const xs = b.map(v);
      if (a === 'get' || a === 'getAfter') { E.reads.add(a + xs[0]); return doc(a === 'get' ? E.db : E.after, xs[0]) || bad('no document ' + xs[0]); }
      if (a === 'exists') { E.reads.add('get' + xs[0]); return xs[0] in E.db; }
      const f = Object.hasOwn(fns, a) ? fns[a] : bad('no function ' + a), F = { ...E, vars: { ...E.root } };
      f.ps.forEach((p, k) => { F.vars[p] = xs[k]; }); for (const [n2, x] of f.lets) F.vars[n2] = ev(x, F);
      return ev(f.body, F);
    }
  }
  return bad('unknown ' + op);
}
const DEL = Symbol('delete');
const setPath = (o, k, val) => { const p = k.split('.'), l = p.pop(); let t = o; for (const x of p) t = t[x] ??= {}; if (val === DEL) delete t[l]; else t[l] = val; };
// One request, or several together (a batch). Each step is [operation, path, data]. Applies them only if all are allowed.
function ask(db, who, ...steps) {
  const after = structuredClone(db);
  const list = steps.map(([op, p, data]) => {
    const before = db[p];
    if (op === 'set') after[p] = structuredClone(data);
    if (op === 'update') { if (!before) return null; const d = structuredClone(before); for (const [k, x] of Object.entries(data)) setPath(d, k, x); after[p] = d; }
    if (op === 'delete') delete after[p];
    return { op: op === 'set' || op === 'update' ? (before ? 'update' : 'create') : op, p, before };
  });
  const good = list.every(q => q && rules.some(r => {
    const seg = q.p.split('/'); const rest = /=\*\*\}$/.test(r.at.at(-1)), at = rest ? r.at.slice(0, -1) : r.at;
    if ((rest ? seg.length <= at.length : seg.length !== at.length) || !r.ops.includes(q.op)) return false;
    const vars = { database: '(default)', request: { auth: who && { uid: who.uid, token: { email: who.email, email_verified: true } }, ...(after[q.p] && { resource: { data: after[q.p] } }) }, resource: q.before ? { data: q.before } : null };
    for (let k = 0; k < at.length; k++) { const m = /^\{(\w+)\}$/.exec(at[k]); if (m) vars[m[1]] = seg[k]; else if (at[k] !== seg[k]) return false; }
    const reads = new Set(); let ok = false;
    try { ok = ev(r.c, { vars, root: { database: vars.database, request: vars.request, resource: vars.resource }, db, after, reads }) === true; } catch { /* an error means no */ }
    if (reads.size > 10) throw new Error(`${q.p}: ${reads.size} document lookups, and the limit is 10`);
    return ok;
  }));
  if (good && steps.some(s => s[0] !== 'get')) { for (const k of Object.keys(db)) delete db[k]; Object.assign(db, after); }
  return good;
}

// ---------- the checks ----------
let n = 0; const wrong = [];
const yes = (name, r) => { n++; if (r !== true) wrong.push('should be allowed: ' + name); };
const no = (name, r) => { n++; if (r !== false) wrong.push('should be refused: ' + name); };
const U = u => ({ uid: u, email: u + '@example.com' }), T = U('teacher'), CO = U('helper'), S = U('student'), X = U('stranger');
const add1 = (l, u) => [...(l || []), u], cut = (l, u) => l.filter(x => x !== u);

{ // classes
  const C = 'classes/c1', P = C + '/private/teacher', CODE = 'TEACH234', NEW = 'TEACH567', db = {};
  const base = { name: 'Year 12', owner: 'teacher', ownerName: 'T', code: 'CLASS234', memberIds: [], at: 1 };
  no('a new class with an old-style teacher code', ask(db, T, ['set', C, { ...base, tcode: CODE }]));
  yes('making a class', ask(db, T, ['set', C, base]));
  yes('its class code', ask(db, T, ['set', 'classCodes/CLASS234', { cid: 'c1', by: 'teacher', at: 1 }]));
  yes('a student joins', ask(db, S, ['update', C, { memberIds: ['student'], lastJoin: 'CLASS234:student' }]));
  no('a co-teacher joining before there is a code', ask(db, CO, ['update', C, { teacherIds: ['helper'], 'teacherNames.helper': 'H' }]));
  const make = (who, code) => [who, ['set', P, { code, at: 1 }], ['set', 'teacherCodes/' + code, { cid: 'c1', by: who.uid, at: 1 }]];
  no('a student making a teacher code', ask(db, ...make(S, CODE)));
  no('a teacher code that isn’t the class’s', ask(db, T, ['set', 'teacherCodes/' + NEW, { cid: 'c1', by: 'teacher', at: 1 }]));
  yes('the owner makes a teacher code', ask(db, ...make(T, CODE)));
  yes('the owner reads it', ask(db, T, ['get', P]));
  no('a student reading it', ask(db, S, ['get', P])); no('a student listing it', ask(db, S, ['list', P])); no('a stranger reading it', ask(db, X, ['get', P]));
  no('the code showing in the class record', JSON.stringify(db[C]).includes(CODE));
  const join = who => ask(db, who, ['update', C, { teacherIds: add1(db[C].teacherIds, who.uid), ['teacherNames.' + who.uid]: 'N' }]);
  no('joining with a wrong code', ask(db, X, ['set', C + '/joins/stranger', { code: 'WRONG234' }]));
  no('joining without the code', join(X));
  no('writing someone else’s join record', ask(db, X, ['set', C + '/joins/helper', { code: CODE }]));
  yes('a co-teacher gives the code', ask(db, CO, ['set', C + '/joins/helper', { code: CODE }]));
  no('others reading what they gave', ask(db, S, ['get', C + '/joins/helper'])); no('the owner reading it', ask(db, T, ['get', C + '/joins/helper']));
  no('joining and removing a student at once', ask(db, CO, ['update', C, { teacherIds: ['helper'], 'teacherNames.helper': 'H', memberIds: [] }]));
  no('joining for someone else as well', ask(db, CO, ['update', C, { teacherIds: ['helper', 'stranger'], 'teacherNames.helper': 'H' }]));
  yes('the co-teacher joins', join(CO));
  no('a co-teacher reading the code', ask(db, CO, ['get', P]));
  no('the code showing after someone joins', JSON.stringify(db[C]).includes(CODE));
  yes('the student leaves', ask(db, S, ['update', C, { memberIds: [] }]));
  no('then becomes a co-teacher', join(S));
  yes('someone gives the code but doesn’t join', ask(db, X, ['set', C + '/joins/stranger', { code: CODE }]));
  yes('the owner makes a new code', ask(db, ...make(T, NEW)));
  no('joining with the replaced code', join(X)); no('giving the replaced code', ask(db, U('late'), ['set', C + '/joins/late', { code: CODE }]));
  yes('the co-teacher leaves', ask(db, CO, ['update', C, { teacherIds: [], 'teacherNames.helper': DEL }]));
  yes('the owner deletes the code', ask(db, T, ['delete', P])); yes('and the class', ask(db, T, ['delete', C]));
}
{ // a class made before this change
  const C = 'classes/old', CODE = 'OLDCODE2', db = { [C]: { name: 'Old', owner: 'teacher', ownerName: 'T', code: 'CLASS999', memberIds: ['student'], at: 1, tcode: CODE, lastJoin: 'T' + CODE + ':helper', teacherIds: ['helper'], teacherNames: { helper: 'H' } }, ['teacherCodes/' + CODE]: { cid: 'old', by: 'teacher', at: 1 } };
  no('joining with an old-style code', ask(db, X, ['update', C, { teacherIds: ['helper', 'stranger'], 'teacherNames.stranger': 'X', lastJoin: 'T' + CODE + ':stranger' }]));
  no('giving an old-style code', ask(db, X, ['set', C + '/joins/stranger', { code: CODE }]));
  no('changing the old field', ask(db, T, ['update', C, { tcode: 'OTHER234' }]));
  yes('renaming it', ask(db, T, ['update', C, { name: 'Old class' }])); yes('a co-teacher renames it', ask(db, CO, ['update', C, { name: 'Older' }]));
  yes('a new student joins', ask(db, X, ['update', C, { memberIds: ['student', 'stranger'], lastJoin: 'CLASS999:stranger' }])); yes('and leaves', ask(db, X, ['update', C, { memberIds: ['student'] }]));
  yes('making a new code clears the old field', ask(db, T, ['set', C + '/private/teacher', { code: 'FRESH234', at: 2 }], ['set', 'teacherCodes/FRESH234', { cid: 'old', by: 'teacher', at: 2 }], ['update', C, { tcode: DEL }]));
  yes('the old lookup record is deleted', ask(db, T, ['delete', 'teacherCodes/' + CODE])); no('the old field is still there', 'tcode' in db[C]);
}
{ // shared notebooks
  const N = 'notebooks/n1', L = N + '/private/link', K = 'k'.repeat(28), K2 = 'm'.repeat(28), db = {}, me = u => ({ n: u, e: u + '@example.com' });
  const base = { name: 'Study', owner: 'teacher', roles: { teacher: 'owner' }, people: { teacher: me('teacher') }, memberIds: ['teacher'], inviteEmails: [], inviteEditors: [], at: 1 };
  no('a new notebook with an old-style link', ask(db, T, ['set', N, { ...base, linkKey: K }]));
  yes('making a notebook', ask(db, T, ['set', N, base]));
  const make = (who, key, role) => [who, ['set', L, { key, role, at: 1 }], ['set', 'invites/' + key, { nb: 'n1', role, by: who.uid, name: 'Study', from: 'T', on: true, at: 1 }]];
  const join = (who, role) => ask(db, who, ['update', N, { ['roles.' + who.uid]: role, ['people.' + who.uid]: me(who.uid), memberIds: add1(db[N].memberIds, who.uid) }]);
  const give = (who, key) => ask(db, who, ['set', N + '/joins/' + who.uid, { key }]);
  const leave = who => ask(db, who, ['update', N, { ['roles.' + who.uid]: DEL, ['people.' + who.uid]: DEL, memberIds: cut(db[N].memberIds, who.uid) }]);
  yes('the owner makes a link', ask(db, ...make(T, K, 'editor'))); yes('and reads it', ask(db, T, ['get', L]));
  yes('inviting a viewer by email', ask(db, T, ['update', N, { inviteEmails: [S.email] }]));
  yes('they join', ask(db, S, ['update', N, { 'roles.student': 'viewer', 'people.student': me('student'), memberIds: ['teacher', 'student'], inviteEmails: [] }]));
  no('a viewer reading the link', ask(db, S, ['get', L])); no('a viewer making a link', ask(db, ...make(S, K2, 'editor')));
  yes('someone gives the link’s key', give(X, K)); no('a member reading what they gave', ask(db, S, ['get', N + '/joins/stranger']));
  no('joining as owner', join(X, 'owner')); no('joining with a different role', join(X, 'viewer')); yes('joining with the link’s role', join(X, 'editor'));
  no('the key showing in the notebook record', JSON.stringify(db[N]).includes(K));
  no('an editor reading the link', ask(db, X, ['get', L]));
  no('a viewer making themselves an editor', ask(db, S, ['update', N, { 'roles.student': 'editor' }]));
  yes('the viewer leaves', leave(S)); no('then rejoins without the link', join(S, 'editor')); no('or with a guessed key', give(S, K2));
  yes('the owner changes a role', ask(db, T, ['update', N, { 'roles.stranger': 'viewer' }])); yes('the owner removes someone', ask(db, T, ['update', N, { 'roles.stranger': DEL, 'people.stranger': DEL, memberIds: ['teacher'] }]));
  yes('replacing the link', ask(db, ...make(T, K2, 'viewer'))); no('giving the replaced key', give(S, K)); no('joining on a key given before it was replaced', join(X, 'editor'));
  yes('giving the new key', give(S, K2)); yes('joining with it', join(S, 'viewer')); yes('leaving', leave(S));
  yes('turning the link off', ask(db, T, ['delete', L])); no('joining after that', join(S, 'viewer'));
  yes('deleting the notebook', ask(db, T, ['delete', N]));
}
{ // a notebook made before this change
  const N = 'notebooks/old', K = 'q'.repeat(28), db = { [N]: { name: 'Old', owner: 'teacher', roles: { teacher: 'owner', student: 'viewer' }, people: { teacher: {}, student: {} }, memberIds: ['teacher', 'student'], inviteEmails: [], inviteEditors: [], at: 1, joinKey: K, linkKey: K, linkRole: 'editor' }, ['invites/' + K]: { nb: 'old', role: 'editor', by: 'teacher', name: 'Old', from: 'T', on: true, at: 1 } };
  no('joining with an old-style link', ask(db, X, ['update', N, { 'roles.stranger': 'editor', 'people.stranger': {}, memberIds: ['teacher', 'student', 'stranger'], joinKey: K }]));
  no('giving an old-style key', ask(db, X, ['set', N + '/joins/stranger', { key: K }]));
  no('changing the old field', ask(db, T, ['update', N, { linkKey: 'z'.repeat(28) }]));
  yes('renaming it', ask(db, T, ['update', N, { name: 'Old notes' }])); yes('a member leaves', ask(db, S, ['update', N, { 'roles.student': DEL, 'people.student': DEL, memberIds: ['teacher'] }]));
  yes('making a new link clears the old fields', ask(db, T, ['set', N + '/private/link', { key: 'r'.repeat(28), role: 'viewer', at: 2 }], ['set', 'invites/' + 'r'.repeat(28), { nb: 'old', role: 'viewer', by: 'teacher', name: 'Old', from: 'T', on: true, at: 2 }], ['update', N, { linkKey: DEL, linkRole: DEL, joinKey: DEL }]));
  no('old fields are still there', 'linkKey' in db[N] || 'joinKey' in db[N]);
}
if (wrong.length) { console.error(wrong.join('\n')); console.error(`\n${wrong.length} of ${n} rules checks failed`); process.exit(1); }
console.log(`Rules: ${rules.length} rules read, ${n} checks passed`);
