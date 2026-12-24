// How often the written-answer marker agrees with a person:  node tools/check/marking.mjs [file] [-v]
// tools/check/marking/*.txt has sample answers: "# question.part", then one line an answer: a 1 or 0 for each marking point, then the answer.
// tune.txt was used to improve the rules. The other files were marked by hand and scored before any rule was changed to suit them.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
const ROOT = path.resolve(import.meta.dirname, '../..'), DIR = path.join(import.meta.dirname, 'marking');
const args = process.argv.slice(2), verbose = args.includes('-v'), only = args.find(a => a !== '-v');
const window = {}, box = vm.createContext({ window, console });
for (const f of ['sq-mark.js', ...fs.readdirSync(ROOT).filter(f => /^sq-\d+\.js$/.test(f)).sort((a, b) => a.match(/\d+/) - b.match(/\d+/))]) vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), box, { filename: f });
const M = window.BLMark, parts = {};
let bad = 0, points = 0;
for (const a of Object.values(window.BL_SQ)) for (const q of a) q.parts.forEach((p, i) => { if (p.k !== 'open') return; parts[`${q.id}.${i}`] = p;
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
    A++; if (sum(want) === sum(g)) exact++;
    g.forEach((x, i) => { const w = +want[i]; n++; yes += w; if (x === w) right++; else { x ? over++ : under++; if (verbose) console.log(`${id}.${i} ${x ? 'GAVE' : 'MISSED'} | ${ans}`); } });
  }
  console.log(`${f}: ${right}/${n} marking points agree (${pct(right, n)}); ${exact}/${A} answers get the same mark (${pct(exact, A)}); ${over} given wrongly, ${under} missed; ${pct(yes, n)} of points were earned`);
  if (right / n < 0.95) bad++;
}
if (bad) { console.error('Marking check failed.'); process.exit(1); }
console.log(`Marking check passed (${points} marking points have a rule).`);
