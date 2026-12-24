// Sketch to structure: reads 300 messy hand-drawn sketches with the code the pad uses and counts the molecules that come out exactly right.
// The sketches (sketch/sketches.json) are built from real people's letters (UJI Pen Characters, writers the networks never saw) and
// real hand-drawn lines (Quick, Draw!), put together with uneven lengths, gaps, overshoots and slants.
// Don't tune the reader on them, or this stops being a fair test. Run with -v to list the misses.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.join(here, '../..'), LEAST = 0.97, verbose = process.argv.includes('-v');
globalThis.window = globalThis;
for (const f of ['sketch2mol', 'ink', 'inktext', 'inkmol']) (0, eval)(fs.readFileSync(path.join(root, 'assets', f + '.js'), 'utf8'));
const bin = f => { const b = fs.readFileSync(path.join(root, 'assets', f)); return b.buffer.slice(b.byteOffset, b.byteOffset + b.length); };
BLInkText.parse(bin('inktext.bin')); BLInkMol.parse(bin('inkmol.bin'));
const text = S => BLInkText.read(S), pick = S => BLInkText.pick(S, Object.keys(BLInk.groups));

// The same molecule? Elements, charges, bonds, bond orders and wedges must all match, each atom within two bond lengths of where it was drawn.
function same(t, d) {
  const n = t.a.length; if (d.atoms.length !== n || d.bonds.length !== t.b.length || d.arrows.length || d.curls.length || d.texts.length || (d.inks || []).length || d.atoms.some(a => a.lp || a.rad)) return false;
  const ix = {}, E = {}, T = t.a.map(() => []), deg = Array(n).fill(0); d.atoms.forEach((a, i) => { ix[a.id] = i; });
  d.bonds.forEach(b => { const p = ix[b.a], q = ix[b.b]; E[p + ',' + q] = [b, 1]; E[q + ',' + p] = [b, -1]; deg[p]++; deg[q]++; }); t.b.forEach(b => { T[b[0]].push([b[1], b, 1]); T[b[1]].push([b[0], b, -1]); });
  const order = [], seen = {}; for (let i = 0; i < n; i++) if (!seen[i]) { const q = [i]; seen[i] = 1; while (q.length) { const x = q.shift(); order.push(x); for (const y of T[x]) if (!seen[y[0]]) { seen[y[0]] = 1; q.push(y[0]); } } }
  // a ring drawn with a circle: its double bonds may fall either way round, but must alternate
  const ring = t.b.filter(b => b[4]); const m = Array(n).fill(-1), used = {}; let steps = 0;
  const go = k => {
    if (k === n) return ringOk(); if (++steps > 20000) return false; const i = order[k], [el, X, Y, q] = t.a[i];
    const c = d.atoms.map((b, j) => [Math.hypot(b.x - X / 2, b.y - Y / 2), j]).filter(z => z[0] < 2 * t.L && !used[z[1]]).sort((x, y) => x[0] - y[0]);
    for (const [, j] of c) {
      const b = d.atoms[j]; if ((b.el || 'C') !== el || (b.charge || 0) !== q || deg[j] !== T[i].length) continue;
      if (!T[i].every(([o, tb, dir]) => { if (m[o] < 0) return true; const e = E[j + ',' + m[o]]; if (!e) return false; if (tb[4]) return true; return e[0].order === tb[2] && (e[0].stereo || 0) === tb[3] && (!tb[3] || e[1] === dir); })) continue;
      m[i] = j; used[j] = 1; if (go(k + 1)) return true; m[i] = -1; delete used[j];
    } return false;
  };
  const ringOk = () => { const two = {}; let c = 0; for (const b of ring) if (E[m[b[0]] + ',' + m[b[1]]][0].order === 2) { c++; for (const x of [b[0], b[1]]) { if (two[x]) return false; two[x] = 1; } } return !ring.length || c * 2 >= ring.length - 2; };
  return go(0);
}
const all = JSON.parse(fs.readFileSync(path.join(here, 'sketch/sketches.json'), 'utf8')), miss = []; let ok = 0, free = 0; const t0 = Date.now();
all.forEach((t, i) => {
  const S = t.s.map(q => { const o = []; let x = 0, y = 0; for (let k = 0; k < q.length; k += 2) { x += q[k]; y += q[k + 1]; o.push([x / 2, y / 2]); } return o; });
  try { if (same(t, BLInk.run(S, { id: 'f' + i, text, pick, quick: true }).d)) free++; } catch (e) { /* counted as a miss */ }
  let d; try { d = BLInk.run(S, { id: 's' + i, text, pick }).d; } catch (e) { miss.push(`${i + 1} ${t.m}: ${e.message}`); return; }
  if (same(t, d)) ok++; else miss.push(`${i + 1} ${t.m}`);
});
if (verbose && miss.length) console.log(miss.join('\n'));
console.log(`Sketches read exactly right by the Pro reader: ${ok} of ${all.length} (${(100 * ok / all.length).toFixed(1)}%) and by the free reader: ${free} (${(100 * free / all.length).toFixed(1)}%). ${Math.round((Date.now() - t0) / all.length)} ms for both.`);
if (ok < LEAST * all.length) { console.error(`Fewer than ${100 * LEAST}% were right. Run with -v to see which.`); process.exit(1); }
