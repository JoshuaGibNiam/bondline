// How often the written-answer marker agrees with a person:  node tools/check/marking.mjs [file] [-v]
// tools/check/marking/*.txt has sample answers: "# question.part", then one line an answer: a 1 or 0 for each marking point, then the answer.
// Every file has since been used to improve the rules, so these scores are a check against mistakes, not a fair test.
// First sight, before any fixes: test1 96.2%, test2 95.2%, test3 94.9%, test4 94.7%, test5 96.6%, test6 93.0%, test7 96.7%
// (4,614 of 4,830 points, 95.5%; test5 to test7 together ask every written part in sq-*.js once, 95.8%).
// To measure again, write new answers without looking at the rules and score them once.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
const ROOT = path.resolve(import.meta.dirname, '../..'), DIR = path.join(import.meta.dirname, 'marking');
const args = process.argv.slice(2), verbose = args.includes('-v'), only = args.find(a => a !== '-v');
const window = { BL_DEEP_H: new Proxy({}, { get: () => (...a) => a }) }, box = vm.createContext({ window, console });
for (const f of ['sq-mark.js', 'course-anal.js', ...fs.readdirSync(ROOT).filter(f => /^sq-\d+\.js$/.test(f)).sort((a, b) => a.match(/\d+/) - b.match(/\d+/))]) vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), box, { filename: f });
vm.runInContext(fs.readFileSync(path.join(ROOT, 'sq-kw.js'), 'utf8'), box, { filename: 'sq-kw.js' });
const M = window.BLMark, parts = {};
let bad = 0, points = 0, freeOK = 0, freeN = 0;
for (const a of Object.values(window.BL_SQ)) for (const q of a) q.parts.forEach((p, i) => { if (p.k !== 'open') return; if (p.ms.some(m => !Array.isArray(m) || !m[1])) { bad++; console.error(`${q.id}.${i}: a marking point has no rule`); return; } parts[`${q.id}.${i}`] = p;
  if (!p.kw || p.kw.length !== p.ms.length) { bad++; console.error(`${q.id}.${i}: sq-kw.js needs ${p.ms.length} sets of key words for the free marker`); } else p.kw.forEach(k => { try { new RegExp(k, 'i'); } catch (e) { bad++; console.error(`${q.id}.${i}: ${e.message}`); } });
  for (const m of p.ms) { points++; try { M.compile(m[1]); } catch (e) { bad++; console.error(`${q.id}.${i}: ${e.message}`); } } });
const pct = (a, b) => (100 * a / b).toFixed(1) + '%';
for (const f of fs.readdirSync(DIR).filter(f => f.endsWith('.txt') && (!only || f.startsWith(only)))) {
  let id, n = 0, right = 0, over = 0, under = 0, yes = 0, A = 0, exact = 0;
  for (const line of fs.readFileSync(path.join(DIR, f), 'utf8').split('\n')) {
    if (!line.trim() || line.startsWith('//')) continue;
    if (line.startsWith('# ')) { id = line.slice(2).trim(); if (!parts[id]) { bad++; console.error(`${f}: no part ${id}`); } continue; }
    const p = parts[id], [, want, ans] = /^([01]+) (.*)$/.exec(line) || []; if (!p) continue;
    if (!want || want.length !== p.ms.length) { bad++; console.error(`${f}: ${id}: check "${line}"`); continue; }
    const got = Array.from(M.mark(p.ms, ans, p.q)), g = got.map(x => x > 0 ? 1 : 0), sum = x => Math.min(p.m, [...x].reduce((s, y) => s + +y, 0));
    M.quick(p.ms, p.kw, ans, p.q).forEach((x, i) => { freeN++; if (x === +want[i]) freeOK++; });
    A++; if (sum(want) === sum(g)) exact++;
    g.forEach((x, i) => { const w = +want[i]; n++; yes += w; if (x === w) right++; else { x ? over++ : under++; if (verbose) console.log(`${id}.${i} ${x ? 'GAVE' : 'MISSED'} | ${ans}`); } });
  }
  console.log(`${f}: ${right}/${n} marking points agree (${pct(right, n)}); ${exact}/${A} answers get the same mark (${pct(exact, A)}); ${over} given wrongly, ${under} missed; ${pct(yes, n)} of points were earned`);
  if (right / n < 0.95) bad++;
}
console.log(`Free marker (key words): ${freeOK}/${freeN} marking points agree (${pct(freeOK, freeN)}).`);
if (freeOK / freeN < 0.85) bad++;
if (bad) { console.error('Marking check failed.'); process.exit(1); }
console.log(`Marking check passed (${points} marking points have a rule).`);
